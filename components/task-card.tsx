"use client";

import { CalendarDays, Check, ChevronDown, CircleAlert, Clock, Ellipsis, Pencil, Trash2 } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import { Button } from "./ui/button";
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
import { daysUntilDue, dueStateOf, progressOf } from "@/lib/tasks";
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
    <article className="rounded-xl border border-secondary bg-white p-4 shadow-[0_1px_2px_rgb(28_29_34/0.04)] motion-safe:transition-colors hover:border-[#1C1D2229] dark:bg-[#292B31] dark:hover:border-white/15">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-[15px] font-bold leading-snug break-words">{task.name}</h3>
          {task.description && (
            <p className="text-[13px] leading-relaxed text-muted line-clamp-2 break-words">
              {task.description}
            </p>
          )}
        </div>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              variant={"ghost"}
              size={"icon"}
              className="-mr-1.5 -mt-1 size-7 shrink-0 rounded-md text-muted hover:bg-secondary hover:text-foreground data-[state=open]:bg-secondary"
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

      {/* One segment per Checklist item, lit when that item is ticked */}
      <button
        type="button"
        onClick={() => toggleExpanded(task.id)}
        aria-expanded={open}
        aria-controls={checklistId}
        aria-label={`${open ? "Hide" : "Show"} checklist, ${done} of ${total} done`}
        className="mt-4 -mx-1 flex w-[calc(100%+0.5rem)] cursor-pointer items-center gap-3 rounded-md px-1 py-1 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <span className="flex flex-1 gap-1" aria-hidden>
          {task.checklist.map((item) => (
            <span
              key={item.id}
              className={cn(
                "h-1.5 flex-1 rounded-full motion-safe:transition-colors motion-safe:duration-300",
                item.done ? "bg-ember" : "bg-secondary"
              )}
            />
          ))}
        </span>
        <span className="text-[13px] font-semibold tabular-nums" aria-hidden>
          {done}/{total}
        </span>
        <ChevronDown
          aria-hidden
          className={cn("size-4 text-muted motion-safe:transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <ul id={checklistId} className="mt-2 space-y-0.5">
          {task.checklist.map((item) => (
            <li key={item.id}>
              <label className="-mx-1 flex cursor-pointer items-start gap-2.5 rounded-md px-1 py-1 text-[13px] hover:bg-secondary/60">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => toggleChecklistItem(task.id, item.id)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className="mt-px grid size-4 shrink-0 place-items-center rounded-[5px] border-[1.5px] border-slate text-white motion-safe:transition-colors peer-checked:border-ember peer-checked:bg-ember peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50"
                >
                  {item.done && <Check className="size-3" strokeWidth={3.5} />}
                </span>
                <span className={cn("leading-snug", item.done && "text-muted line-through")}>
                  {item.description}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex items-center border-t border-dashed border-secondary pt-3">
        <DueLabel dueDate={task.dueDate} state={dueStateOf(task, today)} daysLeft={daysUntilDue(task, today)} today={today} />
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
    </article>
  );
}

type DueLabelProps = {
  dueDate: string;
  state: DueState;
  daysLeft: number;
  today: string;
};

function DueLabel({ dueDate, state, daysLeft, today }: DueLabelProps) {
  const date = moment(dueDate);
  const sameYear = date.year() === moment(today).year();
  const fullDate = date.format("D MMM YYYY");

  if (state === "overdue") {
    return (
      <span
        title={`Was due ${fullDate}`}
        className="inline-flex h-6 items-center gap-1.5 rounded-md bg-red-500/10 px-2 text-xs font-semibold text-red-600 dark:text-red-400"
      >
        <CircleAlert className="size-3.5" aria-hidden />
        {-daysLeft === 1 ? "1 day overdue" : `${-daysLeft} days overdue`}
      </span>
    );
  }

  if (state === "dueSoon") {
    return (
      <span
        title={`Due ${fullDate}`}
        className="inline-flex h-6 items-center gap-1.5 rounded-md bg-amber-500/15 px-2 text-xs font-semibold text-amber-700 dark:text-amber-400"
      >
        <Clock className="size-3.5" aria-hidden />
        {daysLeft === 0 ? "Due today" : daysLeft === 1 ? "Due tomorrow" : `Due in ${daysLeft} days`}
      </span>
    );
  }

  return (
    <span className="inline-flex h-6 items-center gap-1.5 text-xs font-semibold text-slate">
      <CalendarDays className="size-3.5" aria-hidden />
      Due {date.format(sameYear ? "D MMM" : "D MMM YYYY")}
    </span>
  );
}
