import { pool } from "../database/connection.js";

// LISTAR INGREDIENTES
async function listar(req, res) {
    const [rows] = await pool.query(
        "SELECT * FROM ingrediente"
    );
    res.status(200).json(rows);
}
// AGREGAR INGREDIENTE (SUMA SI YA EXISTE)
async function agregar(req, res) {
    const { nombre, costo, cantidad, unidad } = req.body;

    if (!nombre || !costo || !cantidad || !unidad) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    try {
        // 1️⃣ Buscar si el ingrediente ya existe
        const [existente] = await pool.query(
            `SELECT id_ingrediente, stock_actual 
             FROM ingrediente 
             WHERE LOWER(nombre) = LOWER(?)`,
            [nombre]
        );

        // 2️⃣ Si existe → sumar stock
        if (existente.length > 0) {
            const ingrediente = existente[0];
            const nuevoStock = ingrediente.stock_actual + Number(cantidad);

            await pool.query(
                `UPDATE ingrediente 
                 SET stock_actual = ?, costo_unitario = ?, unidad_medida = ?
                 WHERE id_ingrediente = ?`,
                [nuevoStock, costo, unidad, ingrediente.id_ingrediente]
            );

            return res.status(200).json({
                mensaje: "Stock del ingrediente actualizado correctamente"
            });
        }

        // 3️⃣ Si NO existe → crear nuevo
        const [[{ maxId }]] = await pool.query(
            "SELECT MAX(id_ingrediente) AS maxId FROM ingrediente"
        );

        const nuevoId = (maxId || 0) + 1;
        const minimo = 1; // mínimo por defecto

        await pool.query(
            `INSERT INTO ingrediente
             (id_ingrediente, nombre, unidad_medida, costo_unitario, stock_actual, nivel_minimo)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [nuevoId, nombre, unidad, costo, cantidad, minimo]
        );

        res.status(201).json({
            mensaje: "Ingrediente registrado correctamente"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al registrar ingrediente"
        });
    }
}

// ACTUALIZAR STOCK
async function actualizarStock(req, res) {
    const { id } = req.params;
    const { cantidad } = req.body;

    await pool.query(
        "UPDATE ingrediente SET stock_actual = ? WHERE id_ingrediente = ?",
        [cantidad, id]
    );

    res.status(200).json({ mensaje: "Stock actualizado" });
}

// ELIMINAR
async function eliminar(req, res) {
    await pool.query(
        "DELETE FROM ingrediente WHERE id_ingrediente = ?",
        [req.params.id]
    );

    res.status(200).json({ mensaje: "Ingrediente eliminado" });
}

export const methods = {
    listar,
    agregar,
    actualizarStock,
    eliminar
};
