// registro.js
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".tarjeta-registro");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombres = form.nombres.value.trim();
        const apellidos = form.apellidos.value.trim();
        const usuario = form.cedula.value.trim(); // sigue siendo el input cédula
        const fecha = form.fecha.value;
        const password = form.password.value;
        const confirmar = form.confirmar.value;

        if (!nombres || !apellidos || !usuario || !fecha || !password) {
            alert("Complete todos los campos.");
            return;
        }

        if (password !== confirmar) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const datos = {
            usuario,
            password,
            nombres,
            apellidos,
            fecha
        };

        try {
            const res = await fetch("http://localhost:4000/api/registro", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            });

            const resultado = await res.json();

            if (res.ok) {
                alert("Registro exitoso");
                window.location.href = "/";
            } else {
                alert("Error: " + (resultado.mensaje || "No se pudo registrar"));
            }

        } catch (error) {
            console.error("Error de conexión:", error);
            alert("Error de conexión con el servidor.");
        }
    });
});
