import { useState, useEffect, useRef } from "react";
import "./App.css";
import WorkflowStep from "./WorkflowStep";
import Sidebar from "./Sidebar";
import AddStepModal from "./AddStepModal";
import ResetWorkflowModal from "./ResetWorkflowModal";
import {
    validateWorkflow,
    filterWorkflowSteps,
    reorderWorkflowSteps
} from "./workflowUtils";
import ImportWorkflowModal from "./ImportWorkflowModal";
import Notification from "./Notification";
import { MAX_IMPORT_FILE_SIZE } from "./config";
import WorkflowToolbar from "./WorkflowToolbar";
import EmptyState from "./EmptyState";

const defaultSteps = [
    { id: 1, title: "Start", status: "Complete" },
    { id: 2, title: "Manager Review", status: "In Progress" },
    { id: 3, title: "Approval Loop", status: "Waiting" },
    { id: 4, title: "Complete", status: "Pending" }
];

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newStepName, setNewStepName] = useState("");
    const [newStepStatus, setNewStepStatus] = useState("Pending");
    const [stepNameError, setStepNameError] = useState("");
    const [editingStepId, setEditingStepId] = useState(null);
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);
    const fileInputRef = useRef(null);
    const [pendingImport, setPendingImport] = useState(null);
    const [notification, setNotification] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [draggedStepId, setDraggedStepId] = useState(null);
    const [dragOverStepId, setDragOverStepId] = useState(null);
    const [reorderAnnouncement, setReorderAnnouncement] =
        useState("");

    const [steps, setSteps] = useState(() => {
        try {
            const savedSteps = localStorage.getItem("workflowSteps");

            if (savedSteps !== null) {
                const parsedSteps = JSON.parse(savedSteps);

                const validation = validateWorkflow(parsedSteps);

                if (validation.isValid) {
                    return parsedSteps;
                }

                console.warn(
                    "Invalid saved workflow:",
                    validation.error
                );
            }
        } catch (error) {
            console.error("Failed to load workflow:", error);
        }

        return defaultSteps;
    });

    useEffect(() => {
        try {
            localStorage.setItem(
                "workflowSteps",
                JSON.stringify(steps)
            );

            console.log("Workflow saved successfully!");
        } catch (error) {
            console.error("Failed to save workflow:", error);
        }
    }, [steps]);

    useEffect(() => {
        if (!notification || notification.type === "error") {
            return;
        }

        const timer = setTimeout(() => {
            setNotification(null);
        }, 5000);

        return () => clearTimeout(timer);

    }, [notification]);

    const filteredSteps = filterWorkflowSteps(
        steps,
        searchQuery,
        statusFilter
    );

    const hasSearchFilter = searchQuery.trim() !== "";
    const hasStatusFilter = statusFilter !== "All";

    const activeFilterCount =
        Number(hasSearchFilter) +
        Number(hasStatusFilter);

    const canClearFilters =
        searchQuery !== "" || hasStatusFilter;

    const canReorder =
        steps.length > 1 &&
        !hasSearchFilter &&
        !hasStatusFilter;

    const canMoveSteps =
        canReorder && draggedStepId === null;

    // Find the positions of the source and destination
    const draggedStepIndex = steps.findIndex(
        (step) => step.id === draggedStepId
    );

    const dragOverStepIndex = steps.findIndex(
        (step) => step.id === dragOverStepId
    );

    // Determine where the dragged step will be inserted
    const dropPosition =
        draggedStepIndex === -1 ||
            dragOverStepIndex === -1 ||
            draggedStepIndex === dragOverStepIndex
            ? null
            : draggedStepIndex < dragOverStepIndex
                ? "after"
                : "before";

    return (
        <div className="app">
            <Sidebar
                addStep={openAddModal}
                onReset={() => setIsResetModalOpen(true)}
                onExport={exportWorkflow}
                onImport={openImportDialog}
            />
            <input
                type="file"
                accept=".json,application/json"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileSelect}
            />
            <main className="workspace">
                <header className="workspace-header">
                    <div>
                        <h1>Workflow Canvas</h1>
                        <p>Design your business process step by step.</p>
                    </div>

                    <span className="status-pill">Draft</span>
                </header>

                <WorkflowToolbar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusChange={setStatusFilter}
                    hasSearchFilter={hasSearchFilter}
                    hasStatusFilter={hasStatusFilter}
                    activeFilterCount={activeFilterCount}
                    canClearFilters={canClearFilters}
                    onClearFilters={clearFilters}
                />

                <div
                    className="workflow-results"
                    role="status"
                >
                    Showing <strong>{filteredSteps.length}</strong> of{" "}
                    <strong>{steps.length}</strong> workflow steps
                </div>

                {steps.length > 1 && (
                    <div className="workflow-reorder-hint">
                        {canReorder
                            ? "Use the drag handles or arrow buttons to rearrange your workflow."
                            : "Clear active filters to rearrange workflow steps."}
                    </div>
                )}

                <div
                    className="sr-only"
                    role="status"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    {reorderAnnouncement}
                </div>

                <section className="workflow-list">
                    {steps.length === 0 ? (
                        <EmptyState
                            type="workflow"
                            title="Your workflow is empty"
                            description="Create your first workflow step to start building your business process."
                            actionLabel="+ Add Step"
                            onAction={handleEmptyWorkflowAdd}
                        />
                    ) : filteredSteps.length === 0 ? (
                        <EmptyState
                            type="search"
                            title="No matching workflow steps"
                            description="Try adjusting your search or selecting a different status."
                            actionLabel="Clear filters"
                            actionVariant="secondary"
                            onAction={clearFilters}
                        />
                    ) : (
                        filteredSteps.map((step) => (
                            <WorkflowStep
                                key={step.id}
                                stepNumber={
                                    steps.findIndex(
                                        (item) => item.id === step.id
                                    ) + 1
                                }
                                title={step.title}
                                status={step.status}
                                onDelete={() => deleteStep(step.id)}
                                onEdit={() => editStep(step.id)}
                                onMoveUp={() => moveStep(step.id, "up")}
                                onMoveDown={() => moveStep(step.id, "down")}

                                canMoveUp={
                                    canMoveSteps &&
                                    steps[0]?.id !== step.id
                                }

                                canMoveDown={
                                    canMoveSteps &&
                                    steps[steps.length - 1]?.id !== step.id
                                }
                                canReorder={canReorder}
                                isDragging={draggedStepId === step.id}
                                isDragOver={dragOverStepId === step.id}
                                dropPosition={
                                    dragOverStepId === step.id
                                        ? dropPosition
                                        : null
                                }
                                onDragStart={(event) =>
                                    handleDragStart(event, step.id)
                                }
                                onDragOver={(event) =>
                                    handleDragOver(event, step.id)
                                }
                                onDragLeave={(event) =>
                                    handleDragLeave(event, step.id)
                                }
                                onDrop={(event) =>
                                    handleDrop(event, step.id)
                                }
                                onDragEnd={handleDragEnd}
                            />
                        ))
                    )}
                    <AddStepModal
                        isOpen={isModalOpen}
                        isEditing={editingStepId !== null}
                        stepName={newStepName}
                        stepStatus={newStepStatus}
                        error={stepNameError}
                        onNameChange={(value) => {
                            setNewStepName(value);
                            setStepNameError("");
                        }}
                        onStatusChange={setNewStepStatus}
                        onCreate={editingStepId === null ? createStep : updateStep}
                        onClose={resetModal}
                    />
                    <ResetWorkflowModal
                        isOpen={isResetModalOpen}
                        onConfirm={resetWorkflow}
                        onClose={() => setIsResetModalOpen(false)}
                    />
                    <ImportWorkflowModal
                        pendingImport={pendingImport}
                        onConfirm={confirmImport}
                        onClose={cancelImport}
                    />
                </section>
            </main>
            <Notification
                notification={notification}
                onClose={() => setNotification(null)}
            />
        </div>
    );

    function createStep() {
        if (newStepName.trim() === "") {
            setStepNameError("Step name is required.");
            return;
        }

        const newStep = {
            id: crypto.randomUUID(),
            title: newStepName.trim(),
            status: newStepStatus
        };

        setSteps([...steps, newStep]);

        showNotification(
            `"${newStep.title}" was created successfully.`
        );

        resetModal();
    }

    function deleteStep(id) {
        const deletedStep = steps.find(
            (step) => step.id === id
        );

        if (!deletedStep) {
            return;
        }

        setSteps(
            steps.filter((step) => step.id !== id)
        );

        showNotification(
            `"${deletedStep.title}" was deleted.`
        );
    }

    function handleDragStart(event, stepId) {
        if (!canReorder) {
            event.preventDefault();
            return;
        }

        setDraggedStepId(stepId);
        setDragOverStepId(null);

        event.dataTransfer.effectAllowed = "move";

        event.dataTransfer.setData(
            "text/plain",
            String(stepId)
        );
    }

    function handleDragOver(event, stepId) {
        if (!canReorder || draggedStepId === null) {
            return;
        }

        if (draggedStepId === stepId) {
            setDragOverStepId(null);
            return;
        }

        event.preventDefault();

        event.dataTransfer.dropEffect = "move";

        if (dragOverStepId !== stepId) {
            setDragOverStepId(stepId);
        }
    }

    function handleDragLeave(event, stepId) {
        if (
            event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget)
        ) {
            return;
        }

        setDragOverStepId((currentId) =>
            currentId === stepId ? null : currentId
        );
    }

    function handleDrop(event, targetStepId) {
        event.preventDefault();

        if (
            canReorder &&
            draggedStepId !== null &&
            draggedStepId !== targetStepId
        ) {
            const movedStep = steps.find(
                (step) => step.id === draggedStepId
            );

            const targetIndex = steps.findIndex(
                (step) => step.id === targetStepId
            );

            if (movedStep && targetIndex !== -1) {
                setSteps((currentSteps) =>
                    reorderWorkflowSteps(
                        currentSteps,
                        draggedStepId,
                        targetStepId
                    )
                );

                setReorderAnnouncement(
                    `${movedStep.title} moved to position ${targetIndex + 1
                    } of ${steps.length}.`
                );
            }
        }

        setDraggedStepId(null);
        setDragOverStepId(null);
    }

    function handleDragEnd() {
        setDraggedStepId(null);
        setDragOverStepId(null);
    }

    function moveStep(stepId, direction) {
        if (!canReorder || draggedStepId !== null) {
            return;
        }

        if (direction !== "up" && direction !== "down") {
            return;
        }

        const currentIndex = steps.findIndex(
            (step) => step.id === stepId
        );

        if (currentIndex === -1) {
            return;
        }

        const targetIndex =
            direction === "up"
                ? currentIndex - 1
                : currentIndex + 1;

        if (
            targetIndex < 0 ||
            targetIndex >= steps.length
        ) {
            return;
        }

        const movedStep = steps[currentIndex];
        const targetStepId = steps[targetIndex].id;

        setSteps((currentSteps) =>
            reorderWorkflowSteps(
                currentSteps,
                stepId,
                targetStepId
            )
        );

        setReorderAnnouncement(
            `${movedStep.title} moved to position ${targetIndex + 1
            } of ${steps.length}.`
        );
    }

    function editStep(id) {
        const selectedStep = steps.find((step) => step.id === id);

        if (!selectedStep) return;

        setEditingStepId(id);
        setNewStepName(selectedStep.title);
        setNewStepStatus(selectedStep.status);
        setStepNameError("");
        setIsModalOpen(true);
    }

    function updateStep() {
        if (newStepName.trim() === "") {
            setStepNameError("Step name is required.");
            return;
        }

        setSteps(steps.map((step) =>
            step.id === editingStepId
                ? {
                    ...step,
                    title: newStepName.trim(),
                    status: newStepStatus
                }
                : step
        ));

        showNotification(
            `"${newStepName.trim()}" was updated successfully.`
        );

        resetModal();
    }

    function clearFilters() {
        setSearchQuery("");
        setStatusFilter("All");
    }

    function handleEmptyWorkflowAdd() {
        clearFilters();
        openAddModal();
    }

    function resetModal() {
        setIsModalOpen(false);
        setEditingStepId(null);
        setNewStepName("");
        setNewStepStatus("Pending");
        setStepNameError("");
    }

    function openAddModal() {
        resetModal();
        setIsModalOpen(true);
    }

    function resetWorkflow() {
        setSteps(defaultSteps);
        setIsResetModalOpen(false);

        showNotification(
            "Workflow has been reset to default."
        );
    }

    function exportWorkflow() {
        let fileURL = null;
        let downloadLink = null;

        try {
            const jsonData = JSON.stringify(
                steps,
                null,
                2
            );

            const workflowBlob = new Blob(
                [jsonData],
                { type: "application/json" }
            );

            fileURL = URL.createObjectURL(workflowBlob);

            downloadLink = document.createElement("a");

            const timestamp = new Date()
                .toISOString()
                .slice(0, 19)
                .replace(/:/g, "-");

            downloadLink.href = fileURL;

            downloadLink.download =
                `workflow-${timestamp}.json`;

            document.body.appendChild(downloadLink);

            downloadLink.click();

            showNotification(
                "Workflow export initiated."
            );

        } catch (error) {
            console.error("Export failed:", error);

            showNotification(
                "Unable to export workflow.",
                "error"
            );

        } finally {
            if (downloadLink) {
                downloadLink.remove();
            }

            if (fileURL) {
                setTimeout(() => {
                    URL.revokeObjectURL(fileURL);
                }, 1000);
            }
        }
    }

    function openImportDialog() {
        fileInputRef.current?.click();
    }

    async function handleFileSelect(event) {
        const selectedFile = event.target.files[0];

        if (!selectedFile) {
            return;
        }

        setNotification(null);
        setPendingImport(null);

        try {
            if (selectedFile.size > MAX_IMPORT_FILE_SIZE) {
                showNotification(
                    "Workflow file exceeds the 5 MB size limit.",
                    "error"
                );

                return;
            }

            const fileContents = await selectedFile.text();

            const importedSteps = JSON.parse(fileContents);

            const validation = validateWorkflow(importedSteps);

            if (!validation.isValid) {
                showNotification(validation.error, "error");

                return;
            }

            setPendingImport({
                fileName: selectedFile.name,
                steps: importedSteps
            });

        } catch (error) {
            console.error("Failed to read workflow file:", error);

            showNotification(
                "Unable to read workflow file. Please select valid JSON.",
                "error"
            );

        } finally {
            event.target.value = "";
        }
    }

    function showNotification(message, type = "success") {
        setNotification({
            message: message,
            type: type
        });
    }

    function confirmImport() {
        if (!pendingImport) {
            return;
        }

        setSteps(pendingImport.steps);

        showNotification(
            `Successfully imported ${pendingImport.steps.length} workflow step(s).`
        );

        setPendingImport(null);
    }

    function cancelImport() {
        setPendingImport(null);
    }
}

export default App;
