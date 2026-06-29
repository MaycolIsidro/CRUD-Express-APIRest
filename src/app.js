const express = require("express");

const app = express();

app.use(express.json());

// Importar las rutas
const tareaRoutes = require("./routes/tarea.routes");

// Registrar las rutas
app.use("/api/tareas", tareaRoutes);

module.exports = app;