'use strict';

const porId = id => document.getElementById(id);
const pesos = new Intl.NumberFormat('es-MX', {style: 'currency', currency: 'MXN'});
const formulario = porId('alta-producto');
const abrir = document.querySelector('[data-abrir="producto"]');
let productos = [];
let categorias = [];

function elemento(tipo, texto, clase) {
    const nodo = document.createElement(tipo);
    if (texto !== undefined) nodo.textContent = texto;
    if (clase) nodo.className = clase;
    return nodo;
}

function estado(producto) {
    if (producto.stock === 0) return 'Agotado';
    return producto.stock < 10 ? 'Stock bajo' : 'Disponible';
}

function categoriaProducto(producto) {
    return producto.categoria?.nombreCategoria || 'Sin categoría';
}

function filtrados() {
    const texto = porId('buscar').value.trim().toLowerCase();
    const filtro = porId('filtro').value;
    return productos.filter(p =>
        (!filtro || estado(p) === filtro) &&
        (p.nombreProducto.toLowerCase().includes(texto) || String(p.id_producto) === texto)
    );
}

function mostrarInventario() {
    const lista = filtrados();
    porId('inventario').replaceChildren(...lista.map(p => {
        const tr = elemento('tr');
        const nombre = elemento('td', p.nombreProducto);
        nombre.append(elemento('small', 'ID ' + p.id_producto));
        const celda = elemento('td');
        celda.append(elemento('span', estado(p), 'estado ' + (p.stock < 10 ? 'alerta' : '')));
        tr.append(nombre, elemento('td', categoriaProducto(p)), elemento('td', pesos.format(p.precio)),
            elemento('td', p.stock), celda);
        return tr;
    }));
    porId('resultados').textContent = lista.length
        ? 'Mostrando ' + lista.length + ' de ' + productos.length
        : productos.length ? 'Ningún producto coincide con los filtros.' : 'Todavía no hay productos.';
    porId('exportar').disabled = lista.length === 0;
}

function actualizar() {
    const unidades = productos.reduce((suma, p) => suma + p.stock, 0);
    const tarjetas = [
        ['Productos', productos.length, 'En el catálogo'],
        ['Existencias', unidades, 'Unidades en total'],
        ['Stock bajo', productos.filter(p => estado(p) === 'Stock bajo').length, 'De 1 a 9 unidades'],
        ['Agotados', productos.filter(p => !p.stock).length, 'Sin existencias']
    ];
    porId('metricas').replaceChildren(...tarjetas.map(([nombre, valor, nota]) => {
        const tarjeta = elemento('article');
        tarjeta.append(elemento('p', nombre), elemento('strong', valor), elemento('small', nota));
        return tarjeta;
    }));
    const grupos = new Map(categorias.map(c => [c.nombreCategoria, 0]));
    for (const p of productos) {
        const nombre = categoriaProducto(p);
        grupos.set(nombre, (grupos.get(nombre) || 0) + p.stock);
    }
    porId('categorias').replaceChildren(...Array.from(grupos, ([nombre, cantidad]) => {
        const fila = elemento('li');
        const barra = elemento('progress');
        barra.max = unidades || 1;
        barra.value = cantidad;
        barra.setAttribute('aria-label', nombre);
        fila.append(elemento('span', nombre), elemento('strong', cantidad), barra);
        return fila;
    }));
    mostrarInventario();
}

async function cargarPanel() {
    porId('actualizar').disabled = abrir.disabled = true;
    porId('periodo').textContent = 'Consultando existencias…';
    try {
        const [lista, grupos] = await Promise.all([obtenerProductos(), obtenerCategorias()]);
        productos = lista;
        categorias = grupos;
        formulario.elements.categoria.replaceChildren(new Option('Selecciona una categoría', ''),
            ...categorias.map(c => new Option(c.nombreCategoria, c.id_categoria)));
        actualizar();
        abrir.disabled = !categorias.length;
        porId('periodo').textContent = categorias.length
            ? 'Actualizado a las ' + new Date().toLocaleTimeString('es-MX') + ' · Precios en MXN'
            : 'Sin categorías disponibles para registrar productos.';
    } catch {
        porId('periodo').textContent = 'No se pudo actualizar el inventario. Vuelve a intentar con Actualizar.';
    } finally {
        porId('actualizar').disabled = false;
    }
}

porId('buscar').addEventListener('input', mostrarInventario);
porId('filtro').addEventListener('change', mostrarInventario);
porId('actualizar').addEventListener('click', cargarPanel);
porId('exportar').addEventListener('click', () => {
    const filas = filtrados().map(p => [p.id_producto, p.nombreProducto, categoriaProducto(p), p.precio, p.stock, estado(p)]);
    filas.unshift(['ID', 'Producto', 'Categoría', 'Precio MXN', 'Stock', 'Estado']);
    const csv = filas.map(fila => fila.map(valor => {
        const texto = String(valor).replace(/^\s*[=+@-]/, "'$&");
        return '"' + texto.replaceAll('"', '""') + '"';
    }).join(',')).join('\r\n');
    const enlace = elemento('a');
    enlace.href = URL.createObjectURL(new Blob(['\uFEFF', csv], {type:'text/csv;charset=utf-8'}));
    enlace.download = 'BBP-inventario.csv';
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
});

const dialogo = porId('producto');
abrir.addEventListener('click', () => {
    porId('aviso').textContent = porId('error-producto').textContent = '';
    dialogo.showModal();
});
for (const boton of dialogo.querySelectorAll('[data-cerrar]')) {
    boton.onclick = () => dialogo.close();
}
dialogo.addEventListener('cancel', e => {
    if (porId('guardar').disabled) e.preventDefault();
});
formulario.addEventListener('input', e => e.target.setCustomValidity(''));
formulario.addEventListener('submit', async e => {
    e.preventDefault();
    if (porId('guardar').disabled) return;
    for (const campo of formulario.querySelectorAll('input[required]')) {
        if (!campo.value.trim()) {
            campo.setCustomValidity('Escribe un valor.');
            campo.reportValidity();
            return;
        }
    }
    const campos = formulario.elements;
    const imagen = campos.imagen.value.trim();
    if (/[<>"\x00-\x1f]/.test(imagen) || !/^(https?:\/\/|\.{0,2}\/|[\w-]+[./])/i.test(imagen)) {
        campos.imagen.setCustomValidity('Usa una URL http o https, o una ruta de imagen válida.');
        campos.imagen.reportValidity();
        return;
    }
    if (/[<>"]/.test(campos.nombre.value)) {
        campos.nombre.setCustomValidity('Evita comillas dobles y signos de menor o mayor que.');
        campos.nombre.reportValidity();
        return;
    }
    const datos = {
        nombreProducto: campos.nombre.value.trim(),
        categoria: {id_categoria: Number(campos.categoria.value)},
        descripcion_producto: campos.descripcion_producto.value.trim(),
        precio: Number(campos.precio.value),
        stock: Number(campos.stock.value),
        imagen,
        texto_personalizado: campos.texto_personalizado.value.trim(),
        diseno_personalizado: campos.diseno_personalizado.value.trim(),
        color_personalizado: campos.color_personalizado.value.trim(),
        costo_personalizacion: Number(campos.costo_personalizacion.value)
    };
    const botones = formulario.querySelectorAll('button');
    botones.forEach(b => b.disabled = true);
    porId('error-producto').textContent = '';
    try {
        const nuevo = await crearProducto(datos);
        if (!nuevo?.id_producto) throw new Error('Sin identificador');
        formulario.reset();
        dialogo.close();
        porId('aviso').textContent = 'Producto registrado con ID ' + nuevo.id_producto + '.';
        porId('buscar').value = porId('filtro').value = '';
        await cargarPanel();
    } catch {
        porId('error-producto').textContent = 'No se pudo confirmar el registro. Revisa el inventario antes de reintentar.';
    } finally {
        botones.forEach(b => b.disabled = false);
    }
});

async function prepararRoles(actual) {
    const cuentas = (await obtenerUsuarios()).filter(u => u.id_usuario !== actual.id_usuario);
    const selector = porId('cuenta');
    selector.replaceChildren(...cuentas.map(u =>
        new Option('#' + u.id_usuario + ' · ' + u.correo_usuario, u.id_usuario)));
    selector.onchange = () => {
        const cuenta = cuentas[selector.selectedIndex];
        porId('rol').value = cuenta?.rol_usuario === 'ADMIN' ? 'ADMIN' : 'CLIENTE';
        porId('resultado-rol').textContent = '';
    };
    selector.onchange();
    const boton = porId('roles').querySelector('button');
    boton.disabled = cuentas.length === 0;
    if (!cuentas.length) porId('resultado-rol').textContent = 'Sin otras cuentas.';
    porId('roles').onsubmit = async evento => {
        evento.preventDefault();
        const cuenta = cuentas[selector.selectedIndex];
        const rol = porId('rol').value;
        if (!cuenta || !confirm('¿Asignar ' + rol + ' a la cuenta #' + cuenta.id_usuario + '?')) return;
        boton.disabled = selector.disabled = porId('rol').disabled = true;
        try {
            const respuesta = await asignarRol(cuenta.id_usuario, rol);
            cuenta.rol_usuario = respuesta.rol_usuario;
            porId('resultado-rol').textContent = 'Rol actualizado.';
        } catch {
            selector.onchange();
            porId('resultado-rol').textContent = 'No se pudo guardar el rol.';
        } finally {
            boton.disabled = selector.disabled = porId('rol').disabled = false;
        }
    };
    porId('acceso').hidden = false;
}

porId('salir').onclick = () => cerrarSesion().catch(() => {
    porId('aviso').textContent = 'No se pudo confirmar el cierre de sesión.';
});

async function iniciarPanel() {
    const usuario = await sesionActual();
    if (!usuario.administrador) return window.location.replace('login.html');
    porId('identidad').textContent = usuario.nombre + ' · ADMIN';
    document.querySelector('.panel').hidden = false;
    await cargarPanel();
    if (usuario.gestionaRoles) {
        try {
            await prepararRoles(usuario);
        } catch {
            porId('aviso').textContent = 'No se pudieron cargar las cuentas.';
        }
    }
}

window.addEventListener('pageshow', evento => {
    if (evento.persisted) window.location.reload();
});
iniciarPanel().catch(() => window.location.replace('login.html'));
