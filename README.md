
Developers:

1. Daniel Miranda Ayala
2. Iris Carina Lora Rivera
3. Héctor Adrian Sánchez Arroyo
4. Teresa Erandi Mejía Pascual
5. Ruben Misael Olguin Vivian
6. Paula Cecilia Velazquez Ortiz 
7. Axel Yahir García Rodríguez


Repositorio relacionado

    Backend (Java / Spring Boot / MySQL):
    https://github.com/DanielMirandaAyalaDev/BipBipPapel_Backend.git

✨ Funcionalidades
Tienda

    Página de inicio responsiva (index.html) con hero, beneficios y productos destacados.

    Catálogo dinámico cargado desde la API (/findAllProductos).

    Tarjetas de producto con acciones de "Personalizar" y agregar al carrito.

    Sección de regalos / personalización (html/regalo.html).

    Páginas de Nosotros y Contacto.

Carrito de compras

    Persistencia en localStorage bajo la clave bbp.carrito.v1.

    Controles de cantidad (1–99), eliminar producto y subtotal en tiempo real.

    Cupón de descuento: BBP10 → 10 % de descuento.

    Envío fijo: $50 MXN.

    Validación de compra mínima: $500 MXN antes de pagar.

    Resumen del carrito responsivo.

Usuarios y formularios

    Inicio de sesión (html/login.html) con mostrar/ocultar contraseña.

    Registro (html/registro.html) con validaciones:

        Nombre: solo letras y espacios.

        Correo: debe contener @ y dominio.

        Teléfono: solo dígitos, máximo 10 dígitos.

        Contraseña: máximo 15 caracteres.

    Recuperación de contraseña (html/recuperarPassword.html).

    Formulario de contacto (html/contacto.html).

    Alertas UI con marcado estilo Bootstrap.

Panel de administración (html/Administrador.html)

    Métricas semanales de ventas y gráfica de ingresos diarios.

    Tabla de pedidos con etiquetas de estado.

    Indicadores de stock bajo.

    Exportación de ventas semanales a CSV (BBP-ventas-YYYY-MM-DD.csv).

    Modal para invitar miembros del equipo (demo, almacenado en localStorage).

    Formulario para crear un nuevo producto mediante POST /findAllProductos.

🛠️ Tecnologías
Frontend (este repositorio)

    HTML5, CSS3 (variables CSS, Grid, Flexbox, diseño responsivo)

    JavaScript vanilla (ES6+) — fetch, localStorage, APIs del DOM

    Tabler Icons vía CDN

    Google Fonts: Inter, Playfair Display

Backend (repositorio separado)

    Java 17

    Spring Boot 4.2.0 (spring-boot-starter-web, spring-boot-starter-data-jpa, spring-boot-starter-validation)

    MySQL (mysql-connector-j)

    Gradle (wrapper incluido)

📂 Estructura del proyecto (Frontend)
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
│   └── sesion.js
├── api.js
├── app.js
├── index.html
├── styles.css
└── README.md

🚀 Primeros pasos
1. Requisitos previos

    Java 17 (JDK)

    MySQL 8+ ejecutándose localmente

    Un servidor estático local para el frontend (Live Server, python -m http.server o npx serve)

    Git

2. Clonar ambos repositorios
bash

git clone https://github.com/DanielMirandaAyalaDev/BipBipPapel.git
git clone https://github.com/DanielMirandaAyalaDev/BipBipPapel_Backend.git

3. Configurar la base de datos (MySQL)

Crea la base de datos y las tablas usando el script SQL del repositorio backend. El esquema incluye:

    usuario

    mensaje_contacto

    categoria

    productos

    pedido

    detalle_pedido

Ejecuta el script en MySQL Workbench o por consola:
bash

mysql -u root -p < database/bipbippapel.sql

    ⚠️ Correcciones importantes antes de ejecutar el script de datos de prueba:
    El script proporcionado tiene dos errores en los nombres de tabla que causarán fallos:

        INSERT INTO usuarios ... debe ser INSERT INTO usuario ... (la tabla está en singular).

        INSERT INTO mensajes_contacto ... debe ser INSERT INTO mensaje_contacto ....

    Asegúrate también de que el usuario y contraseña de MySQL en application.properties del backend coincidan con tu configuración local.

4. Configurar y ejecutar el backend

En BipBipPapel_Backend/src/main/resources/application.properties, configura tus credenciales de MySQL y el puerto, por ejemplo:
properties

spring.datasource.url=jdbc:mysql://localhost:3306/bipbippapel
spring.datasource.username=root
spring.datasource.password=tu_contrasena
spring.jpa.hibernate.ddl-auto=update
server.port=8080

Ejecuta el backend con el wrapper de Gradle:
bash

cd BipBipPapel_Backend
./gradlew bootRun
# En Windows:
gradlew.bat bootRun

La API estará disponible en:
text

http://localhost:8080/bipbippapel/v1

Ejemplos de endpoints del backend
Método	Endpoint	Descripción
GET	/bipbippapel/v1/findAllProductos	Listar todos los productos
POST	/bipbippapel/v1/findAllProductos	Crear un producto
GET	/bipbippapel/v1/findAllOrderDetails	Listar todos los detalles de pedido
GET	/bipbippapel/v1/findAllOrderDetails/{id}	Obtener detalle de pedido por ID
POST	/bipbippapel/v1/findAllOrderDetails	Crear detalle de pedido
PUT	/bipbippapel/v1/findAllOrderDetails/{id}	Actualizar detalle de pedido
DELETE	/bipbippapel/v1/findAllOrderDetails/{id}	Eliminar detalle de pedido

    La ruta findAllProductos proviene del frontend actual (api.js); los demás controladores siguen el patrón de ruta base /bipbippapel/v1/....

5. Habilitar CORS en el backend (obligatorio)

El frontend y el backend se ejecutan en orígenes distintos (por ejemplo, http://localhost:5500 vs http://localhost:8080). El backend aún no tiene CORS configurado, por lo que el navegador bloqueará las peticiones a la API.

Agrega una clase de configuración en el backend, por ejemplo:

src/main/java/com/example/bipbippapelBackend/config/CorsConfig.java
java

package com.example.bipbippapelBackend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/bipbippapel/v1/**")
                .allowedOrigins(
                        "http://localhost:5500",
                        "http://127.0.0.1:5500",
                        "http://localhost:3000"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}

Ajusta allowedOrigins según la URL desde donde sirvas el frontend.
6. Ejecutar el frontend

Desde la carpeta BipBipPapel:
bash

# Opción A: Python
python -m http.server 5500

# Opción B: Node
npx serve -l 5500

O usa la extensión Live Server de VS Code (normalmente puerto 5500).

Abre:
text

http://localhost:5500/index.html

7. Configuración de la API

La URL base del frontend está definida en api.js:
javascript

const API_URL = "http://localhost:8080/bipbippapel/v1";

Actualízala si tu backend se ejecuta en otro host o puerto.
🧭 Uso
Página	Ruta	Descripción
Inicio	index.html	Página principal, hero, beneficios, productos destacados
Tienda	html/productos.html	Catálogo completo de productos
Carrito	html/carrito.html	Carrito, cupón BBP10, validación de compra mínima
Compra	html/compra.html	Página de checkout
Regalos	html/regalo.html	Cajas de regalo / personalización
Nosotros	html/acercade.html	Información de la marca
Contacto	html/contacto.html	Formulario de contacto
Login	html/login.html	Inicio de sesión
Registro	html/registro.html	Registro de usuario
Recuperar contraseña	html/recuperarPassword.html	Recuperación de contraseña
Admin	html/Administrador.html	Panel de administración
📸 Capturas de pantalla
Inicio
https://assets/img/readme/tienda.jpeg
Carrito
https://assets/img/readme/carrito.jpeg
🧪 Notas de prueba

    La lógica del carrito se puede probar sin backend: agrega productos, cambia cantidades, aplica BBP10 y verifica la compra mínima de $500 MXN.

    El catálogo de productos y la creación de productos en admin requieren el backend y MySQL en ejecución.

    Las gráficas y pedidos del panel de administración actualmente usan datos demo en administrador.js y localStorage (bbp.panel.demo.v1), no datos en vivo de la API.

👥 Autores 

1. Daniel Miranda Ayala
2. Iris Carina Lora Rivera
3. Héctor Adrian Sánchez Arroyo
4. Teresa Erandi Mejía Pascual
5. Ruben Misael Olguin Vivian
6. Paula Cecilia Velazquez Ortiz 
7. Axel Yahir García Rodríguez

Hecho con cariño para inspirar grandes ideas. ✨
