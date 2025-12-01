// routes/scan.js
import express from "express";
const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.json({ message: "Scan API working" });
});

// FUTURE: Handle uploaded image here
router.post("/upload", (req, res) => {
  res.json({ success: true, msg: "Image received" });
});

export default router;
