const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.createUser = async ({ username, password, role, name }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashedPassword, role, name });
  return user.save();
};

exports.findUserByUsername = async (username) => {
  return User.findOne({ username });
};

exports.comparePasswords = async (plain, hash) => {
  return bcrypt.compare(plain, hash);
};
