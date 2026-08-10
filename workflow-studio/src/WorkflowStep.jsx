function WorkflowStep({ title, status, onDelete, }) {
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
      <button className="delete-button" onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}

export default WorkflowStep;
