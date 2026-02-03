document.addEventListener("DOMContentLoaded", () => {

    const tablaBody = document.getElementById("tabla-inventario-body");
    const listaAlertas = document.getElementById("lista-alertas");

    const modal = document.getElementById("modalPedido");
    const ingredienteTexto = document.getElementById("ingredientePedido");
    const inputCantidad = document.getElementById("cantidadPedido");
    const btnCancelar = document.getElementById("cancelarPedido");
    const btnConfirmar = document.getElementById("confirmarPedido");

    let ingredienteActual = null;
    let minimoActual = 0;
    let unidadActual = "";

    cargarInventario();
    cargarAlertas();

    // =======================
    // INVENTARIO (TODOS)
    // =======================
    async function cargarInventario() {
        const res = await fetch("http://localhost:4000/api/inventario");
        const data = await res.json();

        tablaBody.innerHTML = "";

        data.forEach(ing => {
            const estado =
                ing.stock_actual <= ing.nivel_minimo
                    ? `<span class="estado-critico">Crítico</span>`
                    : `<span class="estado-ok">Bueno</span>`;

            tablaBody.innerHTML += `
                <tr>
                    <td>${ing.nombre}</td>
                    <td>${ing.stock_actual} ${ing.unidad_medida}</td>
                    <td>${ing.nivel_minimo} ${ing.unidad_medida}</td>
                    <td>${estado}</td>
                </tr>
            `;
        });
    }

    // =======================
    // ALERTAS (CRÍTICOS)
    // =======================
    async function cargarAlertas() {
        const res = await fetch("http://localhost:4000/api/alertas");
        const data = await res.json();

        listaAlertas.innerHTML = "";

        if (data.length === 0) {
            listaAlertas.innerHTML =
                `<p class="texto-suave">No hay alertas</p>`;
            return;
        }

        data.forEach(ing => {
            listaAlertas.innerHTML += `
                <div class="alerta-item">
                    <div>
                        <strong>${ing.nombre}</strong>
                        <p class="texto-suave">
                            Stock crítico: ${ing.stock_actual} ${ing.unidad_medida}
                        </p>
                    </div>
                    <button
                        class="btn-guardar btn-pedir"
                        data-nombre="${ing.nombre}"
                        data-minimo="${ing.nivel_minimo}"
                        data-unidad="${ing.unidad_medida}">
                        Pedir
                    </button>
                </div>
            `;
        });

        activarBotonesPedir();
    }

    // =======================
    // BOTONES PEDIR
    // =======================
    function activarBotonesPedir() {
        document.querySelectorAll(".btn-pedir").forEach(btn => {
            btn.addEventListener("click", () => {

                ingredienteActual = btn.dataset.nombre;
                minimoActual = Number(btn.dataset.minimo);
                unidadActual = btn.dataset.unidad;

                ingredienteTexto.textContent =
                    `${ingredienteActual} (mínimo ${minimoActual} ${unidadActual})`;

                inputCantidad.min = minimoActual;
                inputCantidad.value = minimoActual;

                modal.style.display = "flex";
            });
        });
    }

    // CANCELAR
    btnCancelar.addEventListener("click", cerrarModal);

    // CONFIRMAR (SIMULADO)
    btnConfirmar.addEventListener("click", () => {
        const cantidad = Number(inputCantidad.value);

        if (!cantidad || cantidad < minimoActual) {
            alert(
                `La cantidad debe ser igual o mayor al mínimo (${minimoActual} ${unidadActual})`
            );
            return;
        }

        alert(
            `Solicitud enviada\n\nIngrediente: ${ingredienteActual}\nCantidad: ${cantidad} ${unidadActual}`
        );

        cerrarModal();
    });

    function cerrarModal() {
        modal.style.display = "none";
        inputCantidad.value = "";
        ingredienteActual = null;
    }

});
