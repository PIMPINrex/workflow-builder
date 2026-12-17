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