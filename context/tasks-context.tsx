"use client";

import { Task } from "@/types";
import React, { useEffect, useState, createContext, useContext } from "react";

type TasksContextProviderProps = {
  children: React.ReactNode;
};

type TasksContextType = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

const TasksContext = createContext<TasksContextType | null>(null);

export default function TasksContextProvider({ children }: TasksContextProviderProps) {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "task-1",
      name: "Design Homepage",
      description: "Create wireframes and final UI design for the homepage.",
      progress: 0,
      dueDate: "2025-09-30",
      assignTo: [
        { id: "user-1", name: "Alice Johnson", image: "/images/alice.png" },
        { id: "user-2", name: "David Kim", image: "/images/david.png" },
      ],
      taskItems: [
        { id: "ti-1", description: "Finalize color palette", completed: false },
        { id: "ti-2", description: "Design hero section", completed: false },
        { id: "ti-3", description: "Responsive layout check", completed: false },
      ],
      comments: 5,
      attachments: 2,
    },
    {
      id: "task-2",
      name: "API Integration",
      description: "Integrate backend API with the dashboard components.",
      progress: 1,
      dueDate: "2025-10-05",
      assignTo: [{ id: "user-3", name: "Michael Smith", image: "/images/michael.png" }],
      taskItems: [
        { id: "ti-4", description: "Set up Axios client", completed: true },
        { id: "ti-5", description: "Handle authentication headers", completed: false },
        { id: "ti-6", description: "Test endpoints with Postman", completed: false },
      ],
      comments: 2,
      attachments: 4,
    },
    {
      id: "task-3",
      name: "User Authentication",
      description: "Implement login, signup, and forgot password flows.",
      progress: 2,
      dueDate: "2025-09-25",
      assignTo: [
        { id: "user-2", name: "David Kim", image: "/images/david.png" },
        { id: "user-4", name: "Sophia Lee", image: "/images/sophia.png" },
      ],
      taskItems: [
        { id: "ti-7", description: "Build login form", completed: true },
        { id: "ti-8", description: "Add validation for inputs", completed: true },
        { id: "ti-9", description: "Forgot password flow", completed: false },
      ],
      comments: 8,
      attachments: 1,
    },
    {
      id: "task-4",
      name: "Testing",
      description: "Write unit tests and integration tests for major components.",
      progress: 1,
      dueDate: "2025-10-10",
      assignTo: [{ id: "user-5", name: "Emma Davis", image: "/images/emma.png" }],
      taskItems: [
        { id: "ti-10", description: "Configure Jest", completed: true },
        { id: "ti-11", description: "Set up React Testing Library", completed: false },
        { id: "ti-12", description: "Write integration tests", completed: false },
      ],
      comments: 3,
      attachments: 0,
    },
  ]);

  return (
    <TasksContext.Provider
      value={{
        tasks,
        setTasks,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (context === null) {
    throw new Error("useTasks must be used within a TasksContextProvider");
  }

  return context;
}
