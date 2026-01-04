const mongoose = require("mongoose");
async function connection() {
  try {
    await mongoose.connect(process.env.MONGODBURL);
    Console.log("DB CONNECTED");
  } catch (error) {
    console.error("db not connected");
  }
}
module.exports = connection;
