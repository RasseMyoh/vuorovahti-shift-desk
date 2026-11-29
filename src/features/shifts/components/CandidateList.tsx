import { Check, CheckCircle2, Clock, XCircle } from "lucide-react";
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
        // Selection is presentation-only: it never touches shift assignments or statuses.
        const selected = ok && selectedCleanerId === c.cleanerId;

        const body = (
          <>
            <span className="flex items-start justify-between gap-3">
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{cleaner?.name}</span>
                <span className="block text-xs text-muted-foreground">{cleaner?.homeArea}</span>
              </span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 text-xs font-medium",
                  ok ? "text-success" : "text-muted-foreground",
                )}
              >
                {ok ? <CheckCircle2 className="size-3.5" /> : <XCircle className="size-3.5" />}
                {ok ? "Sopiva" : "Ei käytettävissä"}
              </span>
            </span>
            <span className="mt-2 flex flex-wrap gap-1.5">
              {c.reasons.map((r) => (
                <span
                  key={r}
                  className="rounded bg-background px-1.5 py-0.5 text-xs text-muted-foreground ring-1 ring-border"
                >
                  {r}
                </span>
              ))}
            </span>
            {c.conflict && (
              <span className="mt-2 flex items-start gap-1.5 rounded bg-warning-soft px-2 py-1.5 text-xs text-warning">
                <Clock className="mt-px size-3.5 shrink-0" />
                <span>
                  Päällekkäinen vuoro klo {c.conflict.start}–{c.conflict.end} ({c.conflict.customerName}). Ei voi
                  määrätä.
                </span>
              </span>
            )}
            {selected && (
              <span className="mt-2 flex items-center gap-1.5 text-xs font-medium text-primary">
                <Check className="size-3.5" />
                Valittu sijainen
              </span>
            )}
          </>
        );

        return (
          <li key={c.cleanerId}>
            {ok ? (
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(c.cleanerId)}
                className={cn(
                  "block w-full rounded-md border p-3 text-left transition-colors",
                  selected
                    ? "border-primary bg-primary/5 ring-2 ring-primary/30"
                    : "border-success/40 bg-success-soft/40 hover:bg-success-soft/70",
                )}
              >
                {body}
              </button>
            ) : (
              <div className="rounded-md border bg-muted/30 p-3" aria-disabled="true">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
