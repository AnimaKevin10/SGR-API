document.addEventListener("DOMContentLoaded", () => {
    cargarIngredientes();

    // ⚠️ seleccionar SOLO el botón del formulario
    const btnGuardar = document.querySelector(
        ".tarjeta-clara .btn-guardar"
    );

    btnGuardar.addEventListener("click", guardarIngrediente);
});

// =======================
// CARGAR INGREDIENTES
// =======================
async function cargarIngredientes() {
    const res = await fetch("http://localhost:4000/api/ingredientes");
    const data = await res.json();

    const lista = document.getElementById("lista-ingredientes");
    lista.innerHTML = "";

    data.forEach((ing, index) => {
        lista.innerHTML += `
            <div class="alerta-item">
                <div class="item-info">
                    <span class="badge-numero">${index + 1}</span>
                    <div>
                        <strong>${ing.nombre} (${ing.unidad_medida})</strong>
                        <p class="texto-suave">
                            ${ing.costo_unitario.toLocaleString("es-CO")} COP / 
                            ${ing.stock_actual} ${ing.unidad_medida}
                        </p>
                    </div>
                </div>
                <div class="item-acciones">
                    <span class="btn-eliminar" data-id="${ing.id_ingrediente}">🗑</span>
                </div>
            </div>
        `;
    });

    activarEliminar();
}

// =======================
// GUARDAR INGREDIENTE
// =======================
async function guardarIngrediente() {
    const inputs = document.querySelectorAll(".tarjeta-clara .input-panel");

    const nombre = inputs[0].value.trim();
    const costo = Number(inputs[1].value);
    const cantidad = Number(inputs[2].value);
    const unidad = inputs[3].value.trim();

    if (!nombre || !costo || !cantidad || !unidad) {
        alert("Complete todos los campos");
        return;
    }

    const res = await fetch("http://localhost:4000/api/ingredientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            nombre,
            costo,
            cantidad,
            unidad
        })
    });

    const resultado = await res.json();

    if (res.ok) {
        alert(resultado.mensaje);
        inputs.forEach(i => i.value = "");
        cargarIngredientes();
    } else {
        alert(resultado.mensaje || "Error al guardar");
    }
}

// =======================
// ELIMINAR INGREDIENTE
// =======================
function activarEliminar() {
    document.querySelectorAll(".btn-eliminar").forEach(btn => {
        btn.addEventListener("click", async () => {
            const id = btn.dataset.id;

            if (!confirm("¿Eliminar este ingrediente?")) return;

            const res = await fetch(
                `http://localhost:4000/api/ingredientes/${id}`,
                { method: "DELETE" }
            );

            const resultado = await res.json();

            if (res.ok) {
                cargarIngredientes();
            } else {
                alert(resultado.mensaje || "Error al eliminar");
            }
        });
    });
}
