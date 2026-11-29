// FICTIONAL sample data. No real people, customers, addresses or phone numbers.
import type { ActivityEntry, Candidate, Cleaner, Shift } from "./types";

export const DEMO_DATE_LABEL = "Tiistai 24. marraskuuta 2026";

export const cleaners: Cleaner[] = [
  { id: "c1", name: "Aino Laine", homeArea: "Pitäjänmäki", skills: ["Toimisto", "Porraskäytävä"], availableToday: true },
  { id: "c2", name: "Elias Niemi", homeArea: "Länsi-Helsinki", skills: ["Toimisto", "Ikkunat"], availableToday: true },
  { id: "c3", name: "Veera Salmi", homeArea: "Kallio", skills: ["Kotisiivous"], availableToday: false },
  { id: "c4", name: "Onni Heikkinen", homeArea: "Itä-Helsinki", skills: ["Toimisto", "Kotisiivous"], availableToday: true },
  { id: "c5", name: "Lumi Koskinen", homeArea: "Espoo", skills: ["Porraskäytävä"], availableToday: false },
  { id: "c6", name: "Mikael Rantanen", homeArea: "Vantaa", skills: ["Muuttosiivous"], availableToday: false },
];

export const shifts: Shift[] = [
  { id: "s1", start: "07:00", end: "09:00", customerName: "Kuusikko Oy", area: "Pitäjänmäki", serviceType: "Toimistosiivous", assignedCleanerId: "c1", status: "confirmed" },
  { id: "s2", start: "08:00", end: "10:30", customerName: "As Oy Tammirinne", area: "Länsi-Helsinki", serviceType: "Porraskäytävä", assignedCleanerId: "c5", status: "confirmed" },
  {
    id: "s3", start: "10:00", end: "12:00", customerName: "Tilitoimisto Kajo", area: "Länsi-Helsinki", serviceType: "Toimistosiivous",
    assignedCleanerId: null, status: "uncovered",
    absenceNote: "Veera Salmi ilmoitti sairauspoissaolosta klo 6.40 (esimerkki).",
  },
  { id: "s4", start: "10:00", end: "12:00", customerName: "Studio Pihlaja", area: "Kallio", serviceType: "Kotisiivous", assignedCleanerId: "c4", status: "confirmed" },
  {
    id: "s5", start: "11:00", end: "13:00", customerName: "Kahvila Ruusu", area: "Itä-Helsinki", serviceType: "Kotisiivous",
    assignedCleanerId: "c2", status: "reassigned",
    absenceNote: "Mikael Rantanen poissa – vuoro jaettu uudelleen aiemmin aamulla (esimerkki).",
  },
  {
    id: "s6", start: "13:00", end: "16:00", customerName: "Muuttopalvelu Lehto", area: "Vantaa", serviceType: "Muuttosiivous",
    assignedCleanerId: null, status: "uncovered", needsFollowUp: true,
    absenceNote: "Mikael Rantanen poissa koko päivän (esimerkki). Muuttosiivoukseen pätevää sijaista ei löydy.",
  },
  { id: "s7", start: "14:00", end: "16:00", customerName: "Lakitoimisto Vaahtera", area: "Pitäjänmäki", serviceType: "Toimistosiivous", assignedCleanerId: "c1", status: "confirmed" },
  { id: "s8", start: "17:00", end: "19:00", customerName: "Kuntosali Voima", area: "Espoo", serviceType: "Toimistosiivous", assignedCleanerId: "c2", status: "confirmed" },
];

// TODO(replacement eligibility): replace this static list with your own candidate computation.
// TODO(time-conflict validation): compute `conflict` from overlapping shifts instead of hard-coding it.
export const candidates: Candidate[] = [
  { cleanerId: "c1", shiftId: "s3", suitability: "suitable", reasons: ["Vapaa klo 9–14", "Toimistosiivouskokemus", "Lähellä: Pitäjänmäki"] },
  {
    cleanerId: "c4", shiftId: "s3", suitability: "unavailable", reasons: ["Päällekkäinen vuoro"],
    conflict: { start: "10:00", end: "12:00", customerName: "Studio Pihlaja" },
  },
  { cleanerId: "c3", shiftId: "s3", suitability: "unavailable", reasons: ["Ilmoitettu poissaolevaksi tänään"] },
  { cleanerId: "c1", shiftId: "s6", suitability: "unavailable", reasons: ["Ei muuttosiivouspätevyyttä", "Päällekkäinen vuoro klo 14–16"] },
  { cleanerId: "c2", shiftId: "s6", suitability: "unavailable", reasons: ["Ei muuttosiivouspätevyyttä"] },
  { cleanerId: "c4", shiftId: "s6", suitability: "unavailable", reasons: ["Ei muuttosiivouspätevyyttä", "Työaika täynnä"] },
];

export const sampleActivity: ActivityEntry[] = [
  { id: "a1", time: "06:40", message: "Veera Salmi ilmoitti poissaolosta (Tilitoimisto Kajo)." },
  { id: "a2", time: "07:05", message: "Mikael Rantanen ilmoitti poissaolosta koko päiväksi." },
  { id: "a3", time: "07:20", message: "Kahvila Ruusu jaettu uudelleen: Elias Niemi." },
  { id: "a4", time: "07:30", message: "Muuttopalvelu Lehto merkitty jatkoselvitykseen." },
];
