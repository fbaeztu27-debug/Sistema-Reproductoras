const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");
//Ruta get para mostrar los datos de la edad de mortalidad
router.get("/:num_lote", async (req, res) => {
  const { num_lote } = req.params;
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error de conexion BD" });

    const sql = `select num_lote, fec_aper, fec_cier,
    CEILING(
        CASE 
            WHEN fec_cier IS NULL THEN 
                DATEDIFF(DAY, DATEADD(DAY, -1, fec_aper), GETDATE()) / 7.0
            ELSE
                DATEDIFF(DAY, DATEADD(DAY, -1, fec_aper), fec_cier) / 7.0
        END
    ) AS edad_sem
from REPRODUCTORAS.mov_lote
where est_regi = 'A' and num_lote = ?`;
    const result = await db.query(sql, [num_lote]);
    // console.log("edad DB result:", result);

    return res.json({ ok: true, data: result });
  } catch (err) {
    console.error("Error cargando edad", err);
    res.json({ ok: false, error: err.message });
  }
});

module.exports = router;
