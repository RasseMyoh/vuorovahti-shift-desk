import { cn } from "@/lib/utils";

interface Props {
  total: number;
  confirmed: number;
  uncovered: number;
  available: number;
}

export function SummaryCards({ total, confirmed, uncovered, available }: Props) {
  const items = [
    { label: "Vuoroja yhteensä", value: total, tone: "" },
    { label: "Vahvistettu", value: confirmed, tone: "text-success" },
    { label: "Puuttuu", value: uncovered, tone: "text-warning", highlight: uncovered > 0 },
    { label: "Vapaita siivoojia", value: available, tone: "" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((i) => (
        <div
          key={i.label}
          className={cn("rounded-lg border bg-card p-4", i.highlight && "border-warning/40 bg-warning-soft/40")}
        >
          <div className="text-xs font-medium text-muted-foreground">{i.label}</div>
          <div className={cn("mt-1 text-2xl font-semibold tabular-nums", i.tone)}>{i.value}</div>
        </div>
      ))}
    </div>
  );
}
