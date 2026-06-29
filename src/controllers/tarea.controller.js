const tareaService = require("../services/tarea.service");

// Obtener todas las tareas
const obtenerTodas = async (req, res) => {
    try {
        const filtros = {
            usuario_asignado: req.query.usuario_asignado,
            estado: req.query.estado,
            prioridad: req.query.prioridad
        };

        const tareas = await tareaService.obtenerTodas(filtros);

        res.status(200).json(tareas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Obtener una tarea por ID
const obtenerPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const tarea = await tareaService.obtenerPorId(id);

        res.status(200).json(tarea);

    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

// Crear una tarea
const crear = async (req, res) => {
    try {
        const nuevaTarea = await tareaService.crear(req.body);

        res.status(201).json(nuevaTarea);

    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Actualizar una tarea
const actualizar = async (req, res) => {
    try {
        const { id } = req.params;

        const tareaActualizada = await tareaService.actualizar(id, req.body);

        res.status(200).json(tareaActualizada);

    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

// Eliminar una tarea
const eliminar = async (req, res) => {
    try {
        const { id } = req.params;

        const resultado = await tareaService.eliminar(id);

        res.status(200).json(resultado);

    } catch (error) {
        res.status(404).json({ mensaje: error.message });
    }
};

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};