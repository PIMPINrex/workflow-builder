function WorkflowStep({ title, status, onDelete, onEdit }) {
  function getStatusClass() {
    return status.toLowerCase().replaceAll(" ", "-");
  }

  return (
    <div className="workflow-card">
      <h3>{title}</h3>

      <div className="workflow-status">
        <span>Status:</span>

        <span className={`status-badge ${getStatusClass()}`}>
          {status}
        </span>
      </div>
      <div className="workflow-actions">
        <button className="edit-button" onClick={onEdit}>
          Edit
        </button>
        <button className="delete-button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default WorkflowStep;
