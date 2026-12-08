
const express = require("express");
const cors = require("cors");

const createSymptomRepository = require("./repositories/symptomRepository");
const createSymptomRouter = require("./routes/symptomRoutes");
const errorHandler = require("./middleware/errorHandler");

function createApp({ db }) {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Repository
  const symptomRepository = createSymptomRepository(db);

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({
      status: "OK",
      message: "HealthTrack API is running"
    });
  });

  // Symptom routes
  app.use(
    "/api/symptoms",
    createSymptomRouter(symptomRepository)
  );

  // Centralized error handler (must be last)
  app.use(errorHandler);

  return app;
}

module.exports = createApp;
