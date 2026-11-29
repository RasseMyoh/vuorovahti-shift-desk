import type { Shift } from "./types";

export function findTimeConflict(cleanerID: string, targetShift: Shift, allShifts: Shift[]): Shift | undefined {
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

export function findEligibleSubstitutes(targetShift: Shift, cleaners: Cleaner[], allShifts: Shift[]): Cleaner[] {
  const requiredSkillByService: Record<string> = {
    Toimistosiivous: "Toimisto",
    Porraskäytävä: "Porraskäytävä",
    Kotisiivous: "Kotisiivous",
    Muuttosiivous: "Muuttosiivous",
  };
  const requiredSkill = requiredSkillByService[targetShift.serviceType];

  if (!requiredSkill) return [];

  return cleaners.filter((cleaner) => {
    if (!cleaner.availableToday) return false;
    if (!cleaner.skills.includes(requiredSkill)) return false;

    return !findTimeConflict(cleaner.id, targetShift, allShifts);
  });
}

export function reassingShift(
  targetShiftID: string,
  cleanerID: string,
  allShifts: Shift[],
  cleaners: Cleaner[],
): Shift[] {}
