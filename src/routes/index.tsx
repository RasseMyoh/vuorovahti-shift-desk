import { createFileRoute } from "@tanstack/react-router";
import { DispatcherDashboard } from "@/features/shifts/components/DispatcherDashboard";
import { DEMO_DATE_LABEL, candidates, cleaners, sampleActivity, shifts } from "@/features/shifts/mockData";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Päivän vuorot – Vuorovahti" },
      { name: "description", content: "Vuorovahti: siivousvuorojen työnjohtonäkymä (demo)." },
      { property: "og:title", content: "Päivän vuorot – Vuorovahti" },
      { property: "og:description", content: "Vuorovahti: siivousvuorojen työnjohtonäkymä (demo)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <DispatcherDashboard dateLabel={DEMO_DATE_LABEL} shifts={shifts} cleaners={cleaners} candidates={candidates} activity={sampleActivity} />
  );
}
