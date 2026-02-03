// login.js
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contenedor-login form");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const usuario = form.querySelector('input[type="text"]').value.trim();
        const password = form.querySelector('input[type="password"]').value;

        if (!usuario || !password) {
            alert("Por favor, complete todos los campos.");
            return;
        }

        const datos = {
            usuario,
            password
        };

        try {
            const res = await fetch("http://localhost:4000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(datos)
            });

            const resultado = await res.json();

            if (res.ok) {
                alert(resultado.mensaje || "Inicio de sesión exitoso");
                window.location.href = "/bienvenida";
            } else {
                alert("Error: " + (resultado.mensaje || "No se pudo iniciar sesión"));
            }

        } catch (error) {
            console.error("Error de conexión:", error);
            alert("No se pudo conectar con el servidor.");
        }
    });
});
