
import { useState } from "react";

export default function SymptomForm({
  patientId,
  onPatientIdChange,
  onSubmit,
  submitting
}) {
  const [symptom, setSymptom] = useState("");
  const [severity, setSeverity] = useState("5");
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};

    if (!patientId.trim()) {
      newErrors.patient_id = "Patient ID is required.";
    }

    if (!symptom.trim()) {
      newErrors.symptom = "Please enter a symptom.";
    } else if (symptom.trim().length > 500) {
      newErrors.symptom = "Symptom must not exceed 500 characters.";
    }

    const severityNumber = Number(severity);

    if (
      !Number.isInteger(severityNumber) ||
      severityNumber < 1 ||
      severityNumber > 10
    ) {
      newErrors.severity = "Severity must be between 1 and 10.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!validate()) return;

    try {
      await onSubmit({
        patient_id: patientId.trim(),
        symptom: symptom.trim(),
        severity: Number(severity)
      });

      setSymptom("");
      setSeverity("5");
      setErrors({});
    } catch {
      // Keep entered values if submission fails.
    }
  }

  return (
    <form className="symptom-form" onSubmit={handleSubmit}>
      <h2>Log a Symptom</h2>

      <div className="form-group">
        <label htmlFor="patientId">Patient ID</label>
        <input
          id="patientId"
          value={patientId}
          onChange={(e) => onPatientIdChange(e.target.value)}
          placeholder="Enter patient ID"
        />
        {errors.patient_id && (
          <p className="field-error">{errors.patient_id}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="symptom">Symptom Description</label>
        <textarea
          id="symptom"
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
          placeholder="Describe your symptom..."
          maxLength={500}
          rows={3}
        />
        {errors.symptom && (
          <p className="field-error">{errors.symptom}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="severity">Severity (1–10)</label>
        <input
          id="severity"
          type="number"
          min="1"
          max="10"
          step="1"
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
        />
        {errors.severity && (
          <p className="field-error">{errors.severity}</p>
        )}
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save Symptom"}
      </button>
    </form>
  );
}
