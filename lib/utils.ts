import { Task } from "@/types";
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

type CategorizedTasks = {
  all: Task[];
  completed: Task[];
  inProgress: Task[];
};

export function categorizeTasks(tasks: Task[]): CategorizedTasks {
  return tasks.reduce(
    (acc, task) => {
      acc.all.push(task);

      if (task.progress === 100) {
        acc.completed.push(task);
      } else {
        acc.inProgress.push(task);
      }

      return acc;
    },
    { all: [], completed: [], inProgress: [] } as CategorizedTasks
  );
}