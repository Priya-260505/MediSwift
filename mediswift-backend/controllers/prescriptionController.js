// controllers/prescriptionController.js
const Prescription = require("../models/Prescription");
const twilio = require("twilio");

// Twilio client
const client = new twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

// ✅ CREATE prescription
exports.createPrescription = async (req, res) => {
  try {
    // 🔸 Debug log
    console.log("📥 Incoming Prescription Data:", req.body);

    const { patientName, age, gender, mobileNumber, medicines } = req.body;

    if (!patientName || !age || !gender || !mobileNumber || !medicines || !medicines.length) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields or medicines array is empty",
      });
    }

    const prescription = new Prescription(req.body);
    await prescription.save();

    res.status(201).json({ success: true, data: prescription });
  } catch (err) {
    console.error("❌ Error in createPrescription:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ GET all prescriptions
exports.getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: prescriptions });
  } catch (err) {
    console.error("❌ Error fetching prescriptions:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ✅ UPDATE prescription
exports.updatePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // 📩 Send SMS when status changes to Dispensed
    if (req.body.status === "Dispensed" && prescription?.mobileNumber) {
      try {
        await client.messages.create({
          body: `Hello ${prescription.patientName}, your prescription has been dispensed ✅.`,
          from: process.env.TWILIO_PHONE,
          to: prescription.mobileNumber
        });
        console.log(`📩 SMS sent to ${prescription.mobileNumber}`);
      } catch (smsError) {
        console.error("❌ SMS sending failed:", smsError.message);
      }
    }

    res.status(200).json({ success: true, data: prescription });
  } catch (err) {
    console.error("❌ Error updating prescription:", err);
    res.status(400).json({ success: false, error: err.message });
  }
};

// (Optional) ✅ DELETE prescription
exports.deletePrescription = async (req, res) => {
  try {
    await Prescription.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Prescription deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting prescription:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};
