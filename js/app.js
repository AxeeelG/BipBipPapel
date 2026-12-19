//obtener productos
async function mostrarProductos() {

    const productos = await obtenerProductos();
    renderizarProductos(productos);
    document.querySelector(".catalogo").addEventListener("click", function (evento) {
        const boton = evento.target.closest(".btn-carrito");
        if (!boton) return;
        const producto = productos.find(item => String(item.id_producto) === boton.dataset.id);
        try {
            const agregado = agregarAlCarrito(producto);
            mostrarBurbuja(boton, agregado ? "Agregado al carrito" : "Sin más existencias");
        } catch {
            mostrarBurbuja(boton, "No se pudo guardar el carrito");
        }
    });
}
    function renderizarProductos(productos) {
//selecciona el catalogo
    const catalogo = document.querySelector(".catalogo");
//se va al DOM
    catalogo.innerHTML = "";

    productos.forEach(producto => {
//agrega nueva tarjeta
        catalogo.innerHTML += `
            <article class="producto">

                <img src="${producto.imagen}"
                     alt="${producto.nombreProducto}">

                <div class="producto-info">
    
                    <h3>${producto.nombreProducto}</h3>

                    <span class="precio">
                        $${producto.precio} MXN
                    </span>

                    <button type="button" class="btn-carrito" aria-label="Agregar al carrito" data-id="${producto.id_producto}">
                         <i class="ti ti-shopping-cart"></i>
                    </button>

                </div>

            </article>
            `;
        });
    }
            function agregarAlCarrito(producto){
        const carrito = JSON.parse(
            localStorage.getItem("bbp.carrito.v1")
        ) || {
            cantidades:{},
            cupon: ""
        };
        const id = producto.id_producto;
        const cantidad =
        carrito.cantidades[id]|| 0;
        if(cantidad>=Math.min(producto.stock,99)) {
            return false;
        }
        carrito.cantidades[id]= cantidad  + 1;
        localStorage.setItem(
            "bbp.carrito.v1",
            JSON.stringify(carrito)
        );
        return true;
    }

if (document.querySelector(".catalogo")) {
    mostrarProductos().catch(() => {
        document.querySelector(".catalogo").textContent = "No se pudieron cargar los productos.";
    });
}

async function productosDelCarrito() {
    const datos = await obtenerProductos();
    return datos.map(producto => ({
        id: String(producto.id_producto),
        nombre: producto.nombreProducto,
        detalle: producto.descripcion_producto,
        precio: producto.precio,
        foto: producto.imagen,
        stock: Math.min(producto.stock, 99)
    }));
}

function recordarRegistro(usuario) {
    try {
        sessionStorage.setItem("bbp.registro", JSON.stringify({
            id: usuario.id_usuario,
            correo: usuario.correo_usuario
        }));
    } catch {
        // El registro ya se guardó aunque el navegador bloquee el almacenamiento.
    }
}

async function enviarContacto(nombre, correo, telefono, mensaje) {
    const registro = JSON.parse(sessionStorage.getItem("bbp.registro"));
    if (!registro?.id || registro.correo?.toLowerCase() !== correo.toLowerCase()) {
        return false;
    }
    const resultado = await crearMensaje({
        usuario: { id_usuario: registro.id },
        asunto: "Contacto desde la tienda",
        mensaje: nombre + " · " + telefono + "\n" + mensaje,
        fecha_mensaje: new Date().toISOString()
    });
    if (!resultado?.id_mensaje) throw new Error("Envío sin confirmar");
    return true;
}
    