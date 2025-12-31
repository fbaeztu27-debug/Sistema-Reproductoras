const { actualizarCausasEnMortalidad } = require("../Model/guardarCausas");

async function guardarCausasMortalidad(req, res) {
  try {
    const { registros } = req.body;
    // console.log("Registros recibidos en backend:", registros);

    if (!Array.isArray(registros) || registros.length === 0) {
      return res.status(400).json({
        ok: false,
        msg: "No hay registros para guardar",
      });
    }

    await actualizarCausasEnMortalidad(registros);

    res.json({ ok: true, msg: "Causas guardadas correctamente" });
  } catch (error) {
    console.error("❌ ERROR SQL:", error);
    res.status(500).json({
      ok: false,
      msg: error.message || error,
    });
  }
}
module.exports = { guardarCausasMortalidad };
