let response = require("../services/fact.services");
let fetchfacts = (req, res) => {
  res.json(response());
};

module.exports = fetchfacts;
