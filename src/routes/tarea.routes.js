const express = require("express");

const router = express.Router();

const tareaController = require("../controllers/tarea.controller");

// Obtener todas las tareas
router.get("/", tareaController.obtenerTodas);

// Obtener una tarea por ID
router.get("/:id", tareaController.obtenerPorId);

// Crear una tarea
router.post("/", tareaController.crear);

// Actualizar una tarea
router.put("/:id", tareaController.actualizar);

// Eliminar una tarea
router.delete("/:id", tareaController.eliminar);

module.exports = router;