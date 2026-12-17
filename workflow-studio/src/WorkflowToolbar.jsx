import { VALID_STATUSES } from "./workflowUtils";

function WorkflowToolbar({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusChange,
    hasSearchFilter,
    hasStatusFilter,
    activeFilterCount,
    canClearFilters,
    onClearFilters
}) {
    return (
        <div className="workflow-toolbar">

            {/* Search and status controls */}
            <div className="toolbar-controls">

                <div className="workflow-search">
                    <svg
                        className="search-icon"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>

                    <input
                        type="search"
                        className="search-input"
                        placeholder="Search workflow steps..."
                        aria-label="Search workflow steps"
                        value={searchQuery}
                        onChange={(event) =>
                            onSearchChange(event.target.value)
                        }
                    />
                </div>

                <div className="workflow-filter">
                    <select
                        className="status-filter"
                        aria-label="Filter workflow by status"
                        value={statusFilter}
                        onChange={(event) =>
                            onStatusChange(event.target.value)
                        }
                    >
                        <option value="All">
                            All statuses
                        </option>

                        {VALID_STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

            </div>

            {/* Active filter indicators */}
            {canClearFilters && (
                <div className="toolbar-filter-summary">

                    <div className="active-filters">

                        {hasSearchFilter && (
                            <button
                                type="button"
                                className="filter-chip"
                                aria-label="Remove search filter"
                                onClick={() => onSearchChange("")}
                            >
                                <span>
                                    Search: {searchQuery.trim()}
                                </span>

                                <span aria-hidden="true">×</span>
                            </button>
                        )}

                        {hasStatusFilter && (
                            <button
                                type="button"
                                className="filter-chip"
                                aria-label="Remove status filter"
                                onClick={() => onStatusChange("All")}
                            >
                                <span>
                                    Status: {statusFilter}
                                </span>

                                <span aria-hidden="true">×</span>
                            </button>
                        )}

                    </div>

                    <button
                        type="button"
                        className="clear-filters-btn"
                        onClick={onClearFilters}
                    >
                        Clear filters
                        {activeFilterCount > 0 &&
                            ` (${activeFilterCount})`}
                    </button>

                </div>
            )}

        </div>
    );
}

export default WorkflowToolbar;