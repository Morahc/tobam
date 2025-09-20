import { Task } from "@/types";
import { Button } from "./ui/button";
import { PackageOpen, Plus } from "lucide-react";
import TaskItem from "./task-item";

type TaskListProps = {
  title: string;
  data: Task[];
};

export default function TaskList({ data, title }: TaskListProps) {
  return (
    <div className="flex flex-col gap-4 px-4 py-5.5 border-2 border-dashed border-[#1C1D220F] dark:bg-[#24262C] rounded-[12px]">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-muted">
          {title} ({data.length})
        </p>
        <Button variant={"link"} size={"link"}>
          <div className="bg-secondary text-primary flex items-center justify-center rounded-full size-6.5">
            <Plus />
          </div>
          Add new task
        </Button>
      </div>
      {data.length == 0 ? (
        <div className="flex mt-20 gap-4 justify-center h-full">
          <PackageOpen />
          <h1>No tasks here</h1>
        </div>
      ) : (
        data.map((item) => <TaskItem key={item.name} {...item} />)
      )}
    </div>
  );
}
