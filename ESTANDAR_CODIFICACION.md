# Estándar de codificación — SisasStore

Stack: MongoDB, Express, React y Node.js (MERN). Versión del documento: 1.0

## 1. Estructura
- Monorepo con dos carpetas: `server/` y `client/`.
- Backend por capas: routes, controllers, services, models, validators, middlewares, config.
- Frontend: components, pages, hooks, services, context.

## 2. Herramientas que lo hacen cumplir
- ESLint (calidad y reglas de React) y Prettier (formato).
- EditorConfig (indentación y fin de línea en todos los editores).
- Husky y lint-staged revisan los archivos antes de cada commit.

## 3. Backend (Express)
- Rutas REST con sustantivos en plural: `/api/products`.
- Verbo HTTP según la acción: GET lista, POST crea, PUT o PATCH actualiza, DELETE elimina.
- Códigos de estado: 200, 201, 204, 400, 401, 403, 404, 500.
- Entrada validada con Zod antes de llegar al controlador.
- Errores centralizados en un middleware de 4 parámetros, al final de app.js.

## 4. Base de datos (Mongoose)
- Modelo en singular y PascalCase (`Product`); archivo con el mismo nombre.
- Campos en camelCase, con `required` y validaciones, y `timestamps: true`.

## 5. Frontend (React)
- Componentes funcionales en PascalCase; un componente por archivo.
- Hooks personalizados con prefijo `use`; reglas de hooks activadas en ESLint.

## 6. Configuración y seguridad
- Secretos en `.env` (nunca en Git); plantilla en `.env.example`.
- `npm audit` antes de entregar; `package-lock.json` siempre en Git.

## 7. Pruebas
- Jest y Supertest en `server/tests`; archivos `*.test.js`.

## 8. Git
- Ramas: `feature/<tema>`, `fix/<tema>`, `docs/<tema>`.
- Commits con Conventional Commits: `tipo(alcance): descripción`.
- Cambios a `main` solo por pull request revisado.

## 9. Nombrado mínimo
- Variables y funciones en camelCase; clases en PascalCase; constantes en MAYUSCULAS_CON_GUION_BAJO.
- Identificadores en inglés; comentarios y documentación en español.

## 10. Documentación
- README con instalación, scripts y variables de entorno.
- JSDoc en funciones públicas; comentarios que explican el porqué.