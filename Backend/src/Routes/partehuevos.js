const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

router.get("/diariohuevos", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const { cod_gran, num_lote, fecha } = req.query;

    // No traer nada si no hay filtros
    if (!cod_gran && !num_lote && !fecha) {
      return res.json({ ok: true, data: [] });
    }

    let sql = `
      SELECT num_lote, cod_gran, cod_galp, hue_incu, hue_suci, hue_chic, hue_roto, hue_defo, hue_gran, hue_medi, log_usua, fec_regi
      FROM WEB.mov_huev
      WHERE est_regi = 'A'
    `;

    if (cod_gran) sql += ` AND cod_gran = '${cod_gran}'`;
    if (num_lote) sql += ` AND num_lote = '${num_lote}'`;
    if (fecha) sql += ` AND CONVERT(date, fec_regi) = '${fecha}'`;

    sql += " ORDER BY cod_galp ASC";

    const result = await db.query(sql);
    return res.json({ ok: true, data: result });
  } catch (err) {
    console.error("Error cargando Huevos:", err);
    res.json({ ok: false, error: err.message });
  }
});

router.put("/diariohuevos", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false });

    const {
      cod_gran,
      num_lote,
      cod_galp,
      fecha,

      hue_incu,
      hue_suci,
      hue_chic,
      hue_roto,
      hue_defo,
      hue_gran,
      hue_medi,
    } = req.body;

    const sql = `
      UPDATE WEB.mov_huev
      SET
        hue_incu = ${hue_incu},
        hue_suci = ${hue_suci},
        hue_chic = ${hue_chic},
        hue_roto = ${hue_roto},
        hue_defo = ${hue_defo},
        hue_gran = ${hue_gran},
        hue_medi = ${hue_medi}
      WHERE cod_gran = '${cod_gran}'
        AND num_lote = '${num_lote}'
        AND cod_galp = '${cod_galp}'
        AND CONVERT(date, fec_regi) = '${fecha}'
    `;

    await db.query(sql);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.json({ ok: false, error: err.message });
  }
});

module.exports = router;
