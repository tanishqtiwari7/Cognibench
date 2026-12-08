const mongoose = require("mongoose");

async function connectDB(url) {
  if (!url) throw new Error("MongoDB connection URL is required");
  try {
    await mongoose.connect(url);
    return mongoose;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

module.exports = { connectDB };
