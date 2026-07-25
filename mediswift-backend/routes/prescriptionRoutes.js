const express = require("express");
const router = express.Router();
const {
  createPrescription,
  getPrescriptions,
  updatePrescription,
  deletePrescription,
} = require("../controllers/prescriptionController");

router.post("/", createPrescription);
router.get("/", getPrescriptions);
router.put("/:id", updatePrescription);
router.delete("/:id", deletePrescription);

module.exports = router;
