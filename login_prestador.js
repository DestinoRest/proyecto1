const formulario = document.getElementById("formularioPrestador");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("btnIngresar");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const correo = document.getElementById("correo").value.trim();
    const contrasena = document.getElementById("contrasena").value;

    mensaje.style.color = "red";

    if (correo === "" || contrasena === "") {
        mensaje.textContent = "Completa todos los campos.";
        return;
    }

    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(correo)) {
        mensaje.textContent = "Ingresa un correo válido.";
        return;
    }

    if (contrasena.length < 6) {
        mensaje.textContent = "La contraseña debe tener mínimo 6 caracteres.";
        return;
    }

    mensaje.style.color = "green";
    mensaje.textContent = "Datos validados correctamente.";

});