const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all cars
router.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM cars ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("GET /cars failed:", error.message);
    res.status(500).json({
      error: "Failed to fetch cars",
      details: error.message,
    });
  }
});

// ADD car
router.post("/", async (req, res) => {
  try {
    const {
      title, brand, model, year, price,
      mileage, fuel_type, transmission,
      description, location
    } = req.body;

    const result = await db.query(
      `INSERT INTO cars 
      (title, brand, model, year, price, mileage, fuel_type, transmission, description, location)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *`,
      [title, brand, model, year, price, mileage, fuel_type, transmission, description, location]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error("POST /cars failed:", error.message);
    res.status(500).json({
      error: "Failed to add car",
      details: error.message,
    });
  }
});

module.exports = router;
