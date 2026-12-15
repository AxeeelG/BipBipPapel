
 // 1. Capturar los elementos del HTML
const formulario = document.querySelector(".recuperar-formulario");
const correo = document.getElementById("correoRecuperacion");
const mensaje = document.getElementById("mensajeRecuperacion");
const boton = document.querySelector(".recuperar-btn");


// 2. Función para mostrar mensajes
function mostrarMensaje(texto, tipo) {

    mensaje.textContent = texto;

    if (tipo === "error") {
        mensaje.style.color = "red";
    } else {
        mensaje.style.color = "green";
    }
}


// 3. Función para validar el correo
function validarCorreo(email) {

    const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expresion.test(email);
}


// 4. Detectar el envío del formulario
formulario.addEventListener("submit", async function(evento) {

    evento.preventDefault();

    const email = correo.value.trim();

    mensaje.textContent = "";

    // Validar campos vacíos
    if (email === "") {

        mostrarMensaje("Ingresa tu correo electrónico.", "error");
        return;
    }

    // Validar formato del correo
    if (!validarCorreo(email)) {

        mostrarMensaje("Ingresa un correo válido.", "error");
        return;
    }

    // 5. Deshabilitar temporalmente el botón
    boton.disabled = true;
    boton.textContent = "Enviando...";

    try {

        // 6. Enviar información al backend
        const respuesta = await fetch(
            "http://localhost:8080/api/auth/recuperar-password",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    correo: email
                })
            }
        );

        // 7. Validar respuesta del servidor
        if (!respuesta.ok) {
            throw new Error("No se pudo procesar la solicitud");
        }

        mostrarMensaje(
            "Si tu correo está registrado, recibirás un enlace de recuperación.",
            "exito"
        );

        formulario.reset();

    } catch (error) {

        // 8. Manejar errores
        mostrarMensaje(
            "No pudimos procesar tu solicitud. Intenta nuevamente.",
            "error"
        );

        console.error(error);

    } finally {

        // 9. Restaurar el botón
        boton.disabled = false;
        boton.textContent = "Enviar ahora";
    }
});
