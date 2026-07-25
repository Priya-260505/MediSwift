import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function PrescriptionForm() {
  const [formData, setFormData] = useState({
    patientName: "",
    age: "",
    gender: "",
    mobileNumber: "",
    medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
  });

  const genderOptions = ["Male", "Female", "Other"];
  const medicineOptions = ["Paracetamol", "Amoxicillin", "Cetirizine", "Ibuprofen"];
  const dosageOptions = ["1 Tablet", "2 Tablets", "5 ml", "10 ml", "1 Capsule"];
  const frequencyOptions = ["Once a Day", "Twice a Day", "Every 6 Hours", "Every 8 Hours"];
  const durationOptions = ["3 Days", "5 Days", "7 Days", "10 Days", "As Prescribed"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMedicineChange = (index, e) => {
    const newMeds = [...formData.medicines];
    newMeds[index][e.target.name] = e.target.value;
    setFormData({ ...formData, medicines: newMeds });
  };

  const addMedicine = () => {
    setFormData({
      ...formData,
      medicines: [...formData.medicines, { name: "", dosage: "", frequency: "", duration: "" }],
    });
  };

  const removeMedicine = (index) => {
    const newMeds = formData.medicines.filter((_, i) => i !== index);
    setFormData({ ...formData, medicines: newMeds });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const payload = { ...formData, age: Number(formData.age) };
      await axios.post("http://localhost:5000/api/prescriptions", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("✅ Prescription submitted successfully!");
      setFormData({
        patientName: "",
        age: "",
        gender: "",
        mobileNumber: "",
        medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
      });
    } catch (err) {
      console.error(err);
      alert("❌ Error submitting prescription");
    }
  };

  return (
    <form className="prescription-form" onSubmit={handleSubmit}>
      <h2>📝 New Prescription</h2>

      <input
        type="text"
        name="patientName"
        placeholder="Patient Name"
        value={formData.patientName}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
        required
      />

      <select name="gender" value={formData.gender} onChange={handleChange} required>
        <option value="">Select Gender</option>
        {genderOptions.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <input
        type="tel"
        name="mobileNumber"
        placeholder="Mobile Number"
        value={formData.mobileNumber}
        onChange={handleChange}
        required
      />

      <h3>💊 Medicine Details</h3>

      {formData.medicines.map((med, index) => (
        <div key={index} className="medicine-row">
          <select
            name="name"
            value={med.name}
            onChange={(e) => handleMedicineChange(index, e)}
            required
          >
            <option value="">Select Medicine</option>
            {medicineOptions.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>

          <select
            name="dosage"
            value={med.dosage}
            onChange={(e) => handleMedicineChange(index, e)}
            required
          >
            <option value="">Select Dosage</option>
            {dosageOptions.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <select
            name="frequency"
            value={med.frequency}
            onChange={(e) => handleMedicineChange(index, e)}
            required
          >
            <option value="">Select Frequency</option>
            {frequencyOptions.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>

          <select
            name="duration"
            value={med.duration}
            onChange={(e) => handleMedicineChange(index, e)}
            required
          >
            <option value="">Select Duration</option>
            {durationOptions.map((du) => (
              <option key={du} value={du}>{du}</option>
            ))}
          </select>

          {index > 0 && (
            <button type="button" onClick={() => removeMedicine(index)}>
              ❌
            </button>
          )}
        </div>
      ))}

      <button type="button" onClick={addMedicine}>➕ Add Medicine</button>
      <button type="submit" className="submit-btn">Submit Prescription</button>
    </form>
  );
}

export default PrescriptionForm;
