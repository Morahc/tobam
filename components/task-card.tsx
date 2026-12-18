"use client";

import { CircleAlert, Clock, Ellipsis, List, Pencil, Trash2 } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { Button } from "./ui/button";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useBoardView } from "@/context/board-view-context";
import { useTasks } from "@/context/tasks-context";
import { useTaskEditor } from "@/context/task-editor-context";
import { dueStateOf, progressOf } from "@/lib/tasks";
import { cn } from "@/lib/utils";
import { DueState, Task } from "@/types";

type TaskCardProps = {
  task: Task;
  today: string;
};

export default function TaskCard({ task, today }: TaskCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const { toggleChecklistItem, deleteTask } = useTasks();
  const { openEditTask } = useTaskEditor();
  const { isExpanded, toggleExpanded } = useBoardView();

  const open = isExpanded(task.id);
  const { done, total } = progressOf(task);
  const checklistId = `checklist-${task.id}`;

  return (
    <div className="p-5 border-2 border-[#1C1D220F] dark:bg-[#292B31] rounded-[12px]">
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h5 className="font-bold break-words">{task.name}</h5>
            {task.description && (
              <p className="text-sm text-muted font-medium break-words">{task.description}</p>
            )}
          </div>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                variant={"outline"}
                className="size-6.5 shrink-0"
                aria-label={`Options for ${task.name}`}
              >
                <Ellipsis />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => openEditTask(task)}>
                <Pencil /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive" onSelect={() => setConfirmingDelete(true)}>
                <Trash2 /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Button
              size={"link"}
              variant={"link"}
              className="text-muted"
              onClick={() => toggleExpanded(task.id)}
              aria-expanded={open}
              aria-controls={checklistId}
            >
              <List />
              Progress
            </Button>
            <span>
              {done}/{total}
            </span>
          </div>
          <Progress value={total > 0 ? (done / total) * 100 : 0} />
        </div>
        {open && (
          <ul id={checklistId} className="space-y-2">
            {task.checklist.map((item) => (
              <li key={item.id}>
                <label className="text-muted flex items-center justify-between gap-3 cursor-pointer">
                  <span>{item.description}</span>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleChecklistItem(task.id, item.id)}
                  />
                </label>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center justify-between">
          <DueBadge date={task.dueDate} state={dueStateOf(task, today)} />
        </div>
      </div>

      <AlertDialog open={confirmingDelete} onOpenChange={setConfirmingDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete &ldquo;{task.name}&rdquo;?</AlertDialogTitle>
            <AlertDialogDescription>
              The task and its checklist will be removed. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => deleteTask(task.id)}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

const DUE_BADGES: Record<DueState, { label?: string; icon?: typeof Clock; className: string }> = {
  overdue: {
    label: "Overdue",
    icon: CircleAlert,
    className: "bg-red-500/10 text-red-600 dark:text-red-400",
  },
  dueSoon: {
    label: "Due soon",
    icon: Clock,
    className: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  },
  none: {
    className: "bg-[#888DA71A] text-[#888DA7]",
  },
};

function DueBadge({ date, state }: { date: string; state: DueState }) {
  const { label, icon: Icon, className } = DUE_BADGES[state];

  return (
    <span
      className={cn("flex items-center gap-1.5 py-2 px-4 rounded-full h-7.5", className)}
      title={label}
    >
      {Icon && <Icon className="size-4" aria-hidden />}
      {label && <span className="sr-only">{label}:</span>}
      {moment(date).format("MMM DD Y")}
    </span>
  );
}
