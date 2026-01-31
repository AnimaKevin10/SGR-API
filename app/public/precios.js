document.addEventListener("DOMContentLoaded", () => {
    cargarPrecios();

    document.querySelector(".acciones-panel .btn-guardar")
        .addEventListener("click", recalcularPrecios);

    document.querySelector(".btn-anadir")
        .addEventListener("click", agregarPlato);
});

// =======================
// CARGAR PLATOS DESDE API
// =======================
async function cargarPrecios() {
    try {
        const res = await fetch("http://localhost:4000/api/precios");
        const data = await res.json();

        const tbody = document.querySelector(".tabla-precios tbody");
        tbody.innerHTML = "";

        // Pintar platos existentes
        data.platos.forEach(plato => {
            tbody.innerHTML += `
                <tr>
                    <td>${plato.nombre}</td>
                    <td>${formatearCOP(plato.costoDirecto)}</td>
                    <td>${formatearCOP(plato.costoIndirecto)}</td>
                    <td class="precio">${formatearCOP(plato.precioSugerido)}</td>
                    <td class="btn-eliminar">🗑</td>
                </tr>
            `;
        });

        // 👉 Volver a insertar la fila de inputs (clave para que no desaparezca)
        tbody.innerHTML += `
            <tr class="fila-nueva">
                <td>
                    <input type="text" class="input-nombre" placeholder="Nombre del plato">
                </td>
                <td>
                    <input type="number" class="input-directo" placeholder="Costo directo">
                </td>
                <td>
                    <input type="number" class="input-indirecto" placeholder="Costo indirecto">
                </td>
                <td class="precio">0 COP</td>
                <td></td>
            </tr>
        `;

        activarEliminar();

    } catch (error) {
        console.error("Error cargando precios:", error);
        alert("No se pudieron cargar los precios.");
    }
}

// =======================
// RECALCULAR PRECIOS
// =======================
function recalcularPrecios() {
    const margen = Number(document.querySelector(".input-panel").value);

    if (isNaN(margen) || margen <= 0) {
        alert("Ingrese un margen válido");
        return;
    }

    document.querySelectorAll(".tabla-precios tbody tr").forEach(fila => {

        // Ignorar la fila de inputs
        if (fila.classList.contains("fila-nueva")) return;

        const costoDirecto = parseCOP(fila.children[1].textContent);
        const costoIndirecto = parseCOP(fila.children[2].textContent);

        const costoTotal = costoDirecto + costoIndirecto;
        const precio = Math.round(costoTotal * (1 + margen / 100));

        fila.querySelector(".precio").textContent = formatearCOP(precio);
    });
}

// =======================
// ELIMINAR PLATOS (VISUAL)
// =======================
function activarEliminar() {
    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", () => {
            btn.closest("tr").remove();
        });
    });
}

// =======================
// AGREGAR PLATO (POST API)
// =======================
async function agregarPlato() {
    const nombre = document.querySelector(".input-nombre").value.trim();
    const directo = Number(document.querySelector(".input-directo").value);
    const indirecto = Number(document.querySelector(".input-indirecto").value);

    if (!nombre || directo <= 0 || indirecto <= 0) {
        alert("Complete todos los campos correctamente");
        return;
    }

    try {
        const res = await fetch("http://localhost:4000/api/precios", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre,
                costoDirecto: directo,
                costoIndirecto: indirecto
            })
        });

        const resultado = await res.json();

        if (res.ok) {
            alert(resultado.mensaje);
            cargarPrecios(); // refresca tabla
        } else {
            alert(resultado.mensaje || "Error al agregar plato");
        }

    } catch (error) {
        console.error("Error al agregar plato:", error);
        alert("No se pudo conectar con el servidor");
    }
}

// =======================
// UTILIDADES
// =======================
function formatearCOP(valor) {
    return valor.toLocaleString("es-CO") + " COP";
}

function parseCOP(texto) {
    return Number(
        texto.replace(/\./g, "")
            .replace(" COP", "")
    );
}
