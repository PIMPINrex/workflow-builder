import { useState } from "react";
import "./App.css";
import WorkflowStep from "./WorkflowStep";
import Sidebar from "./Sidebar";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newStepName, setNewStepName] = useState("");
    const [newStepStatus, setNewStepStatus] = useState("Pending");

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
                        />
                    ))}

                </section>
                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h2>Add Workflow Step</h2>

                            <label>Step Name</label>
                            <input
                                type="text"
                                value={newStepName}
                                onChange={(e) => setNewStepName(e.target.value)}
                                placeholder="Example: Manager Review"
                            />

                            <label>Status</label>
                            <select
                                value={newStepStatus}
                                onChange={(e) => setNewStepStatus(e.target.value)}
                            >
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Waiting</option>
                                <option>Complete</option>
                            </select>

                            <div className="modal-actions">
                                <button onClick={() => setIsModalOpen(false)}>Cancel</button>
                                <button onClick={createStep}>Create Step</button>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );

    function createStep() {
        const newStep = {
            title: newStepName,
            status: newStepStatus,
        };

        setSteps([...steps, newStep]);
        setNewStepName("");
        setNewStepStatus("Pending");
        setIsModalOpen(false);
    }

}

export default App;
