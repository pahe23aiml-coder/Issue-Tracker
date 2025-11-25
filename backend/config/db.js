const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/issue_tracker");
    console.log("MongoDB Connected ✔️");
  } catch (err) {
    console.error("Error connecting DB ❌", err);
  }
}

module.exports = connectDB;
