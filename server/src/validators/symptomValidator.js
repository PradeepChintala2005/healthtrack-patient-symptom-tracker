
function validateSymptom(data) {
  const errors = {};

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return {
      valid: false,
      errors: {
        body: "Request body must be a valid object."
      }
    };
  }

  // Validate patient ID
  if (
    typeof data.patient_id !== "string" ||
    !data.patient_id.trim()
  ) {
    errors.patient_id = "Patient ID is required.";
  }

  // Validate symptom description
  if (
    typeof data.symptom !== "string" ||
    !data.symptom.trim()
  ) {
    errors.symptom = "Symptom description is required.";
  } else if (data.symptom.trim().length > 500) {
    errors.symptom = "Symptom must not exceed 500 characters.";
  }

  // Validate severity
  if (
    !Number.isInteger(data.severity) ||
    data.severity < 1 ||
    data.severity > 10
  ) {
    errors.severity = "Severity must be an integer between 1 and 10.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

module.exports = validateSymptom;
