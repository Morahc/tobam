import { Task } from "@/types";
import { Button } from "./ui/button";
import { PackageOpen, Plus } from "lucide-react";
import TaskCard from "./task-card";
import { cn } from "@/lib/utils";

type TaskColumnProps = {
  title: string;
  tasks: Task[];
  today: string;
  emptyMessage: string;
  /** Only the To do Column takes new Tasks */
  onAddTask?: () => void;
  /** Lay the cards out across the width when this is the only Column on show */
  wide?: boolean;
};

export default function TaskColumn({
  title,
  tasks,
  today,
  emptyMessage,
  onAddTask,
  wide,
}: TaskColumnProps) {
  return (
    <section
      aria-label={title}
      className="flex flex-col gap-4 px-4 py-5.5 border-2 border-dashed border-[#1C1D220F] dark:bg-[#24262C] rounded-[12px]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-muted">
          {title} ({tasks.length})
        </h2>
        {onAddTask && (
          <Button variant={"link"} size={"link"} onClick={onAddTask}>
            <div className="bg-secondary text-primary dark:text-white flex items-center justify-center rounded-full size-6.5">
              <Plus />
            </div>
            Add new task
          </Button>
        )}
      </div>
      {tasks.length == 0 ? (
        <div className="flex my-20 gap-4 justify-center">
          <PackageOpen />
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div className={cn("grid gap-4", wide && "items-start md:grid-cols-2 xl:grid-cols-3")}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} today={today} />
          ))}
        </div>
      )}
    </section>
  );
}
