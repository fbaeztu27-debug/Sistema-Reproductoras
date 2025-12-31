const express = require("express");
const router = express.Router();
const { guardarAlimentos } = require("../Controllers/alimentos.controller");

router.post("/", guardarAlimentos);

module.exports = router;
