import { ChevronRight, AlertTriangle } from "lucide-react";
import type { Cleaner, Shift } from "../types";
import { cleanerById } from "../selectors";
import { StatusBadge } from "./StatusBadge";
import { cn } from "@/lib/utils";

interface Props {
  shifts: Shift[];
  cleaners: Cleaner[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function ShiftList({ shifts, cleaners, selectedId, onSelect }: Props) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <div className="hidden grid-cols-[6.5rem_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_8.5rem_1.25rem] gap-3 border-b bg-muted/50 px-4 py-2.5 text-xs font-medium text-muted-foreground md:grid">
        <span>Aika</span>
        <span>Asiakas</span>
        <span>Alue</span>
        <span>Tekijä</span>
        <span>Tila</span>
        <span />
      </div>
      <ul className="divide-y">
        {shifts.map((s) => {
          const cleaner = cleanerById(cleaners, s.assignedCleanerId);
          const selected = s.id === selectedId;
          const uncovered = s.status === "uncovered";
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onSelect(s.id)}
                aria-current={selected ? "true" : undefined}
                aria-label={`Avaa vuoro: ${s.customerName} ${s.start}–${s.end}`}
                className={cn(
                  "relative grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 px-4 py-3 text-left text-sm transition-colors hover:bg-muted/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:grid-cols-[6.5rem_minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_8.5rem_1.25rem] md:items-center",
                  selected && "bg-accent/70 hover:bg-accent/70",
                )}
              >
                {uncovered && <span className="absolute inset-y-0 left-0 w-1 bg-warning" aria-hidden />}
                <span className="font-medium tabular-nums md:order-none">
                  {s.start}–{s.end}
                </span>
                <span className="justify-self-end md:hidden">
                  <StatusBadge status={s.status} />
                </span>
                <span className="min-w-0 truncate font-medium md:font-normal">{s.customerName}</span>
                <span className="min-w-0 truncate text-muted-foreground max-md:col-start-1">{s.area}</span>
                <span className={cn("min-w-0 truncate max-md:col-start-1", !cleaner && "font-medium text-warning")}>
                  {cleaner ? (
                    cleaner.name
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <AlertTriangle className="size-3.5" />
                      Ei tekijää
                    </span>
                  )}
                </span>
                <span className="hidden md:block">
                  <StatusBadge status={s.status} />
                </span>
                <ChevronRight className="hidden size-4 text-muted-foreground md:block" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
