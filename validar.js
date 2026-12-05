// =====================================
// VALIDACIÓN DEL FORMULARIO DE LOGIN
// =====================================

const formularioLogin = document.getElementById("formularioLogin");

if (formularioLogin) {

    formularioLogin.addEventListener("submit", async function(evento) {

        evento.preventDefault();

        const correo = document.getElementById("correo").value.trim();
        const contrasena = document.getElementById("contrasena").value;
        const mensaje = document.getElementById("mensaje");
        const boton = document.getElementById("btnIngresar");

        mensaje.textContent = "";

        if (!correo || !contrasena) {
            mensaje.textContent = "Todos los campos son obligatorios.";
            mensaje.style.color = "red";
            return;
        }

        const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expresionCorreo.test(correo)) {
            mensaje.textContent = "Ingresa un correo válido.";
            mensaje.style.color = "red";
            return;
        }

        try {

            boton.disabled = true;
            boton.textContent = "Verificando...";

            const respuesta = await fetch(
                "http://localhost:3000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        correo,
                        contrasena
                    })
                }
            );

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(
                    datos.mensaje || "Credenciales incorrectas."
                );
            }

            mensaje.textContent = "Inicio de sesión exitoso.";
            mensaje.style.color = "green";

            if (datos.token) {
                sessionStorage.setItem("token", datos.token);
            }

            if (datos.redireccion) {
                window.location.href = datos.redireccion;
            }

        } catch (error) {

            mensaje.textContent = error.message;
            mensaje.style.color = "red";

        } finally {

            boton.disabled = false;
            boton.textContent = "Iniciar sesión";

        }
    });
}


// =====================================
// VALIDACIÓN DEL FORMULARIO DE REGISTRO
// =====================================

const formularioRegistro = document.getElementById("formularioRegistro");

if (formularioRegistro) {

    formularioRegistro.addEventListener("submit", function(evento) {

        evento.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const tipoUsuario = document.getElementById("tipoUsuario").value;
        const contrasena = document.getElementById("contrasena").value;
        const confirmar = document.getElementById("confirmar").value;
        const mensaje = document.getElementById("mensaje");

        if (!nombre || !correo || !tipoUsuario ||
            !contrasena || !confirmar) {

            mensaje.textContent = "Completa todos los campos.";
            mensaje.style.color = "red";
            return;
        }

        const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expresionCorreo.test(correo)) {
            mensaje.textContent = "Ingresa un correo válido.";
            mensaje.style.color = "red";
            return;
        }

        if (contrasena.length < 6) {
            mensaje.textContent =
                "La contraseña debe tener mínimo 6 caracteres.";
            mensaje.style.color = "red";
            return;
        }

        if (contrasena !== confirmar) {
            mensaje.textContent = "Las contraseñas no coinciden.";
            mensaje.style.color = "red";
            return;
        }

        mensaje.textContent = "Formulario validado correctamente.";
        mensaje.style.color = "green";

        formularioRegistro.reset();
    });
}