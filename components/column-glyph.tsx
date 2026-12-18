import { LayoutGrid } from "lucide-react";
import { Column } from "@/types";

/**
 * A pip that draws each Column's rule: an empty ring for To do (nothing ticked),
 * half-filled for In progress (some ticked), solid for Completed (all ticked).
 */
export function ColumnGlyph({ view }: { view: Column | "all" }) {
  if (view === "all") return <LayoutGrid aria-hidden />;

  return (
    <svg viewBox="0 0 16 16" aria-hidden className="shrink-0">
      {view === "todo" && (
        <circle cx="8" cy="8" r="5.25" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
      )}
      {view === "inProgress" && (
        <>
          <circle cx="8" cy="8" r="5.25" fill="none" strokeWidth="1.5" className="stroke-ember" />
          <path d="M8 2.75 A5.25 5.25 0 0 0 8 13.25 Z" className="fill-ember" />
        </>
      )}
      {view === "completed" && (
        <circle cx="8" cy="8" r="5.25" strokeWidth="1.5" className="fill-ember stroke-ember" />
      )}
    </svg>
  );
}
