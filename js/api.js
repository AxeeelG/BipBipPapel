// Direccion del backend
const API_URL = "/bipbippapel/v1";

async function solicitar(url, opciones) {
    const respuesta = await fetch(url, opciones);
    if (!respuesta.ok) {
        throw new Error("Error HTTP " + respuesta.status);
    }
    return respuesta;
}


// PRODUCTOS 

// Obtener productos
async function obtenerProductos() {
    const respuesta = await solicitar(
        API_URL + "/findAllProductos"
    );

    return await respuesta.json();
}

// Buscar productos por nombre
async function buscarProductosPorNombre(nombre) {
    const respuesta = await solicitar(API_URL + "/findAllProductos/search?nombreProducto="+ encodeURIComponent(nombre)
    );
return await respuesta.json();
}
// Crear producto
async function crearProducto(datos) {
    const respuesta = await solicitar(API_URL + "/findAllProductos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );
return await respuesta.json();
}
// Actualizar producto
async function actualizarProducto(id, datos) {
    const respuesta = await solicitar(
        API_URL + "/findAllProductos/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );
return await respuesta.json();
}
// Eliminar producto
async function eliminarProducto(id) {
    const respuesta = await solicitar(API_URL + "/findAllProductos/" + id, {
            method: "DELETE"
        }
    );
return await respuesta.text();
}
// CATEGORIAS 

// Obtener categorias
async function obtenerCategorias() {
    const respuesta = await solicitar(API_URL + "/findAllCategorias");
return await respuesta.json();
}
// USUARIOS 

// Registrar usuario
async function crearUsuario(datos) {
    const respuesta = await solicitar( API_URL + "/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );
return await respuesta.json();
}


// CONTACTO

// Enviar mensaje
async function crearMensaje(datos) {
    const respuesta = await solicitar(API_URL + "/mensajes-contacto", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );
return await respuesta.json();
}

// Consultar mensajes
async function obtenerMensajes() {
    const respuesta = await solicitar(API_URL + "/mensajes-contacto" );

    return await respuesta.json();
}
//  PEDIDOS 

// Crear pedido
async function crearPedido(datos) {
   const respuesta = await solicitar(API_URL + "/findAllOrders", {method: "POST",headers: {
             "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );
return await respuesta.json();
}
// Obtener pedidos
async function obtenerPedidos() {
    const respuesta = await solicitar(
        API_URL + "/findAllOrders"
    );

    return await respuesta.json();
}
// DETALLE PEDIDO

// Crear detalle del pedido
async function crearDetallePedido(datos) {const respuesta = await solicitar(API_URL + "/findAllOrderDetails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        }
    );

    return await respuesta.json();
}
// Sesión y permisos del panel
async function iniciarSesion(correo, clave) {
    const respuesta = await solicitar(API_URL + '/usuarios/sesion', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({correo_usuario: correo, contrasenia: clave})
    });
    return respuesta.json();
}

async function sesionActual() {
    const respuesta = await solicitar(API_URL + '/usuarios/sesion');
    return respuesta.json();
}

async function cerrarSesion() {
    await solicitar(API_URL + '/usuarios/sesion', {method: 'DELETE'});
    sessionStorage.removeItem('bbp.registro');
    window.location.replace(document.querySelector('a[href$="login.html"]')?.href || 'login.html');
}

async function obtenerUsuarios() {
    const respuesta = await solicitar(API_URL + '/usuarios');
    return respuesta.json();
}

async function asignarRol(id, rol) {
    const respuesta = await solicitar(API_URL + '/usuarios/' + id + '/rol', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({rol_usuario: rol})
    });
    return respuesta.json();
}
