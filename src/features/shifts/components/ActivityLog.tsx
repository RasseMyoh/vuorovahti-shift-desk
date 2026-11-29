import type { ActivityEntry } from "../types";

export function ActivityLog({ entries }: { entries: ActivityEntry[] }) {
  return (
    <section className="rounded-lg border bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">Päivän tapahtumat</h2>
        <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">Esimerkkisisältö</span>
      </div>
      {/* TODO(activity-log updates): append entries here when your workflows record changes. */}
      <ol className="space-y-2.5">
        {entries.map((e) => (
          <li key={e.id} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2 text-sm">
            <span className="tabular-nums text-muted-foreground">{e.time}</span>
            <span>{e.message}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
