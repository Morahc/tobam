"use client";

import { Plus, X } from "lucide-react";
import { useId, useState } from "react";
import { useTasks } from "@/context/tasks-context";
import { newId } from "@/lib/utils";
import { ChecklistItem, Task } from "@/types";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet";
import { Textarea } from "./ui/textarea";

type TaskFormSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The Task being edited, or null to create one */
  task: Task | null;
};

function blankItem(): ChecklistItem {
  return { id: newId(), description: "", done: false };
}

export default function TaskFormSheet({ open, onOpenChange, task }: TaskFormSheetProps) {
  const { addTask, updateTask } = useTasks();
  const id = useId();

  const [name, setName] = useState(task?.name ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [dueDate, setDueDate] = useState(task?.dueDate ?? "");
  const [checklist, setChecklist] = useState<ChecklistItem[]>(task?.checklist ?? [blankItem()]);
  const [focusItemId, setFocusItemId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filledItems = checklist.filter((item) => item.description.trim());
  const errors = {
    name: name.trim() ? null : "Give the task a name.",
    dueDate: dueDate ? null : "Pick a due date.",
    checklist: filledItems.length > 0 ? null : "Add at least one checklist item.",
  };

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);

    const firstInvalid = errors.name
      ? `${id}-name`
      : errors.dueDate
        ? `${id}-due`
        : errors.checklist
          ? `${id}-item-0`
          : null;

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const draft = {
      name: name.trim(),
      description: description.trim(),
      dueDate,
      checklist: filledItems.map((item) => ({ ...item, description: item.description.trim() })),
    };

    if (task) {
      updateTask(task.id, draft);
    } else {
      addTask(draft);
    }

    onOpenChange(false);
  }

  function addItemAfter(index: number) {
    const item = blankItem();
    setChecklist((items) => [...items.slice(0, index + 1), item, ...items.slice(index + 1)]);
    setFocusItemId(item.id);
  }

  function renameItem(itemId: string, description: string) {
    setChecklist((items) =>
      items.map((item) => (item.id === itemId ? { ...item, description } : item))
    );
  }

  function removeItem(itemId: string) {
    setChecklist((items) => (items.length > 1 ? items.filter((item) => item.id !== itemId) : items));
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 sm:max-w-md">
        <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col">
          <SheetHeader className="p-6 pb-4">
            <SheetTitle className="text-xl font-bold">{task ? "Edit task" : "New task"}</SheetTitle>
            <SheetDescription className="text-muted">
              A task moves across the board as its checklist items are ticked off.
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 pb-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor={`${id}-name`}>Name</Label>
              <Input
                id={`${id}-name`}
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={submitted && !!errors.name}
                aria-describedby={submitted && errors.name ? `${id}-name-error` : undefined}
              />
              {submitted && errors.name && <FieldError id={`${id}-name-error`}>{errors.name}</FieldError>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor={`${id}-due`}>Due date</Label>
              <Input
                id={`${id}-due`}
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                className="dark:[color-scheme:dark]"
                aria-invalid={submitted && !!errors.dueDate}
                aria-describedby={submitted && errors.dueDate ? `${id}-due-error` : undefined}
              />
              {submitted && errors.dueDate && (
                <FieldError id={`${id}-due-error`}>{errors.dueDate}</FieldError>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor={`${id}-description`}>
                Description <span className="font-normal text-muted">(optional)</span>
              </Label>
              <Textarea
                id={`${id}-description`}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <fieldset
              className="flex flex-col gap-2"
              aria-describedby={submitted && errors.checklist ? `${id}-checklist-error` : undefined}
            >
              <legend className="mb-2 text-sm font-semibold">Checklist</legend>
              <ul className="flex flex-col gap-2">
                {checklist.map((item, index) => (
                  <li key={item.id} className="flex items-center gap-2">
                    <Input
                      id={`${id}-item-${index}`}
                      value={item.description}
                      onChange={(event) => renameItem(item.id, event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addItemAfter(index);
                        }
                      }}
                      autoFocus={item.id === focusItemId}
                      placeholder="Describe a step"
                      aria-label={`Checklist item ${index + 1}`}
                      aria-invalid={submitted && !!errors.checklist}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-8 text-muted hover:text-foreground"
                      onClick={() => removeItem(item.id)}
                      disabled={checklist.length === 1}
                      aria-label={`Remove checklist item ${index + 1}`}
                    >
                      <X />
                    </Button>
                  </li>
                ))}
              </ul>
              {submitted && errors.checklist && (
                <FieldError id={`${id}-checklist-error`}>{errors.checklist}</FieldError>
              )}
              <Button
                type="button"
                variant="link"
                size="link"
                className="mt-1 text-muted"
                onClick={() => addItemAfter(checklist.length - 1)}
              >
                <div className="bg-secondary text-primary dark:text-white flex items-center justify-center rounded-full size-6.5">
                  <Plus />
                </div>
                Add item
              </Button>
            </fieldset>
          </div>

          <SheetFooter className="flex-row justify-end p-6">
            <SheetClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </SheetClose>
            <Button type="submit">{task ? "Save changes" : "Create task"}</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="text-sm text-destructive">
      {children}
    </p>
  );
}
