import type { ShiftStatus } from "../types";
import { cn } from "@/lib/utils";

const labels: Record<ShiftStatus, string> = {
  confirmed: "Vahvistettu",
  uncovered: "Puuttuu",
  reassigned: "Uudelleenjaettu",
};

const styles: Record<ShiftStatus, string> = {
  confirmed: "bg-success-soft text-success",
  uncovered: "bg-warning-soft text-warning",
  reassigned: "bg-info-soft text-info",
};

export function StatusBadge({ status }: { status: ShiftStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        styles[status],
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {labels[status]}
    </span>
  );
}
