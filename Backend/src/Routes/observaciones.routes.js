const express = require("express");
const router = express.Router();
const {guardarObservaciones} = require("../Controllers/observaciones.controller")

router.post("/", guardarObservaciones);

module.exports = router;