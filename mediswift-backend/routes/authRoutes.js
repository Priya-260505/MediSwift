const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

// For testing — You can disable register in production if needed
router.post("/register", register);
router.post("/login", login);

module.exports = router;
