"use client";

import * as React from "react";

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
import { useBoardView } from "@/context/board-view-context";
import { useTasks } from "@/context/tasks-context";
import { COLUMNS, groupByColumn } from "@/lib/tasks";
import { Column } from "@/types";
import { ColumnGlyph } from "./column-glyph";
import { Logo } from "./icons/logo";
import ThemeToggle from "./theme-toggle";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { tasks } = useTasks();
  const { focus, setFocus } = useBoardView();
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

  return (
    <Sidebar {...props}>
      <div className="flex flex-col h-full w-full py-4 bg-sidebar">
        <SidebarHeader className="flex gap-x-3 items-center px-5 dark:text-white">
          <div>
            <Logo className="size-4.5 text-primary dark:text-white" aria-label="Tobam" role="img" />
          </div>
          <h1 className="text-2xl font-bold text-primary dark:text-white">Tasks</h1>
        </SidebarHeader>
        <SidebarContent className="gap-0 px-3 pt-4">
          <nav aria-label="Columns">
            <SidebarMenu className="gap-1">
              {entries.map((entry) => (
                <SidebarMenuItem key={entry.id}>
                  <SidebarMenuButton
                    className="h-9 gap-2.5 rounded-lg px-2 text-sm font-semibold whitespace-nowrap text-foreground/65 hover:bg-secondary hover:text-foreground data-[active=true]:bg-primary data-[active=true]:font-semibold data-[active=true]:text-white dark:text-white/60 dark:hover:text-white dark:data-[active=true]:bg-white dark:data-[active=true]:text-primary"
                    isActive={focus === entry.id}
                    aria-current={focus === entry.id ? "page" : undefined}
                    onClick={() => show(entry.id)}
                  >
                    <ColumnGlyph view={entry.id} />
                    <span>{entry.title}</span>
                    {entry.count !== undefined && (
                      <span className="ml-auto text-xs tabular-nums opacity-60">{entry.count}</span>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </nav>
        </SidebarContent>
        <SidebarFooter className="mt-auto px-5">
          <ThemeToggle />
        </SidebarFooter>
      </div>
      <SidebarRail />
    </Sidebar>
  );
}
