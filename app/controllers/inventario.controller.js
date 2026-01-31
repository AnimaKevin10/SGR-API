// Simulación de base de datos temporal
const inventario = [
    {
        articulo: "Producto de prueba",
        stock: 5,
        minimo: 3
    }
];

// Listar inventario
async function listar(req, res) {
    res.status(200).json(inventario);
}

// Agregar artículo al inventario
async function agregar(req, res) {
    const { articulo, stock, minimo } = req.body;

    if (!articulo || stock === undefined || minimo === undefined) {
        return res.status(400).json({
            status: "Error",
            mensaje: "Todos los campos son obligatorios"
        });
    }

    inventario.push({
        articulo: articulo.trim(),
        stock: Number(stock),
        minimo: Number(minimo)
    });

    res.status(201).json({
        status: "OK",
        mensaje: "Artículo agregado al inventario"
    });
}

async function alertas(req, res) {
    const criticos = inventario.filter(
        item => item.stock <= item.minimo
    );
    res.status(200).json(criticos);
}

export const methods = {
    listar,
    agregar,
    alertas
};
