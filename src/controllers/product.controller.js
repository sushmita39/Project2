let productservices = require("../services/product.services");
const getfinalproducts = async (req, res) => {
  let finalproducts = await productservices.getallproducts();
  res.status(200).json(finalproducts);
};

const storeallproducts = async (req, res) => {
  await productservices.createallproducts(req.body);
  res.status(200).json({ msg: "product stored successfully" });
};

module.exports = { getfinalproducts, storeallproducts };
