const express = require("express");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });
const carRoutes = require("./config/routes/cars");
const db = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/cars", carRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
  db.query("SELECT 1")
    .then(() => {
      console.log("Database connection successful");
    })
    .catch((error) => {
      console.error("Database connection failed:", error.message);
    });
});

// Keep-alive debug
setInterval(() => {
  console.log("Server still alive...");
}, 5000);

app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});
