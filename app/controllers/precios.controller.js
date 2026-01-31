// Simulación de base de datos temporal de platos
const platos = [
    {
        nombre: "Espaguetis con Albóndigas",
        costoDirecto: 28000,
        costoIndirecto: 6000
    },
    {
        nombre: "Pollo al Horno",
        costoDirecto: 5000,
        costoIndirecto: 2000
    },
    {
        nombre: "Sopa de Mariscos",
        costoDirecto: 16000,
        costoIndirecto: 8000
    },
    {
        nombre: "Arroz con Leche",
        costoDirecto: 3200,
        costoIndirecto: 2000
    }
];

// Margen por defecto (puede cambiarse luego)
let margenGanancia = 20;

// GET /api/precios
async function listar(req, res) {

    const resultado = platos.map(plato => {
        const costoTotal = plato.costoDirecto + plato.costoIndirecto;
        const precioSugerido = Math.round(
            costoTotal * (1 + margenGanancia / 100)
        );

        return {
            nombre: plato.nombre,
            costoDirecto: plato.costoDirecto,
            costoIndirecto: plato.costoIndirecto,
            precioSugerido
        };
    });

    res.status(200).json({
        margen: margenGanancia,
        platos: resultado
    });
}

export const methods = {
    listar,
    agregar
};
// POST /api/precios
async function agregar(req, res) {
    const { nombre, costoDirecto, costoIndirecto } = req.body;

    if (!nombre || costoDirecto === undefined || costoIndirecto === undefined) {
        return res.status(400).json({
            status: "Error",
            mensaje: "Todos los campos son obligatorios"
        });
    }

    platos.push({
        nombre: nombre.trim(),
        costoDirecto: Number(costoDirecto),
        costoIndirecto: Number(costoIndirecto)
    });

    res.status(201).json({
        status: "OK",
        mensaje: "Plato agregado correctamente"
    });
}
