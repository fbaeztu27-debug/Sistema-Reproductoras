const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

// Ruta Get para mostar los datos de la granja
router.get("/granjas", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const sql = `SELECT g.cod_gran, g.des_gran 
    FROM CATALOGOS.CAT_GRAN AS g 
    WHERE est_regi ='A' and tip_gran ='R'
    ORDER BY g.des_gran`;
    const result = await db.query(sql);
    //console.log("Granja DB Result:", result);

    return res.json({ ok: true, data: result });
  } catch (err) {
    console.error("Error cargando granjas:", err);
    res.json({ ok: false, error: err.message });
  }
});

module.exports = router;
