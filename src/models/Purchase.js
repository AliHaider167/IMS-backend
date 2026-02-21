const mongoose = require("mongoose");

const purchaseSchema = new mongoose.Schema({
  purchaserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      productName: String,
      qty: Number,
      price: Number,
    },
  ],
  total: Number,
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Purchase", purchaseSchema);
