const { actualizarVacunasEnMortalidad } = require("../Model/guardarVacunas");

async function guardarVacunas(req, res) {
    try {
        const { registros } = req.body;

        if (!Array.isArray(registros) || registros.length === 0) {
            return res.status(400).json({
                ok: false,
                msg: "No hay registros de vacunas para guardar",
            });
        }

        await actualizarVacunasEnMortalidad(registros);

        res.json({ ok: true, msg: "Descripcion guardado" });
    } catch (error) {
        console.error("ERROR SQL:", error);
        res.status(500).json({
            ok: false,
            msg: error.message || error,
        });
    }
}

module.exports = { guardarVacunas };
