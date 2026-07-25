import React from "react";
import PrescriptionForm from "../components/PrescriptionForm";

function DoctorDashboard({ onLogout }) {
  return (
    <div className="doctor-dashboard">
      {/* Dashboard Header */}
      <header className="dashboard-header">
        <h2>👨‍⚕️ Doctor Dashboard</h2>
        <button className="btn logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      {/* Prescription Form */}
      <main>
        <PrescriptionForm />
      </main>
    </div>
  );
}

export default DoctorDashboard;
