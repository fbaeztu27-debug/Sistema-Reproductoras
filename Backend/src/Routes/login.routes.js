const express = require("express");
const router = express.Router();
const path = require("path");
const { conectar } = require("../Config/conexion.js");

// Ruta GET para mostrar el login.html
router.get("/login", (req, res) => {
  const rutaLogin = path.join(__dirname, "../../Frontend/login.html");
  res.sendFile(rutaLogin);
});

// Ruta POST para validar login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // console.log("Datos recibidos:", email, password);

  try {
    const db = await conectar();
    if (!db) return res.json({ ok: false, error: "Error conexión BD" });

    const sql = `
      SELECT 
      log_usua, 
      cla_usua,
      nom_usua,
      ape_pate,
      ape_mate,
      UPPER(RTRIM(ape_pate) + ' ' + RTRIM(ape_mate) + ' ' + RTRIM(nom_usua)) AS nombre_completo
      FROM CATALOGOS.USUARIOS
      WHERE log_usua = ? AND cla_usua = ? AND log_usua IN ('U14GRA','U07GRA','U02GRA','U02INF','U08INF')
      ORDER BY nombre_completo ASC;
        `;

    const result = await db.query(sql, [email, password]);

    // console.log("Resultado SQL:", result);

    if (result.length > 0) {
      const usuario = result[0];
      // console.log("Usuario AUTORIZADO:", usuario.log_usua);
      return res.json({ ok: true, log_usua: usuario.log_usua});
    } else {
      // console.log("Usuario NO válido");
      return res.json({ ok: false });
    }
  } catch (err) {
    console.error("Error en login:", err);
    return res.json({ ok: false, error: err.message });
  }
});

module.exports = router;
