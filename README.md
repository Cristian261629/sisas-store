# 👟 SisasStore - E-commerce Deportivo (Frontend)

![HTML5](https://shields.io)
![CSS3](https://shields.io)
![JavaScript](https://shields.io)
![Estado](https://shields.io)

**SisasStore** es una tienda deportiva en línea moderna, rápida y responsiva, desarrollada íntegramente con tecnologías web nativas (**HTML5, CSS3 y JavaScript puro**). El proyecto ofrece una experiencia de compra completa que incluye navegación multipágina, catálogo de productos, vistas de detalle, carrito de compras interactivo y flujo de autenticación de usuarios.

---

## 📋 Tabla de Contenidos
- [Características Principales](#-características-principales)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Cómo Ejecutar el Proyecto](#-cómo-ejecutar-el-proyecto)
- [Estructura de Archivos](#-estructura-de-archivos)
- [Próximos Pasos (Roadmap)](#-próximos-pasos-roadmap)
- [Autor](#-autor)

---

## ✨ Características Principales

- **Arquitectura Multipágina Completa:** Navegación estructurada con vistas dedicadas para inicio, catálogo, detalle de producto, carrito, contacto y gestión de cuentas.
- **Flujo de Autenticación (UI):** Interfaces diseñadas para inicio de sesión (`login.html`), registro de nuevos usuarios (`registrar.html`) y recuperación de contraseña (`recuperar.html`).
- **Catálogo y Detalle de Productos:** Exploración de artículos deportivos (`productos.html`) con vista individual (`detalle.html`) para revisar especificaciones y tallas.
- **Carrito de Compras Interactivo:** Gestión de artículos agregados (`carrito.html`), cálculo dinámico de totales y persistencia de datos mediante `LocalStorage`.
- **Manejo de Errores y Soporte:** Página personalizada para rutas no encontradas o errores de navegación (`manejoDeErrores.html`) y formulario de atención al cliente (`contacto.html`).
- **Diseño 100% Responsivo:** Maquetación adaptable a dispositivos móviles, tablets y escritorio utilizando Flexbox y CSS Grid.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5:** Estructura semántica multipágina.
- **CSS3:** Estilos personalizados, Flexbox, Grid Layout y Media Queries para diseño responsivo.
- **JavaScript (ES6+):** Lógica del cliente, manipulación del DOM, validaciones de formularios y almacenamiento local (`LocalStorage`).

---

## 📸 Capturas de Pantalla

| Página Principal | Catálogo de Productos |
| :---: | :---: |
| ![Home](https://placeholder.com) | ![Catálogo](https://placeholder.com) |

| Detalle del Producto | Carrito de Compras |
| :---: | :---: |
| ![Detalle](https://placeholder.com) | ![Carrito](https://placeholder.com) |



---

## 🚀 Cómo Ejecutar el Proyecto

Al estar construido con tecnologías web nativas, no requiere instalación de dependencias ni servidores complejos:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com
   cd sisasStore-Git
   ```

2. **Abrir en el navegador:**
   - **Opción A (Recomendada):** Abre la carpeta del proyecto en **Visual Studio Code**, haz clic derecho sobre `index.html` y selecciona **"Open with Live Server"**.
   - **Opción B:** Haz doble clic directamente sobre `index.html` para abrirlo en tu navegador web predeterminado.

---

## 📁 Estructura de Archivos

```text
sisasStore-Git/
├── Assets/                 # Imágenes de productos, banners, logos e iconos
├── CSS/                    # Hojas de estilo y reglas responsivas
├── JS/                     # Lógica de productos, carrito y validaciones
├── index.html              # Página principal de la tienda
├── productos.html          # Catálogo general de artículos deportivos
├── detalle.html            # Vista individual y especificaciones del producto
├── carrito.html            # Resumen de compra y gestión de ítems
├── login.html              # Inicio de sesión de clientes
├── registrar.html          # Formulario de registro de nuevos usuarios
├── recuperar.html          # Recuperación de contraseña
├── contacto.html           # Formulario de contacto y soporte
├── manejoDeErrores.html    # Página de error personalizada (404 / fallos)
└── README.md               # Documentación del proyecto
```

---

## 🗺️ Próximos Pasos (Roadmap)

El proyecto cuenta con toda la interfaz y lógica del lado del cliente completada. Las siguientes etapas de desarrollo incluyen:

- [ ] Creación de una API RESTful en el Backend para gestionar productos y usuarios reales.
- [ ] Conexión con base de datos para el control de inventario, tallas y órdenes de compra.
- [ ] Autenticación real mediante tokens (JWT) conectada a las vistas de `login` y `registrar`.
- [ ] Integración con una pasarela de pagos en línea.

---

## 👨‍💻 Autor

Desarrollado por **Cristian Estrada**
- GitHub: [@MimoDev](https://github.com/)
