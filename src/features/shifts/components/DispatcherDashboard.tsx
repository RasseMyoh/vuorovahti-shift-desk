import { useState } from "react";
import { RotateCcw } from "lucide-react";
import type { ActivityEntry, Candidate, Cleaner, Shift } from "../types";
import { candidatesForShift, summarize } from "../selectors";
import { AppHeader } from "./AppHeader";
import { SummaryCards } from "./SummaryCards";
import { ShiftList } from "./ShiftList";
import { ShiftDetails } from "./ShiftDetails";
import { ActivityLog } from "./ActivityLog";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { reassignShift } from "../workflow";

export interface DispatcherDashboardProps {
  dateLabel: string;
  shifts: Shift[];
  cleaners: Cleaner[];
  candidates: Candidate[];
  activity: ActivityEntry[];
}

export function DispatcherDashboard({ dateLabel, shifts, cleaners, candidates, activity }: DispatcherDashboardProps) {
  const [currentShifts, setCurrentShifts] = useState(shifts);
  // Presentation-only state: which shift is shown. Never mutates shifts.
  const [selectedId, setSelectedId] = useState<string | null>(
    shifts.find((s) => s.status === "uncovered")?.id ?? shifts[0]?.id ?? null,
  );
  const [selectedCleanerId, setSelectedCleanerId] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();
  const selected = currentShifts.find((s) => s.id === selectedId) ?? null;
  const stats = summarize(currentShifts, cleaners);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSelectedCleanerId(null);
    if (isMobile) setSheetOpen(true);
  };

  // Presentation-only: picking a candidate never changes an assignment or a status.
  const handleSelectCandidate = (cleanerId: string) => {
    setSelectedCleanerId((current) => (current === cleanerId ? null : cleanerId));
  };

  const handleConfirmReplacement = (cleanerId: string) => {
    if (!selected) return;

    try {
      // Compute first so a rejected replacement throws here and is caught below.
      const updatedShifts = reassignShift(selected.id, cleanerId, currentShifts, cleaners);
      setCurrentShifts(updatedShifts);

      const cleaner = cleaners.find((item) => item.id === cleanerId);

      setCurrentActivity((current) => [
        {
          id: `reassigned-${selected.id}-${Date.now()}`,
          time: new Date().toLocaleTimeString("fi-FI", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          message: `${selected.customerName} uudelleenjaettu: ${cleaner?.name ?? cleanerId}.`,
        },
        ...current,
      ]);

      setSelectedCleanerId(null);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Uudelleenjako ei onnistunut.");
    }
  };

  const details = selected ? (
    <ShiftDetails
      shift={selected}
      cleaners={cleaners}
      candidates={candidatesForShift(candidates, selected.id)}
      selectedCleanerId={selectedCleanerId}
      onSelectCleaner={handleSelectCandidate}
      onConfirmReplacement={handleConfirmReplacement}
    />
  ) : (
    <p className="text-sm text-muted-foreground">Valitse vuoro listasta.</p>
  );

  const handleReset = () => {
    setCurrentShifts(shifts);
    setSelectedId(shifts.find((Shift) => Shift.status === "uncovered")?.id ?? shifts[0]?.id ?? null);
    setSelectedCleanerId(null);
    setSheetOpen(false);
    setCurrentActivity(activity);
  };

  const [currentActivity, setCurrentActivity] = useState(activity);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader dateLabel={dateLabel} />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:flex sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground md:hidden">{dateLabel}</p>
            <h1 className="text-2xl font-semibold tracking-tight">Päivän vuorot</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {stats.total} vuoroa, joista {stats.uncovered} puuttuu ja {stats.reassigned} uudelleenjaettu. Tarkista
              puuttuvat vuorot ensin.
            </p>
          </div>
          {/* TODO(reset-to-sample-data): wire onClick to restore mockData.ts state. */}
          <Button variant="outline" size="sm" className="justify-self-start" onClick={handleReset}>
            <RotateCcw /> Palauta esimerkkidata
          </Button>
        </div>

        <SummaryCards
          total={stats.total}
          confirmed={stats.confirmed}
          uncovered={stats.uncovered}
          available={stats.available}
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="min-w-0 space-y-6">
            <ShiftList shifts={currentShifts} cleaners={cleaners} selectedId={selectedId} onSelect={handleSelect} />
            <ActivityLog entries={currentActivity} />
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-6 rounded-lg border bg-card p-5">{details}</div>
          </aside>
        </div>
      </main>

      <Sheet open={sheetOpen && isMobile} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" className="max-h-[88vh] overflow-y-auto rounded-t-xl">
          <SheetHeader className="p-0 pb-2 text-left">
            <SheetTitle>Vuoron tiedot</SheetTitle>
            <SheetDescription className="sr-only">Valitun vuoron tiedot ja sijaisehdokkaat</SheetDescription>
          </SheetHeader>
          <div className="px-4 pb-4">{details}</div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
