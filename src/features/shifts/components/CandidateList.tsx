import { CheckCircle2, Clock, XCircle } from "lucide-react";
import type { Candidate, Cleaner } from "../types";
import { cleanerById } from "../selectors";
import { cn } from "@/lib/utils";

export function CandidateList({
  candidates,
  cleaners,
  selectedCleanerId,
  onSelect,
}: {
  candidates: Candidate[];
  cleaners: Cleaner[];
  selectedCleanerId: string | null;
  onSelect: (cleanerId: string) => void;
}) {
  if (candidates.length === 0) {
    return (
      <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
        Ei sijaisehdokkaita tälle vuorolle.
      </p>
    );
  }
  return (
    <ul className="space-y-2">
      {candidates.map((c) => {
        const cleaner = cleanerById(cleaners, c.cleanerId);
        const ok = c.suitability === "suitable";
        return (
          <li
            key={c.cleanerId}
            className={cn("rounded-md border p-3", ok ? "border-success/40 bg-success-soft/40" : "bg-muted/30")}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{cleaner?.name}</div>
                <div className="text-xs text-muted-foreground">{cleaner?.homeArea}</div>
              </div>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 text-xs font-medium",
                  ok ? "text-success" : "text-muted-foreground",
                )}
              >
                {ok ? <CheckCircle2 className="size-3.5" /> : <XCircle className="size-3.5" />}
                {ok ? "Sopiva" : "Ei käytettävissä"}
              </span>
            </div>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {c.reasons.map((r) => (
                <li
                  key={r}
                  className="rounded bg-background px-1.5 py-0.5 text-xs text-muted-foreground ring-1 ring-border"
                >
                  {r}
                </li>
              ))}
            </ul>
            {c.conflict && (
              <div className="mt-2 flex items-start gap-1.5 rounded bg-warning-soft px-2 py-1.5 text-xs text-warning">
                <Clock className="mt-px size-3.5 shrink-0" />
                <span>
                  Päällekkäinen vuoro klo {c.conflict.start}–{c.conflict.end} ({c.conflict.customerName}). Ei voi
                  määrätä.
                </span>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
