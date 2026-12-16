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
                    id="step-status"
                    value={stepStatus}
                    onChange={(event) => onStatusChange(event.target.value)}
                >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Waiting">Waiting</option>
                    <option value="Complete">Complete</option>
                    <option value="Blocked">Blocked</option>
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