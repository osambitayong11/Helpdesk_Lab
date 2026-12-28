export const categories = [
  "Password reset",
  "Account unlock",
  "Access request",
  "Hardware",
  "Software",
  "Network",
  "Other",
] as const;

export const priorities = ["low", "medium", "high", "urgent"] as const;
export const statuses = ["open", "in_progress", "waiting", "resolved"] as const;
export const assignees = [
  "Unassigned",
  "Alex Rivera",
  "Sam Okonkwo",
  "Riley Patel",
] as const;

export type Category = (typeof categories)[number];
export type Priority = (typeof priorities)[number];
export type Status = (typeof statuses)[number];
export type Assignee = (typeof assignees)[number];

export type Ticket = {
  id: number;
  number: string;
  title: string;
  description: string;
  requester_name: string;
  requester_email: string;
  category: Category;
  priority: Priority;
  status: Status;
  assignee: string;
  created_at: string;
  updated_at: string;
};

export type TicketComment = {
  id: number;
  ticket_id: number;
  author: string;
  body: string;
  created_at: string;
};

export type TicketEvent = {
  id: number;
  ticket_id: number;
  actor: string;
  message: string;
  created_at: string;
};

export const statusLabels: Record<Status, string> = {
  open: "Open",
  in_progress: "In progress",
  waiting: "Waiting",
  resolved: "Resolved",
};

export const priorityLabels: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
};

export function isCategory(value: string): value is Category {
  return (categories as readonly string[]).includes(value);
}

export function isPriority(value: string): value is Priority {
  return (priorities as readonly string[]).includes(value);
}

export function isStatus(value: string): value is Status {
  return (statuses as readonly string[]).includes(value);
}

export function isAssignee(value: string): value is Assignee {
  return (assignees as readonly string[]).includes(value);
}
