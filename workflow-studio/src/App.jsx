import { useState, useEffect } from "react";
import "./App.css";
import WorkflowStep from "./WorkflowStep";
import Sidebar from "./Sidebar";
import AddStepModal from "./AddStepModal";
import ResetWorkflowModal from "./ResetWorkflowModal";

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

    const [steps, setSteps] = useState(() => {
        try {
            const savedSteps = localStorage.getItem("workflowSteps");

            if (savedSteps !== null) {
                const parsedSteps = JSON.parse(savedSteps);

                if (Array.isArray(parsedSteps)) {
                    return parsedSteps;
                }

                console.warn("Saved workflow is not an array.");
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

    return (
        <div className="app">
            <Sidebar
                addStep={openAddModal}
                onReset={() => setIsResetModalOpen(true)}
            />
            <main className="workspace">
                <header className="workspace-header">
                    <div>
                        <h1>Workflow Canvas</h1>
                        <p>Design your business process step by step.</p>
                    </div>

                    <span className="status-pill">Draft</span>
                </header>

                <section className="workflow-list">
                    {steps.map((step) => (
                        <WorkflowStep
                            key={step.id}
                            title={step.title}
                            status={step.status}
                            onDelete={() => deleteStep(step.id)}
                            onEdit={() => editStep(step.id)}
                        />
                    ))}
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
                </section>
            </main>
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
            status: newStepStatus,
        };

        setSteps([...steps, newStep]);
        resetModal();
    }

    function deleteStep(id) {
        setSteps(steps.filter((step) => step.id !== id));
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

        resetModal();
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
    }

}

export default App;
