
const express = require("express");
const validateSymptom = require("../validators/symptomValidator");
const createSymptomService = require("../services/symptomService");

function createSymptomRouter(symptomRepository) {
  const router = express.Router();
  const symptomService = createSymptomService(symptomRepository);

  router.post("/", (req, res, next) => {
    try {
      // 1. Validate incoming data
      const validation = validateSymptom(req.body);

      if (!validation.valid) {
        return res.status(400).json({
          message: "Validation failed",
          errors: validation.errors
        });
      }

      // 2. Save symptom using service
      const symptom = symptomService.createSymptom(req.body);

      // 3. Return created record
      return res.status(201).json(symptom);

    } catch (error) {
      next(error);
    }
  });

  return router;
}

module.exports = createSymptomRouter;
