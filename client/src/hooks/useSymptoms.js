
import { useCallback, useEffect, useState } from "react";
import {
  createSymptom,
  getPatientSymptoms
} from "../api/symptomApi";

export default function useSymptoms(patientId, order = "asc") {
  const [symptoms, setSymptoms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Fetch symptoms for the selected patient and sorting order
  const fetchSymptoms = useCallback(async () => {
    if (!patientId.trim()) {
      setSymptoms([]);
      setError("");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await getPatientSymptoms(patientId, order);
      setSymptoms(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load symptoms. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [patientId, order]);

  // Automatically fetch when patient ID or order changes
  useEffect(() => {
    fetchSymptoms();
  }, [fetchSymptoms]);

  // Add a new symptom
  const addSymptom = async (symptomData) => {
    try {
      setSubmitting(true);
      setError("");

      const newSymptom = await createSymptom(symptomData);

      await fetchSymptoms();

      return newSymptom;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Unable to save symptom. Please try again.";

      setError(message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  return {
    symptoms,
    loading,
    error,
    submitting,
    addSymptom,
    refreshSymptoms: fetchSymptoms
  };
}
