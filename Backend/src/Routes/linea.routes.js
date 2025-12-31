const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

//Ruta Get para mostrar los datos de linea
router.get("/linea/:num_lote", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexion BD" });

    const sql = `select l.cod_line,l.des_line
from CATALOGOS.TAB_LINE as l
WHERE est_regi = 'A'`;
    const result = await db.query(sql);
    // console.log("Linea DB Result:", result);

    return res.json({ ok: true, data: result });
  } catch (error) {
    console.error("Error cargando lineas", error);
    res.json({ ok: false, error: error.message });
  }
});

module.exports = router;
