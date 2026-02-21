// Get sales for seller
exports.getSales = async (req, res) => {
  try {
    const sales = await Sale.find({ sellerId: req.user.id });
    res.json({ sales });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch sales", error: err });
  }
};
const Product = require("../models/Product");
const Sale = require("../models/Sale");

// Get all products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products", error: err });
  }
};

// Sale products
exports.saleProducts = async (req, res) => {
  const { cart } = req.body; // cart: [{ productId, qty, price }]
  if (!cart || !Array.isArray(cart) || cart.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }
  let total = 0;
  let profit = 0;
  try {
    for (const item of cart) {
      const product = await Product.findById(item.productId);
      if (!product || product.stock < item.qty) {
        return res.status(400).json({
          message: `Insufficient stock for ${product?.name || "product"}`,
        });
      }
      total += item.price * item.qty;
      profit += (item.price - product.buyingPrice) * item.qty;
      product.stock -= item.qty;
      await product.save();
      // Add productName to cart item
      item.productName = product.name;
    }
    const sale = new Sale({
      products: cart,
      total,
      profit,
    });
    await sale.save();
    res.status(201).json({ message: "Sale completed", sale });
  } catch (err) {
    res.status(500).json({ message: "Sale failed", error: err });
  }
};
