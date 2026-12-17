// Sesión de demostración local. No guarda correo ni contraseña.
(() => {
    if (window.bbpMenuLocal) return;
    window.bbpMenuLocal = true;
    const clave = "bbp.demo.rol";
    const login = new URL("../html/login.html", document.currentScript.src);
    const panel = new URL("Administrador.html", login);

    function rolActual() {
        return sessionStorage.getItem(clave) || localStorage.getItem(clave);
    }

    function borrarSesion() {
        sessionStorage.removeItem(clave);
        localStorage.removeItem(clave);
    }

    function cerrarSesion(evento) {
        evento.preventDefault();
        borrarSesion();
        actualizarMenu();
        location.replace(login.href);
    }

    function actualizarMenu() {
        const rol = rolActual();
        const activa = rol === "cliente" || rol === "admin";
        // Solo cambia el menú de cuenta. Conserva los demás enlaces del header.
        document.querySelectorAll(".menu-usuario-opciones").forEach(menu => {
            menu.querySelectorAll('a[href$="administrador.html" i]').forEach(a => a.remove());
            let enlace = menu.querySelector('[data-sesion], a[href*="login.html" i], .ti-login, .ti-logout');
            enlace = enlace?.closest("a, button") || menu.querySelector("a");
            if (!enlace) {
                enlace = document.createElement("a");
                menu.append(enlace);
            }
            enlace.dataset.sesion = activa ? "salir" : "entrar";
            const icono = document.createElement("i");
            icono.className = activa ? "ti ti-logout" : "ti ti-login";
            enlace.href = login.href;
            enlace.replaceChildren(icono, activa ? " Cerrar sesión" : " Iniciar sesión");
            enlace.onclick = activa ? cerrarSesion : null;
        });

        // Evita volver al panel con Atrás tras cerrar sesión. Solo es control visual.
        if (location.pathname.toLowerCase() === panel.pathname.toLowerCase() && rol !== "admin") {
            location.replace(rol === "cliente" ? new URL("productos.html", login).href : login.href);
        }
    }

    const sesionBBP = {
        iniciar(rol, recordar) {
            borrarSesion();
            const almacenamiento = recordar ? localStorage : sessionStorage;
            almacenamiento.setItem(clave, rol);
            actualizarMenu();
        }
    };

    function prepararPagina() {
        actualizarMenu();
        const formulario = document.querySelector("#formularioLogin");
        if (formulario) prepararLogin(formulario);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", prepararPagina);
    } else {
        prepararPagina();
    }
    window.addEventListener("pageshow", actualizarMenu);
    window.addEventListener("storage", evento => {
        if (evento.key === clave || evento.key === null) actualizarMenu();
    });

    function prepararLogin(formulario) {
    
        // Solo para pruebas locales. Estas cuentas son visibles en el navegador.
        const usuariosPrueba = [
            { correo: "admin@bbp.com", password: "Admin123", rol: "admin" },
            { correo: "cliente@bbp.com", password: "Cliente123", rol: "cliente" }
        ];
    
    
    
        window.addEventListener("pageshow", () => {
            formulario.querySelector('button[type="submit"]').disabled = false;
        });
    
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
    
        botonVer?.addEventListener("click", function () {
    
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
        function validarLogin(email, password) {
    
            // Validar campos vacíos
            if (email === "" || password === "") {
    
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
    
            // Buscar una cuenta que coincida con ambos datos.
            const usuario = usuariosPrueba.find(cuenta =>
                cuenta.correo === email.toLowerCase() && cuenta.password === password
            );
    
            if (!usuario) {
                mostrarAlerta("Correo o contraseña incorrectos.", "error");
                return;
            }
    
            // El archivo sesion.js se comparte entre todas las páginas.
            try {
                sesionBBP.iniciar(usuario.rol, document.querySelector("#acordarme")?.checked);
            } catch (error) {
                mostrarAlerta("Revisa que sesion.js esté cargado y el almacenamiento esté habilitado.", "error");
                return;
            }
    
            // Las dos páginas están en la misma carpeta que login.html.
            const destino = usuario.rol === "admin"
                ? "./Administrador.html"
                : "./productos.html";
    
            mostrarAlerta("Inicio de sesión correcto.", "info");
            formulario.querySelector('button[type="submit"]').disabled = true;
            formulario.reset();
            setTimeout(() => { if (rolActual() === usuario.rol) location.replace(destino); }, 800);
        }
    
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
    
    }
})();
