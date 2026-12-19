// El servidor determina el rol en cada página y al volver desde la caché.
(() => {
    const login = new URL('../html/login.html', document.currentScript.src);
    const menu = document.querySelector('.menu-usuario-opciones');
    const enlace = menu?.querySelector('a[href$="login.html"]');
    if (!enlace) return;

    async function salir(evento) {
        evento.preventDefault();
        try {
            await cerrarSesion();
        } catch {
            alert('No se pudo confirmar el cierre de sesión.');
        }
    }

    async function actualizarMenu() {
        const usuario = await sesionActual().catch(() => null);
        menu.querySelector('[data-panel]')?.remove();
        const icono = document.createElement('i');
        icono.className = usuario ? 'ti ti-logout' : 'ti ti-login';
        enlace.replaceChildren(icono, usuario ? ' Cerrar sesión' : ' Iniciar sesión');
        enlace.onclick = usuario ? salir : null;
        if (usuario?.administrador) {
            const panel = document.createElement('a');
            panel.dataset.panel = '';
            panel.href = new URL('Administrador.html', login).href;
            panel.innerHTML = '<i class="ti ti-settings"></i> Vista de administrador';
            menu.append(panel);
        }
    }

    actualizarMenu();
    window.addEventListener('pageshow', evento => {
        if (evento.persisted) actualizarMenu();
    });
    window.addEventListener('focus', actualizarMenu);
})();
