const express = require("express");
const router = express.Router();
const {guardarpesos} = require("../Controllers/pesos.controller")

router.post("/pesoscorporales", guardarpesos)

module.exports = router;