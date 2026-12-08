
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SymptomTable from "./SymptomTable";

describe("SymptomTable", () => {
  it("displays loading message", () => {
    render(<SymptomTable symptoms={[]} loading={true} />);

    expect(
      screen.getByText("Loading symptom records...")
    ).toBeInTheDocument();
  });

  it("displays empty state when there are no symptoms", () => {
    render(<SymptomTable symptoms={[]} loading={false} />);

    expect(
      screen.getByText("No symptoms recorded yet")
    ).toBeInTheDocument();
  });

  it("displays symptom records in the table", () => {
    const symptoms = [
      {
        id: 1,
        patient_id: "P001",
        symptom: "Headache",
        severity: 7,
        created_at: "2026-12-08T10:00:00.000Z"
      }
    ];

    render(<SymptomTable symptoms={symptoms} loading={false} />);

    expect(screen.getByText("Headache")).toBeInTheDocument();
    expect(screen.getByText("P001")).toBeInTheDocument();
    expect(screen.getByText("7/10")).toBeInTheDocument();
  });
});
