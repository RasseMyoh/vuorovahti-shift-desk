import { createFileRoute } from "@tanstack/react-router";
import { DispatcherDashboard } from "@/features/shifts/components/DispatcherDashboard";
import { DEMO_DATE_LABEL, candidates, cleaners, sampleActivity, shifts } from "@/features/shifts/mockData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Päivän vuorot – Vuorovahti" },
      { name: "description", content: "Vuorovahti: siivousvuorojen työnjohtonäkymä (demo)." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <DispatcherDashboard dateLabel={DEMO_DATE_LABEL} shifts={shifts} cleaners={cleaners} candidates={candidates} activity={sampleActivity} />
  );
}
