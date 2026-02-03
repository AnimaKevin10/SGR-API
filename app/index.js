import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import { methods as authentication } from "./controllers/authentication.controller.js";
import { methods as inventario } from "./controllers/inventario.controller.js";
import { methods as precios } from "./controllers/precios.controller.js";
import { methods as ingredientes } from "./controllers/ingredientes.controller.js";
//Fix para __dirname en módulos ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
//Server
const app = express();
app.set("port", 4000);
app.listen(app.get("port"), () => {
    console.log(`Servidor corriendo en puerto ${app.get("port")}`);
});
import { pool } from "./database/connection.js";

(async () => {
    try {
        const [rows] = await pool.query("SELECT 1");
        console.log("✅ Conectado a MySQL correctamente");
    } catch (error) {
        console.error("❌ Error conectando a MySQL", error);
    }
})();

// Configuración
app.use(express.static(__dirname + "/public"));
app.use(express.json());

//VISTAS
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/login.html"));
});

app.get("/registro", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/registro.html"));
});

app.get("/menu", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/menu.html"));
});

app.get("/bienvenida", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/bienvenida.html"));
});

app.get("/inventario", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/gestionInventario.html"));
});

app.get("/precios", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/calculoPrecios.html"));
});
app.get("/ingredientes", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/registroIngredientes.html"));
});


// ================= API =================

// Auth
app.post("/api/registro", authentication.registro);
app.post("/api/login", authentication.login);


// Precios
app.get("/api/precios", precios.listar);
app.post("/api/precios", precios.agregar);

// INGREDIENTES
app.get("/api/ingredientes", ingredientes.listar);
app.post("/api/ingredientes", ingredientes.agregar);
app.put("/api/ingredientes/:id", ingredientes.actualizarStock);
app.delete("/api/ingredientes/:id", ingredientes.eliminar);

// INVENTARIO
app.get("/api/inventario", inventario.listar);
app.get("/api/alertas", inventario.alertas);

