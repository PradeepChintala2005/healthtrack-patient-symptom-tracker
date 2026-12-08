
const validateSymptom = require("../src/validators/symptomValidator");

describe("Symptom Validator", () => {

  test("accepts valid symptom data", () => {
    const result = validateSymptom({
      patient_id: "P001",
      symptom: "Headache",
      severity: 5
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  test("rejects missing patient ID", () => {
    const result = validateSymptom({
      symptom: "Headache",
      severity: 5
    });

    expect(result.valid).toBe(false);
    expect(result.errors.patient_id).toBeDefined();
  });

  test("rejects empty symptom", () => {
    const result = validateSymptom({
      patient_id: "P001",
      symptom: "",
      severity: 5
    });

    expect(result.valid).toBe(false);
    expect(result.errors.symptom).toBeDefined();
  });

  test("rejects whitespace-only symptom", () => {
    const result = validateSymptom({
      patient_id: "P001",
      symptom: "    ",
      severity: 5
    });

    expect(result.valid).toBe(false);
  });

  test("rejects symptoms longer than 500 characters", () => {
    const result = validateSymptom({
      patient_id: "P001",
      symptom: "a".repeat(501),
      severity: 5
    });

    expect(result.valid).toBe(false);
  });

  test.each([0, 11, 5.5, "abc", "5", null])(
    "rejects invalid severity: %p",
    (severity) => {
      const result = validateSymptom({
        patient_id: "P001",
        symptom: "Headache",
        severity
      });

      expect(result.valid).toBe(false);
      expect(result.errors.severity).toBeDefined();
    }
  );

  test("rejects missing fields", () => {
    const result = validateSymptom({});

    expect(result.valid).toBe(false);
    expect(result.errors.patient_id).toBeDefined();
    expect(result.errors.symptom).toBeDefined();
    expect(result.errors.severity).toBeDefined();
  });

});
