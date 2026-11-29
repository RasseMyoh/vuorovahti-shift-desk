// Pure read-only helpers for display. Safe to keep or replace with your own logic.
import type { Candidate, Cleaner, Shift } from "./types";

export function cleanerById(cleaners: Cleaner[], id: string | null) {
  return id ? cleaners.find((c) => c.id === id) : undefined;
}

export function candidatesForShift(all: Candidate[], shiftId: string) {
  return all.filter((c) => c.shiftId === shiftId);
}

export function summarize(shifts: Shift[], cleaners: Cleaner[]) {
  return {
    total: shifts.length,
    confirmed: shifts.filter((s) => s.status === "confirmed").length,
    uncovered: shifts.filter((s) => s.status === "uncovered").length,
    reassigned: shifts.filter((s) => s.status === "reassigned").length,
    available: cleaners.filter((c) => c.availableToday).length,
  };
}
