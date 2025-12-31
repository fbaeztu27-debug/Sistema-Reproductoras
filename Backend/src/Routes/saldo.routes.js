const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

router.get("/saldo", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexion DB" });

    const { cod_gran, num_lote, fecha } = req.query;

    let sql = `
      SELECT cod_galp,
      SUM(hem_ipbb-hem_muer-hem_elim-hem_vtas+hem_trsi-hem_trss-hem_labo) AS hem_saldo,
      SUM(mac_ipbb-mac_muer-mac_elim-mac_vtas+mac_trsi-mac_trss-mac_labo) AS mac_saldo
      FROM WEB.mov_diar
      WHERE est_regi = 'A'
    `;

    const params = [];

    if (cod_gran) {
      sql += " AND cod_gran = ?";
      params.push(cod_gran);
    }

    if (num_lote) {
      sql += " AND num_lote = ?";
      params.push(num_lote);
    }

    if (fecha) {
      sql += " AND fec_tran <= ?";
      params.push(fecha);
    }

    sql += " GROUP BY cod_galp ORDER BY cod_galp ASC";

    const result = await db.query(sql, params);
    res.json({ ok: true, data: result });
  } catch (err) {
    console.error(err);
    res.json({ ok: false, error: err.message });
  }
});

module.exports = router;