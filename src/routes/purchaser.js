const express = require("express");
const router = express.Router();
const purchaserController = require("../controllers/purchaserController");
const { verifyToken, requireRole } = require("../middleware/authMiddleware");

// Edit product
router.put(
  "/products/:id",
  verifyToken,
  requireRole("purchaser"),
  purchaserController.editProduct,
);

// Purchase product
router.post(
  "/purchase-product",
  verifyToken,
  requireRole("purchaser"),
  purchaserController.purchaseProduct,
);

// Get all purchases for purchaser
router.get(
  "/purchases",
  verifyToken,
  requireRole("purchaser"),
  purchaserController.getPurchases,
);

// Add product
router.post(
  "/add-product",
  verifyToken,
  requireRole("purchaser"),
  purchaserController.addProduct,
);

// Get all products for purchaser
router.get(
  "/products",
  verifyToken,
  requireRole("purchaser"),
  purchaserController.getProducts,
);

module.exports = router;
