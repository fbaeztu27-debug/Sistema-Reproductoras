const { conectar } = require("../Config/conexion");

async function insertarMortalidad(registros) {
  const sql = `
    INSERT INTO WEB.mov_diar (
      fec_tran, num_lote, cod_gran, cod_galp,
      hem_ipbb, mac_ipbb,
      hem_muer, mac_muer,
      hem_elim, mac_elim,
      hem_vtas, mac_vtas,
      hem_trsi, mac_trsi,
      hem_trss, mac_trss,
      hem_labo, mac_labo,
      mov_codcapatataz, mov_codsupervisor,
      tip_movi, log_usua, fec_regi, est_regi
    )
    VALUES (
      ?, ?, ?, ?,
      0, 0,
      ?, ?,
      ?, ?,
      ?, ?,
      ?, ?,
      ?, ?,
      0, 0,
      ?, ?,
      2, ?, ?, 'A'
    )
  `;

  const conn = await conectar();
  if (!conn) throw new Error("No se pudo conectar a la BD");

  try {
    for (const r of registros) {
      await conn.query(sql, [
        r.fec_tran,
        r.num_lote,
        r.cod_gran,
        r.cod_galp,

        r.hem_muer,
        r.mac_muer,

        r.hem_elim,
        r.mac_elim,

        r.hem_vtas,
        r.mac_vtas,

        r.hem_trsi,
        r.mac_trsi,

        r.hem_trss,
        r.mac_trss,

        r.mov_codcapatataz,
        r.mov_codsupervisor,

        r.log_usua,
        r.fec_tran    
      ]);
    }
  } finally {
    await conn.close();
  }
}

module.exports = { insertarMortalidad };
