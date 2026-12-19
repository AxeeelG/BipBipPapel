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
    iniciarDemostracion();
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

porId('ProductoImagen').addEventListener('change', evento => {
    const archivo = evento.target.files[0];
    if (!archivo) return;
    const campo = formulario.elements.imagen;
    campo.value = '../assets/img/productos/' + encodeURIComponent(archivo.name);
    campo.setCustomValidity(campo.value.length > campo.maxLength ? 'El nombre del archivo es demasiado largo.' : '');
});

function iniciarDemostracion() {
    const semanas = [
        { inicio: '2026-11-05', ventas: [2600,3100,2800,3950,3200,4100,5100], envios: [4,8,16,58],
          anterior: 22030, pedidosAnteriores: 78,
          pedidos: [['#BIP-1086','María González',580,'Por preparar'],['#BIP-1085','Carlos Mendoza',320,'En tránsito'],['#BIP-1084','Sofía Ramírez',745,'Listo para enviar']] },
        { inicio: '2026-10-29', ventas: [2400,2830,2600,3400,3100,3600,4100], envios: [3,7,14,54],
          anterior: 21000, pedidosAnteriores: 73,
          pedidos: [['#BIP-1000','Laura Torres',410,'Por preparar'],['#BIP-0999','Jorge Díaz',270,'En tránsito'],['#BIP-0998','Ana Ruiz',535,'Entregado']] }
    ];
    const administradores = [
        ['Ana Martínez','Superadmin.','Activo'], ['Luis Pérez','Operaciones','Activo'],
        ['Elena Ruiz','Catálogo','Invitación']
    ];
    const pesosEnteros = new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
    const clave = 'bbp.panel.demo.v1';
    let cambios = { productos: [], invitaciones: [] };
    try {
        const datos = JSON.parse(localStorage.getItem(clave));
        if (Array.isArray(datos?.productos) && Array.isArray(datos?.invitaciones)) cambios = datos;
    } catch { /* La vista también funciona durante la sesión. */ }

    function fila(valores) {
        const li = elemento('li', undefined, 'fila');
        for (const valor of valores) li.append(elemento('span', valor));
        return li;
    }

    function fechaDia(semana, indice) {
        const fecha = new Date(semana.inicio + 'T12:00:00');
        fecha.setDate(fecha.getDate() + indice);
        return fecha;
    }

    function actualizar() {
        const semana = semanas[porId('semana').value];
        const total = semana.ventas.reduce((a,b) => a+b,0);
        const pedidos = semana.envios.reduce((a,b) => a+b,0);
        const tarjetas = [
            ['Ventas de la semana',pesos.format(total),'+' + ((total / semana.anterior - 1)*100).toFixed(1) + '% vs. semana anterior'],
            ['Pedidos recibidos',pedidos,'+' + (pedidos - semana.pedidosAnteriores) + ' pedidos esta semana'],
            ['Envíos pendientes',semana.envios[0] + semana.envios[1],semana.envios[0] + ' requieren preparación'],
        ];
        porId('demo-metricas').replaceChildren(...tarjetas.map(([nombre,valor,nota], i) => {
            const tarjeta = elemento('article');
            tarjeta.append(elemento('p',nombre),elemento('strong',valor),elemento('small',nota,i === 2 ? 'alerta' : ''));
            return tarjeta;
        }));
        const selector = porId('semana');
        porId('demo-periodo').textContent = 'Ingresos diarios · ' + selector.selectedOptions[0].text;
        porId('grafica').replaceChildren(...semana.ventas.map((venta,i) => {
            const dia = elemento('li');
            const barra = elemento('span',undefined,'barra');
            barra.style.height = (venta / Math.max(...semana.ventas) * 76) + 'px';
            const fecha = fechaDia(semana,i);
            dia.append(elemento('span',pesosEnteros.format(venta)),barra,
                elemento('span',fecha.toLocaleDateString('es-MX',{weekday:'short'}) + ' ' + fecha.getDate()));
            return dia;
        }));
        const estados = ['Por preparar','Listos para enviar','En tránsito','Entregados esta semana'];
        porId('envios').replaceChildren(...estados.map((estado,i) => fila([estado,semana.envios[i]])));
        porId('pedidos').replaceChildren(...semana.pedidos.map(([id,nombre,importe,estado]) => {
            const nodo = fila([id,nombre,pesosEnteros.format(importe)]);
            nodo.firstChild.append(elemento('small',estado,estado === 'Por preparar' ? 'alerta' : ''));
            return nodo;
        }));
        const equipo = cambios.invitaciones.map(i => [i.nombre,i.rol,'Invitación']);
        porId('equipo').replaceChildren(...[...administradores,...equipo].map(persona => {
            const nodo = fila(persona);
            if (persona[2] === 'Invitación') nodo.lastChild.className = 'alerta';
            return nodo;
        }));
    }

    porId('semana').addEventListener('change', actualizar);
    porId('demo-exportar').addEventListener('click', () => {
        const semana = semanas[porId('semana').value];
        const lineas = semana.ventas.map((venta,i) => {
            const fecha = fechaDia(semana,i);
            return [fecha.toLocaleDateString('es-MX'),venta].join(',');
        });
        const csv = ['Fecha,Ventas (MXN)',...lineas,'Total,' + semana.ventas.reduce((a,b) => a+b,0)].join('\r\n');
        const url = URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
        const enlace = elemento('a');
        enlace.href = url;
        enlace.download = 'BBP-ventas-' + semana.inicio + '.csv';
        enlace.click();
        setTimeout(() => URL.revokeObjectURL(url),1000);
    });

    const dialogo = porId('invitacion');
    document.querySelector('[data-abrir="invitacion"]').onclick = () => dialogo.showModal();
    const form = dialogo.querySelector('form');
    dialogo.querySelector('[data-cerrar]').onclick = () => dialogo.close();
    form.addEventListener('input', e => e.target.setCustomValidity(''));
    form.addEventListener('submit', e => {
        e.preventDefault();
        for (const campo of form.querySelectorAll('input')) {
            if (!campo.value.trim()) {
                campo.setCustomValidity('Escribe un valor.');
                campo.reportValidity();
                return;
            }
        }
        const datos = new FormData(form);
        const nombre = datos.get('nombre').trim();
        let mensaje;
        const correo = datos.get('correo').trim().toLowerCase();
        if (cambios.invitaciones.some(i => i.correo === correo)) {
            form.elements.correo.setCustomValidity('Ya registraste una invitación para este correo.');
            form.elements.correo.reportValidity();
            return;
        }
        cambios.invitaciones.push({nombre,correo,rol:datos.get('rol')});
        mensaje = 'Invitación registrada en la demo.';
        try { localStorage.setItem(clave,JSON.stringify(cambios)); }
        catch { mensaje += ' El cambio solo estará disponible durante esta sesión.'; }
        form.reset();
        dialogo.close();
        actualizar();
        porId('aviso').textContent = mensaje;
    });
    actualizar();
}
