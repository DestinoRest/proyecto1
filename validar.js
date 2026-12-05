const formulario = document.getElementById("formularioRegistro");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const tipoUsuario = document.getElementById("tipoUsuario").value;
    const contrasena = document.getElementById("contrasena").value;
    const confirmar = document.getElementById("confirmar").value;
    const mensaje = document.getElementById("mensaje");

    if (contrasena.length < 6) {
        mensaje.textContent = "La contraseña debe tener mínimo 6 caracteres.";
        mensaje.style.color = "red";
        return;
    }

    if (contrasena !== confirmar) {
        mensaje.textContent = "Las contraseñas no coinciden.";
        mensaje.style.color = "red";
        return;
    }

    if (nombre === "" || correo === "" || tipoUsuario === "") {
        mensaje.textContent = "Completa todos los campos.";
        mensaje.style.color = "red";
        return;
    }

    mensaje.textContent = "Formulario validado correctamente.";
    mensaje.style.color = "green";

    formulario.reset();
});