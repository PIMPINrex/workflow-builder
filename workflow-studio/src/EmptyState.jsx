function EmptyState({
    type,
    title,
    description,
    actionLabel,
    onAction,
    actionVariant = "primary"
}) {
    return (
        <div className="empty-state">
            <div className="empty-state-icon">
                <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    {type === "search" ? (
                        <>
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                            <path d="m8 8 6 6" />
                            <path d="m14 8-6 6" />
                        </>
                    ) : (
                        <>
                            <path d="m12 2 10 5-10 5L2 7l10-5Z" />
                            <path d="m2 12 10 5 10-5" />
                            <path d="m2 17 10 5 10-5" />
                        </>
                    )}
                </svg>
            </div>

            <h3>{title}</h3>

            <p>{description}</p>

            {actionLabel && onAction && (
                <button
                    type="button"
                    className={`empty-state-action empty-state-action-${actionVariant}`}
                    onClick={onAction}
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

export default EmptyState;