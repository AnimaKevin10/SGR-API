// Simulación de base de datos temporal
const usuarios = [
    {
        cedula: "1",
        nombres: "a",
        apellidos: "a",
        fecha: "2000-01-01",
        password: "1234"
    }
];

// Controladores de autenticación
async function login(req, res) {
    const { cedula, password } = req.body;

    if (!cedula || !password) {
        return res.status(400).json({ status: "Error", mensaje: "Faltan campos obligatorios" });
    }

    const usuarioEncontrado = usuarios.find(
        u => u.cedula.trim() === cedula.trim() && u.password === password
    );

    if (!usuarioEncontrado) {
        return res.status(401).json({ status: "Error", mensaje: "Credenciales inválidas" });
    }

    res.status(200).json({ status: "OK", mensaje: "Inicio de sesión exitoso" });
}

async function registro(req, res) {
    const { nombres, apellidos, cedula, fecha, password } = req.body;

    if (!nombres || !apellidos || !cedula || !fecha || !password) {
        return res.status(400).json({ status: "Error", mensaje: "Todos los campos son obligatorios" });
    }

    const yaExiste = usuarios.find(u => u.cedula.trim() === cedula.trim());
    if (yaExiste) {
        return res.status(400).json({ status: "Error", mensaje: "Ya existe un usuario con esa cédula" });
    }

    usuarios.push({ nombres, apellidos, cedula: cedula.trim(), fecha, password });
    res.status(201).json({ status: "OK", mensaje: "Usuario registrado correctamente" });
}

// Exportar los métodos para usarlos en rutas
export const methods = {
    login,
    registro
};
