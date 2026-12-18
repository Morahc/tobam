"use client";

import * as React from "react";
import { Plus } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { Logo } from "./icons/logo";
import ThemeToggle from "./theme-toggle";
import { useBoardView } from "@/context/board-view-context";
import { useTaskEditor } from "@/context/task-editor-context";
import { useTasks } from "@/context/tasks-context";
import { COLUMNS, groupByColumn } from "@/lib/tasks";
import { Column } from "@/types";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { tasks } = useTasks();
  const { focus, setFocus } = useBoardView();
  const { openNewTask } = useTaskEditor();
  const { setOpenMobile } = useSidebar();

  const byColumn = groupByColumn(tasks ?? []);
  const entries: { id: Column | "all"; title: string; count?: number }[] = [
    { id: "all", title: "All tasks", count: tasks?.length },
    ...COLUMNS.map((column) => ({
      id: column.id,
      title: column.title,
      count: tasks ? byColumn[column.id].length : undefined,
    })),
  ];

  function show(id: Column | "all") {
    setFocus(id);
    setOpenMobile(false);
  }

  function addTask() {
    setOpenMobile(false);
    openNewTask();
  }

  return (
    <Sidebar {...props}>
      {/* One row wrapper, because the mobile sidebar stacks its direct children vertically */}
      <div className="flex h-full w-full flex-row">
        <div className="flex flex-col items-center shrink-0 py-6 w-16 md:w-22.5 text-white bg-primary [&_svg]:size-5.5">
          <Logo />
        </div>
        <div className="flex flex-col py-8 grow min-w-0 bg-sidebar">
          <SidebarHeader className="flex items-center justify-between px-5 md:px-7 dark:text-white">
            <h1 className="text-3xl font-bold text-primary dark:text-white">Tasks</h1>
            <Button
              size={"icon"}
              className="rounded-full size-7 bg-secondary dark:bg-secondary text-primary dark:text-white"
              onClick={addTask}
              aria-label="Add new task"
            >
              <Plus />
            </Button>
          </SidebarHeader>
          <SidebarContent className="gap-0 px-5 md:px-7 pt-4">
            <nav aria-label="Columns" className="border-l px-4 md:px-6">
              <SidebarMenu>
                {entries.map((entry) => (
                  <SidebarMenuItem key={entry.id}>
                    <SidebarMenuButton
                      className="w-fit whitespace-nowrap rounded-full data-[active=true]:bg-secondary dark:text-muted dark:data-[active=true]:text-white"
                      isActive={focus === entry.id}
                      aria-current={focus === entry.id ? "page" : undefined}
                      onClick={() => show(entry.id)}
                    >
                      {entry.title}
                      {entry.count !== undefined && ` (${entry.count})`}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </nav>
          </SidebarContent>
          <SidebarFooter className="mt-auto">
            <ThemeToggle />
          </SidebarFooter>
        </div>
      </div>
      <SidebarRail />
    </Sidebar>
  );
}
