import { pool } from "../database/connection.js";

// LOGIN
async function login(req, res) {
    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            status: "Error",
            mensaje: "Faltan campos obligatorios"
        });
    }
    try {
        const [rows] = await pool.query(
            `SELECT * FROM auth_usuario
             WHERE usuario = ? AND password = ? AND activo = 1`,
            [usuario.trim(), password]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                status: "Error",
                mensaje: "Credenciales inválidas"
            });
        }

        res.status(200).json({
            status: "OK",
            mensaje: "Inicio de sesión exitoso"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "Error",
            mensaje: "Error en el login"
        });
    }
}

// REGISTRO
async function registro(req, res) {
    const { usuario, password, nombres, apellidos, fecha } = req.body;

    if (!usuario || !password || !nombres || !apellidos || !fecha) {
        return res.status(400).json({
            status: "Error",
            mensaje: "Todos los campos son obligatorios"
        });
    }

    try {
        // verificar si ya existe
        const [existe] = await pool.query(
            "SELECT id_auth FROM auth_usuario WHERE usuario = ?",
            [usuario.trim()]
        );

        if (existe.length > 0) {
            return res.status(400).json({
                status: "Error",
                mensaje: "El usuario ya existe"
            });
        }

        await pool.query(
            `INSERT INTO auth_usuario
                 (usuario, password, nombres, apellidos, fecha_nacimiento)
             VALUES (?, ?, ?, ?, ?)`,
            [usuario.trim(), password, nombres, apellidos, fecha]
        );

        res.status(201).json({
            status: "OK",
            mensaje: "Usuario registrado correctamente"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "Error",
            mensaje: "Error al registrar usuario"
        });
    }
}
export const methods = {
    login,
    registro
};
