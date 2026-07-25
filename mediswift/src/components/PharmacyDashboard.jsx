import React, { useEffect, useState } from "react";
import axios from "axios";
import "../components/App.css";

function PharmacyDashboard() {
  const [prescriptions, setPrescriptions] = useState([]);

  // fetch prescriptions
  const fetchPrescriptions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/prescriptions");
      setPrescriptions(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPrescriptions(); // first load

    // auto-refresh every 10 seconds
    const interval = setInterval(() => {
      fetchPrescriptions();
    }, 10000); // 10000 ms = 10 sec

    // cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  const handleDispense = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/prescriptions/${id}`, {
        status: "Dispensed",
      });
      alert("✅ Prescription dispensed!");
      fetchPrescriptions(); // immediate refresh after update
    } catch (err) {
      console.error(err);
      alert("❌ Error updating status!");
    }
  };

  return (
    <div className="pharmacy-dashboard">
      <h2>Pharmacy Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Medicines</th>
            <th>Notes</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map((pres) => (
            <tr key={pres._id}>
              <td>{pres.patientName}</td>
              <td>{pres.age}</td>
              <td>{pres.gender}</td>
              <td>
                {pres.medicines.map((med, i) => (
                  <div key={i}>
                    {med.name} - {med.dosage} - {med.frequency} - {med.duration}
                  </div>
                ))}
              </td>
              <td>{pres.notes}</td>
              <td>{pres.status}</td>
              <td>
                {pres.status === "Pending" && (
                  <button onClick={() => handleDispense(pres._id)}>Dispense</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PharmacyDashboard;
