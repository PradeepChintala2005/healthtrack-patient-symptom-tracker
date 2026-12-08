
export default function SymptomTable({ symptoms, loading }) {
  if (loading) {
    return <p>Loading symptom records...</p>;
  }

  if (!symptoms || symptoms.length === 0) {
    return (
      <div className="empty-state">
        <h3>No symptoms recorded yet</h3>
        <p>Your symptom history will appear here.</p>
      </div>
    );
  }

  return (
    <div className="symptom-table-container">
      <h2>Symptom History</h2>

      <table className="symptom-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient ID</th>
            <th>Symptom</th>
            <th>Severity</th>
            <th>Recorded At</th>
          </tr>
        </thead>

        <tbody>
          {symptoms.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.patient_id}</td>
              <td>{item.symptom}</td>
              <td>
                <span className={`severity severity-${item.severity}`}>
                  {item.severity}/10
                </span>
              </td>
              <td>
                {new Date(item.created_at).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
