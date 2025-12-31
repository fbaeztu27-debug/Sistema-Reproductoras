const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

// Ruta Get para mostar los datos del capataz
router.get("/capataz", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const sql = `SELECT 
    c.cod_trab, 
    c.ind_granja,
    p.ape_mate,
    p.ape_pate,
    p.nom_trab, 
    p.est_regi,
    RTRIM(p.ape_pate) + ' ' + RTRIM(p.ape_mate) + ' ' + RTRIM(p.nom_trab) AS nombre_completo
FROM REPRODUCTORAS.TAB_CAPATAZ AS c
INNER JOIN CATALOGOS.PERSONAL AS p 
    ON c.cod_trab = p.cod_trab
ORDER BY c.ind_granja;`;
    const result = await db.query(sql);
    // console.log("Capataz DB Result:", result);

    return res.json({ ok: true, data: result });
  } catch (err) {
    console.error("Error cargando Capataz:", err);
    res.json({ ok: false, error: err.message });
  }
});

// Ruta PUT para activar / inactivar capataz
router.put("/estado", async (req, res) => {
  const { cod_trab, est_regi } = req.body;

  if (!cod_trab || !est_regi) {
    return res.json({ ok: false, msg: "Datos incompletos" });
  }

  try {
    const db = await conectar();

    const sql = `
      UPDATE REPRODUCTORAS.TAB_CAPATAZ
      SET est_regi = ?
      WHERE cod_trab = ?
    `;

    await db.query(sql, [est_regi, cod_trab]);

    res.json({ ok: true });
  } catch (err) {
    console.error("Error actualizando estado:", err);
    res.json({ ok: false, msg: err.message });
  }
});

module.exports = router;
