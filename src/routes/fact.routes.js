//express router
let router = require("express").Router();
let fetchfacts = require("../controllers/fact.controlles");
router.get("/fact", fetchfacts);

//export router
module.exports = router;
