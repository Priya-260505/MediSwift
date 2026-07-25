import React, { useState } from "react";
import PrescriptionForm from "../components/PrescriptionForm";
import "../components/App.css";

function Home() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container">
      <h1>MediSwift</h1>
      {!showForm && (
        <button className="btn" onClick={() => setShowForm(true)}>
          Add Doctor's Prescription
        </button>
      )}
      {showForm && (
        <div>
          <button className="btn" onClick={() => setShowForm(false)}>
            Close Prescription Form
          </button>
          <PrescriptionForm onClose={() => setShowForm(false)} />
        </div>
      )}
    </div>
  );
}

export default Home;
