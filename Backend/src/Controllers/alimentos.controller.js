const {
  actualizarAlimentosEnMortalidad,
} = require("../Model/guardarAlimentos");

async function guardarAlimentos(req, res) {
  try {
    const { registros } = req.body;

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay registros de alimentos para guardar",
      });
    }

    await actualizarAlimentosEnMortalidad(registros);

    res.json({ ok: true, msg: "Alimentos guardados correctamente" });
  } catch (error) {
    console.error("ERROR SQL:", error);
    res.status(500).json({
      ok: false,
      msg: error.message || error,
    });
  }
}

module.exports = { guardarAlimentos };
