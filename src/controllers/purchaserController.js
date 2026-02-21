// Edit product
exports.editProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product updated", product });
  } catch (err) {
    res.status(500).json({ message: "Failed to update product", error: err });
  }
};
// Purchase product
exports.purchaseProduct = async (req, res) => {
  const { productId, quantity } = req.body;
  if (!productId || !quantity) {
    return res.status(400).json({ message: "Missing productId or quantity" });
  }
  try {
    const Product = require("../models/Product");
    const product = await Product.findById(productId);
    if (!product || product.stock < quantity) {
      return res
        .status(400)
        .json({ message: "Insufficient stock or product not found" });
    }
    product.stock -= quantity;
    await product.save();
    const Purchase = require("../models/Purchase");
    const purchase = new Purchase({
      purchaserId: req.user.id,
      products: [
        {
          productId: product._id,
          productName: product.name,
          qty: quantity,
          price: product.sellingPrice,
        },
      ],
      total: product.sellingPrice * quantity,
    });
    await purchase.save();
    res.status(201).json({ message: "Product purchased", purchase });
  } catch (err) {
    res.status(500).json({ message: "Purchase failed", error: err });
  }
};
// Get all purchases for purchaser
exports.getPurchases = async (req, res) => {
  try {
    // Assuming you have a Purchase model and purchaserId is stored
    const Purchase = require("../models/Purchase");
    const purchases = await Purchase.find({ purchaserId: req.user.id });
    res.json({ purchases });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch purchases", error: err });
  }
};
// Get all products for purchaser
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ products });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products", error: err });
  }
};
const Product = require("../models/Product");

exports.addProduct = async (req, res) => {
  const {
    name,
    category,
    description,
    barcode,
    buyingPrice,
    sellingPrice,
    stock,
    image,
  } = req.body;
  if (
    !name ||
    !category ||
    !barcode ||
    !buyingPrice ||
    !sellingPrice ||
    !stock
  ) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  try {
    const product = new Product({
      name,
      category,
      description,
      barcode,
      buyingPrice,
      sellingPrice,
      stock,
      image,
    });
    await product.save();
    res.status(201).json({ message: "Product added", product });
  } catch (err) {
    res.status(500).json({ message: "Failed to add product", error: err });
  }
};
