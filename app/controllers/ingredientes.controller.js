// controllers/ingredientes.controller.js

// Simulación de base de datos
const ingredientes = [
    {
        id: 1,
        nombre: "Carne Res",
        costo: 28000,
        cantidad: 1,
        unidad: "kg"
    },
    {
        id: 2,
        nombre: "Huevo",
        costo: 200,
        cantidad: 50,
        unidad: "g"
    },
    {
        id: 3,
        nombre: "Leche",
        costo: 5000,
        cantidad: 1,
        unidad: "litro"
    }
];

// LISTAR
function listar(req, res) {
    res.status(200).json(ingredientes);
}

// AGREGAR
function agregar(req, res) {
    const { nombre, costo, cantidad, unidad } = req.body;

    if (!nombre || !costo || !cantidad || !unidad) {
        return res.status(400).json({
            status: "Error",
            mensaje: "Todos los campos son obligatorios"
        });
    }

    ingredientes.push({
        id: ingredientes.length + 1,
        nombre: nombre.trim(),
        costo: Number(costo),
        cantidad: Number(cantidad),
        unidad: unidad.trim()
    });

    res.status(201).json({
        status: "OK",
        mensaje: "Ingrediente registrado correctamente"
    });
}

// ELIMINAR
function eliminar(req, res) {
    const { id } = req.params;

    const index = ingredientes.findIndex(i => i.id == id);

    if (index === -1) {
        return res.status(404).json({
            status: "Error",
            mensaje: "Ingrediente no encontrado"
        });
    }

    ingredientes.splice(index, 1);

    res.status(200).json({
        status: "OK",
        mensaje: "Ingrediente eliminado"
    });
}

export const methods = {
    listar,
    agregar,
    eliminar
};
