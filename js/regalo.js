
/* ==========================================
   ELEMENTOS PRINCIPALES DEL REGALO
   ========================================== */

// Lista de productos
const listaProductos = document.querySelector("#lista-productos");

// Total de productos
const totalProductos = document.querySelector("#total-productos");

// Opciones de cajas
const opcionesCaja = document.querySelector("#opciones-caja");

// Imagen de vista previa
const imagenVistaPrevia = document.querySelector("#imagen-vista-previa");

// Resumen de productos
const listaSeleccionados = document.querySelector("#lista-seleccionados");

// Total del regalo
const totalRegalo = document.querySelector("#total-regalo");

// Campo para escribir el mensaje
const mensajeRegalo = document.querySelector("#mensaje-regalo");

// Contador del mensaje
const contadorMensaje = document.querySelector("#contador-mensaje");

// Botones principales
const botonCancelar = document.querySelector("#btn-cancelar");
const botonAgregarCarrito = document.querySelector("#btn-agregar-carrito");


// Obtener los tres productos de la página
const productos = document.querySelectorAll("#lista-productos > .row");


/* ==========================================
   CALCULAR TOTAL DE LOS PRODUCTOS
   ========================================== */

function actualizarTotal() {

    // Comenzar el cálculo desde cero
    let total = 0;

    // Recorrer cada producto
    productos.forEach((producto) => {

        // Obtener el precio y la cantidad
        const precio = producto.querySelector("strong");
        const cantidad = producto.querySelector("input");

        // Convertir el precio y la cantidad en números
        const valorPrecio = Number(precio.textContent.replace(/[^0-9.]/g, ""));
        const valorCantidad = Number(cantidad.value);

        // Multiplicar el precio por la cantidad
        total += valorPrecio * valorCantidad;

    });

    // Mostrar el resultado en la página
    totalProductos.textContent = `$${total} MXN`;

    totalRegalo.textContent = `$${total} MXN`;

}


/* ==========================================
   CONTROL DE CANTIDADES DE PRODUCTOS
   ========================================== */

// Recorrer cada producto
productos.forEach((producto) => {

    // Obtener los botones y el campo de cantidad
    const botones = producto.querySelectorAll("button");
    const cantidad = producto.querySelector("input");

    // Identificar los botones
    const botonRestar = botones[0];
    const botonSumar = botones[1];


    // Disminuir la cantidad
    botonRestar.addEventListener("click", () => {

        let valor = Number(cantidad.value);

        // Evitar cantidades menores que cero
        if (valor > 0) {
            valor--;
        }

        // Mostrar la nueva cantidad
        cantidad.value = valor;

        // Actualizar los precios
        actualizarTotal();

         // Actualizar el resumen de productos seleccionados
        actualizarResumen();

    });


    // Aumentar la cantidad
    botonSumar.addEventListener("click", () => {

        let valor = Number(cantidad.value);

        // Aumentar una unidad
        valor++;

        // Mostrar la nueva cantidad
        cantidad.value = valor;

        // Actualizar los precios
        actualizarTotal();

        // Actualizar el resumen de productos seleccionados
        actualizarResumen();

    });

});


// Calcular el total al abrir la página
actualizarTotal();



/* ==========================================
   SELECCIONAR LA CAJA DE REGALO
   ========================================== */

// Al iniciar, ninguna caja está seleccionada
let cajaSeleccionada = "";

// Saber si la persona eligió una caja
let cajaElegidaPorUsuario = false;

// Obtener todas las cajas disponibles
const cajas = opcionesCaja.querySelectorAll(".card");

// Quitar cualquier selección inicial
cajas.forEach((caja) => {
    caja.classList.remove("border-success");

    const etiqueta = caja.querySelector(".badge");

    if (etiqueta) {
        etiqueta.remove();
    }

    // Detectar cuando hacemos clic en una caja
    caja.addEventListener("click", () => {

        // Quitar la selección de todas las cajas
        cajas.forEach((opcion) => {
            opcion.classList.remove("border-success");

            const etiquetaAnterior = opcion.querySelector(".badge");

            if (etiquetaAnterior) {
                etiquetaAnterior.remove();
            }
        });

        // Marcar la caja elegida
        caja.classList.add("border-success");

        // Guardar el nombre de la caja
        cajaSeleccionada = caja.querySelector("h3").textContent.trim();

        // Indicar que el usuario eligió una caja
        cajaElegidaPorUsuario = true;

        // Crear etiqueta de selección
        const etiqueta = document.createElement("span");
        etiqueta.classList.add("badge", "bg-success", "mt-2");
        etiqueta.textContent = "Seleccionada";

        caja.querySelector(".card-body").appendChild(etiqueta);

        // Actualizar la imagen de vista previa
        const imagenCaja = caja.querySelector("img");

        if (imagenCaja) {
            imagenVistaPrevia.src = imagenCaja.src;
            imagenVistaPrevia.alt = `Regalo en ${cajaSeleccionada}`;
        }

        // Actualizar el resumen
        actualizarResumen();

        console.log("Caja seleccionada:", cajaSeleccionada);
    });
});


/* ==========================================
   ACTUALIZAR EL RESUMEN DEL REGALO --TU REGALO--
   ========================================== */

// Nombres de los productos
const nombresProductos = [
    "Libreta ilustrada",
    "Pluma de gel",
    "Stickers Kawaii"
];

// Mostrar la caja y los productos elegidos
function actualizarResumen() {

    // Mostrar la caja solamente si hay una seleccionada
    let resumen = "";

    if (cajaSeleccionada !== "") {
        resumen = `
            <p class="small mb-3 fw-bold text-center">
                ${cajaSeleccionada}
            </p>
        `;
    }

    // Recorrer los productos
    productos.forEach((producto, indice) => {

        // Obtener la cantidad elegida
        const cantidad = Number(
            producto.querySelector("input").value
        );

        // Mostrar los productos que tengan cantidad
        if (cantidad > 0) {
            resumen += `
                <p class="small mb-2">
                    ${nombresProductos[indice]}
                    <span class="float-end">x${cantidad}</span>
                </p>
            `;
        }
    });

    // Mostrar el resumen en la página
    listaSeleccionados.innerHTML = resumen;
}

// Mostrar el resumen al abrir la página
actualizarResumen();


/* ==========================================
   CONTADOR DEL MENSAJE PERSONALIZADO
   ========================================== */

// Detectar cuando escribimos en el mensaje
mensajeRegalo.addEventListener("input", () => {

    // Contar los caracteres escritos
    const cantidadCaracteres = mensajeRegalo.value.length;

    // Mostrar la cantidad de caracteres
    contadorMensaje.textContent = `${cantidadCaracteres}/200`;

});

// Mostrar el contador al abrir la página
contadorMensaje.textContent = `${mensajeRegalo.value.length}/200`;


/* ==========================================
   BOTÓN CANCELAR
   ========================================== */

// Detectar cuando presionamos Cancelar
botonCancelar.addEventListener("click", () => {

    // Comprobar si algún producto tiene una cantidad diferente de 1
    let productosModificados = false;

    productos.forEach((producto) => {
        const cantidad = Number(
            producto.querySelector("input").value
        );

        if (cantidad !== 1) {
            productosModificados = true;
        }
    });

    // Comprobar si se eligió una caja
    const cajaModificada = cajaElegidaPorUsuario;

    // Comprobar si se escribió un mensaje
    const mensajeModificado = mensajeRegalo.value.trim() !== "";

    // Comprobar si existe algún cambio
    const hayCambios =
        productosModificados ||
        cajaModificada ||
        mensajeModificado;

    // Comprobar si todos los productos están en cero
    const productosEnCero = Array.from(productos).every((producto) => {
        return Number(producto.querySelector("input").value) === 0;
    });

    // Si todos están en cero y no se eligió caja ni se escribió mensaje
    if (productosEnCero && !cajaModificada && !mensajeModificado) {
        alert(
            "¡Tu regalo sigue esperando! 🎁\n\n" +
            "Aún no has realizado ninguna personalización.\n\n" +
            "Puedes elegir tus productos, seleccionar una caja " +
            "o escribir un mensaje.\n\n" +
            "¡Crea un regalo especial con Bip Bip Papel!"
        );

        return;
    }

    // Preguntar si desea cancelar
    const confirmar = confirm(
        "¿Seguro que deseas cancelar? Se perderán los cambios realizados."
    );

    // Si no confirma, conservar los cambios
    if (!confirmar) {
        return;
    }

    // Regresar todos los productos a cantidad 1
    productos.forEach((producto) => {
        producto.querySelector("input").value = 1;
    });

    // Quitar la selección de todas las cajas
    cajas.forEach((caja) => {
        caja.classList.remove("border-success");

        const etiqueta = caja.querySelector(".badge");

        if (etiqueta) {
            etiqueta.remove();
        }
    });

    // Dejar las cajas sin seleccionar
    cajaSeleccionada = "";
    cajaElegidaPorUsuario = false;

    // Restablecer la imagen predeterminada del regalo
    imagenVistaPrevia.src = "../assets/img/cajasderegalos/caja regalo set.png";

    // Borrar el mensaje personalizado
    mensajeRegalo.value = "";

    // Reiniciar el contador
    contadorMensaje.textContent = "0/200";

    // Actualizar los precios y el resumen
    actualizarTotal();
    actualizarResumen();

    }); // Cierra el evento del botón Cancelar


/* ==========================================
   BOTÓN AGREGAR AL CARRITO
   ========================================== */

// Detectar cuando presionamos Agregar al carrito
botonAgregarCarrito.addEventListener("click", () => {

    // Guardar los productos seleccionados
    const productosElegidos = [];

    // Recorrer los productos
    productos.forEach((producto, indice) => {

        // Obtener la cantidad elegida
        const cantidad = Number(
            producto.querySelector("input").value
        );

        // Agregar solamente productos con cantidad mayor a cero
        if (cantidad > 0) {

            // Obtener el precio del producto
            const precio = Number(
                producto.querySelector("strong").textContent.replace(/[^0-9.]/g, "")
            );

            productosElegidos.push({
                nombre: nombresProductos[indice],
                cantidad: cantidad,
                precio: precio
            });
        }
    });

    // Comprobar que haya productos
    if (productosElegidos.length === 0) {
        alert("Debes seleccionar al menos un producto.");
        return;
    }

    // Comprobar que se haya elegido una caja
    if (cajaSeleccionada === "") {
        alert("Por favor, selecciona una caja para tu regalo.");
        return;
    }

    // Guardar toda la información del regalo
    const regalo = {
        caja: cajaSeleccionada,
        productos: productosElegidos,
        mensaje: mensajeRegalo.value.trim(),
        total: Number(
            totalRegalo.textContent.replace(/[^0-9.]/g, "")
        )
    };

    // Mostrar la información del regalo en la consola
    console.log("Información del regalo:", regalo);
    
    // Mostrar el mensaje personalizado o indicar que no se escribió uno
    const mensajeFinal = regalo.mensaje !== ""
        ? regalo.mensaje
        : "Sin mensaje personalizado";

    // Mostrar la información del regalo
    alert(
        "¡Tu regalo está listo!\n\n" +
        "Caja: " + regalo.caja + "\n" +
        "Productos: " + regalo.productos.length + "\n" +
        "Mensaje: " + mensajeFinal + "\n" +
        "Total: $" + regalo.total + " MXN\n\n" +
        "Esta información está lista para enviarse al carrito."
    );


});
