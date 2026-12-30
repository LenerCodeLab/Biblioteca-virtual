# CLAUDE.md

SPA con Angular 22 y Angular Material.

## Comandos

- Servidor de desarrollo: `npm start`
- Compilar: `npm run build`
- Pruebas: `npm test`

## Estructura (`src/app`)

- `model/`: mismos campos que los DTO del back-end.
- `services/`: extienden `GenericService<T>` (guardar, editar, eliminar).
- `store/`: lecturas con `httpResource`.
- `pages/forms/`: Signal Forms con las mismas validaciones que los DTO.
- `pages/<x>/`: listado, con `<x>-edit` como ruta hija (`new` y `edit/:id`).
- `interceptor/`: muestra los errores del back-end.

## Convenciones

- Componentes standalone, sin declarar `standalone: true`.
- Estado con signals y nombres con prefijo `$`.
- `inject()` en lugar de inyección por constructor.
- Control de flujo nativo (`@if`, `@for`).
- Botones que solo tienen ícono llevan `aria-label`.
