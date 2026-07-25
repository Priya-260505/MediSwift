// Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/App.css";

function Login({ setAuth }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("doctor");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    let isValid = false;

    if (role === "doctor" && username === "doctor123" && password === "doc@123") {
      isValid = true;
    } else if (role === "pharmacist" && username === "pharma123" && password === "pharma@123") {
      isValid = true;
    }

    if (isValid) {
      // 🪙 Create a fake JWT token (in real case, from backend)
      const fakeToken = btoa(JSON.stringify({ username, role }));

      // 💾 Store in localStorage
      localStorage.setItem("token", fakeToken);
      setAuth({ loggedIn: true, role });

      // 🧭 Navigate
      if (role === "doctor") {
        navigate("/doctor-dashboard");
      } else {
        navigate("/pharmacy-dashboard");
      }
    } else {
      alert("❌ Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <h2>Mediswift Login</h2>
      <form onSubmit={handleLogin}>
        <label>Role:</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="doctor">Doctor</option>
          <option value="pharmacist">Pharmacist</option>
        </select>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
