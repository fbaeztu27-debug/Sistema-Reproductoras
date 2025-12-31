const { conectar } = require("../Config/conexion");

async function actualizarCausasEnMortalidad(registros) {
  const conn = await conectar();
  if (!conn) throw new Error("No se pudo conectar a la BD");

  try {
    for (const r of registros) {
      const sqlUpdate = `
        UPDATE WEB.mov_diar
        SET hem_caus = ?, mac_caus = ?
        WHERE fec_tran = ? 
          AND num_lote = ? 
          AND cod_gran = ? 
          AND cod_galp = ? 
          AND tip_movi = 2
      `;
      const result = await conn.query(sqlUpdate, [
        r.hem_caus,
        r.mac_caus,
        r.fec_tran,
        r.num_lote,
        r.cod_gran,
        r.cod_galp,
      ]);

      //console.log("total causas: ", registros.lenght);
      
      //console.log("Resultado causas: ",result);

      if (result.count === 0) {
        const sqlInser = `
          INSERT INTO WEB.mov_diar
          (fec_tran, num_lote, cod_gran, cod_galp, hem_caus, mac_caus, tip_movi, log_usua, fec_regi, est_regi)
          VALUES (?, ?, ?, ?, ?, ?, 2, ?, GETDATE(), 'A')
        `;
        await conn.query(sqlInser, [
          r.fec_tran,
          r.num_lote,
          r.cod_gran,
          r.cod_galp,
          r.hem_caus,
          r.mac_caus,
          r.log_usua,
        ]);
      }
    }
  } finally {
    await conn.close();
  }
}

module.exports = { actualizarCausasEnMortalidad };
