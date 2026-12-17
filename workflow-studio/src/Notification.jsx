function Notification({ notification, onClose }) {
    if (!notification) {
        return null;
    }

    const isError = notification.type === "error";

    return (
        <div
            className={`notification notification-${notification.type}`}
            role={isError ? "alert" : "status"}
        >
            <span className="notification-icon">
                {isError ? "⚠" : "✓"}
            </span>

            <span className="notification-message">
                {notification.message}
            </span>

            <button
                className="notification-close"
                onClick={onClose}
                aria-label="Dismiss notification"
            >
                ×
            </button>
        </div>
    );
}

export default Notification;