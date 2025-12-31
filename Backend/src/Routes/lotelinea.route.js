const express = require("express");
const router = express.Router();
const {conectar} = require("../Config/conexion")

//Ruta get para mostrar los datos de las linea por lote registrado
router.get("/linea/:num_lote", async (req, res) => {
    const {num_lote} = req.params
    try {
        const db = await conectar();
        if (!db) return res.json({ok: false, error: "Error de conexion BD"});

        const sql = `select mv.num_lote, mv.cod_line, l.des_line
        from REPRODUCTORAS.mov_lote as mv
        inner join CATALOGOS.TAB_LINE as l on mv.cod_line = l.cod_line
        where mv.est_regi = 'A' and l.est_regi='A' and nume_lote = ?
        order by mv.num_lote asc`
        const result = await db.query(sql,[num_lote]);
        // console.log("Linea DB result", result);

        return res.json({ok: true, data:result});
    } catch (error) {
        console.error("Error cargando lineas", err);
        res.json({ok: false, error: err.message});
    }
});

module.exports = router;