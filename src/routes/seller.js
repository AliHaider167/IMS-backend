const express = require("express");
const router = express.Router();
const sellerController = require("../controllers/sellerController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

// Get all products
router.get(
  "/products",
  verifyToken,
  requireRole("seller"),
  sellerController.getProducts,
);

// Sell products
router.post(
  "/sell-product",
  verifyToken,
  requireRole("seller"),
  sellerController.saleProducts,
);

// Get sales for seller
router.get(
  "/sales",
  verifyToken,
  requireRole("seller"),
  sellerController.getSales,
);

module.exports = router;
