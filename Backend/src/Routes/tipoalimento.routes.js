const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

router.get("/alimentos", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexion BD" });

    const sql = `select cod_alim, des_alim, des_auxi, uni_medi
    from CATALOGOS.tab_alim
    where est_regi = 'A'
    order by des_auxi asc`;
    const result = await db.query(sql);
    // console.log("Alimento DB Result:", result);

    return res.json({ ok: true, data: result });
  } catch (error) {
    console.error("Error cargando alimentos", err);
    res.json({ ok: false, error: err.message });
  }
});

module.exports = router;
