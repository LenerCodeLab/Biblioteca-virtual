# Spec: registro de reserva

## Propósito

Permitir que la biblioteca registre reservas de uno o más libros para un cliente y las consulte.

## Requisitos

### Requisito: registrar una reserva

El sistema DEBE registrar en `POST /v1/reservas` una reserva con un cliente y al menos un libro, y asignar la fecha actual.

```json
{ "idCliente": 2, "detalleReserva": [{ "idLibro": 2 }, { "idLibro": 3 }] }
```

#### Escenario: reserva válida
- **CUANDO** se envía un cliente existente y dos libros disponibles
- **ENTONCES** responde `201 Created` con `Location: /v1/reservas/{id}`
- **Y** los dos libros quedan como no disponibles

#### Escenario: sin libros
- **CUANDO** `detalleReserva` llega vacío
- **ENTONCES** responde `400 Bad Request` y el mensaje nombra `detalleReserva`

#### Escenario: cliente inexistente
- **CUANDO** `idCliente` no existe
- **ENTONCES** responde `404 Not Found`

### Requisito: reservar solo libros disponibles

El sistema DEBE rechazar la reserva completa si alguno de sus libros no está disponible.

#### Escenario: un libro no disponible
- **CUANDO** se envían un libro disponible y otro no disponible
- **ENTONCES** responde `409 Conflict` con el título del libro no disponible
- **Y** no se guarda la reserva y el primer libro sigue disponible

#### Escenario: libro repetido
- **CUANDO** se envía el mismo libro dos veces
- **ENTONCES** responde `409 Conflict`

### Requisito: consultar reservas

El sistema DEBE devolver cada reserva con su fecha, su cliente y los títulos de sus libros.

#### Escenario: todas las reservas
- **CUANDO** se consulta `GET /v1/reservas`
- **ENTONCES** responde `200 OK` con todas las reservas

#### Escenario: reservas de un cliente
- **CUANDO** se consulta `GET /v1/reservas/cliente/2`
- **ENTONCES** responde `200 OK` solo con las reservas del cliente 2, o una lista vacía si no tiene

### Requisito: pantallas

#### Escenario: registrar desde el front-end
- **CUANDO** el usuario abre "Registrar reserva"
- **ENTONCES** solo ve los libros disponibles, y el botón "Reservar" se habilita al elegir un cliente y al menos un libro
- **Y** al reservar pasa a la pantalla "Reservas"
