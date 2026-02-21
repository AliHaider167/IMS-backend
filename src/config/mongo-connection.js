const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ✅");
  } catch (err) {
    console.error("Mongo Connection Error:", err);
    throw err;
  }
};

module.exports = async () => {
  await connectDB();
  // Force collection creation
  const models = [
    require("../models/User"),
    require("../models/Product"),
    require("../models/Sale"),
    require("../models/Activity"),
  ];
  for (const model of models) {
    try {
      await model.createCollection();
      console.log(`Collection for ${model.modelName} ensured.`);
    } catch (err) {
      if (err.codeName !== "NamespaceExists") {
        console.error(`Error creating collection for ${model.modelName}:`, err);
      }
    }
  }
};
