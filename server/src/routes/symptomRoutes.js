
const express = require("express");
const validateSymptom = require("../validators/symptomValidator");
const createSymptomService = require("../services/symptomService");

function createSymptomRouter(symptomRepository) {
  const router = express.Router();
  const symptomService = createSymptomService(symptomRepository);

  // POST: Create a symptom
  router.post("/symptoms", (req, res, next) => {
    try {
      const validation = validateSymptom(req.body);

      if (!validation.valid) {
        return res.status(400).json({
          message: "Validation failed",
          errors: validation.errors
        });
      }

      const symptom = symptomService.createSymptom(req.body);

      return res.status(201).json(symptom);
    } catch (error) {
      next(error);
    }
  });

  // GET: Retrieve symptoms for a patient
  router.get("/patients/:patientId/symptoms", (req, res, next) => {
    try {
      const { patientId } = req.params;
      const order = req.query.order || "asc";

      if (!["asc", "desc"].includes(order)) {
        return res.status(400).json({
          message: "Invalid order. Use 'asc' or 'desc'."
        });
      }

      const symptoms = symptomService.getSymptoms(
        patientId,
        order
      );

      return res.status(200).json(symptoms);
    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = createSymptomRouter;
