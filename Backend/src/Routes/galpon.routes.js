const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

router.get("/galpon/:cod_gran", async (req, res) => {
  const { cod_gran } = req.params;
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error de conexion BD" });

    const sql = `select ga.tip_gran, ga.cod_gran, ga.cod_galp, g.des_gran
        from CATALOGOS.TAB_GALP as ga
        inner join CATALOGOS.CAT_GRAN as g on ga.cod_gran = g.cod_gran
        where ga.tip_gran = 'R' AND ga.est_regi='A' and g.est_regi = 'A' and g.tip_gran='R' and ga.cod_gran=?
        order by ga.cod_galp asc`;
    const result = await db.query(sql, [cod_gran]);
    // console.log("Galpones DB Result:", result);

    return res.json({ ok: true, data: result });
  } catch (error) {
    console.error("Error cargando galpon", error);
    res.json({ ok: false, error: error.message });
  }
});

module.exports = router;
