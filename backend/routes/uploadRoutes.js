const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const Sales = require("../models/Sales");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const results = [];
  let skippedRows = 0;

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => {
      try {
        /* ===== DATE ===== */
        if (!data.Date) {
          skippedRows++;
          return;
        }

        const [day, month, year] = data.Date.split("-");
        const fullYear = year?.length === 2 ? `20${year}` : year;
        const parsedDate = new Date(`${fullYear}-${month}-${day}`);

        if (isNaN(parsedDate)) {
          skippedRows++;
          return;
        }

        /* ===== NUMBERS (REMOVE COMMAS / CURRENCY) ===== */
        const quantity = Number(String(data.quantity).replace(/[^0-9.]/g, ""));
        const unitPrice = Number(String(data.unitPrice).replace(/[^0-9.]/g, ""));
        const totalAmount =
          Number(String(data.totalAmount).replace(/[^0-9.]/g, "")) ||
          quantity * unitPrice;

        if (
          isNaN(quantity) ||
          isNaN(unitPrice) ||
          isNaN(totalAmount)
        ) {
          skippedRows++;
          return;
        }

        results.push({
          orderId: data.orderId || undefined,
          productId: data.productId || undefined,
          productName: data.productName || "Unknown",
          category: data.category || "Other",
          paymentMethod: data.paymentMethod || "Unknown",
          quantity,
          unitPrice,
          totalAmount,
          customerId: data.customerId || "guest",
          transactionDate: parsedDate
        });
      } catch (err) {
        skippedRows++;
      }
    })
    .on("end", async () => {
      try {
        fs.unlinkSync(req.file.path);

        if (results.length === 0) {
          return res.status(400).json({
            message: "CSV contained no valid rows",
            skippedRows
          });
        }

        await Sales.insertMany(results, {
          ordered: false // allows partial inserts
        });

        res.status(200).json({
          message: "CSV uploaded successfully",
          inserted: results.length,
          skipped: skippedRows,
          refreshAnalytics: true
        });
      } catch (err) {
        console.error("DB Insert Error:", err.message);
        res.status(500).json({
          message: "Database insert failed",
          error: err.message
        });
      }
    })
    .on("error", (err) => {
      console.error("CSV Stream Error:", err);
      res.status(500).json({
        message: "CSV processing failed"
      });
    });
});

module.exports = router;
