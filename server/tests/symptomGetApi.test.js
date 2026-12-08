
const request = require("supertest");
const createDatabase = require("../src/db/database");
const initializeDatabase = require("../src/db/init");
const createApp = require("../src/app");

describe("GET /api/patients/:patientId/symptoms", () => {
  let db;
  let app;

  beforeEach(() => {
    db = createDatabase(":memory:");
    initializeDatabase(db);
    app = createApp({ db });
  });

  afterEach(() => {
    db.close();
  });

  async function addSymptom(patientId, symptom, severity) {
    return request(app)
      .post("/api/symptoms")
      .send({
        patient_id: patientId,
        symptom,
        severity
      });
  }

  test("returns symptoms in ascending order by default", async () => {
    await addSymptom("P001", "Headache", 5);
    await addSymptom("P001", "Fever", 7);
    await addSymptom("P001", "Cough", 3);

    const response = await request(app)
      .get("/api/patients/P001/symptoms");

    expect(response.status).toBe(200);
    expect(response.body.map(item => item.symptom)).toEqual([
      "Headache",
      "Fever",
      "Cough"
    ]);
  });

  test("returns symptoms in descending order", async () => {
    await addSymptom("P001", "Headache", 5);
    await addSymptom("P001", "Fever", 7);
    await addSymptom("P001", "Cough", 3);

    const response = await request(app)
      .get("/api/patients/P001/symptoms?order=desc");

    expect(response.status).toBe(200);
    expect(response.body.map(item => item.symptom)).toEqual([
      "Cough",
      "Fever",
      "Headache"
    ]);
  });

  test("returns an empty array for an unknown patient", async () => {
    const response = await request(app)
      .get("/api/patients/UNKNOWN/symptoms");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  test("returns only symptoms belonging to the requested patient", async () => {
    await addSymptom("P001", "Headache", 5);
    await addSymptom("P002", "Fever", 8);

    const response = await request(app)
      .get("/api/patients/P001/symptoms");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].patient_id).toBe("P001");
    expect(response.body[0].symptom).toBe("Headache");
  });

  test("returns 400 for an invalid sorting order", async () => {
    const response = await request(app)
      .get("/api/patients/P001/symptoms?order=random");

    expect(response.status).toBe(400);
  });
});
