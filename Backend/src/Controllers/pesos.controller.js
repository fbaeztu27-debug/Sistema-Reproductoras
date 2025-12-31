const { insertarPesos } = require("../Model/guardarpesos");

async function guardarpesos(req, res) {
  try {
    const { registros } = req.body; // <- aquí extraemos el array
    if (!Array.isArray(registros) || registros.length === 0) {
      return res
        .status(400)
        .json({ ok: false, msg: "No hay registros para guardar" });
    }

    // Validar y convertir valores para ODBC
    const registrosValidos = registros.map((r) => ({
      fec_tran: r.fec_tran || new Date(),
      num_lote: Number(r.num_lote) || 0,
      cod_gran: r.cod_gran || "",
      cod_galp: r.cod_galp || "",
      eda_sema: Number(r.eda_sema) || 0,
      hem_peso: Number(r.hem_peso) || 0,
      mac_peso: Number(r.mac_peso) || 0,
      hem_unif: Number(r.hem_unif) || 0,
      mac_unif: Number(r.mac_unif) || 0,
      log_usua: r.log_usua || "sistema",
    }));

    await insertarPesos(registrosValidos);

    res.json({ ok: true, msg: "Pesos guardados correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, msg: error.message });
  }
}

module.exports = { guardarpesos };
