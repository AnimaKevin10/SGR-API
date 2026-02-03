import { pool } from "../database/connection.js";

// Margen por defecto
let margenGanancia = 20;

// =======================
// LISTAR PLATOS
// =======================
async function listar(req, res) {
    const [rows] = await pool.query(
        `SELECT 
            id_plato,
            nombre,
            costo_directo,
            costo_indirecto
         FROM plato
         WHERE activo = 1`
    );

    const platos = rows.map(plato => {
        const costoTotal = plato.costo_directo + plato.costo_indirecto;
        const precioSugerido = Math.round(
            costoTotal * (1 + margenGanancia / 100)
        );

        return {
            id: plato.id_plato,
            nombre: plato.nombre,
            costoDirecto: plato.costo_directo,
            costoIndirecto: plato.costo_indirecto,
            precioSugerido
        };
    });

    res.status(200).json({
        margen: margenGanancia,
        platos
    });
}

// =======================
// AGREGAR PLATO
// =======================
async function agregar(req, res) {
    const { nombre, costoDirecto, costoIndirecto } = req.body;

    if (!nombre || !costoDirecto || !costoIndirecto) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    try {
        // 👉 generar ID manual
        const [[{ maxId }]] = await pool.query(
            "SELECT MAX(id_plato) AS maxId FROM plato"
        );

        const nuevoId = (maxId || 0) + 1;

        await pool.query(
            `INSERT INTO plato
                 (id_plato, nombre, costo_directo, costo_indirecto, precio, activo)
             VALUES (?, ?, ?, ?, 0, 1)`,
            [
                nuevoId,
                nombre.trim(),
                Number(costoDirecto),
                Number(costoIndirecto)
            ]
        );

        res.status(201).json({
            mensaje: "Plato agregado correctamente"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al registrar el plato"
        });
    }
}

export const methods = {
    listar,
    agregar
};
