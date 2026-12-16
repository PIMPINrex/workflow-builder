import { useState } from "react";
import "./App.css";
import WorkflowStep from "./WorkflowStep";
import Sidebar from "./Sidebar";
import AddStepModal from "./AddStepModal";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newStepName, setNewStepName] = useState("");
    const [newStepStatus, setNewStepStatus] = useState("Pending");
    const [stepNameError, setStepNameError] = useState("");
    const [editingStepId, setEditingStepId] = useState(null);

    const [steps, setSteps] = useState([
        { id: 1, title: "Start", status: "Complete" },
        { id: 2, title: "Manager Review", status: "In Progress" },
        { id: 3, title: "Approval Loop", status: "Waiting" },
        { id: 4, title: "Complete", status: "Pending" }
    ]);

    return (
        <div className="app">
            <Sidebar addStep={openAddModal} />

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
        setSteps(steps.map((step) =>
            step.id === editingStepId
                ? {
                    ...step,
                    title: newStepName.trim(),
                    status: newStepStatus
                }
                : step
        ));
        setIsModalOpen(false);
        setEditingStepId(null);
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

}

export default App;
