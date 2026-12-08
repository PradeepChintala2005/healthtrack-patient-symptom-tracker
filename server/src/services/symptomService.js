
function createSymptomService(symptomRepository) {
  function createSymptom(data) {
    const cleanedData = {
      patient_id: data.patient_id.trim(),
      symptom: data.symptom.trim(),
      severity: data.severity
    };

    return symptomRepository.create(cleanedData);
  }

  function getSymptoms(patientId, order = "asc") {
    return symptomRepository.findAllByPatient(
      patientId,
      order
    );
  }

  return {
    createSymptom,
    getSymptoms
  };
}

module.exports = createSymptomService;
