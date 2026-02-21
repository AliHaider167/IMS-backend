const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      qty: Number,
      price: Number,
    },
  ],
  total: { type: Number, required: true },
  profit: { type: Number },
  date: { type: Date, default: Date.now },
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("Sale", saleSchema);
