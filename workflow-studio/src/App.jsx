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

    const [steps, setSteps] = useState([
        {
            title: "Start",
            status: "Complete",
        },
        {
            title: "Manager Review",
            status: "In Progress",
        },
        {
            title: "Approval Loop",
            status: "Waiting",
        },
        {
            title: "Complete",
            status: "Pending",
        },
    ]);

    return (
        <div className="app">
            <Sidebar addStep={() => setIsModalOpen(true)} />

            <main className="workspace">
                <header className="workspace-header">
                    <div>
                        <h1>Workflow Canvas</h1>
                        <p>Design your business process step by step.</p>
                    </div>

                    <span className="status-pill">Draft</span>
                </header>

                <section className="workflow-list">
                    {steps.map((step, index) => (
                        <WorkflowStep
                            key={index}
                            title={step.title}
                            status={step.status}
                            onDelete={() => deleteStep(index)}
                        />
                    ))}
                    <AddStepModal
                        isOpen={isModalOpen}
                        stepName={newStepName}
                        stepStatus={newStepStatus}
                        error={stepNameError}
                        onNameChange={(value) => {
                            setNewStepName(value);
                            setStepNameError("");
                        }}
                        onStatusChange={setNewStepStatus}
                        onCreate={createStep}
                        onClose={() => {
                            setIsModalOpen(false);
                            setStepNameError("");
                        }}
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
            title: newStepName,
            status: newStepStatus,
        };

        setSteps([...steps, newStep]);
        setNewStepName("");
        setNewStepStatus("Pending");
        setIsModalOpen(false);
    }

    function deleteStep(index) {
        setSteps(steps.filter((_, i) => i !== index));
    }

}

export default App;
