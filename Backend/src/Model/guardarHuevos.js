const {conectar} = require("../Config/conexion");

async function insertarHuevos(registros) {
    const sql = `
    INSERT INTO WEB.mov_huev (
    fec_tran, num_lote, cod_gran, cod_galp,
    hue_incu, hue_suci, hue_chic, hue_roto, 
    hue_defo, hue_gran, hue_medi, log_usua, 
    fec_regi, est_regi
    )
    VALUES (
    ?, ?, ?, ?,
    ?, ?, ?, ?, 
    ?, ?, ?, ?, 
    ?, 'A'
    )
  `;

  const conn = await conectar();
  if(!conn) throw new Error("No se pudo conectar a la BD");

  try {
    for (const r of registros) {
        await conn.query(sql,[
        r.fec_tran,
        r.num_lote,
        r.cod_gran,
        r.cod_galp,
        r.hue_incu,
        r.hue_suci,
        r.hue_chic,
        r.hue_roto,
        r.hue_defo,
        r.hue_gra,
        r.hue_medi,
        r.log_usua,
        r.fec_tran,   
        ]);
    }
  } finally {
    await conn.close();
  }
    
}

module.exports = {insertarHuevos};