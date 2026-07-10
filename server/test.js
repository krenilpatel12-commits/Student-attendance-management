require("dotenv").config();
const mongoose = require("mongoose");

console.log("MongoDB URI:", process.env.MONGODB);

mongoose.connect(process.env.MONGODB, {
  serverSelectionTimeoutMS: 5000,
});

mongoose.connection.on("connected", () => {
  console.log("✅ Connected!");
  process.exit(0);
});

mongoose.connection.on("error", (err) => {
  console.log("❌ Error:");
  console.log(err);
  process.exit(1);
});