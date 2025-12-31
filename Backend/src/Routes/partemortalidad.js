const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

router.get("/diariomortalidad", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const { cod_gran, num_lote, fecha } = req.query;

    let sql = `SELECT num_lote, cod_gran, cod_galp, hem_muer, hem_elim, hem_vtas, hem_trsi, hem_trss,
             mac_muer, mac_elim, mac_vtas, mac_trsi, mac_trss, hem_kgrs, mac_kgrs, hem_caus, mac_caus,
             num_line, log_usua, fec_regi, est_regi
      FROM WEB.mov_diar
      WHERE est_regi = 'A'
    `;

    if (cod_gran) sql += ` AND cod_gran = '${cod_gran}'`;
    if (num_lote) sql += ` AND num_lote = '${num_lote}'`;
    if (fecha) sql += ` AND CONVERT(date, fec_regi) = '${fecha}'`;

    sql += " ORDER BY cod_galp ASC";

    const result = await db.query(sql);
    return res.json({ ok: true, data: result });
  } catch (err) {
    console.error("Error cargando Mortalidad:", err);
    res.json({ ok: false, error: err.message });
  }
});

router.put("/diariomortalidad", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false });

    const {
      cod_gran,
      num_lote,
      cod_galp,
      fecha,

      hem_muer,
      hem_elim,
      hem_vtas,
      hem_trsi,
      hem_trss,
      mac_muer,
      mac_elim,
      mac_vtas,
      mac_trsi,
      mac_trss,
      hem_kgrs,
      mac_kgrs,
      hem_caus,
      mac_caus,
    } = req.body;

    const sql = `
      UPDATE WEB.mov_diar
      SET
        hem_muer = ${hem_muer},
        hem_elim = ${hem_elim},
        hem_vtas = ${hem_vtas},
        hem_trsi = ${hem_trsi},
        hem_trss = ${hem_trss},
        mac_muer = ${mac_muer},
        mac_elim = ${mac_elim},
        mac_vtas = ${mac_vtas},
        mac_trsi = ${mac_trsi},
        mac_trss = ${mac_trss},
        hem_kgrs = ${hem_kgrs},
        mac_kgrs = ${mac_kgrs},
        hem_caus = '${hem_caus}',
        mac_caus = '${mac_caus}'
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
