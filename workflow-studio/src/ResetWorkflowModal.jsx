function ResetWorkflowModal({
    isOpen,
    onConfirm,
    onClose
}) {
    if (!isOpen) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="reset-warning-icon">⚠</div>
                <h2>Reset Workflow?</h2>

                <p className="reset-warning">
                    This will remove your current workflow
                    and restore the default steps.
                    This action cannot be undone.
                </p>

                <div className="modal-actions">
                    <button
                        className="modal-btn-cancel"
                        type="button"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="modal-btn-danger"
                        type="button"
                        onClick={onConfirm}
                    >
                        Reset Workflow
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ResetWorkflowModal;