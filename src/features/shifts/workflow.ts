hasTimeConflict(cleanerID, targetShift, allShifts);
findEligibleSubstitutes(targetShift, cleaners, allShifts);
reassignShift(targetShiftId, cleanerId, allShifts);

import type { Shift } from "./types";

export function hasTimeConflict(cleanerID: string, targetShift: Shift, allShifts: Shift[]): Shift | undefined {
  const toMin = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };
  const targetStart = toMin(targetShift.start);
  const targetEnd = toMin(targetShift.end);

  return allShifts.find((shift) => {
    if (shift.id === targetShift.id) return false;
    if (shift.assignedCleanerId !== cleanerID) return false;

    const shiftStart = toMin(shift.start);
    const shiftEnd = toMin(shift.end);

    return targetStart < shiftEnd && shiftStart < targetEnd;
  });
}
