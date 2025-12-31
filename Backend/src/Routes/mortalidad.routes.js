const express = require("express");
const router = express.Router();
const { guardarMortalidad } = require("../Controllers/mortalidad.controller");

router.post("/mortalidad", guardarMortalidad);

module.exports = router;