const mongoose = require("mongoose");
let productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

//model
const productsmodel = mongoose.model("products", productSchema);
module.exports = productsmodel;
