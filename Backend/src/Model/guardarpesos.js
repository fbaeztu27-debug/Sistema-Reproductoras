const { conectar } = require("../Config/conexion");

async function insertarPesos(registros) {
  const sql = `
INSERT INTO WEB.mov_pesosReproductoras (
  fec_tran, num_lote, cod_gran, cod_galp,
  eda_sema, hem_peso, mac_peso, hem_unif,
  mac_unif, hem_cvari, mac_cvari, log_usua, 
  fec_regi, est_regi
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
        Number(r.eda_sema),
        Number(r.hem_peso),
        Number(r.mac_peso),
        Number(r.hem_unif),
        Number(r.mac_unif),
        0, // hem_cvari
        0, // mac_cvari
        r.log_usua,
        r.fec_tran, // fec_regi
        "A", // est_regi
      ]);
    }
  } finally {
    await conn.close();
  }
}

module.exports = { insertarPesos };
