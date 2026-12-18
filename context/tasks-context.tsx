"use client";

import { sampleTasks } from "@/lib/sample-tasks";
import { loadTasks, saveTasks } from "@/lib/storage";
import { todayDate } from "@/lib/tasks";
import { newId } from "@/lib/utils";
import { Task, TaskDraft } from "@/types";
import React, { useCallback, useEffect, useMemo, useState, createContext, useContext } from "react";

type TasksContextProviderProps = {
  children: React.ReactNode;
};

type TasksContextType = {
  /** null until the saved tasks have been read in the browser */
  tasks: Task[] | null;
  /** The visitor's local date, YYYY-MM-DD; null until mounted */
  today: string | null;
  addTask: (draft: TaskDraft) => void;
  updateTask: (id: string, draft: TaskDraft) => void;
  deleteTask: (id: string) => void;
  toggleChecklistItem: (taskId: string, itemId: string) => void;
};

const TasksContext = createContext<TasksContextType | null>(null);

export default function TasksContextProvider({ children }: TasksContextProviderProps) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const now = todayDate();
    setToday(now);
    setTasks(loadTasks() ?? sampleTasks(now));
  }, []);

  useEffect(() => {
    if (tasks) saveTasks(tasks);
  }, [tasks]);

  const update = useCallback((change: (tasks: Task[]) => Task[]) => {
    setTasks((tasks) => (tasks ? change(tasks) : tasks));
  }, []);

  const value = useMemo<TasksContextType>(
    () => ({
      tasks,
      today,
      addTask: (draft) =>
        update((tasks) => [...tasks, { ...draft, id: newId(), createdAt: new Date().toISOString() }]),
      updateTask: (id, draft) =>
        update((tasks) => tasks.map((task) => (task.id === id ? { ...task, ...draft } : task))),
      deleteTask: (id) => update((tasks) => tasks.filter((task) => task.id !== id)),
      toggleChecklistItem: (taskId, itemId) =>
        update((tasks) =>
          tasks.map((task) =>
            task.id !== taskId
              ? task
              : {
                  ...task,
                  checklist: task.checklist.map((item) =>
                    item.id === itemId ? { ...item, done: !item.done } : item
                  ),
                }
          )
        ),
    }),
    [tasks, today, update]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (context === null) {
    throw new Error("useTasks must be used within a TasksContextProvider");
  }

  return context;
}
