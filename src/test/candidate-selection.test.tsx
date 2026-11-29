import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DispatcherDashboard } from "@/features/shifts/components/DispatcherDashboard";
import { DEMO_DATE_LABEL, candidates, cleaners, sampleActivity, shifts } from "@/features/shifts/mockData";

function renderDashboard() {
  return render(
    <DispatcherDashboard
      dateLabel={DEMO_DATE_LABEL}
      shifts={[...shifts]}
      cleaners={cleaners}
      candidates={candidates}
      activity={sampleActivity}
    />,
  );
}

// Tilitoimisto Kajo is the first uncovered shift, so it is the one open in the details panel.
const uncoveredRow = () => screen.getByRole("button", { name: "Avaa vuoro: Tilitoimisto Kajo 10:00–12:00" });
const suitableCandidate = () => screen.getByRole("button", { name: /Aino Laine/ });

describe("Candidate selection", () => {
  it("marks the chosen candidate as selected without assigning them to the shift", () => {
    renderDashboard();

    expect(suitableCandidate()).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(suitableCandidate());

    expect(suitableCandidate()).toHaveAttribute("aria-pressed", "true");
    // The shift itself keeps its original assignment and status.
    expect(uncoveredRow().textContent).toContain("Ei tekijää");
    expect(uncoveredRow().textContent).toContain("Puuttuu");
  });

  it("clears the choice when the same candidate is clicked again", () => {
    renderDashboard();

    fireEvent.click(suitableCandidate());
    fireEvent.click(suitableCandidate());

    expect(suitableCandidate()).toHaveAttribute("aria-pressed", "false");
    expect(uncoveredRow().textContent).toContain("Ei tekijää");
  });

  it("does not offer a candidate whose shift overlaps", () => {
    renderDashboard();

    expect(screen.queryByRole("button", { name: /Onni Heikkinen/ })).toBeNull();
  });
});
