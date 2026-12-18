function WorkflowStep({
  stepNumber,
  title,
  status,
  onDelete,
  onEdit,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
  canReorder,
  isDragging,
  isDragOver,
  dropPosition,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd
}) {
  function getStatusClass() {
    return status.toLowerCase().replaceAll(" ", "-");
  }

  // Generate classes based on interaction state
  const stepClassName = [
    "workflow-card",
    canReorder ? "is-draggable" : "",
    isDragging ? "is-dragging" : "",
    isDragOver ? "is-drag-over" : "",
    isDragOver && dropPosition === "before"
      ? "drop-before"
      : "",
    isDragOver && dropPosition === "after"
      ? "drop-after"
      : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={stepClassName}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="workflow-card-heading">

        {/* Dedicated drag handle */}
        <span
          className="workflow-drag-handle"
          draggable={canReorder}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          aria-hidden="true"
          title={
            canReorder
              ? "Drag to reorder"
              : "Reordering unavailable"
          }
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <circle cx="9" cy="5" r="1.5" />
            <circle cx="15" cy="5" r="1.5" />
            <circle cx="9" cy="12" r="1.5" />
            <circle cx="15" cy="12" r="1.5" />
            <circle cx="9" cy="19" r="1.5" />
            <circle cx="15" cy="19" r="1.5" />
          </svg>
        </span>

        {/* Workflow position */}
        <span className="workflow-step-number">
          {stepNumber}
        </span>

        <h3>{title}</h3>

        {/* Accessible workflow reordering controls */}
        <div className="workflow-move-controls">

          <button
            type="button"
            className="workflow-move-button"
            onClick={onMoveUp}
            disabled={!canMoveUp}
            aria-label={`Move ${title} up`}
            title="Move step up"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 15 6-6 6 6" />
            </svg>
          </button>

          <button
            type="button"
            className="workflow-move-button"
            onClick={onMoveDown}
            disabled={!canMoveDown}
            aria-label={`Move ${title} down`}
            title="Move step down"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

        </div>
      </div>

      {/* Workflow status */}
      <div className="workflow-status">
        <span>Status:</span>

        <span
          className={`status-badge ${getStatusClass()}`}
        >
          {status}
        </span>
      </div>

      {/* Workflow actions */}
      <div className="workflow-actions">
        <button
          className="edit-button"
          onClick={onEdit}
        >
          Edit
        </button>

        <button
          className="delete-button"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default WorkflowStep;