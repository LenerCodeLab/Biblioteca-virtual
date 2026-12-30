# Propuesta: registro de reserva

## Por qué

La biblioteca necesita registrar qué cliente reserva qué libros y consultar esas reservas.

## Qué cambia

- `POST /v1/reservas`: registra una reserva con uno o más libros.
- `GET /v1/reservas`: lista las reservas con fecha, cliente y libros.
- `GET /v1/reservas/{id}`: consulta una reserva.
- `GET /v1/reservas/cliente/{idCliente}`: lista las reservas de un cliente.
- Pantallas "Registrar reserva" y "Reservas".

## Fuera de alcance

Editar o eliminar reservas, préstamos, devoluciones, multas, pagos y notificaciones.
