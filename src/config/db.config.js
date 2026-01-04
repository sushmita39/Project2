const mongoose = require("mongoose");
async function connection() {
  try {
    await mongoose.connect(process.env.MONGODBURL);
    console.log("connected");
  } catch (error) {
    console.error("db not connected", error.message);
  }
}
module.exports = connection;
