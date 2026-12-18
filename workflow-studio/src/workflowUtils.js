export const VALID_STATUSES = [
    "Pending",
    "In Progress",
    "Waiting",
    "Complete",
    "Blocked"
];

export function validateWorkflow(workflow) {
    if (!Array.isArray(workflow)) {
        return {
            isValid: false,
            error: "Workflow must be an array."
        };
    }

    const stepIds = new Set();

    for (const [index, step] of workflow.entries()) {
        const stepNumber = index + 1;

        if (
            !step ||
            typeof step !== "object" ||
            Array.isArray(step)
        ) {
            return {
                isValid: false,
                error: `Step ${stepNumber} must be an object.`
            };
        }

        const hasValidId =
            (typeof step.id === "string" &&
                step.id.trim() !== "") ||
            Number.isSafeInteger(step.id);

        if (!hasValidId) {
            return {
                isValid: false,
                error: `Step ${stepNumber} has an invalid ID.`
            };
        }

        if (
            typeof step.title !== "string" ||
            step.title.trim() === ""
        ) {
            return {
                isValid: false,
                error: `Step ${stepNumber} has an invalid title.`
            };
        }

        if (!VALID_STATUSES.includes(step.status)) {
            return {
                isValid: false,
                error: `Step ${stepNumber} has an invalid status.`
            };
        }

        const normalizedId = String(step.id);

        if (stepIds.has(normalizedId)) {
            return {
                isValid: false,
                error: `Step ${stepNumber} has a duplicate ID.`
            };
        }

        stepIds.add(normalizedId);
    }

    return {
        isValid: true,
        error: null
    };
}

// Filter workflow steps by title and status
export function filterWorkflowSteps(
    steps,
    searchQuery,
    statusFilter
) {
    const normalizedQuery = searchQuery
        .trim()
        .toLowerCase();

    return steps.filter((step) => {
        const matchesSearch = step.title
            .toLowerCase()
            .includes(normalizedQuery);

        const matchesStatus =
            statusFilter === "All" ||
            step.status === statusFilter;

        return matchesSearch && matchesStatus;
    });
}

// Reorder workflow steps using their unique IDs
export function reorderWorkflowSteps(
    steps,
    draggedStepId,
    targetStepId
) {
    // Find the current position of each step
    const fromIndex = steps.findIndex(
        (step) => step.id === draggedStepId
    );

    const toIndex = steps.findIndex(
        (step) => step.id === targetStepId
    );

    // Prevent invalid or unnecessary reordering
    if (
        fromIndex === -1 ||
        toIndex === -1 ||
        fromIndex === toIndex
    ) {
        return steps;
    }

    // Create a copy of the original array
    const reorderedSteps = [...steps];

    // Remove the dragged step
    const [movedStep] = reorderedSteps.splice(
        fromIndex,
        1
    );

    // Insert it into its new position
    reorderedSteps.splice(
        toIndex,
        0,
        movedStep
    );

    // Return the updated workflow
    return reorderedSteps;
}