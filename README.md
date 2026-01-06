# Ephyx - Plataforma de Cursos Online

Plataforma completa para gestión de cursos online desarrollada con Clean Architecture, .NET 8 y Next.js.

## 🚀 Inicio Rápido con Docker (Recomendado)

Esta es la forma más sencilla de levantar todo el entorno (Frontend, Backend y Base de Datos).

1. **Clonar el repositorio** y situarse en la raíz.
2. **Ejecutar Docker Compose**:

```bash
docker-compose up --build
```

### URLs del Entorno

- **Frontend**: http://localhost:3002
- **API Swagger**: http://localhost:5001/swagger
- **PostgreSQL**: puerto 5433 (usuario: `postgres`, contraseña: `postgres`, base de datos: `ephyx`)

---

## 🔧 Desarrollo Local (Alternativo)

Si prefieres ejecutar los servicios manualmente o Docker falla, sigue estos pasos:

### 1. Configurar Base de Datos

Primero, levanta solo el servicio de base de datos con Docker:

```bash
docker-compose up db -d
```

### 2. Ejecutar Migraciones (Backend)

Aplica las migraciones para crear las tablas y sembrar los datos iniciales:

```bash
cd backend
dotnet ef database update --project src/Ephyx.Infrastructure/Ephyx.Infrastructure.csproj --startup-project src/Ephyx.API/Ephyx.API.csproj
```

### 3. Levantar la API

```bash
cd backend/src/Ephyx.API
dotnet run
```
La API escuchará en `http://localhost:5024` (o el puerto configurado en `launchSettings.json`).

### 4. Levantar el Frontend

Asegúrate de tener un archivo `.env.local` en la carpeta `frontend` con:
```
NEXT_PUBLIC_API_URL=http://localhost:5024/api
```

Luego ejecuta:
```bash
cd frontend
npm install
npm run dev
```
El frontend estará en `http://localhost:3000`.

---

## 🔐 Credenciales de Prueba

El sistema crea automáticamente estos usuarios al iniciar:

### Admin (Rol Administrador)
Tiene acceso completo para crear, editar, eliminar y publicar cursos.

| Campo | Valor |
|-------|-------|
| Email | `admin@ephyx.com` |
| Password | `Admin123!` |

### Test User (Rol Estudiante)
Puede ver cursos publicados y su progreso, pero no tiene acceso al panel de administración.

| Campo | Valor |
|-------|-------|
| Email | `test@ephyx.com` |
| Password | `Test123!` |

---

## 📚 Estructura del Proyecto

### Backend (.NET 8)
Sigue **Clean Architecture**:
- **Domain**: Entidades (`Course`, `Lesson`) y reglas de negocio.
- **Application**: Casos de uso (`Services`), DTOs e Interfaces.
- **Infrastructure**: Implementación de Repositorios (EF Core), Migraciones y autenticación (Identity).
- **API**: Controladores REST.

### Frontend (Next.js 15)
- **App Router**: Estructura de rutas moderna (`/app`).
- **Dashboard**: Panel administrativo y vista de estudiante.
- **Componentes**: UI construida con **Tailwind CSS** y **Shadcn/UI**.

## ✅ Funcionalidades Principales

2. **Gestión de Cursos (CRUD)**:
    - Crear, Editar, Eliminar (Soft Delete) y Listar cursos.
    - Publicar/Despublicar cursos (Regla: requiere al menos 1 lección).
    
3. **Gestión de Lecciones**:
    - Añadir lecciones a cursos.
    - Reordenar lecciones (Drag & Drop lógico).
    - Eliminación lógica.

4. **Reglas de Negocio Implementadas**:
    - Un curso solo puede publicarse si tiene lecciones activas.
    - El orden de las lecciones es único por curso.
    - Eliminación lógica para seguridad de datos.

## 🧪 Testing

Para ejecutar los tests unitarios del backend:

```bash
cd backend
dotnet test
```
Se incluyen 5 tests obligatorios que validan las reglas de negocio críticas.
