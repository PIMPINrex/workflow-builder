function WorkflowStep(props) {
  return (
    <div className="workflow-card">
      <h3>{props.title}</h3>

      <p>Status: {props.status}</p>
    </div>
  );
}

export default WorkflowStep;