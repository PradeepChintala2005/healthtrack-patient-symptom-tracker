
const request = require("supertest");
const createDatabase = require("../src/db/database");
const initializeDatabase = require("../src/db/init");
const createApp = require("../src/app");

describe("POST /api/symptoms", () => {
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

  test("creates a symptom successfully", async () => {
    const response = await request(app)
      .post("/api/symptoms")
      .send({
        patient_id: "P001",
        symptom: "Headache",
        severity: 7
      });

    expect(response.status).toBe(201);

    expect(response.body).toMatchObject({
      patient_id: "P001",
      symptom: "Headache",
      severity: 7
    });

    expect(response.body.id).toBeDefined();
    expect(response.body.created_at).toBeDefined();

    expect(
      Number.isNaN(Date.parse(response.body.created_at))
    ).toBe(false);
  });

  test("returns 400 for an empty symptom", async () => {
    const response = await request(app)
      .post("/api/symptoms")
      .send({
        patient_id: "P001",
        symptom: " ",
        severity: 7
      });

    expect(response.status).toBe(400);
    expect(response.body.errors.symptom).toBeDefined();
  });

  test("returns 400 for invalid severity", async () => {
    const response = await request(app)
      .post("/api/symptoms")
      .send({
        patient_id: "P001",
        symptom: "Headache",
        severity: 11
      });

    expect(response.status).toBe(400);
    expect(response.body.errors.severity).toBeDefined();
  });

  test("does not accept a client-provided timestamp", async () => {
    const response = await request(app)
      .post("/api/symptoms")
      .send({
        patient_id: "P001",
        symptom: "Fever",
        severity: 8,
        created_at: "2000-01-01T00:00:00.000Z"
      });

    expect(response.status).toBe(201);

    expect(response.body.created_at).not.toBe(
      "2000-01-01T00:00:00.000Z"
    );
  });
});
