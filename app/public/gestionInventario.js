document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("modalPedido");
    const ingredienteTexto = document.getElementById("ingredientePedido");
    const inputCantidad = document.getElementById("cantidadPedido");
    const btnCancelar = document.getElementById("cancelarPedido");
    const btnConfirmar = document.getElementById("confirmarPedido");

    let ingredienteActual = null;
    let minimoActual = 0;
    let unidadActual = "";

    // Detectar todos los botones "Pedir" (alertas dinámicas o estáticas)
    document.querySelectorAll(".btn-pedir").forEach(btn => {
        btn.addEventListener("click", () => {

            ingredienteActual = btn.dataset.ingrediente;
            minimoActual = Number(btn.dataset.minimo);
            unidadActual = btn.dataset.unidad;

            ingredienteTexto.textContent =
                `${ingredienteActual} (mínimo ${minimoActual} ${unidadActual})`;

            inputCantidad.min = minimoActual;
            inputCantidad.value = minimoActual;

            modal.style.display = "flex";
        });
    });

    // Cancelar pedido
    btnCancelar.addEventListener("click", () => {
        cerrarModal();
    });

    // Confirmar pedido (simulación funcional)
    btnConfirmar.addEventListener("click", () => {
        const cantidad = Number(inputCantidad.value);

        if (!cantidad || cantidad < minimoActual) {
            alert(
                `La cantidad debe ser igual o mayor al mínimo (${minimoActual} ${unidadActual})`
            );
            return;
        }

        // Simulación de solicitud (luego irá a la API)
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
