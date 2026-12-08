
CREATE TABLE IF NOT EXISTS patients (
    id TEXT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS symptoms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    patient_id TEXT NOT NULL,

    symptom TEXT NOT NULL
        CHECK(length(trim(symptom)) BETWEEN 1 AND 500),

    severity INTEGER NOT NULL
        CHECK(
            typeof(severity) = 'integer'
            AND severity BETWEEN 1 AND 10
        ),

    created_at TEXT NOT NULL DEFAULT (
        strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
    ),

    FOREIGN KEY (patient_id)
        REFERENCES patients(id)
);

CREATE INDEX IF NOT EXISTS idx_symptoms_patient_created
ON symptoms(patient_id, created_at);
