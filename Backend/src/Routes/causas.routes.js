const express = require("express");
const router = express.Router();
const { guardarCausasMortalidad } = require("../Controllers/causas.controller");

router.post("/", guardarCausasMortalidad);

module.exports = router;
