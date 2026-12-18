"use client";

import TaskFormSheet from "@/components/task-form-sheet";
import { Task } from "@/types";
import React, { useState, createContext, useContext } from "react";

type TaskEditorContextProviderProps = {
  children: React.ReactNode;
};

type TaskEditorContextType = {
  openNewTask: () => void;
  openEditTask: (task: Task) => void;
};

const TaskEditorContext = createContext<TaskEditorContextType | null>(null);

/** Owns the one create/edit panel that every "add" button and Edit menu item opens. */
export default function TaskEditorContextProvider({ children }: TaskEditorContextProviderProps) {
  const [open, setOpen] = useState(false);
  const [task, setTask] = useState<Task | null>(null);
  // Bumped on every open so the form starts from fresh state each time.
  const [session, setSession] = useState(0);

  function openWith(task: Task | null) {
    setTask(task);
    setSession((session) => session + 1);
    setOpen(true);
  }

  return (
    <TaskEditorContext.Provider
      value={{
        openNewTask: () => openWith(null),
        openEditTask: (task) => openWith(task),
      }}
    >
      {children}
      <TaskFormSheet key={session} open={open} onOpenChange={setOpen} task={task} />
    </TaskEditorContext.Provider>
  );
}

export function useTaskEditor() {
  const context = useContext(TaskEditorContext);

  if (context === null) {
    throw new Error("useTaskEditor must be used within a TaskEditorContextProvider");
  }

  return context;
}
