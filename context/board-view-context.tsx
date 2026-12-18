"use client";

import { loadSortOrder, saveSortOrder } from "@/lib/storage";
import { Column, DueFilter, SortOrder } from "@/types";
import React, { useEffect, useState, createContext, useContext } from "react";

type BoardViewContextProviderProps = {
  children: React.ReactNode;
};

type BoardViewContextType = {
  search: string;
  setSearch: (search: string) => void;
  dueFilter: DueFilter;
  setDueFilter: (filter: DueFilter) => void;
  sortOrder: SortOrder;
  setSortOrder: (order: SortOrder) => void;
  /** The one Column on show, or "all" for the whole Board */
  focus: Column | "all";
  setFocus: (focus: Column | "all") => void;
  /** Kept here rather than in each card, so a checklist stays open when its Task changes Column */
  isExpanded: (taskId: string) => boolean;
  toggleExpanded: (taskId: string) => void;
};

const BoardViewContext = createContext<BoardViewContextType | null>(null);

export default function BoardViewContextProvider({ children }: BoardViewContextProviderProps) {
  const [search, setSearch] = useState("");
  const [dueFilter, setDueFilter] = useState<DueFilter>("all");
  const [sortOrder, setSortOrderState] = useState<SortOrder>("dueDate");
  const [focus, setFocus] = useState<Column | "all">("all");
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => {
    const saved = loadSortOrder();
    if (saved) setSortOrderState(saved);
  }, []);

  function setSortOrder(order: SortOrder) {
    setSortOrderState(order);
    saveSortOrder(order);
  }

  function toggleExpanded(taskId: string) {
    setExpanded((expanded) => {
      const next = new Set(expanded);
      if (!next.delete(taskId)) next.add(taskId);
      return next;
    });
  }

  return (
    <BoardViewContext.Provider
      value={{
        search,
        setSearch,
        dueFilter,
        setDueFilter,
        sortOrder,
        setSortOrder,
        focus,
        setFocus,
        isExpanded: (taskId) => expanded.has(taskId),
        toggleExpanded,
      }}
    >
      {children}
    </BoardViewContext.Provider>
  );
}

export function useBoardView() {
  const context = useContext(BoardViewContext);

  if (context === null) {
    throw new Error("useBoardView must be used within a BoardViewContextProvider");
  }

  return context;
}
