"use client";

import { BoardView } from "@/components/icons/board-view";
import TaskColumn from "@/components/task-column";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useBoardView } from "@/context/board-view-context";
import { useTaskEditor } from "@/context/task-editor-context";
import { useTasks } from "@/context/tasks-context";
import {
  COLUMNS,
  groupByColumn,
  matchesDueFilter,
  matchesSearch,
  sortTasks,
} from "@/lib/tasks";
import { cn } from "@/lib/utils";
import { DueFilter, SortOrder } from "@/types";
import { ChevronDown, Plus } from "lucide-react";

const DUE_FILTERS: { value: DueFilter; label: string }[] = [
  { value: "all", label: "All tasks" },
  { value: "overdue", label: "Overdue" },
  { value: "dueSoon", label: "Due soon" },
];

const SORT_ORDERS: { value: SortOrder; label: string }[] = [
  { value: "dueDate", label: "Due date" },
  { value: "name", label: "Name" },
  { value: "newest", label: "Newest first" },
];

export default function Home() {
  const { tasks, today } = useTasks();
  const { search, dueFilter, setDueFilter, sortOrder, setSortOrder, focus } = useBoardView();
  const { openNewTask } = useTaskEditor();

  const shownColumns = focus === "all" ? COLUMNS : COLUMNS.filter((column) => column.id === focus);
  const narrowed = search.trim() !== "" || dueFilter !== "all";
  const byColumn = groupByColumn(
    sortTasks(
      (tasks ?? []).filter(
        (task) => matchesSearch(task, search) && matchesDueFilter(task, dueFilter, today ?? "")
      ),
      sortOrder
    )
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 justify-between items-center border-b-2 border-secondary py-3">
        <div className="flex gap-3.5 items-center">
          <div className="flex items-center gap-2 font-semibold">
            <BoardView />
            Board View
          </div>
          <Button variant={"link"} size={"link"} className="text-muted" onClick={openNewTask}>
            <div className="bg-secondary text-primary dark:text-white flex items-center justify-center rounded-full size-6.5">
              <Plus />
            </div>
            Add new
          </Button>
        </div>

        <div className="flex gap-x-4 items-center">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant={"link"}
                size={"link"}
                className={cn(
                  "gap-1 text-foreground dark:text-foreground",
                  dueFilter !== "all" && "font-semibold"
                )}
              >
                {dueFilter === "all"
                  ? "Filter"
                  : DUE_FILTERS.find((filter) => filter.value === dueFilter)?.label}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Show</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={dueFilter}
                onValueChange={(value) => setDueFilter(value as DueFilter)}
              >
                {DUE_FILTERS.map((filter) => (
                  <DropdownMenuRadioItem key={filter.value} value={filter.value}>
                    {filter.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant={"link"} size={"link"} className="gap-1 text-muted">
                Sort: {SORT_ORDERS.find((order) => order.value === sortOrder)?.label}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={sortOrder}
                onValueChange={(value) => setSortOrder(value as SortOrder)}
              >
                {SORT_ORDERS.map((order) => (
                  <DropdownMenuRadioItem key={order.value} value={order.value}>
                    {order.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {tasks === null || today === null ? (
        <div className="grid gap-5.5 md:grid-cols-3">
          {COLUMNS.map((column) => (
            <Skeleton key={column.id} className="h-64 rounded-[12px]" />
          ))}
        </div>
      ) : (
        <div className={cn("grid gap-5.5", focus === "all" && "md:grid-cols-3")}>
          {shownColumns.map((column) => (
            <TaskColumn
              key={column.id}
              title={column.title}
              tasks={byColumn[column.id]}
              today={today}
              emptyMessage={narrowed ? "No matching tasks" : "No tasks here"}
              onAddTask={column.id === "todo" ? openNewTask : undefined}
              wide={focus !== "all"}
            />
          ))}
        </div>
      )}
    </div>
  );
}
