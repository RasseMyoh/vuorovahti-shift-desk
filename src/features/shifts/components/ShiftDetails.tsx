import { AlertTriangle, Info, MapPin, Clock, Briefcase, UserRound } from "lucide-react";
import type { Candidate, Cleaner, Shift } from "../types";
import { cleanerById } from "../selectors";
import { StatusBadge } from "./StatusBadge";
import { CandidateList } from "./CandidateList";
import { Button } from "@/components/ui/button";

interface Props {
  shift: Shift;
  cleaners: Cleaner[];
  candidates: Candidate[];
  selectedCleanerId: string | null;
  onSelectCleaner: (cleanerId: string) => void;
  onConfirmReplacement: (cleanerId: string) => void;
}

export function ShiftDetails({ shift, cleaners, candidates, selectedCleanerId, onSelectCleaner, onConfirmReplacement }: Props) {
  const cleaner = cleanerById(cleaners, shift.assignedCleanerId);
  const needsReplacement = shift.status === "uncovered";
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold leading-tight">{shift.customerName}</h2>
          <p className="text-sm text-muted-foreground">{shift.serviceType}</p>
        </div>
        <StatusBadge status={shift.status} />
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <Detail icon={<Clock className="size-4" />} label="Aika" value={`${shift.start}–${shift.end}`} />
        <Detail icon={<MapPin className="size-4" />} label="Alue" value={shift.area} />
        <Detail icon={<Briefcase className="size-4" />} label="Palvelu" value={shift.serviceType} />
        <Detail icon={<UserRound className="size-4" />} label="Tekijä" value={cleaner?.name ?? "Ei tekijää"} />
      </dl>

      {shift.absenceNote && (
        <div className="flex gap-2 rounded-md border bg-muted/40 p-3 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
          <div>
            <div className="font-medium">Poissaolo</div>
            <p className="text-muted-foreground">{shift.absenceNote}</p>
          </div>
        </div>
      )}

      {shift.needsFollowUp && (
        <div className="flex gap-2 rounded-md border border-warning/40 bg-warning-soft p-3 text-sm text-warning">
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          <div>
            <div className="font-medium">Vaatii työnjohtajan selvitystä</div>
            <p>
              Sopivaa sijaista ei ole. Vuoro jää kattamatta, kunnes asia hoidetaan, esim. asiakkaan kanssa sopimalla.
            </p>
          </div>
        </div>
      )}

      <section>
        <h3 className="mb-2 text-sm font-semibold">Sijaisehdokkaat</h3>
        {/* TODO(replacement eligibility): pass candidates from your own eligibility logic. */}
        {needsReplacement ? (
          <CandidateList
            candidates={candidates}
            cleaners={cleaners}
            selectedCleanerId={selectedCleanerId}
            onSelect={onSelectCleaner}
          />
        ) : (
          <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
            Vuorolla on tekijä – sijaista ei tarvita.
          </p>
        )}
      </section>

      <div className="space-y-2 border-t pt-4">
        {selectedCleanerId && (
          <p className="text-xs text-muted-foreground">
            Valittu sijainen:{" "}
            <span className="font-medium text-foreground">{cleanerById(cleaners, selectedCleanerId)?.name}</span>
          </p>
        )}
        {/* TODO(reassignment confirmation): enable and wire this to your confirm handler. */}
        <Button
          className="w-full"
          size="lg"
          disabled={!selectedCleanerId || !needsReplacement}
          onClick={() => {
            if (selectedCleanerId) {
              onConfirmReplacement(selectedCleanerId);
            }
          }}
        >
          Vahvista sijainen
        </Button>
        {/* TODO(absence reporting): wire this to your absence workflow. */}
        <Button className="w-full" variant="outline" disabled title="Ei vielä käytössä">
          Merkitse tekijä poissaolevaksi
        </Button>
        <p className="text-center text-xs text-muted-foreground">Toiminnot eivät ole vielä käytössä tässä demossa.</p>
      </div>
    </div>
  );
}

function Detail({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md bg-muted/40 p-2.5">
      <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        {label}
      </dt>
      <dd className="mt-0.5 truncate font-medium">{value}</dd>
    </div>
  );
}
