import { CalendarDays } from "lucide-react";

export function AppHeader({ dateLabel }: { dateLabel: string }) {
  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid size-8 shrink-0 place-items-center rounded-md bg-primary text-sm font-bold text-primary-foreground">V</div>
          <span className="truncate text-base font-semibold tracking-tight">Vuorovahti</span>
          <span className="hidden items-center gap-1.5 border-l pl-3 text-sm text-muted-foreground md:flex">
            <CalendarDays className="size-4" /> {dateLabel}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden text-right sm:block">
            <div className="text-sm font-medium leading-tight">Sanna Virtanen</div>
            <div className="text-xs text-muted-foreground">Työnjohtaja</div>
          </div>
          <div className="grid size-9 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">SV</div>
        </div>
      </div>
    </header>
  );
}
