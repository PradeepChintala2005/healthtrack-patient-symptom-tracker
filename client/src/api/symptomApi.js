
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Create a new symptom
export async function createSymptom(symptomData) {
  const response = await api.post("/symptoms", symptomData);
  return response.data;
}

// Get symptoms for a patient
export async function getPatientSymptoms(patientId, order = "asc") {
  const response = await api.get(
    `/patients/${encodeURIComponent(patientId)}/symptoms`,
    {
      params: { order }
    }
  );

  return response.data;
}
