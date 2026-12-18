import { SortOrder, Task } from "@/types";

// Every access is guarded: storage can be missing or throw (private windows, blocked site data),
// and the app should keep working in memory when it does.

const TASKS_KEY = "tobam:tasks";
const SORT_KEY = "tobam:sort";

function read(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function isTaskList(value: unknown): value is Task[] {
  return (
    Array.isArray(value) &&
    value.every((task) => typeof task?.id === "string" && Array.isArray(task?.checklist))
  );
}

/** Saved tasks, or null when nothing usable has been saved yet. */
export function loadTasks(): Task[] | null {
  const value = read(TASKS_KEY);
  return isTaskList(value) ? value : null;
}

export function saveTasks(tasks: Task[]) {
  write(TASKS_KEY, tasks);
}

const SORT_ORDERS: SortOrder[] = ["dueDate", "name", "newest"];

export function loadSortOrder(): SortOrder | null {
  const value = read(SORT_KEY);
  return SORT_ORDERS.find((order) => order === value) ?? null;
}

export function saveSortOrder(order: SortOrder) {
  write(SORT_KEY, order);
}
