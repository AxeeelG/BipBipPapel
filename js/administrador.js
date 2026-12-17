'use strict';

const semanas = [
    { inicio: '2026-11-05', ventas: [2600,3100,2800,3950,3200,4100,5100], envios: [4,8,16,58],
      anterior: 22030, pedidosAnteriores: 78,
      pedidos: [['#BIP-1086','María González',580,'Por preparar'],['#BIP-1085','Carlos Mendoza',320,'En tránsito'],['#BIP-1084','Sofía Ramírez',745,'Listo para enviar']] },
    { inicio: '2026-10-29', ventas: [2400,2830,2600,3400,3100,3600,4100], envios: [3,7,14,54],
      anterior: 21000, pedidosAnteriores: 73,
      pedidos: [['#BIP-1000','Laura Torres',410,'Por preparar'],['#BIP-0999','Jorge Díaz',270,'En tránsito'],['#BIP-0998','Ana Ruiz',535,'Entregado']] }
];
const productos = [
    ['Cuaderno Clásico','Cuadernos',127,7], 
    ['Plumas Gel','Plumas',97,40],
    ['Libreta Espiral','Libretas',80,28], 
    ['Marcadores Pastel','Papelería',84,50],
    ['Borrador','Accesorios',46,120]
];
const administradores = [
    ['Ana Martínez','Superadmin.','Activo'], ['Luis Pérez','Operaciones','Activo'],
    ['Elena Ruiz','Catálogo','Invitación']
];
const porId = id => document.getElementById(id);
const pesos = new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'});
const pesosEnteros = new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});
const clave = 'bbp.panel.demo.v1';
let cambios = { productos: [], invitaciones: [] };
try {
    const datos = JSON.parse(localStorage.getItem(clave));
    if (Array.isArray(datos?.productos) && Array.isArray(datos?.invitaciones)) cambios = datos;
} catch { /* La vista también funciona durante la sesión. */ }

function elemento(tipo, texto, clase) {
    const nodo = document.createElement(tipo);
    if (texto !== undefined) nodo.textContent = texto;
    if (clase) nodo.className = clase;
    return nodo;
}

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
    const lista = [...cambios.productos, ...productos];
    const bajos = lista.filter(p => p[3] < 10).length;
    const tarjetas = [
        ['Ventas de la semana',pesos.format(total),'+' + ((total / semana.anterior - 1)*100).toFixed(1) + '% vs. semana anterior'],
        ['Pedidos recibidos',pedidos,'+' + (pedidos - semana.pedidosAnteriores) + ' pedidos esta semana'],
        ['Envíos pendientes',semana.envios[0] + semana.envios[1],semana.envios[0] + ' requieren preparación'],
        ['Productos en catálogo',245 + cambios.productos.length,bajos + (bajos === 1 ? ' producto con stock bajo' : ' productos con stock bajo')]
    ];
    porId('metricas').replaceChildren(...tarjetas.map(([nombre,valor,nota], i) => {
        const tarjeta = elemento('article');
        tarjeta.append(elemento('p',nombre),elemento('strong',valor),elemento('small',nota,i === 2 ? 'alerta' : ''));
        return tarjeta;
    }));
    const selector = porId('semana');
    porId('periodo').textContent = 'Ingresos diarios · ' + selector.selectedOptions[0].text;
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
    /*
    porId('inventario').replaceChildren(...lista.map(producto => {
        const tr = elemento('tr');
        for (const valor of producto) tr.append(elemento('td',valor));
        const bajo = producto[3] < 10;
        tr.append(elemento('td',bajo ? 'Stock bajo' : 'Disponible',bajo ? 'alerta' : ''));
        return tr;
    }));
    */
    const equipo = cambios.invitaciones.map(i => [i.nombre,i.rol,'Invitación']);
    porId('equipo').replaceChildren(...[...administradores,...equipo].map(persona => {
        const nodo = fila(persona);
        if (persona[2] === 'Invitación') nodo.lastChild.className = 'alerta';
        return nodo;
    }));
}

porId('semana').addEventListener('change', actualizar);
porId('exportar').addEventListener('click', () => {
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

for (const boton of document.querySelectorAll('[data-abrir]')) {
    boton.addEventListener('click',() => porId(boton.dataset.abrir).showModal());
}
for (const dialogo of document.querySelectorAll('.panel dialog')) {
    const form = dialogo.querySelector('form');
    dialogo.querySelector('[data-cerrar]').onclick = () => dialogo.close();
   form.addEventListener('input', e => e.target.setCustomValidity(''));

// El formulario de productos se procesa en el otro archivo.
if (dialogo.id === 'producto') continue;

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
        if (dialogo.id === 'producto') {
            cambios.productos.unshift([nombre,datos.get('categoria').trim(),0,Number(datos.get('stock'))]);
            mensaje = 'Producto agregado al inventario de prueba.';
        } else {
            const correo = datos.get('correo').trim().toLowerCase();
            if (cambios.invitaciones.some(i => i.correo === correo)) {
                form.elements.correo.setCustomValidity('Ya registraste una invitación para este correo.');
                form.elements.correo.reportValidity();
                return;
            }
            cambios.invitaciones.push({nombre,correo,rol:datos.get('rol')});
            mensaje = 'Invitación registrada en la demo.';
        }
        try { localStorage.setItem(clave,JSON.stringify(cambios)); }
        catch { mensaje += ' El cambio solo estará disponible durante esta sesión.'; }
        form.reset();
        dialogo.close();
        actualizar();
        porId('aviso').textContent = mensaje;
    });
}
actualizar();
