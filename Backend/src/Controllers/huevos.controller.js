const { insertarHuevos } = require("../Model/guardarHuevos");

async function guardarHuevos(req, res) {
  try {
    const { registros } = req.body;

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay registros para guardar",
      });
    }
    await insertarHuevos(registros);

    res.json({ ok: true, msg: "Huevos guardado correctamente" });
  } catch (error) {
    console.error("❌ ERROR SQL:", error);
    res.status(500).json({
      ok: false,
      msg: error.message || error,
    });
  }
}

module.exports = {guardarHuevos};
