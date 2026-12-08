
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SymptomForm from "./SymptomForm";

describe("SymptomForm", () => {
  it("shows validation errors when submitted with empty fields", async () => {
    const user = userEvent.setup();
    const mockSubmit = vi.fn();

    render(
      <SymptomForm
        patientId=""
        onPatientIdChange={vi.fn()}
        onSubmit={mockSubmit}
        submitting={false}
      />
    );

    await user.click(
      screen.getByRole("button", { name: /save symptom/i })
    );

    expect(screen.getByText("Patient ID is required.")).toBeInTheDocument();
    expect(screen.getByText("Please enter a symptom.")).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it("submits valid symptom data", async () => {
    const user = userEvent.setup();
    const mockSubmit = vi.fn().mockResolvedValue({ id: 1 });

    render(
      <SymptomForm
        patientId="P001"
        onPatientIdChange={vi.fn()}
        onSubmit={mockSubmit}
        submitting={false}
      />
    );

    await user.type(
      screen.getByLabelText(/symptom description/i),
      "Headache"
    );

    await user.click(
      screen.getByRole("button", { name: /save symptom/i })
    );

    expect(mockSubmit).toHaveBeenCalledWith({
      patient_id: "P001",
      symptom: "Headache",
      severity: 5
    });
  });
});
