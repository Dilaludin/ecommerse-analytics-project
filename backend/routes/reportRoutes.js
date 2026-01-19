const express = require("express");
const Sales = require("../models/Sales");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const data = await Sales.find().sort({ transactionDate: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Failed to load reports" });
  }
});

module.exports = router;
