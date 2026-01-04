let response = require("../services/status.services");
let serverstatus = (req, res) => {
  res.json(response());
};
module.exports = serverstatus;
