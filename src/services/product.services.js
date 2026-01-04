let finalproducts = require("../reprository/product.reprository");
let getallproducts = async () => {
  return await finalproducts.fetchproducts();
};
let createallproducts = async (title, price, image) => {
  return await finalproducts.createallproducts({ title, price, image });
};

module.exports = { getallproducts, createallproducts };
