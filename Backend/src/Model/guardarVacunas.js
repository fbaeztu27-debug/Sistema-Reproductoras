const { conectar } = require("../Config/conexion");

async function actualizarVacunasEnMortalidad(registros) {
  const conn = await conectar();
  if (!conn) throw new Error("No se pudo conectar a la BD");

  try {
    for (const r of registros) {
      const sqlUpdate = `
        UPDATE WEB.mov_diar
        SET mov_vacuna = ?
        WHERE fec_tran = ?
          AND num_lote = ?
          AND cod_gran = ?
          AND tip_movi = 2
      `;

      const result = await conn.query(sqlUpdate, [
        r.mov_vacuna,
        r.fec_tran,
        r.num_lote,
        r.cod_gran,
      ]);

      if (result.count === 0) {
        const sqlInsert = `
          INSERT INTO WEB.mov_diar
          (fec_tran, num_lote, cod_gran,
           mov_vacuna, tip_movi, log_usua, fec_regi, est_regi)
          VALUES (?, ?, ?, ?, 2, ?, GETDATE(), 'A')
        `;

        await conn.query(sqlInsert, [
          r.fec_tran,
          r.num_lote,
          r.cod_gran,
          r.mov_vacuna,
          r.log_usua,
        ]);
      }
    }
  } finally {
    await conn.close();
  }
}

module.exports = { actualizarVacunasEnMortalidad };
