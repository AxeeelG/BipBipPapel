// Función para mostrar mensajes en pantalla
document.addEventListener('DOMContentLoaded', function () {

    const formulario = document.querySelector("#formularioLogin");

    const recordar = document.getElementById('acordarme');
    try {
        const correo = localStorage.getItem('bbp.correo');
        if (correo) {
            document.getElementById('IniciarSesion').value = correo;
            recordar.checked = true;
        }
    } catch { /* El almacenamiento es opcional. */ }

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        // Obtener los datos del formulario
        const email = document.querySelector("#IniciarSesion").value.trim();
        const password = document.querySelector("#passwordLogin").value;

        // Llamar a la función de validación
        validarLogin(email, password);

    });


    // NUEVO: Mostrar / ocultar la contraseña con el ojito
    const botonVer = document.querySelector("#verPassword");
    const campoPassword = document.querySelector("#passwordLogin");

    botonVer.addEventListener("click", function () {

        const icono = botonVer.querySelector("i");

        if (campoPassword.type === "password") {

            campoPassword.type = "text";
            icono.className = "ti ti-eye";
            botonVer.setAttribute("aria-label", "Ocultar contraseña");

        } else {

            campoPassword.type = "password";
            icono.className = "ti ti-eye-off";
            botonVer.setAttribute("aria-label", "Mostrar contraseña");

        }

    });


    // Función para validar el inicio de sesión
    async function validarLogin(email, password) {

        // Validar campos vacíos
        if (email === "" || password.trim() === "") {

            mostrarAlerta("Por favor, completa los campos del formulario.", "error");
            return;

        }

        // Validar correo electrónico
        if (!email.includes("@") || !email.includes(".")) {

            mostrarAlerta("Ingresa un correo electrónico válido.", "error");
            return;

        }

        // Validar contraseña
        if (password.length > 15) {

            mostrarAlerta("La contraseña no debe superar los 15 caracteres.", "error");
            return;

        }

        const boton = formulario.querySelector('[type="submit"]');
        boton.disabled = true;
        try {
            const usuario = await iniciarSesion(email, password);
            try {
                if (recordar.checked) localStorage.setItem('bbp.correo', email);
                else localStorage.removeItem('bbp.correo');
                sessionStorage.setItem('bbp.registro', JSON.stringify({id: usuario.id_usuario, correo: email}));
            } catch { /* La sesión del servidor sigue activa. */ }
            formulario.reset();
            mostrarAlerta("Inicio de sesión correcto.", "info");
            window.location.replace(usuario.administrador ? "Administrador.html" : "../index.html");
        } catch (error) {
            mostrarAlerta(error.message === "Error HTTP 401"
                ? "Correo o contraseña incorrectos."
                : "No se pudo iniciar sesión. Intenta nuevamente.", "error");
            boton.disabled = false;
        }
    }

    // Una cuenta de cliente también puede salir desde esta página.
    sesionActual().then(usuario => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn btn-outline-success";
        boton.textContent = "Cerrar sesión de " + usuario.nombre;
        boton.onclick = () => cerrarSesion().catch(() => mostrarAlerta("No se pudo cerrar la sesión.", "error"));
        formulario.before(boton);
    }).catch(() => { /* Sin sesión activa. */ });

    // Función para mostrar mensajes
    function mostrarAlerta(mensaje, tipo) {

        const contenedor = document.querySelector("#contenedorAlertas");

        if (tipo === "info") {

            contenedor.innerHTML = `
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    <strong>${mensaje}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
                </div>
            `;

        } else if (tipo === "error") {

            contenedor.innerHTML = `
                <div class="alert alert-warning alert-dismissible fade show" role="alert">
                    <strong>${mensaje}</strong>
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
                </div>
            `;

        }

    }

});
