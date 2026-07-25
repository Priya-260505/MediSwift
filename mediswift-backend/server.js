const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

// ✅ Route imports
const prescriptionRoutes = require("./routes/prescriptionRoutes");
const authRoutes = require("./routes/authRoutes");

// ✅ Load environment variables
dotenv.config();

// ✅ Connect to MongoDB
connectDB();

const app = express();

// ✅ Middlewares
app.use(cors());                // Enable Cross-Origin Resource Sharing
app.use(express.json());        // Parse JSON body

// ✅ Routes
app.use("/api/prescriptions", prescriptionRoutes);
app.use("/api/auth", authRoutes);

// ✅ Root Route for Testing
app.get("/", (req, res) => {
  res.send("🚀 Prescription Management API is Running...");
});

// ✅ Global Error Handling (Optional but good practice)
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ success: false, message: "Server Error", error: err.message });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
