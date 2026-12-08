
function createSymptomRepository(db) {
  const insertPatient = db.prepare(`
    INSERT OR IGNORE INTO patients (id)
    VALUES (?)
  `);

  const insertSymptom = db.prepare(`
    INSERT INTO symptoms (patient_id, symptom, severity)
    VALUES (?, ?, ?)
  `);

  const findByPatient = {
    asc: db.prepare(`
      SELECT id, patient_id, symptom, severity, created_at
      FROM symptoms
      WHERE patient_id = ?
      ORDER BY created_at ASC, id ASC
    `),

    desc: db.prepare(`
      SELECT id, patient_id, symptom, severity, created_at
      FROM symptoms
      WHERE patient_id = ?
      ORDER BY created_at DESC, id DESC
    `)
  };

  function create({ patient_id, symptom, severity }) {
    insertPatient.run(patient_id);

    const result = insertSymptom.run(
      patient_id,
      symptom,
      severity
    );

    return db.prepare(`
      SELECT id, patient_id, symptom, severity, created_at
      FROM symptoms
      WHERE id = ?
    `).get(result.lastInsertRowid);
  }

  function findAllByPatient(patientId, order = "asc") {
    return findByPatient[order].all(patientId);
  }

  return {
    create,
    findAllByPatient
  };
}

module.exports = createSymptomRepository;
