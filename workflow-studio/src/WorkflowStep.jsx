function WorkflowStep({ title, status }) {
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
    </div>
  );
}

export default WorkflowStep;
