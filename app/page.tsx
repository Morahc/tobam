"use client";

import SpinningCube from "@/components/cube";
import { BoardView } from "@/components/icons/board-view";
import TaskList from "@/components/task-list";
import { Button } from "@/components/ui/button";
import { useTasks } from "@/context/tasks-context";
import { categorizeTasks } from "@/lib/utils";
import { Ellipsis, Plus } from "lucide-react";

export default function Home() {
  const { tasks } = useTasks();

  const categories = categorizeTasks(tasks);

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center border-b-2 border-secondary py-3">
        <div className="flex gap-3.5 items-center">
          <div className="flex items-center gap-2 font-semibold">
            <BoardView />
            Board View
          </div>
          <Button variant={"link"} size={"link"} className="text-muted">
            <div className="bg-secondary text-primary flex items-center justify-center rounded-full size-6.5">
              <Plus />
            </div>
            Add new
          </Button>
        </div>

        <div className="flex gap-x-4 items-center">
          <p>Filter</p>
          <p className="text-muted">Sort</p>
          <Button variant={"outline"} className="size-6.5 rounded-full">
            <Ellipsis />
          </Button>
          <Button>New template</Button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-5.5">
        <TaskList title="To do" data={categories.all} />
        <TaskList title="In progress" data={categories.inProgress} />
        <TaskList title="Completed" data={categories.completed} />
      </div>
    </div>
  );
}
