const express = require("express");
const router = express.Router();
const {guardarVacunas} = require("../Controllers/vacunas.controller");

router.post("/", guardarVacunas);

module.exports = router;