//express router
let router = require("express").Router();
let serverstatus = require("../controllers/status.controllers");
router.get("/", serverstatus);

//export router
module.exports = router;
