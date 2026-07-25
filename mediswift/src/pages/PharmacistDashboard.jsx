import React, { useEffect, useState } from "react";
import axios from "axios";

function PharmacyDashboard() {
  const [prescriptions, setPrescriptions] = useState([]);

  const fetchPrescriptions = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/prescriptions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPrescriptions(res.data.data);
    } catch (err) {
      console.error("❌ Error fetching prescriptions:", err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/prescriptions/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPrescriptions();
    } catch (err) {
      console.error("❌ Error updating status:", err);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  return (
    <div className="dashboard">
      <h2>💊 Pharmacist Dashboard</h2>
      {prescriptions.length === 0 ? (
        <p>No prescriptions available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Mobile</th>
              <th>Medicines</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p) => (
              <tr key={p._id}>
                <td>{p.patientName}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.mobileNumber}</td>
                <td>
                  {p.medicines.map((m, i) => (
                    <div key={i}>
                      {m.name} ({m.dosage}, {m.frequency}, {m.duration})
                    </div>
                  ))}
                </td>
                <td>{p.status}</td>
                <td>
                  {p.status !== "Dispensed" && (
                    <button onClick={() => updateStatus(p._id, "Dispensed")}>
                      ✅ Mark Dispensed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PharmacyDashboard;
