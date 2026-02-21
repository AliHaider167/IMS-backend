const User = require("../models/User");
const Activity = require("../models/Activity");
const Sale = require("../models/Sale");

const bcrypt = require("bcryptjs");
exports.addEmployee = async (req, res) => {
  const { username, password, role, name } = req.body;
  if (!username || !password || !role || !name) {
    return res.status(400).json({ message: "Missing fields" });
  }
  if (role !== "seller" && role !== "purchaser") {
    return res.status(400).json({ message: "Invalid employee role" });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword, role, name });
    await user.save();
    res.status(201).json({ message: "Employee added", user });
  } catch (err) {
    res.status(500).json({ message: "Failed to add employee", error: err });
  }
};

exports.viewActivities = async (req, res) => {
  try {
    const activities = await Activity.find().populate(
      "userId",
      "username name role",
    );
    res.json({ activities });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch activities", error: err });
  }
};

exports.dailyReport = async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  try {
    const sales = await Sale.find({ date: { $gte: today, $lt: tomorrow } });
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalProfit = sales.reduce(
      (sum, sale) => sum + (sale.profit || 0),
      0,
    );
    res.json({ totalRevenue, totalProfit, sales });
  } catch (err) {
    res.status(500).json({ message: "Failed to generate report", error: err });
  }
};
