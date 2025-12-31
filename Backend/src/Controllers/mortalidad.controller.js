const { insertarMortalidad } = require("../Model/guardarMortalidad");

async function guardarMortalidad(req, res) {
  try {
    const { registros } = req.body;

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay registros para guardar",
      });
    }

    await insertarMortalidad(registros);

    res.json({ ok: true, msg: "Mortalidad guardada correctamente" });
  } catch (error) {
    console.error("❌ ERROR SQL:", error);
    res.status(500).json({
      ok: false,
      msg: error.message || error,
    });
  }
}

module.exports = { guardarMortalidad };
