const express = require("express");
const app = express();
const path = require("path");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir frontend estático
const staticPath = path.join(__dirname, "../../Frontend");
// console.log("Sirviendo archivos desde:", staticPath);

app.use(express.static(staticPath));

// Cargar rutas
app.use("/api", require("./Routes/login.routes.js"));
app.use("/api/granjas", require("./Routes/granjas.routes.js"));
app.use("/api/lotes", require("./Routes/lotes.routes.js"));
app.use("/api/linea", require("./Routes/linea.routes.js"));
app.use("/api/causas", require("./Routes/causa.routes.js"));
app.use("/api/edad", require("./Routes/edad.routes.js"));
app.use("/api/capataz", require("./Routes/capataz.routes.js"));
app.use("/api/supervisor", require("./Routes/supervisor.routes.js"));
app.use("/api/partediario", require("./Routes/partemortalidad.js"));
app.use("/api/partehuevos", require("./Routes/partehuevos.js"));
app.use("/api/alimentos", require("./Routes/tipoalimento.routes.js"))
app.use("/api/galpon", require("./Routes/galpon.routes.js"))
app.use("/api/saldo", require("./Routes/saldo.routes.js"));
app.use("/api", require("./Routes/mortalidad.routes.js"));
app.use("/api", require("./Routes/alimentos.routes.js"));
app.use("/api/causasmortalidad", require("./Routes/causas.routes.js"));
app.use("/api", require("./Routes/huevos.routes.js"));
app.use("/api/pesoscorporales", require("./Routes/pesos.routes.js"));
app.use("/api/vacunas", require("./Routes/vacunas.routes.js"));
app.use("/api/observaciones", require("./Routes/observaciones.routes.js"));



// Iniciar servidor
app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
