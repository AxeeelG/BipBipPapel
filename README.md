<div align="center">

# 🛍️ BIP BIP PAPEL

### FRONTEND · HTML · CSS · JAVASCRIPT

*Grandes ideas comienzan en papel.*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

![Tabler Icons](https://img.shields.io/badge/Tabler_Icons-3.19.0-206BC4?style=flat-square&logo=tablericons&logoColor=white)
![Google Fonts](https://img.shields.io/badge/Google_Fonts-Inter_%7C_Playfair_Display-4285F4?style=flat-square&logo=googlefonts&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)

---

**Diseño responsivo · Consumo de API REST · Carrito con localStorage · Panel de administración**

[Descripción](#-sobre-el-proyecto) •
[Estructura](#-estructura-del-proyecto) •
[Funcionalidades](#-funcionalidades) •
[Instalación](#-instalación-y-configuración) •
[Integración](#-integración-con-el-backend)

</div>

---

## 📖 Sobre el proyecto

**Bip Bip Papel** es una aplicación de comercio electrónico especializada en productos de papelería, regalos y artículos personalizables.

Este repositorio contiene el **frontend** desarrollado con HTML5, CSS3 y JavaScript vanilla. La interfaz consume una API REST construida en Java Spring Boot y MySQL, encargada de gestionar productos, usuarios, pedidos y mensajes de contacto.

El proyecto forma parte del programa **Java Full Stack Developer Jr. de Generation México**, integrando conocimientos de desarrollo web, bases de datos, control de versiones y despliegue de aplicaciones.

> El propósito del proyecto es construir una aplicación funcional mediante la integración de las diferentes tecnologías que conforman un entorno Full Stack.

## 🧰 Stack tecnológico

| Tecnología | Responsabilidad |
| :--- | :--- |
| HTML5 | Estructura semántica de las páginas |
| CSS3 | Estilos, variables, Grid, Flexbox y diseño responsivo |
| JavaScript (ES6+) | Lógica de interfaz, `fetch`, `localStorage`, DOM |
| Tabler Icons | Iconografía vía CDN |
| Google Fonts | Tipografías `Inter` y `Playfair Display` |
| Git y GitHub | Control de versiones y colaboración |
| Spring Boot | Backend y servidor de recursos estáticos |
| MySQL | Base de datos relacional |

### Recursos externos

```html
<!-- Iconos -->
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css">

<!-- Tipografías -->
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Playfair+Display:wght@400;500&display=swap');

🏗 Arquitectura del sistema

El frontend se organiza en capas simples que separan la presentación, los estilos, la lógica de interfaz y la comunicación con la API.
HTML

Cada página representa una vista del sistema:

    index.html — inicio.

    html/productos.html — catálogo.

    html/carrito.html — carrito.

    html/compra.html — checkout.

    html/regalo.html — regalos y personalización.

    html/acercade.html — información de la marca.

    html/contacto.html — formulario de contacto.

    html/login.html, html/registro.html, html/recuperarPassword.html — flujos de usuario.

    html/Administrador.html — panel de administración.

CSS

Los estilos se organizan en:

    styles.css — estilos globales, variables de color, header, nav y footer.

    css/inicio.css — estilos específicos de la página de inicio.

    css/*.css — estilos por vista (productos, carrito, login, admin, etc.).

JavaScript

La lógica se separa por responsabilidad:

    js/api.js — configuración de la URL base y funciones fetch.

    js/app.js — catálogo y carrito. El alta de productos se gestiona en js/administrador.js.

    js/carrito.js — lógica del carrito y cupones.

    js/loginScript.js, js/formularioRegistro.js, js/recuperarPassword.js — validaciones de formularios.

    js/administrador.js — métricas, gráficas, pedidos y exportación CSV.

    js/alertas.js — mensajes de UI.

    js/regalo.js, js/sesion.js, js/formularioContacto.js — funcionalidades específicas.

Variables de diseño

El tema visual se define mediante variables CSS en styles.css:
css

:root {
    --verde-bosque: #183D30;
    --champagne: #E8D8C3;
    --marfil: #F7F3EB;
    --dorado-suave: #C5A477;
    --verde-salvia: #A5B09A;
    --beige-arena: #D8C5AC;
    --carbon: #292B27;
    --margen-lateral: 8%;
}

📂 Estructura del proyecto
text

BipBipPapel/
├── assets/
│   └── img/
│       ├── acercade/
│       ├── cajasderegalos/
│       ├── inicio/
│       ├── logotipos/
│       └── productos/
├── css/
│   ├── acercade.css
│   ├── administrador.css
│   ├── carrito.css
│   ├── compra.css
│   ├── contactanos.css
│   ├── inicio.css
│   ├── login.css
│   ├── productos.css
│   ├── recuperacionPassword.css
│   └── regalo.css
├── html/
│   ├── Administrador.html
│   ├── acercade.html
│   ├── carrito.html
│   ├── compra.html
│   ├── contacto.html
│   ├── login.html
│   ├── productos.html
│   ├── recuperarPassword.html
│   ├── regalo.html
│   └── registro.html
├── js/
│   ├── administrador.js
│   ├── alertas.js
│   ├── carrito.js
│   ├── formularioContacto.js
│   ├── formularioRegistro.js
│   ├── loginScript.js
│   ├── recuperarPassword.js
│   ├── regalo.js
│   ├── api.js
│   ├── app.js
│   └── sesion.js
├── index.html
├── styles.css
└── README.md

⚡ Funcionalidades
01 · Página de inicio

    Hero con mensaje de marca y llamada a la acción.

    Sección de beneficios (envíos, compra segura, productos originales, empaque sustentable).

    Productos destacados.

    Navegación principal y menú de usuario.

02 · Catálogo de productos

    Renderizado dinámico de productos mediante fetch a /findAllProductos.

    Tarjetas con imagen, nombre y precio.

    Acciones de personalización y agregar al carrito.

03 · Carrito de compras

    Persistencia en localStorage bajo bbp.carrito.v1.

    Control de cantidades (1–99).

    Eliminación de productos.

    Subtotal, envío fijo de $50 MXN y total.

    Cupón BBP10 con 10 % de descuento.

    Validación de compra mínima de $500 MXN.

04 · Personalización y regalos

    Sección dedicada a cajas de regalo.

    Opciones de personalización de productos.

    Integración visual con el catálogo.

05 · Usuarios y formularios

    Inicio de sesión con mostrar/ocultar contraseña.

    Registro con validaciones de nombre, correo, teléfono y contraseña.

    Recuperación de contraseña.

    Formulario de contacto.

    Alertas UI con marcado estilo Bootstrap.

06 · Panel de administración

    Métricas semanales de ventas.

    Gráfica de ingresos diarios.

    Tabla de pedidos con estados.

    Indicadores de stock bajo.

    Exportación CSV de ventas semanales.

    Modal de invitación de equipo (demo en localStorage).

    Formulario para crear productos vía POST /findAllProductos.

    El inventario, las altas y los roles utilizan la API. Los reportes semanales y las invitaciones son demostraciones. Las invitaciones se guardan en bbp.panel.demo.v1 y no conceden permisos.

07 · Comunicación frontend-backend

    Centralización de rutas en js/api.js.

    Peticiones HTTP con fetch().

    Intercambio de información en JSON.

    Actualización dinámica del DOM.

08 · Diseño responsivo

    Breakpoints para tablet (max-width: 900px) y móvil (max-width: 600px).

    Grid y Flexbox para adaptar hero, beneficios, productos y footer.

    Menú de navegación adaptativo.

🔌 API REST

La comunicación con el backend se realiza mediante solicitudes HTTP y respuestas JSON.
URL base

Depende de cómo se ejecute el proyecto:
javascript

// Si el frontend y el backend se sirven desde el mismo origen
const API_URL = "/bipbippapel/v1";

// Si el frontend se sirve por separado (Live Server, etc.)
const API_URL = "http://localhost:8080/bipbippapel/v1";

Endpoints consumidos
Método	Endpoint	Uso en el frontend
GET	/findAllProductos	Catálogo y productos destacados
POST	/findAllProductos	Alta de producto desde admin
GET	/findAllOrderDetails	Detalles de pedido (si se integra)
POST	/findAllOrderDetails	Creación de detalle de pedido
PUT	/findAllOrderDetails/{id}	Actualización de detalle
DELETE	/findAllOrderDetails/{id}	Eliminación de detalle

    Los endpoints de usuarios, categorías, pedidos y mensajes de contacto están disponibles en el backend; su consumo desde el frontend puede agregarse según se requiera.

Ejemplo de consumo
javascript

const API_URL = "/bipbippapel/v1";

async function obtenerProductos() {
    const respuesta = await fetch(`${API_URL}/findAllProductos`);

    if (!respuesta.ok) {
        throw new Error("Error al consultar productos");
    }

    return await respuesta.json();
}

Ciclo de una solicitud
🔗 Integración con el backend

El backend puede servir el frontend como recursos estáticos dentro de Spring Boot, lo que permite ejecutar todo desde un solo origen.
Estructura de distribución integrada
text

BipBipPapel_Backend/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/example/bipbippapelBackend/
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── assets/
│   │       │   ├── css/
│   │       │   ├── html/
│   │       │   ├── js/
│   │       │   ├── api.js
│   │       │   ├── app.js
│   │       │   └── index.html
│   │       └── application.properties
└── ...

Ventajas

    Una sola aplicación ejecutable.

    Un mismo origen para interfaz y API.

    Menor dependencia de servidores estáticos externos.

    Simplificación del despliegue.

    Uso de rutas relativas.

CORS

Cuando el frontend y el backend se ejecutan desde orígenes diferentes:
text

Frontend: http://localhost:5500
Backend:  http://localhost:8080

el navegador aplica restricciones CORS. El backend debe autorizar el origen del frontend.

Al servir ambos desde Spring Boot (http://localhost:8080), las solicitudes relativas a la API no requieren configuración CORS adicional.
🚀 Instalación y configuración
Requisitos previos

https://img.shields.io/badge/Navegador-Moderno-4285F4?style=flat-square&logo=googlechrome&logoColor=white
https://img.shields.io/badge/Backend-En_ejecuci%C3%B3n-6DB33F?style=flat-square&logo=springboot&logoColor=white
https://img.shields.io/badge/MySQL-8+-4479A1?style=flat-square&logo=mysql&logoColor=white
https://img.shields.io/badge/Git-Requerido-F05032?style=flat-square&logo=git&logoColor=white
1. Clonar el repositorio
bash

git clone https://github.com/DanielMirandaAyalaDev/BipBipPapel.git
cd BipBipPapel

2. Ejecutar el backend

El backend debe estar disponible en:
text

http://localhost:8080/bipbippapel/v1

Consulta el repositorio del backend para la configuración de MySQL y las variables de entorno:

    BipBipPapel_Backend

3. Servir el frontend
Opción A · Integrado en Spring Boot (recomendado)

Copia el contenido del frontend dentro de:
text

src/main/resources/static/

Inicia el backend:
bash

./gradlew bootRun

Abre:
text

http://localhost:8080

Opción B · Servidor estático local
bash

# Python
python -m http.server 5500

# Node
npx serve -l 5500

O usa la extensión Live Server de VS Code.

Abre:
text

http://localhost:5500/index.html

    En este caso, el backend debe permitir el origen http://localhost:5500 mediante CORS.

4. Configurar la URL de la API

En js/api.js:
javascript

// Mismo origen (Spring Boot sirviendo static)
const API_URL = "/bipbippapel/v1";

// Origen separado
const API_URL = "http://localhost:8080/bipbippapel/v1";

🧭 Uso
Página	Ruta	Descripción
Inicio	index.html	Hero, beneficios y productos destacados
Tienda	html/productos.html	Catálogo completo
Carrito	html/carrito.html	Carrito, cupón BBP10, compra mínima
Compra	html/compra.html	Checkout
Regalos	html/regalo.html	Cajas de regalo y personalización
Nosotros	html/acercade.html	Información de la marca
Contacto	html/contacto.html	Formulario de contacto
Login	html/login.html	Inicio de sesión
Registro	html/registro.html	Registro de usuario
Recuperar contraseña	html/recuperarPassword.html	Recuperación
Administrador	html/Administrador.html	Panel de administración
🧪 Pruebas y diagnóstico
Pruebas manuales del frontend

    □

    La página de inicio carga hero, beneficios y productos destacados.
    □

    El catálogo muestra productos desde la API.
    □

    Agregar productos al carrito actualiza el contador y el resumen.
    □

    Cambiar cantidades recalcula subtotal y total.
    □

    El cupón BBP10 aplica 10 % de descuento.
    □

    La compra mínima de $500 MXN se valida antes de continuar.
    □

    El carrito persiste al recargar la página.
    □

    Login, registro y recuperación muestran alertas correctamente.
    □

    El formulario de contacto valida campos.
    □

    El panel de administración muestra métricas y exporta CSV.
    □

    El diseño responde en tablet y móvil.

Diagnóstico de errores
Problema	Elemento que debe verificarse
Productos no cargan	Backend activo y URL en js/api.js
Error CORS	Origen del frontend permitido en el backend
Carrito vacío tras recargar	localStorage disponible
Formularios no validan	Consola del navegador
Imágenes rotas	Rutas en assets/img/
Panel admin sin datos	Verificar sesión de administrador, productos y categorías
Estilos no aplican	Ruta de styles.css y css/*.css
404 en páginas	Estructura de carpetas html/
🛡 Decisiones técnicas y alcance
Sin framework

El frontend utiliza HTML, CSS y JavaScript vanilla. Esta decisión simplifica la integración con Spring Boot y permite comprender el flujo completo de una aplicación web sin capas adicionales.
Carrito en localStorage

La persistencia del carrito pertenece al frontend y no al backend. Esto permite probar la lógica de compra sin depender de la base de datos.
Panel de administración y demostración

El inventario, las altas y los roles utilizan la API. Los reportes semanales y las invitaciones son demostraciones. Las invitaciones se guardan en bbp.panel.demo.v1 y no conceden permisos.
Sin autenticación segura

Spring gestiona la sesión mediante /bipbippapel/v1/usuarios/sesion (POST, GET y DELETE). La opción de recordar guarda solo el correo. La recuperación de contraseña requiere /api/auth/recuperar-password, pendiente en el backend.
Evolución del proyecto
Área	Mejora propuesta
Seguridad	Autenticación y autorización con Spring Security
Transferencia de datos	DTOs en el backend
Carrito	Persistencia en backend
Panel admin	Conectar las estadísticas semanales a la API
Pruebas	Automatización con Jest / Playwright
Accesibilidad	Revisión ARIA y navegación por teclado
Rendimiento	Optimización de imágenes y carga diferida
📸 Capturas de pantalla
Inicio

https://assets/img/inicio/BannerInicio.png
Carrito

(Agrega aquí la ruta de tu captura del carrito, por ejemplo assets/img/carrito/carrito.png)
🔗 Repositorio relacionado

https://img.shields.io/badge/Bip_Bip_Papel-Backend-181717?style=for-the-badge&logo=github

El repositorio backend contiene la API REST, la persistencia en MySQL y la configuración de despliegue.
👥 Equipo de desarrollo
<div align="center">
Generation México

Java Full Stack Developer Jr. · 2026
</div>
Integrante
Daniel Miranda Ayala
Iris Carina Lora Rivera
Héctor Adrian Sánchez Arroyo
Teresa Erandi Mejía Pascual
Ruben Misael Olguin Vivian
Paula Cecilia Velazquez Ortiz
Axel Yahir García Rodríguez
<div align="center">
BIP BIP PAPEL

Diseñamos, desarrollamos, integramos y desplegamos.

De la creatividad al código.

https://img.shields.io/badge/Powered_by-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white
https://img.shields.io/badge/Styled_with-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white
https://img.shields.io/badge/Built_with-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black
https://img.shields.io/badge/Generation-M%C3%A9xico-1565C0?style=flat-square

Hecho con cariño para inspirarnos en el siguiente proceso de empleabilidad.
</div>
