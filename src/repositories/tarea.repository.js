const pool = require("../config/database");

// Obtener todas las tareas
const obtenerTodas = async (filtros = {}) => {

    let sql = "SELECT * FROM tareas WHERE 1=1";

    const params = [];

    if (filtros.usuario_asignado) {
        sql += " AND usuario_asignado = ?";
        params.push(filtros.usuario_asignado);
    }

    if (filtros.estado) {
        sql += " AND estado = ?";
        params.push(filtros.estado);
    }

    if (filtros.prioridad) {
        sql += " AND prioridad = ?";
        params.push(filtros.prioridad);
    }

    const [rows] = await pool.query(sql, params);

    return rows;
};

// Obtener una tarea por ID
const obtenerPorId = async (id) => {
    const [rows] = await pool.query(
        "SELECT * FROM tareas WHERE id = ?",
        [id]
    );

    return rows[0];
};

// Crear una tarea
const crear = async (tarea) => {

    const { titulo, descripcion, prioridad, estado, usuario_asignado } = tarea;

    const [result] = await pool.query(
        `INSERT INTO tareas
        (titulo, descripcion, prioridad, estado, usuario_asignado)
        VALUES (?, ?, ?, ?, ?)`,
        [titulo, descripcion, prioridad, estado, usuario_asignado]
    );

    return result.insertId;
};

// Actualizar una tarea
const actualizar = async (id, tarea) => {

    const { titulo, descripcion, prioridad, estado, usuario_asignado } = tarea;

    const [result] = await pool.query(
        `UPDATE tareas
        SET titulo = ?,
            descripcion = ?,
            prioridad = ?,
            estado = ?,
            usuario_asignado = ?
        WHERE id = ?`,
        [titulo, descripcion, prioridad, estado, usuario_asignado, id]
    );

    return result.affectedRows;
};

// Eliminar una tarea
const eliminar = async (id) => {

    const [result] = await pool.query(
        "DELETE FROM tareas WHERE id = ?",
        [id]
    );

    return result.affectedRows;
};

module.exports = {
    obtenerTodas,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};