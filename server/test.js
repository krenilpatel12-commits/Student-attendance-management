require("dotenv").config();
const mongoose = require("mongoose");

console.log("MongoDB URI:", process.env.MONGODB);

mongoose
  .connect(process.env.MONGODB)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("❌ Connection Error:");
    console.error(err);
    process.exit(1);
  });