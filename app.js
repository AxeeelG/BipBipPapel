//obtener productos
async function mostrarProductos() {
    const productos = await obtenerProductos();

    //selecciona el catalogo
    const catalogo = document.querySelector(".catalogo");
    //se va al DOM
    catalogo.innerHTML = "";

    productos.forEach(producto => {
        console.log("Recuperamos productos app.js" + producto)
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
               <a href="carrito.html" ><button type="button" class="btn-carrito" aria-label="Agregar al carrito"><i class="ti ti-shopping-cart"></i></button></a>
                </div>
            </article>
        `;
    });

}



// 2. Configurar el listener del formulario
function inicializarFormulario() {
    const formulario = document.getElementById("guardarProducto");

    if (!formulario) {
        console.error("No se encontró ningún <form> con id='guardarProducto'");
        return;
    }

    formulario.addEventListener("submit", async (e) => {
        e.preventDefault();
        const datos = new FormData(formulario);

        const nombre = datos.get("nombre").trim();
        const categoria = datos.get("categoria");
        const stock = datos.get("stock");
        const precio = datos.get("precio");
        const archivo = document.getElementById("ProductoImagen").files[0];

        if (!archivo) {
            console.error("Selecciona una imagen.");
            return;
        }

        const nuevoProducto = {
            nombreProducto: nombre,
            categoria: {
                id_categoria: Number(categoria)
            },
            stock: Number(stock),
            precio: Number(precio),
            imagen: `../assets/img/productos/${encodeURIComponent(archivo.name)}`
        };

        console.log("Producto que se enviará:", nuevoProducto);


        try {
            const resultado = await guardarProductos(nuevoProducto);

            console.log("Producto guardado:", resultado);

            if (resultado) {
                alert("Producto guardado correctamente");
                window.location.reload();
            }
        } catch (error) {
            console.error("Error al guardar el producto:", error);
        }
        console.log("Ruta que se guardará:", archivo);

    });


}

// Ejecutar cuando el HTML esté listo
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarFormulario);
} else {
    inicializarFormulario();
}


async function mostrarProductosAdmin() {
    const productosAdmin = await obtenerProductos();

    //selecciona el catalogo
    const tabla = document.querySelector("#TablaProducto tbody");
    //se va al DOM
    tabla.innerHTML = "";


    productosAdmin.forEach(producto => {
        console.log("Recuperamos productos app.js" + productosAdmin)

        //agrega nueva tarjeta
        tabla.innerHTML += `
 <tr>
              <td> <h3>${producto.id_producto}</h3></td>
                <td> <h3>${producto.nombreProducto}</h3></td>
                <td> <h3>${producto.categoria.id_categoria}</h3></td>
                <td> <h3>${producto.precio}</h3></td>
                <td> <h3>${producto.stock}</h3></td>
            </tr>
        `;
    });


}


mostrarProductos();
mostrarProductosAdmin();