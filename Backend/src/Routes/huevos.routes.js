const express = require("express")
const router = express.Router();
const {guardarHuevos} = require("../Controllers/huevos.controller")

router.post("/huevos", guardarHuevos);

module.exports = router;