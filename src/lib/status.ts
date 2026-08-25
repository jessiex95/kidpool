import type { ActionType, ControlStatus } from "./data/types";

/** Baseline status before the user has marked anything complete. */
export function baselineStatus(actionType: ActionType): ControlStatus {
  if (actionType === "no_known_control") return "no_known_control";
  if (actionType === "privacy_request" || actionType === "external_form") {
    return "request_required";
  }
  return "action_available";
}

export function resolveStatus(
  actionType: ActionType,
  markedComplete: boolean
): ControlStatus {
  if (markedComplete) return "completed";
  return baselineStatus(actionType);
}

export const statusLabel: Record<ControlStatus, string> = {
  completed: "Completed",
  action_available: "Action available",
  request_required: "Request required",
  not_reviewed: "Not reviewed",
  no_known_control: "No known control",
};

export const statusDescription: Record<ControlStatus, string> = {
  completed: "You've marked this as done.",
  action_available: "There's a setting you can change yourself.",
  request_required: "This requires submitting a request to the company.",
  not_reviewed: "You haven't looked at this one yet.",
  no_known_control: "We haven't confirmed a consumer control for this yet.",
};
