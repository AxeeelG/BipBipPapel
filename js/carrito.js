let productos = [];
const claveCarrito = "bbp.carrito.v1";
const costoEnvio = 50;
const compraMinima = 500;
const codigoDescuento = "BBP10";

const moneda = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
});

function porId(id) {
    return document.getElementById(id);
}

// 2. Recuperar el carrito al abrir la página
function cargarCarrito() {
    try {
        const guardado = localStorage.getItem(claveCarrito);

        if (guardado !== null) {
            const datos = JSON.parse(guardado);
            const cantidades = {};

            for (const producto of productos) {
                const cantidad = datos.cantidades?.[producto.id];
                const esValida = Number.isInteger(cantidad)
                    && cantidad >= 0
                    && cantidad <= 99;

                cantidades[producto.id] = esValida ? Math.min(cantidad, producto.stock) : 0;
            }

            return {
                cantidades,
                cupon: datos.cupon === codigoDescuento ? codigoDescuento : ""
            };
        }
    } catch {
        // Si el navegador bloquea el almacenamiento, se puede seguir en esta visita.
    }

    return {
        cantidades: {},
        cupon: ""
    };
}

let carrito;

function guardarCarrito() {
    try {
        localStorage.setItem(claveCarrito, JSON.stringify(carrito));
    } catch {
        porId("mensaje").textContent =
            "Los cambios solo se conservarán durante esta visita.";
    }
}

function calcularSubtotal() {
    let subtotal = 0;

    for (const producto of productos) {
        subtotal += producto.precio * (carrito.cantidades[producto.id] ?? 0);
    }

    return subtotal;
}

// 3. Crear una fila usando el <template id="producto"> del HTML
function crearFila(producto, cantidad) {
    const plantilla = porId("producto");
    const fila = plantilla.content.firstElementChild.cloneNode(true);

    fila.dataset.id = producto.id;
    fila.querySelector("img").src = producto.foto;
    fila.querySelector(".identidad strong").textContent = producto.nombre;
    fila.querySelector(".identidad small").textContent = producto.detalle;
    fila.querySelector(".precio").textContent = moneda.format(producto.precio);
    fila.querySelector(".cantidad span").textContent = cantidad;
    fila.querySelector(".importe strong").textContent =
        moneda.format(producto.precio * cantidad);

    const menos = fila.querySelector('[data-accion="menos"]');
    const mas = fila.querySelector('[data-accion="mas"]');
    const quitar = fila.querySelector('[data-accion="quitar"]');

    menos.disabled = cantidad === 1;
    mas.disabled = cantidad >= producto.stock;

    menos.setAttribute("aria-label", "Restar una unidad de " + producto.nombre);
    mas.setAttribute("aria-label", "Sumar una unidad de " + producto.nombre);
    quitar.setAttribute("aria-label", "Eliminar " + producto.nombre);

    return fila;
}

// 4. Actualizar la lista y el resumen cada vez que cambia el carrito
function mostrarCarrito() {
    const lista = porId("lista");
    lista.replaceChildren();

    let piezas = 0;

    for (const producto of productos) {
        const cantidad = carrito.cantidades[producto.id];

        if (cantidad > 0) {
            lista.append(crearFila(producto, cantidad));
            piezas += cantidad;
        }
    }

    const estaVacio = piezas === 0;
    const subtotal = calcularSubtotal();
    const envio = estaVacio ? 0 : costoEnvio;
    const descuento = carrito.cupon === codigoDescuento ? subtotal * 0.10 : 0;
    const total = subtotal - descuento + envio;
    const etiqueta = piezas === 1 ? "producto" : "productos";

    porId("unidades").textContent = `(${piezas} ${etiqueta})`;
    porId("subtotal").textContent = moneda.format(subtotal);
    porId("envio").textContent = moneda.format(envio);
    porId("descuento").textContent = "−" + moneda.format(descuento);
    porId("total").textContent = moneda.format(total);

    porId("fila-descuento").hidden = descuento === 0;
    porId("vacio").hidden = !estaVacio;
    porId("cupon").hidden = estaVacio;
    porId("pago").disabled = estaVacio;

    porId("mensaje-cupon").textContent = descuento > 0
        ? "Cupón BBP10 aplicado. Tienes 10 % de descuento en tus productos."
        : "";
}

async function iniciarCarrito() {
    porId("pago").closest("a").addEventListener("click", evento => evento.preventDefault());
    porId("pago").disabled = true;
    try {
        productos = await productosDelCarrito();
    } catch {
        porId("mensaje").textContent = "No se pudo cargar el carrito. Recarga la página.";
        return;
    }
    carrito = cargarCarrito();
    mostrarCarrito();
}

// 5. Escuchar los botones de sumar, restar y eliminar
porId("lista").addEventListener("click", function (evento) {
    const boton = evento.target.closest("button[data-accion]");

    if (!boton || boton.disabled) return;

    const id = boton.closest("li").dataset.id;
    const accion = boton.dataset.accion;

    switch (accion) {
        case "mas":
            carrito.cantidades[id]++;
            break;
        case "menos":
            carrito.cantidades[id]--;
            break;
        case "quitar":
            carrito.cantidades[id] = 0;
            break;
        default:
            return;
    }

    if (calcularSubtotal() === 0) {
        carrito.cupon = "";
    }

    porId("mensaje").textContent = "";
    guardarCarrito();
    mostrarCarrito();

    // Conserva el foco al usar los controles con el teclado.
    const fila = porId("lista").querySelector(`[data-id="${id}"]`);
    const siguienteControl =
        fila?.querySelector(`[data-accion="${accion}"]:enabled`)
        || fila?.querySelector("button:enabled")
        || porId("lista").querySelector("button:enabled")
        || porId("vacio").querySelector("a");

    siguienteControl.focus();
});

// 6. Aplicar el cupón de descuento
porId("form-cupon").addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (!carrito) return;
    const codigo = porId("codigo").value.trim().toUpperCase();

    if (codigo !== codigoDescuento) {
        porId("mensaje-cupon").textContent = "Ese código no es válido.";
        return;
    }

    carrito.cupon = codigoDescuento;
    guardarCarrito();
    mostrarCarrito();
});

// 7. Validar la compra mínima antes de pasar a la página de compra
porId("pago").addEventListener("click", function () {
    const faltante = compraMinima - calcularSubtotal();

    if (faltante > 0) {
        porId("mensaje").textContent =
            `Agrega ${moneda.format(faltante)} en productos para alcanzar la compra mínima de $500 MXN.`;
        return;
    }

    window.location.href = "compra.html";
});

// Reflejar los cambios si el carrito también está abierto en otra pestaña.
window.addEventListener("storage", function (evento) {
    if (!carrito) return;
    if (evento.key === claveCarrito || evento.key === null) {
        carrito = cargarCarrito();
        porId("mensaje").textContent = "";
        mostrarCarrito();
    }
});

iniciarCarrito();
