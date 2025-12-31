const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

// Ruta get para mostrar los datos de los lotes independietes
router.get("/lotes/:cod_gran" ,async (req, res) => {
    const {cod_gran} = req.params
    try {
      const db = await conectar();
      if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const sql = `select mv.num_lote, mv.tip_gran, mv.cod_gran, g.des_abre, g.des_gran,
    mv.cod_etap, mv.fec_aper, mv.fec_tran, mv.fec_cier, mv.cod_line
    from REPRODUCTORAS.mov_lote as mv
    inner join CATALOGOS.CAT_GRAN as g on (mv.tip_gran=g.tip_gran) 
    and mv.cod_gran=g.cod_gran
    where mv.est_regi='A' and g.est_regi='A'
    and g.cod_gran = ?
    order by g.des_gran`;
    const result = await db.query(sql,[cod_gran]);
    // console.log("Lote DB Result:", result);

    return res.json({ok: true, data:result});
    } catch (error) {
        console.error("Error cargando lotes", err);
        res,json({ok: false, error: err.message });
    }
  });

  module.exports = router;
