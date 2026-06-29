const tareaRepository = require("../repositories/tarea.repository");

// Obtener todas las tareas
const obtenerTodas = async (filtros) => {
    return await tareaRepository.obtenerTodas(filtros);
};

// Obtener una tarea por ID
const obtenerPorId = async (id) => {

    const tarea = await tareaRepository.obtenerPorId(id);

    if (!tarea) {
        throw new Error("La tarea no existe.");
    }

    return tarea;
};

// Crear una tarea
const crear = async (tarea) => {

    const { titulo, prioridad, usuario_asignado } = tarea;

    if (!titulo || !prioridad || !usuario_asignado) {
        throw new Error("Los campos título, prioridad y usuario asignado son obligatorios.");
    }

    const id = await tareaRepository.crear(tarea);

    return await tareaRepository.obtenerPorId(id);
};

// Actualizar una tarea
const actualizar = async (id, tarea) => {

    const existe = await tareaRepository.obtenerPorId(id);

    if (!existe) {
        throw new Error("La tarea no existe.");
    }

    await tareaRepository.actualizar(id, tarea);

    return await tareaRepository.obtenerPorId(id);
};

// Eliminar una tarea
const eliminar = async (id) => {

    const existe = await tareaRepository.obtenerPorId(id);

    if (!existe) {
        throw new Error("La tarea no existe.");
    }

    await tareaRepository.eliminar(id);

    return {
        mensaje: "Tarea eliminada correctamente."
    };
};

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};