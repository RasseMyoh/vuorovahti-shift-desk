// Domain types for the Vuorovahti dispatcher demo.
// Presentation components depend only on these interfaces, so real logic can replace mockData.ts later.

export type ShiftStatus = "confirmed" | "uncovered" | "reassigned";

export interface Cleaner {
  id: string;
  name: string;
  /** Broad home area only — never a real address. */
  homeArea: string;
  skills: string[];
  /** True when the cleaner is free to take extra work today. */
  availableToday: boolean;
}

export interface Shift {
  id: string;
  /** "HH:MM" local time. */
  start: string;
  end: string;
  customerName: string;
  /** Broad area only, e.g. "Länsi-Helsinki". */
  area: string;
  serviceType: string;
  assignedCleanerId: string | null;
  status: ShiftStatus;
  /** Fictional absence note when the original cleaner reported absent. */
  absenceNote?: string;
  /** Visual flag that the dispatcher must follow up manually. */
  needsFollowUp?: boolean;
}

export type CandidateSuitability = "suitable" | "unavailable";

export interface Candidate {
  cleanerId: string;
  shiftId: string;
  suitability: CandidateSuitability;
  /** Human-readable explanation shown in the details panel. */
  reasons: string[];
  /** Overlapping shift window, when that is why the candidate is unavailable. */
  conflict?: { start: string; end: string; customerName: string };
}

export interface ActivityEntry {
  id: string;
  time: string;
  message: string;
}
