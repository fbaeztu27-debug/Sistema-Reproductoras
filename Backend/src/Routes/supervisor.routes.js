const express = require("express");
const router = express.Router();
const { conectar } = require("../Config/conexion");

// Ruta Get para mostar los datos del supervisor
router.get("/supervisor", async (req, res) => {
  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const sql = `SELECT 
    log_usua, 
    cla_usua,
    CAST(nom_usua AS NVARCHAR(100)) AS nom_usua,
    CAST(ape_pate AS NVARCHAR(100)) AS ape_pate,
    CAST(ape_mate AS NVARCHAR(100)) AS ape_mate,
    UPPER(RTRIM(CAST(ape_pate AS NVARCHAR(100))) + ' ' 
        + RTRIM(CAST(ape_mate AS NVARCHAR(100))) + ' ' 
        + RTRIM(CAST(nom_usua AS NVARCHAR(100)))) AS nombre_completo
FROM CATALOGOS.USUARIOS
WHERE log_usua IN ('U14GRA','U07GRA','U02GRA')
ORDER BY nombre_completo ASC;
`;
    const result = await db.query(sql);
    // console.log("Supervisor DB Result:", result);

    return res.json({ ok: true, data: result });
  } catch (err) {
    console.error("Error cargando Supervisor:", err);
    res.json({ ok: false, error: err.message });
  }
});

module.exports = router;
