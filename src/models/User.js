const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["admin", "seller", "purchaser"],
    required: true,
  },
  name: { type: String },
  status: { type: String, default: "active" },
});

module.exports = mongoose.model("User", userSchema);
