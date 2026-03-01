# 📊 EXPOSICIÓN — SISTEMA DE GESTIÓN INTERNA DE PERSONAL (RRHH)
### Dashboard Web Analytics · Tarea N2 · 5to Ciclo · 2026

> **Integrantes:** Manco · Landa · Solís · Huaracha  
> **Stack Tecnológico:** React 19 + TypeScript · PHP REST API · MySQL · XAMPP

---

## 🎯 DIAPOSITIVA 1 — PORTADA

**Título:** Sistema de Gestión Interna de Personal — Dashboard Web Analytics  
**Subtítulo:** Aplicación Full-Stack con React + PHP + MySQL  
**Grupo:** Manco · Landa · Solís · Huaracha  
**Ciclo:** 5to Semestre · 2026  

> 💡 *Mostrar el dashboard funcionando en el navegador al iniciar la presentación.*

---

## 🧭 DIAPOSITIVA 2 — ¿QUÉ CONSTRUIMOS?

### Descripción del Proyecto

Desarrollamos un **Dashboard Web** de gestión interna de Recursos Humanos (RRHH) que permite a un administrador:

| Funcionalidad | Descripción |
|---|---|
| 👤 **Ver empleados** | Lista completa en galería o tabla detallada |
| ➕ **Agregar empleados** | Formulario modal con captura biométrica opcional |
| ✏️ **Editar empleados** | Actualización de datos desde la tabla |
| 🗑️ **Eliminar empleados** | Con confirmación de seguridad |
| 🔍 **Buscar y filtrar** | Por nombre, tipo o estado, en tiempo real |
| 🛡️ **Auditoría facial** | Registro de intentos de duplicado biométrico |

---

## 🏗️ DIAPOSITIVA 3 — ARQUITECTURA DEL SISTEMA

### Stack Tecnológico

```
┌──────────────────────────────────────────────────────┐
│              FRONTEND (React 19 + TypeScript)         │
│         web_analytics/src/Page.tsx                   │
│         Puerto: http://localhost:5173                 │
└──────────────────────┬───────────────────────────────┘
                       │  Fetch API (HTTP/JSON)
                       │  GET · POST · PUT · DELETE
┌──────────────────────▼───────────────────────────────┐
│              BACKEND (PHP 8 / XAMPP)                 │
│         web_analytics_api/api.php                    │
│         Puerto: http://localhost/web_analytics_api/  │
└──────────────────────┬───────────────────────────────┘
                       │  MySQLi + Prepared Statements
┌──────────────────────▼───────────────────────────────┐
│              BASE DE DATOS (MySQL)                   │
│         Base de datos: web_analytics                 │
│         Tabla principal: empleados                   │
└──────────────────────────────────────────────────────┘
```

### ¿Por qué este Stack?

- **React + TypeScript**: Interfaz moderna, reactiva y con tipado seguro
- **PHP**: Ligero, sin frameworks, 100% compatible con XAMPP
- **MySQL**: Base de datos relacional robusta y gratuita

---

## 🔄 DIAPOSITIVA 4 — FLUJO COMPLETO DEL SISTEMA

```
USUARIO (Administrador)
        │
        ▼
  Abre el Dashboard (React SPA) — http://localhost:5173
        │
        ▼
  useEffect → fetchEmpleados()
  GET /api.php → Lista de empleados
        │
        ▼
  ┌─────────────────────────────────────┐
  │     MÓDULO GESTIÓN INTERNA RRHH     │
  │                                     │
  │  [AGREGAR]  [ELIMINAR]  [BUSCAR]    │
  │    POST       DELETE    (cliente)   │
  └──────────────┬──────────────────────┘
                 │
                 ▼
          PHP api.php (Controlador REST)
                 │
                 ▼
          MySQL — Tabla: empleados
                 │
                 ▼
          JSON Response → actualiza la UI
```

---

## 💾 DIAPOSITIVA 5 — BASE DE DATOS

### Tabla `empleados` — Base de datos `web_analytics`

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | INT (PK, AUTO_INCREMENT) | Identificador único |
| `nombre` | VARCHAR(255) NOT NULL | Nombre completo |
| `email` | VARCHAR(255) NOT NULL | Correo corporativo |
| `telefono` | VARCHAR(20) | Número de contacto |
| `tipo` | VARCHAR(50) NOT NULL | Administrador / Instructor / Desarrollador |
| `departamento` | VARCHAR(100) | Área organizacional |
| `puesto` | VARCHAR(100) | Cargo específico |
| `fecha_contratacion` | DATE | Fecha de inicio |
| `estado` | VARCHAR(20) default:'activo' | activo / inactivo |

### SQL de Creación

```sql
CREATE DATABASE IF NOT EXISTS web_analytics;
USE web_analytics;

CREATE TABLE IF NOT EXISTS empleados (
    id                  INT           AUTO_INCREMENT PRIMARY KEY,
    nombre              VARCHAR(255)  NOT NULL,
    email               VARCHAR(255)  NOT NULL,
    telefono            VARCHAR(20)   DEFAULT NULL,
    tipo                VARCHAR(50)   NOT NULL,
    departamento        VARCHAR(100)  DEFAULT NULL,
    puesto              VARCHAR(100)  DEFAULT NULL,
    fecha_contratacion  DATE          DEFAULT NULL,
    estado              VARCHAR(20)   DEFAULT 'activo'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

---

## 🗂️ DIAPOSITIVA 6 — MÓDULOS DEL SISTEMA

### Módulo A — Listar Empleados (READ)

- Al abrir el dashboard, el hook `useEffect` hace una petición `GET` automáticamente
- PHP ejecuta `SELECT * FROM empleados` y retorna el JSON
- React renderiza la lista en **Vista Galería** (tarjetas con avatar) o **Vista Tabla** (con acciones)

---

### Módulo B — Registrar Empleado (CREATE — POST)

**Paso a paso:**
1. El administrador presiona **"Agregar Empleado"**
2. Se abre un **modal** con el formulario
3. Se capturan: nombre, email, teléfono, foto (biométrica), tipo, departamento, puesto, fecha, estado
4. React valida los campos obligatorios antes de enviar
5. Se hace `POST` al backend → PHP inserta con **Prepared Statement** → Respuesta de éxito → Lista recarga

```
[Campos obligatorios: nombre ✅ · email ✅ · tipo ✅ · estado ✅]
```

---

### Módulo C — Actualizar Empleado (UPDATE — PUT)

1. El admin hace clic en ✏️ (ícono de edición) en la fila del empleado
2. Se hace `PUT /api.php?id={id}` con los nuevos datos en el body JSON
3. PHP ejecuta `UPDATE empleados SET ... WHERE id=?`
4. La UI se actualiza automáticamente

---

### Módulo D — Eliminar Empleado (DELETE)

1. El admin hace clic en 🗑️ (ícono de basura) en la fila
2. Aparece un diálogo de **confirmación de seguridad**
3. Si confirma: `DELETE /api.php?id={id}`
4. PHP ejecuta `DELETE FROM empleados WHERE id=?`
5. El empleado desaparece de la lista en tiempo real

---

### Módulo E — Búsqueda y Filtrado (Solo Cliente)

- 🔍 Búsqueda por **nombre**, **email** o **puesto**
- 📋 Filtro por **tipo** (Administrador, Instructor, Desarrollador)
- 🟢 Filtro por **estado** (Activo / Inactivo)
- **Sin peticiones al servidor** — todo en tiempo real sobre los datos ya cargados en memoria

---

### Módulo F — Auditoría de Registros Duplicados

- Pestaña especial **"Auditoría"** dentro del módulo RRHH
- Detecta intentos de registro con **reconocimiento facial duplicado**
- Muestra KPIs: Total de Intentos · Empleados Afectados · Similitud Promedio
- Tabla de historial con: Fecha, Empleado Duplicado, % Similitud, Admin Responsable
- Botón **"Exportar CSV"** para descargar el historial

---

## 🌐 DIAPOSITIVA 7 — API REST

### Tabla de Endpoints

| Método | Ruta | Descripción | Respuesta |
|---|---|---|---|
| `GET` | `/api.php` | Listar todos los empleados | `[{id, nombre, email, ...}]` |
| `GET` | `/api.php?id=5` | Obtener empleado por ID | `{id, nombre, ...}` |
| `POST` | `/api.php` | Crear nuevo empleado | `{"message": "Empleado agregado exitosamente"}` |
| `PUT` | `/api.php?id=5` | Actualizar empleado | `{"message": "Empleado actualizado exitosamente"}` |
| `DELETE` | `/api.php?id=5` | Eliminar empleado | `{"message": "Empleado eliminado exitosamente"}` |
| `OPTIONS` | `/api.php` | CORS Preflight | HTTP 200 |

---

## 🔐 DIAPOSITIVA 8 — SEGURIDAD

### ¿Qué medidas implementamos?

#### 1. Prepared Statements — Prevención de SQL Injection

```php
// ✅ CORRECTO — Nunca se concatena el input del usuario
$stmt = $conn->prepare("SELECT * FROM empleados WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();

// ❌ INCORRECTO — Vulnerable a SQL Injection
$conn->query("SELECT * FROM empleados WHERE id = " . $_GET['id']);
```

#### 2. Validación en el Cliente

```typescript
// handleSubmit() en Page.tsx — React valida antes de enviar
if (!formData.nombre || !formData.email) {
    alert("Nombre y email son obligatorios");
    return;
}
```

#### 3. Política CORS Controlada

```php
// Permite comunicación React ↔ PHP sin bloqueos del navegador
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
```

#### 4. Confirmación antes de Eliminar

```typescript
// Protege contra eliminaciones accidentales
if (window.confirm("¿Seguro que deseas eliminar este empleado?")) {
    await fetch(`${API_URL}?id=${id}`, { method: "DELETE" });
}
```

#### 5. TypeScript Estricto

- Configuración `"strict": true` en `tsconfig.app.json`
- Previene errores de tipo en tiempo de compilación
- Reduce bugs en producción

---

## 🚀 DIAPOSITIVA 9 — CÓMO EJECUTAR EL PROYECTO

### Requisitos Previos

- ✅ [XAMPP](https://www.apachefriends.org/) instalado (Apache + MySQL activos)
- ✅ [Node.js 18+](https://nodejs.org/) instalado

### Paso 1 — Configurar el Backend PHP

```
C:\xampp\htdocs\
└── web_analytics_api\
    ├── api.php      ← Controlador REST (GET, POST, PUT, DELETE)
    └── db.php       ← Conexión a MySQL
```

1. Copiar la carpeta `web_analytics_api` → `C:\xampp\htdocs\`
2. Abrir XAMPP → Iniciar **Apache** y **MySQL**

### Paso 2 — Crear la Base de Datos

1. Abrir `http://localhost/phpmyadmin`
2. Ir a la pestaña **SQL**
3. Ejecutar el script de la Diapositiva 5
4. Verificar la tabla `empleados`

### Paso 3 — Ejecutar el Frontend React

```bash
cd "d:\Tareas 5to ciclo\Tarea N2 Manco-Landa-Solis-Huaracha\web_analytics"
npm install
npm run dev
```

### Paso 4 — Verificar

| Servicio | URL | Estado esperado |
|---|---|---|
| API PHP | `http://localhost/web_analytics_api/api.php` | JSON con empleados `[]` |
| App React | `http://localhost:5173` | Dashboard visual |

---

## 🐛 DIAPOSITIVA 10 — ERRORES COMUNES Y SOLUCIONES

| Error | Causa | Solución |
|---|---|---|
| `Failed to fetch` en consola | Apache o MySQL detenidos | Iniciar ambos en XAMPP |
| `Connection failed` en PHP | DB no creada o mal nombre | Verificar que existe `web_analytics` |
| Lista de empleados vacía | Tabla sin datos | Ejecutar los INSERT de prueba |
| Error CORS en navegador | Headers CORS ausentes | Revisar cabeceras en `api.php` |
| `npm install` falla | Node.js no instalado | Instalar Node.js 18+ |
| Puerto 5173 ocupado | Conflicto de procesos | Cambiar puerto en `vite.config.ts` |

---

## 📁 DIAPOSITIVA 11 — ESTRUCTURA DEL PROYECTO

```
Tarea N2 Manco-Landa-Solis-Huaracha/
│
├── 📁 web_analytics/              ← Frontend React + TypeScript (Vite)
│   ├── src/
│   │   ├── Page.tsx               ← Componente principal con toda la UI
│   │   ├── main.tsx               ← Punto de entrada de React
│   │   └── index.css              ← Estilos globales
│   ├── package.json               ← Dependencias del frontend
│   └── vite.config.ts             ← Configuración del servidor de desarrollo
│
├── 📁 web_analytics_api/          ← Backend PHP (en htdocs de XAMPP)
│   ├── api.php                    ← Controlador REST (CRUD completo)
│   └── db.php                     ← Conexión a MySQL
│
├── MANUAL_DE_PROCESOS.md          ← Manual de procesos v1
├── MANUAL_DE_PROCESOS_V2.md       ← Manual de procesos v2 (detallado)
└── Exposicion.md                  ← Este archivo ← Guía de exposición PPT
```

---

## 🎤 DIAPOSITIVA 12 — CONCLUSIONES Y CIERRE

### ¿Qué logramos?

✅ **Aplicación Full-Stack funcional** con React + PHP + MySQL  
✅ **API REST completa** con los 4 verbos HTTP (GET, POST, PUT, DELETE)  
✅ **Interfaz moderna y responsiva** con doble vista (galería y tabla)  
✅ **Filtrado en tiempo real** sin peticiones adicionales al servidor  
✅ **Seguridad implementada**: Prepared Statements + validación + CORS + confirmaciones  
✅ **Módulo de Auditoría Biométrica** para detección de duplicados faciales  
✅ **TypeScript Estricto** para mayor robustez en el código frontend  

### Aprendizajes Clave

> "Integramos tecnologías reales del mundo laboral: una SPA en React que consume una API REST construida en PHP, con una base de datos MySQL — la misma arquitectura usada en sistemas empresariales reales."

---

<div align="center">

**Sistema de Gestión Interna — RRHH | Dashboard Web Analytics**  
Grupo: Manco · Landa · Solís · Huaracha  
5to Ciclo · 2026  

*¡Gracias por su atención!* 🎓

</div>
