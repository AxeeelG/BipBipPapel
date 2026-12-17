//direcciion del backend
const API_URL = "http://localhost:8080/bipbippapel/v1";

async function obtenerProductos() {
    // peticion
    const respuesta = await fetch(
        API_URL + "/findAllProductos"

    );
    // convertimos json a js
    const productos = await respuesta.json();
    console.log(productos)
   
    return productos;

}

//Funcion para guardar nuevo producto
async function guardarProductos(nuevoProducto) {
    const respuesta = await fetch(`${API_URL}/findAllProductos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevoProducto)
    });

    if (!respuesta.ok) {
        const detalle = await respuesta.text();
        throw new Error(`Error HTTP ${respuesta.status}: ${detalle}`);
    }

   

    return await respuesta.json();
}
//llama alaa funcion
obtenerProductos().then(productos => {
    console.log(productos);
}).catch(error => {
    console.error(error);
});