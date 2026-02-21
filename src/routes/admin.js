const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

// Add employee (seller or purchaser)
router.post(
  "/add-employee",
  verifyToken,
  requireRole("admin"),
  adminController.addEmployee,
);

// View all activities
router.get(
  "/activities",
  verifyToken,
  requireRole("admin"),
  adminController.viewActivities,
);

// Generate daily sales and profit report
router.get(
  "/daily-report",
  verifyToken,
  requireRole("admin"),
  adminController.dailyReport,
);

module.exports = router;
