# Diseño

## Datos

- `reserva` (fecha, cliente) y `detalle_reserva` (reserva, libro).
- `Reserva` guarda sus detalles en cascada.

## Decisiones

1. **La petición solo lleva ids.** El cliente envía `idCliente` e `idLibro`; los nombres y títulos son de solo lectura.
2. **La fecha la asigna el servidor**, para que no dependa del reloj del navegador.
3. **Una sola transacción.** `ReservaServiceImpl.save` guarda la reserva, los detalles y la disponibilidad de los libros. Si un libro falla, no se guarda nada.
4. **Reservar un libro lo marca como no disponible.** Como no hay devoluciones, se libera al editar el libro.

## Límite conocido

Dos reservas del mismo libro enviadas en el mismo instante podrían aceptarse, porque no se bloquea la fila del libro.
