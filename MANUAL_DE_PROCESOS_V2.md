# MANUAL DE PROCESOS
## SISTEMA DE GESTIÓN INTERNA DE PERSONAL (RRHH)
### Dashboard Web Analytics — Módulo de Gestión de Empleados

> **Proyecto:** Tarea N2 — Grupo Manco · Landa · Solís · Huaracha  
> **Ciclo:** 5to Semestre · 2026  
> **Stack:** React 19 + TypeScript · PHP REST API · MySQL · XAMPP

---

## 1. Introducción

Este documento describe el **flujo lógico y técnico** del sistema de gestión interna de personal (RRHH) desarrollado con **React** en el frontend y **PHP + MySQL** en el backend. El sistema permite registrar, listar, actualizar y eliminar empleados a través de una API REST, consumida desde una interfaz moderna de tipo Single Page Application (SPA).

El módulo principal (`Gestión Interna`) expone operaciones **CRUD** completas sobre la entidad `empleados`, con soporte de filtrado en tiempo real, vista dual (galería / tabla) y un subpanel de auditoría biométrica.

---

## 2. Diagrama de Flujo del Proceso

```
┌─────────────────────────────────────────────────────────────────┐
│                     USUARIO (Administrador)                     │
└───────────────────────────────┬─────────────────────────────────┘
                                │
              ┌─────────────────▼──────────────────┐
              │     Abre el Dashboard (React SPA)   │
              │     http://localhost:5173            │
              └─────────────────┬──────────────────┘
                                │
              ┌─────────────────▼──────────────────┐
              │   useEffect → fetchEmpleados()      │◄──────────────┐
              │   GET /api.php → Lista de empleados │               │
              └─────────────────┬──────────────────┘               │
                                │                                   │
       ┌────────────────────────▼──────────────────────────────┐   │
       │                MÓDULO RRHH — PERSONAL                 │   │
       │   ┌──────────┐  ┌──────────┐  ┌──────────────────┐   │   │
       │   │  AGREGAR │  │ ELIMINAR │  │ BUSCAR / FILTRAR  │   │   │
       │   │  POST    │  │ DELETE   │  │  (solo cliente)   │   │   │
       │   └────┬─────┘  └────┬─────┘  └──────────────────┘   │   │
       └────────│─────────────│────────────────────────────────┘   │
                │             │                                     │
         ┌──────▼─────────────▼──────┐                             │
         │       PHP api.php         │                             │
         │  (Controlador REST)       │                             │
         └──────────────┬────────────┘                             │
                        │                                           │
         ┌──────────────▼────────────┐                             │
         │     MySQL — DB            │                             │
         │   web_analytics           │                             │
         │   Tabla: empleados        │                             │
         └──────────────┬────────────┘                             │
                        │                                           │
                  JSON Response ──────────────────────────────────►┘
                  (fetchEmpleados actualiza la UI)
```

---

## 3. Descripción de Procesos por Módulo

---

### Módulo A: Carga Inicial — Listar Empleados (READ)

1. **Inicio de la aplicación:** Al montar el componente `Page.tsx`, el hook `useEffect` se ejecuta automáticamente una sola vez.
2. **Petición HTTP:** Se realiza una petición `GET` a la API:
   ```ts
   const response = await fetch('http://localhost/web_analytics_api/api.php');
   const data = await response.json();
   ```
3. **Procesamiento en backend:** PHP detecta el método `GET` y ejecuta:
   ```php
   $result = $conn->query("SELECT * FROM empleados");
   ```
4. **Respuesta:** La base de datos retorna todos los registros. PHP los serializa a JSON y los envía al cliente.
5. **Actualización de estado:** React guarda los datos: `setEmpleadosData(data)`.
6. **Renderizado:** La interfaz dibuja los empleados en forma de **Galería de Fotos** o **Tabla Detallada** según la pestaña activa (`activeViewTab`).

---

### Módulo B: Registro de Empleado (CREATE — POST)

1. **Acción del usuario:** El administrador hace clic en el botón **"Agregar Empleado"**.
2. **Apertura del Modal:** Se activa el estado `setIsModalOpen(true)`, mostrando el formulario con los siguientes campos:

   | Campo | Obligatorio | Descripción |
   |---|---|---|
   | `nombre` | ✅ Sí | Nombre completo del empleado |
   | `email` | ✅ Sí | Correo electrónico corporativo |
   | `telefono` | No | Número de contacto |
   | Foto (biométrica) | No | Captura con reconocimiento facial |
   | `tipo` | ✅ Sí | Administrador / Instructor / Desarrollador / Asist. Adm. |
   | `departamento` | No | Área organizacional |
   | `puesto` | No | Cargo específico |
   | `fecha_contratacion` | No | Fecha de inicio en la empresa |
   | `estado` | ✅ Sí | activo / inactivo |

3. **Validación en cliente:** Antes de enviar, `handleSubmit()` verifica los campos obligatorios:
   ```ts
   if (!formData.nombre || !formData.email) {
       alert("Nombre y email son obligatorios");
       return;
   }
   ```
4. **Petición HTTP:**
   ```ts
   const response = await fetch(API_URL, {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(formData),
   });
   ```
5. **Procesamiento en backend:** PHP extrae los datos del body y ejecuta la inserción con Prepared Statement:
   ```php
   $stmt = $conn->prepare(
       "INSERT INTO empleados (nombre, email, telefono, tipo, departamento, puesto, fecha_contratacion, estado)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
   );
   $stmt->bind_param("ssssssss", $nombre, $email, $telefono, $tipo, $departamento, $puesto, $fecha_contratacion, $estado);
   $stmt->execute();
   ```
6. **Respuesta exitosa:** PHP retorna `{"message": "Empleado agregado exitosamente"}`.
7. **Actualización de UI:** React cierra el modal (`setIsModalOpen(false)`) y recarga la lista llamando nuevamente a `fetchEmpleados()`.

---

### Módulo C: Actualización de Empleado (UPDATE — PUT)

1. **Acción del usuario:** El administrador hace clic en el ícono ✏️ de edición en la fila del empleado (vista de tabla).
2. **Petición HTTP con ID:**
   ```ts
   await fetch(`${API_URL}?id=${id}`, {
       method: "PUT",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(formData),
   });
   ```
3. **Procesamiento en backend:** PHP identifica el método `PUT`, extrae el `id` de los parámetros y ejecuta:
   ```php
   $id = intval($_GET['id']);
   $stmt = $conn->prepare(
       "UPDATE empleados SET nombre=?, email=?, telefono=?, tipo=?,
       departamento=?, puesto=?, fecha_contratacion=?, estado=? WHERE id=?"
   );
   // Las 8 "s" son strings, la "i" final es el id (integer)
   $stmt->bind_param("ssssssssi", $nombre, $email, $telefono, $tipo,
       $departamento, $puesto, $fecha_contratacion, $estado, $id);
   $stmt->execute();
   ```
4. **Respuesta exitosa:** PHP retorna `{"message": "Empleado actualizado exitosamente"}`.
5. **Actualización de UI:** React recarga la tabla con los datos actualizados.

---

### Módulo D: Eliminación de Empleado (DELETE)

1. **Acción del usuario:** El administrador hace clic en el ícono 🗑️ (Trash2) de la fila correspondiente.
2. **Confirmación:** El sistema muestra un diálogo de seguridad:
   ```ts
   if (window.confirm("¿Seguro que deseas eliminar este empleado?"))
   ```
3. **Petición HTTP:**
   ```ts
   await fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
   ```
4. **Procesamiento en backend:** PHP identifica el método `DELETE` y ejecuta:
   ```php
   $id = intval($_GET['id']);
   $stmt = $conn->prepare("DELETE FROM empleados WHERE id=?");
   $stmt->bind_param("i", $id);
   $stmt->execute();
   ```
5. **Respuesta exitosa:** PHP retorna `{"message": "Empleado eliminado exitosamente"}`.
6. **Actualización de UI:** La lista se recarga automáticamente sin el empleado eliminado.

---

### Módulo E: Búsqueda y Filtrado (Solo Cliente)

1. **Acción del usuario:** El administrador escribe en la barra de búsqueda o selecciona filtros de tipo/estado.
2. **Sin petición al servidor:** El filtrado ocurre completamente en el cliente sobre los datos ya cargados en `empleadosData`.
3. **Lógica de filtrado en React:**
   ```ts
   empleadosData
     .filter(emp =>
       (emp.nombre?.toLowerCase().includes(search.toLowerCase()) ||
        emp.email?.toLowerCase().includes(search.toLowerCase()) ||
        emp.puesto?.toLowerCase().includes(search.toLowerCase())) &&
       (type === "todos" || emp.tipo?.toLowerCase() === type) &&
       (status === "todos" || emp.estado === status)
     )
   ```
4. **Re-renderizado instantáneo:** React actualiza la vista en tiempo real sin latencia de red.

---

### Módulo F: Auditoría de Registros Duplicados

1. **Propósito:** Registra y muestra los intentos de registro en los que el sistema de reconocimiento facial detecta similitud con un empleado ya registrado.
2. **Acceso:** Pestaña **"Auditoría"** dentro del módulo Gestión Interna (RRHH).
3. **KPIs mostrados:**
   - 🔢 **Total de Intentos:** Número de intentos de registro duplicado.
   - 👤 **Empleados Afectados:** Empleados cuyo rostro fue detectado en otro intento.
   - 📊 **Similitud Promedio:** Porcentaje promedio de coincidencia biométrica.
4. **Tabla de Registro:**

   | Columna | Descripción |
   |---|---|
   | Fecha y Hora | Timestamp del intento |
   | Empleado Duplicado | Empleado original en el sistema |
   | Similitud | % de coincidencia facial |
   | Intento de Registro | Nuevo usuario que intentó registrarse |
   | Admin Responsable | Administrador que inició el proceso |
   | Detalles | Acceso al registro completo |

5. **Exportación:** Botón **"Exportar CSV"** para descargar el historial de auditoría.

---

## 4. Estructura de la Base de Datos (MySQL)

**Base de datos:** `web_analytics`

```sql
-- ============================================================
-- TABLA PRINCIPAL: empleados
-- Almacena toda la información del personal de la organización
-- ============================================================
CREATE DATABASE IF NOT EXISTS web_analytics;
USE web_analytics;

CREATE TABLE IF NOT EXISTS empleados (
    id                  INT           AUTO_INCREMENT PRIMARY KEY,
    nombre              VARCHAR(255)  NOT NULL,
    email               VARCHAR(255)  NOT NULL,
    telefono            VARCHAR(20)   DEFAULT NULL,
    tipo                VARCHAR(50)   NOT NULL
                        COMMENT 'Valores: Administrador, Instructor, Desarrollador, Asistente Administrativo',
    departamento        VARCHAR(100)  DEFAULT NULL
                        COMMENT 'Ej: Educación, TI, Recursos Humanos, Finanzas...',
    puesto              VARCHAR(100)  DEFAULT NULL
                        COMMENT 'Ej: Instructor Senior, Coordinador de Contenidos...',
    fecha_contratacion  DATE          DEFAULT NULL,
    estado              VARCHAR(20)   DEFAULT 'activo'
                        COMMENT 'Valores: activo | inactivo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- DATOS DE PRUEBA (opcional para desarrollo)
-- ============================================================
INSERT INTO empleados (nombre, email, telefono, tipo, departamento, puesto, fecha_contratacion, estado)
VALUES
  ('Ana García',   'ana@empresa.com',   '+51 999 111 222', 'Administrador', 'Administración', 'Gerente General',   '2022-03-01', 'activo'),
  ('Luis Torres',  'luis@empresa.com',  '+51 999 333 444', 'Instructor',    'Educación',      'Instructor Senior',  '2023-08-15', 'activo'),
  ('María Solís',  'maria@empresa.com', '+51 999 555 666', 'Instructor',    'Educación',      'Instructor Junior',  '2024-01-10', 'activo');
```

### Diagrama de la Tabla

```
╔══════════════════════════════════════════════╗
║              empleados                       ║
╠═══════════════════╦══════════════════════════╣
║ id                ║ INT (PK, AUTO_INCREMENT) ║
║ nombre            ║ VARCHAR(255) NOT NULL    ║
║ email             ║ VARCHAR(255) NOT NULL    ║
║ telefono          ║ VARCHAR(20)              ║
║ tipo              ║ VARCHAR(50)  NOT NULL    ║
║ departamento      ║ VARCHAR(100)             ║
║ puesto            ║ VARCHAR(100)             ║
║ fecha_contratacion║ DATE                     ║
║ estado            ║ VARCHAR(20) def:'activo' ║
╚═══════════════════╩══════════════════════════╝
```

---

## 5. Referencia de la API REST

El archivo `api.php` actúa como **controlador único** de todos los endpoints. La ruta de la API en el frontend está definida como:

```ts
const API_URL = 'http://localhost/web_analytics_api/api.php';
```

### Tabla de Endpoints

| Método | Endpoint | Body (JSON) | Respuesta exitosa |
|---|---|---|---|
| `GET` | `/api.php` | — | `[{id, nombre, email, ...}]` |
| `GET` | `/api.php?id=5` | — | `{id, nombre, email, ...}` |
| `POST` | `/api.php` | `{nombre, email, tipo, ...}` | `{"message": "Empleado agregado exitosamente"}` |
| `PUT` | `/api.php?id=5` | `{nombre, email, tipo, ...}` | `{"message": "Empleado actualizado exitosamente"}` |
| `DELETE` | `/api.php?id=5` | — | `{"message": "Empleado eliminado exitosamente"}` |
| `OPTIONS` | `/api.php` | — | HTTP 200 (CORS Preflight) |

### Estructura de la Conexión a Base de Datos (`db.php`)

```php
<?php
$servername = "localhost";
$username   = "root";
$password   = "";          // XAMPP por defecto no usa contraseña
$dbname     = "web_analytics";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
```

### Flujo Completo del Controlador (`api.php`)

```php
<?php
include 'db.php';

// Cabeceras CORS para permitir peticiones desde React (localhost:5173)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$method = $_SERVER['REQUEST_METHOD'];

// Manejo del Preflight CORS que envían los navegadores
if ($method == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Lectura del body JSON enviado desde React
$input = json_decode(file_get_contents('php://input'), true);

switch ($method) {
    case 'GET':    /* SELECT * / SELECT WHERE id */ break;
    case 'POST':   /* INSERT INTO empleados      */ break;
    case 'PUT':    /* UPDATE empleados WHERE id  */ break;
    case 'DELETE': /* DELETE FROM empleados      */ break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}

$conn->close();
?>
```

---

## 6. Consideraciones de Seguridad

### 6.1 Prevención de Inyección SQL

Es **obligatorio** el uso de `MySQLi` con **Prepared Statements** en todas las consultas que reciban datos del usuario. Nunca se debe concatenar directamente el input del usuario en una consulta SQL:

```php
// ✅ CORRECTO — Con Prepared Statement
$stmt = $conn->prepare("SELECT * FROM empleados WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();

// ❌ INCORRECTO — Vulnerable a SQL Injection
$result = $conn->query("SELECT * FROM empleados WHERE id = " . $_GET['id']);
```

### 6.2 Validación en el Cliente

El frontend valida los campos obligatorios antes de enviar la petición:

```ts
// handleSubmit() en Page.tsx
if (!formData.nombre || !formData.email) {
    alert("Nombre y email son obligatorios");
    return; // Detiene el envío
}
```

### 6.3 Política CORS Controlada

Actualmente el backend acepta peticiones de cualquier origen (`*`). En un entorno de producción, se debe restringir al dominio específico del frontend:

```php
// Desarrollo (actual)
header("Access-Control-Allow-Origin: *");

// Producción (recomendado)
header("Access-Control-Allow-Origin: https://tu-dominio.com");
```

### 6.4 Confirmación antes de Destruir Datos

Toda operación de eliminación requiere confirmación explícita del usuario:

```ts
if (window.confirm("¿Seguro que deseas eliminar este empleado?")) {
    // Solo entonces se ejecuta el DELETE
    await fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
}
```

### 6.5 Tipado Estricto con TypeScript

El uso de TypeScript (`tsconfig.app.json` con `"strict": true`) previene errores de tipo en tiempo de compilación, reduciendo bugs en producción.

---

## 7. Guía de Instalación Paso a Paso

### Paso 1 — Instalar y Configurar XAMPP

1. Descargar XAMPP desde [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Instalar en `C:\xampp\`
3. Abrir el **Panel de Control de XAMPP**
4. Iniciar **Apache** y **MySQL**

### Paso 2 — Desplegar el Backend PHP

1. Abrir el explorador de archivos y navegar a `C:\xampp\htdocs\`
2. Crear la carpeta `web_analytics_api`
3. Copiar los archivos del proyecto:

```
C:\xampp\htdocs\
└── web_analytics_api\
    ├── api.php      ← Controlador REST
    └── db.php       ← Conexión a MySQL
```

### Paso 3 — Crear la Base de Datos

1. Abrir el navegador → `http://localhost/phpmyadmin`
2. Ir a la pestaña **SQL**
3. Pegar y ejecutar el script SQL de la sección 4
4. Verificar que la tabla `empleados` fue creada correctamente

### Paso 4 — Instalar y Ejecutar el Frontend React

Abrir una terminal (PowerShell o CMD):

```bash
# Ir al directorio del proyecto frontend
cd "d:\Tareas 5to ciclo\Tarea N2 Manco-Landa-Solis-Huaracha\web_analytics"

# Instalar todas las dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

La aplicación estará disponible en: **`http://localhost:5173`**

### Paso 5 — Verificar que Todo Funciona

| Verificación | URL | Resultado Esperado |
|---|---|---|
| API PHP funcionando | `http://localhost/web_analytics_api/api.php` | JSON con lista de empleados (o `[]`) |
| App React cargada | `http://localhost:5173` | Dashboard con interfaz visual |
| Conexión exitosa | Ver datos en la interfaz | Empleados aparecen en galería/tabla |

---

## 8. Posibles Errores y Soluciones

| Error | Causa probable | Solución |
|---|---|---|
| `Failed to fetch` en consola | Apache o MySQL no corriendo | Iniciar ambos servicios en XAMPP |
| `Connection failed` en PHP | Base de datos no creada o mal nombre | Verificar que existe la DB `web_analytics` |
| Lista de empleados vacía | Tabla sin datos | Ejecutar los INSERTs de prueba del paso 3 |
| Error CORS en navegador | Headers CORS no enviados | Verificar cabeceras en `api.php` |
| `npm install` falla | Node.js no instalado | Instalar Node.js 18+ desde nodejs.org |
| Puerto 5173 ocupado | Conflicto con otro proceso | Añadir `server: { port: 3000 }` en `vite.config.ts` |
| Módulo no encontrado | Dependencias no instaladas | Ejecutar `npm install` nuevamente |

---

<div align="center">

**Manual de Procesos V2 — Sistema de Gestión Interna (RRHH)**  
Tarea N2 · Grupo Manco · Landa · Solís · Huaracha · 5to Ciclo · 2026

</div>
