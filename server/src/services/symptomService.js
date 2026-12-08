
function createSymptomService(symptomRepository) {
  function createSymptom(data) {
    const cleanedData = {
      patient_id: data.patient_id.trim(),
      symptom: data.symptom.trim(),
      severity: data.severity
    };

    return symptomRepository.create(cleanedData);
  }

  return { createSymptom };
}

module.exports = createSymptomService;
