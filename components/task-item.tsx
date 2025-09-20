"use client";

import { Ellipsis, List, MessageSquareText, Paperclip } from "lucide-react";
import { Button } from "./ui/button";
import { Progress } from "@/components/ui/progress";
import { Task } from "@/types";
import { useState } from "react";
import { useTasks } from "@/context/tasks-context";
import moment from "moment";
import { Canvas } from "@react-three/fiber";
import SpinningCube from "./cube";
import Cube from "./cube";

type TaskItemProps = Task;

export default function TaskItem(props: TaskItemProps) {
  const [open, setOpen] = useState(false);
  const { setTasks } = useTasks();

  const completedCount = props.taskItems.filter((i) => i.completed).length;
  const taskLength = props.taskItems.length;
  const progressPercent = (completedCount / taskLength) * 100;

  function completeTask(taskItemId: string) {
    setTasks((tasks) =>
      tasks.map((task) => {
        if (task.id !== props.id) return task;

        const updatedItems = task.taskItems.map((item) =>
          item.id === taskItemId ? { ...item, completed: true } : item
        );

        const completedCount = updatedItems.filter((i) => i.completed).length;
        const newProgress =
          updatedItems.length > 0 ? Math.round((completedCount / updatedItems.length) * 100) : 0;

        return {
          ...task,
          taskItems: updatedItems,
          progress: newProgress,
        };
      })
    );
  }

  return (
    <div className="relative p-5 border-2 border-[#1C1D220F] dark:bg-[#292B31] rounded-[12px] z-0">
      <div className="absolute inset-0 -z-10">
        <Canvas>
          <ambientLight intensity={Math.PI / 2} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.35}
            penumbra={1}
            decay={0}
            intensity={Math.PI}
          />
          <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
          <Cube position={[-1.2, 1, 1]} />
          <Cube position={[1.2, -1, 1]} />
        </Canvas>
      </div>

      <div className=" flex flex-col gap-5 z-20">
        <div className="flex items-center justify-between">
          <div>
            <h5 className="font-bold">{props.name}</h5>
            <p className="text-sm text-muted font-medium">{props.description}</p>
          </div>
          <Button variant={"outline"} className="size-6.5">
            <Ellipsis />
          </Button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Button
              size={"link"}
              variant={"link"}
              className="text-muted"
              onClick={() => setOpen((open) => !open)}
            >
              <List />
              Progress
            </Button>
            <span>
              {completedCount}/{props.taskItems.length}
            </span>
          </div>
          <Progress value={progressPercent} />
        </div>
        {open && (
          <ul className="space-y-2">
            {props.taskItems.map((item) => (
              <li key={item.id} className="text-muted flex items-center justify-between">
                <p>{item.description}</p>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => completeTask(item.id)}
                />
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between">
          <Badge status="warning" date={props.dueDate} />
          <div className="flex gap-3 items-center [&_svg]:size-4.5 text-muted">
            <span className="inline-flex items-center gap-2">
              <MessageSquareText /> {props.comments}
            </span>
            <span className="inline-flex items-center gap-2">
              <Paperclip /> {props.attachments}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge(props: { status: "warning"; date: string }) {
  return (
    <span className="flex items-center py-2 px-4 rounded-full h-7.5 bg-[#888DA71A] text-[#888DA7]">
      {moment(props.date).format("MMM DD Y")}
    </span>
  );
}
