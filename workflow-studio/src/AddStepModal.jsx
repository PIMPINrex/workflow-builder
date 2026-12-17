import { VALID_STATUSES } from "./workflowUtils";

function AddStepModal({
    isOpen,
    isEditing,
    stepName,
    stepStatus,
    error,
    onNameChange,
    onStatusChange,
    onCreate,
    onClose,
}) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>
                    {isEditing ? "Edit Workflow Step" : "Add Workflow Step"}
                </h2>

                <label htmlFor="step-name">Step Name</label>
                <input
                    id="step-name"
                    type="text"
                    value={stepName}
                    onChange={(event) => onNameChange(event.target.value)}
                    placeholder="Example: Manager Review"
                />

                {error && <p className="form-error">{error}</p>}

                <label htmlFor="step-status">Status</label>
                <select
                    value={stepStatus}
                    onChange={(e) => onStatusChange(e.target.value)}
                >
                    {VALID_STATUSES.map((status) => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}
                </select>

                <div className="modal-actions">
                    <button
                        className="modal-btn-cancel"
                        type="button"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className={`modal-btn-primary ${isEditing ? "modal-btn-edit" : ""}`}
                        type="button"
                        onClick={onCreate}
                    >
                        {isEditing ? "Save Changes" : "Create Step"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AddStepModal;