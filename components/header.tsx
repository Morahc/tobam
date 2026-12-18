"use client";

import { Calendar, Search } from "lucide-react";
import moment from "moment";
import { useBoardView } from "@/context/board-view-context";
import { useTasks } from "@/context/tasks-context";
import { Input } from "./ui/input";
import { SidebarTrigger } from "./ui/sidebar";

export default function Header() {
  const { today } = useTasks();
  const { search, setSearch } = useBoardView();

  return (
    <header className="px-4 md:px-8 py-4 min-h-[94px] flex flex-wrap gap-4 items-center justify-between">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <h1 className="font-bold text-xl">Welcome back 👋</h1>
      </div>
      <div className="flex gap-5.5 items-center dark:text-muted">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted pointer-events-none" />
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks"
            aria-label="Search tasks"
            className="pl-9 rounded-full w-48 sm:w-60"
          />
        </div>
        {today && (
          <div className="flex items-center gap-2 [&_svg]:size-5.5">
            <Calendar />
            <span className="font-semibold text-muted whitespace-nowrap">
              {moment(today).format("D MMM YYYY")}
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
