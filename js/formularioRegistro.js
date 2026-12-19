const formulario = document.querySelector("#formularioRegistro");

// Seleccionar los campos del formulario
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const contrasena = document.getElementById("contrasena");
const telefono = document.getElementById("telefono");
const terminos = document.getElementById("terminos");


// Detectar cuando se envía el formulario
formulario.addEventListener("submit", async function(event) {
    validarRegistro(event);
    if (event.defaultPrevented) return;

    // Evitar que la página se recargue
    event.preventDefault();

    // Capturar los valores escritos por el usuario
    const nombreUsuario = nombre.value.trim();
    const correoUsuario = email.value.trim();
    const contrasenaUsuario = contrasena.value;
    const aceptaTerminos = terminos.checked;

    // Validar nombre
    if (nombreUsuario === "") {
        alert("Por favor, ingresa tu nombre.");
        return;
    }

    // Validar correo
    if (correoUsuario === "") {
        alert("Por favor, ingresa tu correo electrónico.");
        return;
    }

    // Validar contraseña
    if (contrasenaUsuario.length < 8) {
        alert("La contraseña debe tener al menos 8 caracteres.");
        return;
    }

    // Validar términos
    if (!aceptaTerminos) {
        alert("Debes aceptar los términos y la política.");
        return;
    }

    // Crear un objeto con los datos del usuario
    const datos = {
        nombre_completo_usuario: nombreUsuario,
        correo_usuario: correoUsuario,
        contrasenia: contrasenaUsuario,
        telefono_usuario: telefono.value.trim()
    };

    try {
        const usuario = await crearUsuario(datos);
        if (!usuario?.id_usuario) {
            mostrarAlerta("No se pudo confirmar el registro.", "error");
            return;
        }
        recordarRegistro(usuario);
        mostrarAlerta("Formulario enviado con éxito", "info");
        formulario.reset();
    } catch {
        mostrarAlerta("No se pudo confirmar el registro.", "error");
    }
});
