# CLAUDE.md

API REST con Spring Boot 4.1, Java 25 y Maven.

## Comandos

- Compilar: `./mvnw clean package`
- Ejecutar: `./mvnw spring-boot:run`
- Pruebas: `./mvnw test`

Todos necesitan PostgreSQL con `database/biblioteca.sql` cargado y la variable `DB_PASSWORD`.

## Arquitectura

Paquete `com.mitocode`: `controller` → `service` → `repo` → `model`.

- Interfaces con prefijo `I` (`ILibroService`) e implementaciones `*Impl` que extienden `CRUDImpl`.
- Inyección por constructor con `@RequiredArgsConstructor` y campos `private final`.
- `CRUDImpl.update` asigna el id por reflexión: el id de la entidad debe llamarse `id<Entidad>`.
- Los controladores reciben y devuelven DTO. Las relaciones viajan como id (`idCategoria`, `idCliente`, `idLibro`) y se mapean en `config/MapperConfig.java`.
- POST devuelve 201 con `Location`, PUT 200 con el DTO y DELETE 204.
- Los errores se traducen en `exception/ResponseExceptionHandler.java`.
- `ddl-auto: validate`: un cambio en una entidad exige el mismo cambio en `database/biblioteca.sql`.
