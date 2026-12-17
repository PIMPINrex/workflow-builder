function ImportWorkflowModal({
    pendingImport,
    onConfirm,
    onClose
}) {
    if (!pendingImport) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="import-modal-title"
            >
                <h2 id="import-modal-title">
                    Import Workflow?
                </h2>

                <p className="import-description">
                    Your selected workflow has been
                    successfully validated.
                </p>

                <div className="import-summary">
                    <span className="import-label">
                        Selected file
                    </span>

                    <strong className="import-filename">
                        {pendingImport.fileName}
                    </strong>

                    <div className="import-summary-row">
                        <span>Imported steps</span>

                        <strong>
                            {pendingImport.steps.length}
                        </strong>
                    </div>

                    <div className="import-summary-row">
                        <span>Validation status</span>

                        <strong className="import-valid">
                            ✓ Passed
                        </strong>
                    </div>
                </div>

                <p className="import-warning">
                    ⚠ Importing this workflow will replace
                    your existing workflow steps.
                </p>

                <div className="modal-actions">
                    <button
                        className="modal-btn-cancel"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="modal-btn-import"
                        onClick={onConfirm}
                    >
                        Import Workflow
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ImportWorkflowModal;