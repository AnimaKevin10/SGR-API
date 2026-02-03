// controllers/inventario.controller.js
import { pool } from "../database/connection.js";

// =======================
// LISTAR INVENTARIO (TODOS)
// =======================
async function listar(req, res) {
    const [rows] = await pool.query(`
        SELECT
            id_ingrediente,
            nombre,
            stock_actual,
            nivel_minimo,
            unidad_medida
        FROM ingrediente
    `);

    res.status(200).json(rows);
}

// =======================
// ALERTAS (SOLO CRÍTICOS)
// =======================
async function alertas(req, res) {
    const [rows] = await pool.query(`
        SELECT
            id_ingrediente,
            nombre,
            stock_actual,
            nivel_minimo,
            unidad_medida
        FROM ingrediente
        WHERE stock_actual <= nivel_minimo
    `);

    res.status(200).json(rows);
}

export const methods = {
    listar,
    alertas
};
