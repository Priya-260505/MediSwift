import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import PharmacyDashboard from "./components/PharmacyDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import Login from "./pages/Login";
import "./components/App.css";

/* ---------------- PROTECTED ROUTE ---------------- */
function ProtectedRoute({ auth, role, children }) {
  if (!auth.loggedIn) return <Navigate to="/" replace />;
  if (role && auth.role !== role) return <Navigate to="/" replace />;
  return children;
}

/* ---------------- MAIN APP ---------------- */
function App() {
  const [auth, setAuth] = useState({ loggedIn: false, role: "" });

  const handleLogout = () => {
    setAuth({ loggedIn: false, role: "" });
  };

  return (
    <Router>
      <div className="container">
        {/* Header Section (Visible only when logged out) */}
        {!auth.loggedIn && (
          <header className="app-header">
            <h1>MediSwift</h1>
            <nav className="nav">
              <Link to="/">
                <button className="btn">Login</button>
              </Link>
            </nav>
          </header>
        )}

        {/* Routes */}
        <Routes>
          {/* Login Page */}
          <Route path="/" element={<Login setAuth={setAuth} />} />

          {/* Doctor Dashboard */}
          <Route
            path="/doctor-dashboard"
            element={
              <ProtectedRoute auth={auth} role="doctor">
                <DoctorDashboard onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />

          {/* Pharmacist Dashboard */}
          <Route
            path="/pharmacy-dashboard"
            element={
              <ProtectedRoute auth={auth} role="pharmacist">
                <div className="pharmacy-dashboard">
                  <header className="dashboard-header">
                    <h2>💊 Pharmacist Dashboard</h2>
                    <button className="btn logout-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </header>
                  <PharmacyDashboard />
                </div>
              </ProtectedRoute>
            }
          />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
