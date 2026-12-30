# Sistema de Reserva de Libros para una Biblioteca

Aplicación full stack para administrar libros, categorías y clientes, y registrar reservas de uno o más libros.

| Parte | Tecnología | Carpeta |
|---|---|---|
| Base de datos | PostgreSQL | `database/` |
| Back-end | Spring Boot 4.1, Java 25 | `biblioteca-backend/biblioteca-backend/` |
| Front-end | Angular 22, Angular Material | `biblioteca-frontend/` |
| Spec | OpenSpec | `biblioteca-backend/biblioteca-backend/openspec/changes/add-registro-reserva/` |
| Agente de IA | Markdown | `.agents/subagents/writer-full-stack-code.md` |

## Requisitos

- JDK 25
- Node.js 22.22.3 o superior de la rama 22, 24.15 o superior de la rama 24, o 26 en adelante
- PostgreSQL 16 o superior

Los comandos parten de la carpeta raíz del proyecto (`Examen Final`) y están escritos para PowerShell.

## 1. Base de datos

```powershell
psql -U postgres -c "CREATE DATABASE biblioteca"
psql -U postgres -d biblioteca -f database/biblioteca.sql
```

El script crea las 5 tablas y carga datos de prueba. Al volver a ejecutarlo, borra las tablas y las crea de nuevo.

Si `psql` no se reconoce, usa la ruta completa, por ejemplo `& "C:\Program Files\PostgreSQL\16\bin\psql.exe"`. También puedes crear la base `biblioteca` en pgAdmin y ejecutar ahí el script con Query Tool.

## 2. Back-end (puerto 8080)

```powershell
cd biblioteca-backend/biblioteca-backend
$env:DB_PASSWORD="tu_clave_de_postgres"
.\mvnw.cmd spring-boot:run
```

En Linux o macOS: `DB_PASSWORD=tu_clave ./mvnw spring-boot:run`.

| Variable | Valor por defecto |
|---|---|
| `DB_PASSWORD` | Ninguno, es obligatoria |
| `DB_USERNAME` | `postgres` |
| `DB_URL` | `jdbc:postgresql://localhost:5432/biblioteca` |
| `FRONT_URL` | `http://localhost:4200` |

## 3. Front-end (puerto 4200)

En otra terminal:

```powershell
cd biblioteca-frontend
npm install
npm start
```

Abre http://localhost:4200.

## Servicios REST

| Método | URL | Descripción |
|---|---|---|
| GET, POST | `/v1/categorias`, `/v1/libros`, `/v1/clientes` | Listar y registrar |
| GET, PUT, DELETE | `/v1/categorias/{id}`, `/v1/libros/{id}`, `/v1/clientes/{id}` | Consultar, editar y eliminar |
| GET, POST | `/v1/reservas` | Listar y registrar reservas |
| GET | `/v1/reservas/{id}` | Consultar una reserva |
| GET | `/v1/reservas/cliente/{idCliente}` | Reservas de un cliente |

En `biblioteca-backend/biblioteca-backend/testdata/` hay un JSON de ejemplo para cada POST.

## Regla de la reserva

Solo se reservan libros disponibles. Al registrar la reserva, sus libros pasan a no disponibles. Para liberar un libro, edítalo y marca "Disponible".

## Pruebas

```powershell
# En biblioteca-backend/biblioteca-backend (necesita la base de datos y DB_PASSWORD)
.\mvnw.cmd test

# En biblioteca-frontend
npm test -- --watch=false
```
