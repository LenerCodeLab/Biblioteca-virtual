# Tareas

## 1. Base de datos

- [x] 1.1 Crear las tablas `reserva` y `detalle_reserva` con sus llaves foráneas.

## 2. Back-end

- [x] 2.1 Entidades `Reserva` y `DetalleReserva`.
- [x] 2.2 `ReservaDTO` y `DetalleReservaDTO` con validaciones, y su mapeo en `MapperConfig`.
- [x] 2.3 `IReservaRepo` con la búsqueda por cliente.
- [x] 2.4 `ReservaServiceImpl.save` transaccional, con la validación de disponibilidad.
- [x] 2.5 `ReservaController` y respuesta 409 para un libro no disponible.

## 3. Front-end

- [x] 3.1 Modelo, servicio, store y formulario de reserva.
- [x] 3.2 Pantalla para registrar, que muestra solo los libros disponibles.
- [x] 3.3 Pantalla para listar, con filtro por cliente.

## 4. Verificación

- [x] 4.1 Probar cada escenario de `specs/registro-reserva/spec.md` contra la aplicación levantada.
