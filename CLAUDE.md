# CLAUDE.md

Sistema de Reserva de Libros para una Biblioteca. Dos proyectos independientes:

- `biblioteca-backend/biblioteca-backend/`: API REST con Spring Boot 4.1 (Java 25, Maven, PostgreSQL).
- `biblioteca-frontend/`: SPA con Angular 22 y Angular Material.

Cada proyecto tiene su propio `CLAUDE.md`. Léelo antes de modificarlo. Los comandos para ejecutar están en `README.md`.

## Conexión entre los proyectos

- El front-end llama a `environment.HOST` (`http://localhost:8080`) + `/v1/<recurso>`.
- El back-end permite CORS solo desde `FRONT_URL` (`util/CORS.java`).
- Los modelos del front-end tienen los mismos campos que los DTO del back-end.

## Orden para agregar una funcionalidad

1. Spec en `openspec/changes/`.
2. Tabla en `database/biblioteca.sql`.
3. Entidad, DTO, repositorio, servicio y controlador.
4. Modelo, servicio, store, formulario y página.

## Alcance

Sin Spring Security, préstamos, devoluciones, multas, pagos ni notificaciones.

## Agentes

Están en `.agents/subagents/`.
