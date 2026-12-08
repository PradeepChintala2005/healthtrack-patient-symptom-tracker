
import { useState } from "react";
import useSymptoms from "./hooks/useSymptoms";
import SymptomForm from "./components/SymptomForm";
import SymptomTable from "./components/SymptomTable";

export default function App() {
  const [patientId, setPatientId] = useState("P001");
  const [order, setOrder] = useState("asc");

  const {
    symptoms,
    loading,
    error,
    submitting,
    addSymptom
  } = useSymptoms(patientId, order);

  async function handleAddSymptom(data) {
    await addSymptom(data);
  }

  function handleOrderChange(event) {
    setOrder(event.target.value);
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>HealthTrack</h1>
        <p>Patient Symptom Tracking Dashboard</p>
      </header>

      <section className="dashboard">
        <SymptomForm
          patientId={patientId}
          onPatientIdChange={setPatientId}
          onSubmit={handleAddSymptom}
          submitting={submitting}
        />

        <section className="history-section">
          <div className="history-header">
            <h2>Patient Symptom Records</h2>

            <label>
              Sort:
              <select
                value={order}
                onChange={handleOrderChange}
              >
                <option value="asc">Oldest First</option>
                <option value="desc">Newest First</option>
              </select>
            </label>
          </div>

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <SymptomTable
            symptoms={symptoms}
            loading={loading}
          />
        </section>
      </section>
    </main>
  );
}
