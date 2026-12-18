export type ChecklistItem = {
  id: string;
  description: string;
  done: boolean;
};

export type Task = {
  id: string;
  name: string;
  description: string;
  /** Calendar date, YYYY-MM-DD */
  dueDate: string;
  checklist: ChecklistItem[];
  /** ISO timestamp */
  createdAt: string;
};

export type TaskDraft = Pick<Task, "name" | "description" | "dueDate" | "checklist">;

export type Column = "todo" | "inProgress" | "completed";

export type DueState = "overdue" | "dueSoon" | "none";

export type DueFilter = "all" | "overdue" | "dueSoon";

export type SortOrder = "dueDate" | "name" | "newest";
