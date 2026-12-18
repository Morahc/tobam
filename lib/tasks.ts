import { Column, DueFilter, DueState, SortOrder, Task } from "@/types";
import moment from "moment";

export const COLUMNS: { id: Column; title: string }[] = [
  { id: "todo", title: "To do" },
  { id: "inProgress", title: "In progress" },
  { id: "completed", title: "Completed" },
];

export const DUE_SOON_DAYS = 3;

export function todayDate() {
  return moment().format("YYYY-MM-DD");
}

export function progressOf(task: Task) {
  const done = task.checklist.filter((item) => item.done).length;
  return { done, total: task.checklist.length };
}

export function columnOf(task: Task): Column {
  const { done, total } = progressOf(task);

  if (done === 0) return "todo";
  if (done === total) return "completed";
  return "inProgress";
}

/** Whole days from today to the due date; negative once it has passed. */
export function daysUntilDue(task: Task, today: string) {
  return moment(task.dueDate).diff(moment(today), "days");
}

export function dueStateOf(task: Task, today: string): DueState {
  if (columnOf(task) === "completed") return "none";

  const daysLeft = daysUntilDue(task, today);

  if (daysLeft < 0) return "overdue";
  if (daysLeft <= DUE_SOON_DAYS) return "dueSoon";
  return "none";
}

export function matchesSearch(task: Task, search: string) {
  const query = search.trim().toLowerCase();
  if (!query) return true;

  return (
    task.name.toLowerCase().includes(query) || task.description.toLowerCase().includes(query)
  );
}

export function matchesDueFilter(task: Task, filter: DueFilter, today: string) {
  return filter === "all" || dueStateOf(task, today) === filter;
}

export function sortTasks(tasks: Task[], order: SortOrder) {
  const byName = (a: Task, b: Task) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" });

  return [...tasks].sort((a, b) => {
    if (order === "name") return byName(a, b);
    if (order === "newest") return b.createdAt.localeCompare(a.createdAt);
    return a.dueDate.localeCompare(b.dueDate) || byName(a, b);
  });
}

export function groupByColumn(tasks: Task[]) {
  const groups: Record<Column, Task[]> = { todo: [], inProgress: [], completed: [] };

  for (const task of tasks) {
    groups[columnOf(task)].push(task);
  }

  return groups;
}
