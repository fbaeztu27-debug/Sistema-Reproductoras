const express = require("express");
const router = express.Router();
const {conectar} = require("../Config/conexion");

//Ruta Get para mostrar los datos de las causas de mortalidad
router.get("/causas", async (req, res)=>{
    try{
        const db = await conectar();
        if (!db) return res.json({ok: false, error: "Error conexion BD"});

        const sql =`select m.cod_moti, m.des_moti
        from CATALOGOS.tab_cmor as m
        where m.est_regi = 'A'
        order by m.des_moti`;
        const result = await db.query(sql);
        //console.log("Causas DB Result:", result);

        return res.json({ ok:true, data: result });
    }catch (err){
        console.error("Error cargando causas", err);
        res.json({ok: false, error: err.message})
    }
});

module.exports = router