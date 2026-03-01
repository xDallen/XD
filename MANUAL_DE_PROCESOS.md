# 📋 MANUAL DE PROCESOS
## Sistema de Gestión Interna — Web Analytics Dashboard

> **Proyecto:** Tarea N2 — Grupo Manco · Landa · Solís · Huaracha  
> **Ciclo:** 5to Semestre  
> **Fecha:** Febrero 2026

---

## 📌 Tabla de Contenidos

1. [Introducción](#1-introducción)
2. [Arquitectura del Sistema](#2-arquitectura-del-sistema)
3. [Diagrama de Flujo de Procesos](#3-diagrama-de-flujo-de-procesos)
4. [Diagrama de la Base de Datos](#4-diagrama-de-la-base-de-datos)
5. [Descripción de Módulos](#5-descripción-de-módulos)
6. [Procesos del Sistema (CRUD)](#6-procesos-del-sistema-crud)
7. [Proceso de Comunicación Frontend ↔ Backend](#7-proceso-de-comunicación-frontend--backend)
8. [Instalación y Configuración](#8-instalación-y-configuración)
9. [Requisitos del Sistema](#9-requisitos-del-sistema)
10. [Estructura de Archivos del Proyecto](#10-estructura-de-archivos-del-proyecto)
11. [Glosario](#11-glosario)

---

## 1. Introducción

### 1.1 Propósito del Documento

Este **Manual de Procesos** describe de manera detallada el funcionamiento, la arquitectura y los flujos de trabajo del **Sistema Web Analytics Dashboard**, una aplicación web de gestión interna diseñada para administrar el personal de una organización. El documento está dirigido a desarrolladores, administradores del sistema y cualquier persona involucrada en el mantenimiento o uso de la plataforma.

### 1.2 Descripción General del Sistema

El **Web Analytics Dashboard** es un panel de administración full-stack que permite gestionar el personal de una empresa de forma centralizada. El sistema ofrece:

- 📊 **Dashboard principal** con navegación lateral organizada por módulos.
- 👥 **Gestión de Personal (RRHH):** Registro, visualización, edición y eliminación de empleados.
- 🔍 **Búsqueda y filtrado** en tiempo real por nombre, tipo y estado de empleado.
- 👁️ **Doble vista:** Galería de fotos y tabla detallada.
- 🛡️ **Auditoría de Seguridad:** Registro de intentos de duplicados biométricos.
- 📸 **Captura de foto con reconocimiento facial** al registrar empleados.
- 📥 **Exportación de datos** en formato CSV.

### 1.3 Alcance

| Componente | Tecnología | Descripción |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite | Interfaz de usuario |
| Estilos | Tailwind CSS v4 | Diseño visual |
| Iconos | Lucide React | Iconografía |
| Backend | PHP (API REST) | Lógica de negocio y datos |
| Base de Datos | MySQL | Almacenamiento persistente |
| Servidor Local | XAMPP (Apache + MySQL) | Entorno de desarrollo |

### 1.4 Integrantes del Equipo

| Nombre | Rol |
|---|---|
| Manco | Desarrollador Frontend / Backend |
| Landa | Desarrollador Frontend / Backend |
| Solís | Desarrollador Frontend / Backend |
| Huaracha | Desarrollador Frontend / Backend |

---

## 2. Arquitectura del Sistema

El sistema sigue una arquitectura **Cliente-Servidor** de dos capas:

```
┌──────────────────────────────────────────────────────────────┐
│                        CLIENTE (Navegador)                   │
│                                                              │
│   ┌──────────────────────────────────────────────────────┐   │
│   │          React App  (Vite + TypeScript)              │   │
│   │                                                      │   │
│   │   ┌─────────────┐     ┌────────────────────────┐    │   │
│   │   │  Sidebar    │     │    Área Principal       │    │   │
│   │   │  (Menú Nav) │     │  (Dashboard / RRHH)     │    │   │
│   │   └─────────────┘     └────────────────────────┘    │   │
│   │                                                      │   │
│   │         fetch() → HTTP Requests (JSON)               │   │
│   └──────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │  HTTP (GET / POST / PUT / DELETE)
                     │  Puerto 80 (Apache XAMPP)
┌────────────────────▼────────────────────────────────────────┐
│                     SERVIDOR (XAMPP)                         │
│                                                              │
│   ┌──────────────────────────────────────────────────────┐   │
│   │                PHP REST API                          │   │
│   │                                                      │   │
│   │   ┌─────────────────┐   ┌──────────────────────┐    │   │
│   │   │    api.php      │   │       db.php          │    │   │
│   │   │  (Controlador)  │──▶│  (Conexión MySQL)     │    │   │
│   │   └─────────────────┘   └──────────────────────┘    │   │
│   └──────────────────────────────────────────────────────┘   │
│                                │                             │
│   ┌────────────────────────────▼─────────────────────────┐   │
│   │              Base de Datos MySQL                     │   │
│   │                 (web_analytics)                      │   │
│   │                                                      │   │
│   │            Tabla:  empleados                         │   │
│   └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Diagrama de Flujo de Procesos

### 3.1 Flujo Principal de la Aplicación

```
      [Usuario abre el navegador]
                │
                ▼
     [Carga la app React (Vite)]
                │
                ▼
    [useEffect dispara fetchEmpleados()]
                │
                ▼
      ┌─────────────────────┐
      │  GET /api.php       │
      │  (Solicita lista    │
      │   de empleados)     │
      └──────────┬──────────┘
                 │
         ┌───────▼───────┐
         │  PHP api.php  │
         │  Consulta DB  │
         └───────┬───────┘
                 │
         ┌───────▼───────┐
         │  MySQL retorna│
         │  JSON de      │
         │  empleados    │
         └───────┬───────┘
                 │
                 ▼
     [React actualiza el estado]
      (setEmpleadosData(data))
                │
                ▼
    [Interfaz renderiza los datos]
      ┌────────────────────┐
      │  Vista Galería  ó  │
      │  Vista Tabla       │
      └────────────────────┘
```

### 3.2 Flujo de Registro de Empleado (POST)

```
  [Admin hace clic en "Agregar Empleado"]
                │
                ▼
      [Modal se abre]
      [Se muestra el formulario]
                │
                ▼
      [Admin completa los campos]
      - Nombre Completo (obligatorio)
      - Correo Electrónico (obligatorio)
      - Teléfono (opcional)
      - Foto con reconocimiento facial (opcional)
      - Tipo de Empleado
      - Departamento
      - Puesto / Posición
      - Fecha de Contratación
      - Estado (activo / inactivo)
                │
                ▼
      [Admin hace clic en "Agregar Empleado"]
                │
         ┌──────▼──────┐
         │ ¿Nombre y   │
         │ email llenos?│
         └──────┬──────┘
          NO ◄──┘  └──► SÍ
          │               │
          ▼               ▼
    [alert: campos   [POST /api.php]
     obligatorios]   [JSON del formulario]
                          │
                    ┌─────▼──────┐
                    │PHP: INSERT │
                    │INTO        │
                    │empleados   │
                    └─────┬──────┘
                          │
                    ┌─────▼──────┐
                    │ ¿Éxito?   │
                    └─────┬──────┘
                     SÍ ◄─┘ └─► NO
                      │           │
                      ▼           ▼
               [Cierra modal] [Error 500]
               [fetchEmpleados()] [Mensaje de error]
               [Tabla actualizada]
```

### 3.3 Flujo de Eliminación de Empleado (DELETE)

```
  [Admin hace clic en ícono 🗑️ (Trash2)]
                │
                ▼
   [window.confirm: "¿Seguro que deseas
     eliminar este empleado?"]
                │
         ┌──────▼──────┐
         │ ¿Confirmó?  │
         └──────┬──────┘
        NO ◄────┘  └────► SÍ
        │                  │
        ▼                  ▼
   [Cancelado]    [DELETE /api.php?id={id}]
                           │
                    ┌──────▼──────┐
                    │PHP: DELETE  │
                    │FROM         │
                    │empleados    │
                    │WHERE id=?   │
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │  ¿Éxito?   │
                    └──────┬──────┘
                     SÍ ◄──┘ └──► NO
                      │            │
                      ▼            ▼
               [fetchEmpleados()] [Error 500]
               [Tabla actualizada]
```

### 3.4 Flujo de Filtrado y Búsqueda

```
  [Admin escribe en barra de búsqueda]
  [ó selecciona Tipo / Estado]
                │
                ▼
  [Estado React actualiza: search / type / status]
                │
                ▼
  [React re-renderiza la lista filtrada]
  (Filtrado en el cliente, sin petición al servidor)
                │
         ┌──────▼──────────────────┐
         │ empleadosData.filter()  │
         │  - nombre.includes()    │
         │  - email.includes()     │
         │  - puesto.includes()    │
         │  - tipo ===             │
         │  - estado ===           │
         └─────────────────────────┘
                │
                ▼
    [Lista filtrada renderizada
     en Galería o Tabla]
```

---

## 4. Diagrama de la Base de Datos

### 4.1 Base de Datos: `web_analytics`

#### Tabla: `empleados`

| Campo | Tipo | Restricción | Descripción |
|---|---|---|---|
| `id` | INT | PRIMARY KEY, AUTO_INCREMENT | Identificador único |
| `nombre` | VARCHAR(255) | NOT NULL | Nombre completo del empleado |
| `email` | VARCHAR(255) | NOT NULL | Correo electrónico |
| `telefono` | VARCHAR(20) | NULL | Número de teléfono |
| `tipo` | VARCHAR(50) | NOT NULL | Tipo: Administrador, Instructor, etc. |
| `departamento` | VARCHAR(100) | NULL | Área/departamento al que pertenece |
| `puesto` | VARCHAR(100) | NULL | Cargo o posición que ocupa |
| `fecha_contratacion` | DATE | NULL | Fecha en que fue contratado |
| `estado` | VARCHAR(20) | DEFAULT 'activo' | 'activo' o 'inactivo' |

#### Script SQL de Creación:

```sql
CREATE DATABASE IF NOT EXISTS web_analytics;
USE web_analytics;

CREATE TABLE IF NOT EXISTS empleados (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    nombre            VARCHAR(255) NOT NULL,
    email             VARCHAR(255) NOT NULL,
    telefono          VARCHAR(20)  DEFAULT NULL,
    tipo              VARCHAR(50)  NOT NULL,
    departamento      VARCHAR(100) DEFAULT NULL,
    puesto            VARCHAR(100) DEFAULT NULL,
    fecha_contratacion DATE        DEFAULT NULL,
    estado            VARCHAR(20)  DEFAULT 'activo'
);
```

---

## 5. Descripción de Módulos

### 5.1 Módulo: Sidebar (Barra de Navegación Lateral)

El sidebar es el menú principal de navegación. Está organizado en secciones tipo dropdown:

| Sección | Ítems | Estado |
|---|---|---|
| **PANEL** | Inicio, Calendario, Notificaciones | Navegación básica |
| **COMERCIAL (CRM)** | CRM | Navegación básica |
| **OPERACIONES / PROYECTOS** | — | En desarrollo |
| **FINANZAS** | — | En desarrollo |
| **GESTIÓN INTERNA (RRHH & OPS)** | Gestión Interna | ✅ Activo |
| **DOCUMENTACIÓN** | — | En desarrollo |
| **SISTEMA Y SEGURIDAD** | Analítica Web, Auditoría, Permisos, Config. Facial, Configuración | Navegación básica |

> Los dropdowns se gestionan con el estado `openDropdown` (useState). Al hacer clic en una sección, esta se expande o colapsa mostrando u ocultando sus ítems.

---

### 5.2 Módulo: Gestión Interna (RRHH)

Es el módulo **principal y funcional** del proyecto. Contiene:

#### Pestañas de Área
- **Recursos Humanos** (activa)
- Soporte
- Comunidad

#### Pestañas de Sección
- **Personal** → Vista de empleados (galería / tabla)
- Desempeño
- Objetivos
- **Auditoría** → Registro de duplicados biométricos

#### Tarjetas de Resumen (KPIs)
| Tarjeta | Descripción |
|---|---|
| Total Personal | Cantidad total de empleados registrados |
| Instructores | Empleados de tipo Instructor |
| Desarrolladores | Empleados de tipo Desarrollador |
| Administradores | Empleados de tipo Administrador |
| Asist. Administrativos | Empleados de tipo Asistente Administrativo |

---

### 5.3 Módulo: Vista de Empleados

El sistema permite visualizar a los empleados de dos formas:

| Vista | Descripción |
|---|---|
| **Galería de Fotos** | Tarjetas con avatar, nombre, tipo (badge), puesto y departamento. El indicador de estado (punto verde/rojo) aparece sobre el avatar. |
| **Tabla Detallada** | Filas con columnas: Nombre, Email, Tipo, Puesto, Departamento, Estado y Acciones (Ver, Editar, Suspender, Eliminar). |

---

### 5.4 Módulo: Auditoría de Registros Duplicados

Sirve para monitorear intentos de registro con rostros biométricos ya existentes.

| Columna | Descripción |
|---|---|
| Fecha y Hora | Momento del intento |
| Empleado Duplicado | Empleado cuyo rostro fue detectado como existente |
| Similitud | Porcentaje de similitud biométrica |
| Intento de Registro | Empleado que intentó registrarse |
| Admin Responsable | Administrador que realizó la operación |
| Detalles | Botón para ver más información |

---

## 6. Procesos del Sistema (CRUD)

### 6.1 Proceso: Listar Empleados (READ)

| Paso | Actor | Acción |
|---|---|---|
| 1 | Sistema | Al cargar la página, `useEffect` llama a `fetchEmpleados()` automáticamente |
| 2 | Frontend | Realiza `GET http://localhost/web_analytics_api/api.php` |
| 3 | Backend (PHP) | Ejecuta `SELECT * FROM empleados` |
| 4 | Base de Datos | Retorna todos los registros como JSON |
| 5 | Frontend | Actualiza el estado con `setEmpleadosData(data)` |
| 6 | Sistema | Renderiza la galería o tabla con los datos recibidos |

**Endpoint:**
```
GET http://localhost/web_analytics_api/api.php
GET http://localhost/web_analytics_api/api.php?id={id}   ← Empleado específico
```

---

### 6.2 Proceso: Agregar Empleado (CREATE)

| Paso | Actor | Acción |
|---|---|---|
| 1 | Admin | Hace clic en el botón **"Agregar empleado"** |
| 2 | Sistema | Abre el modal de formulario (`setIsModalOpen(true)`) |
| 3 | Admin | Completa los campos requeridos (nombre* y email* son obligatorios) |
| 4 | Admin | Hace clic en **"Agregar Empleado"** en el modal |
| 5 | Frontend | Valida campos obligatorios. Si faltan → muestra alerta |
| 6 | Frontend | Realiza `POST /api.php` con el JSON del formulario |
| 7 | Backend (PHP) | Ejecuta `INSERT INTO empleados (...)` con prepared statements |
| 8 | Sistema | Cierra el modal y recarga la lista con `fetchEmpleados()` |

**Endpoint:**
```
POST http://localhost/web_analytics_api/api.php
Body (JSON):
{
  "nombre": "Juan Pérez",
  "email": "juan@empresa.com",
  "telefono": "+51 999 999 999",
  "tipo": "Instructor",
  "departamento": "Educación",
  "puesto": "Instructor Senior",
  "fecha_contratacion": "2024-01-15",
  "estado": "activo"
}
```

---

### 6.3 Proceso: Actualizar Empleado (UPDATE)

| Paso | Actor | Acción |
|---|---|---|
| 1 | Admin | Hace clic en el ícono ✏️ de la fila del empleado |
| 2 | Sistema | Carga datos del empleado en el formulario |
| 3 | Admin | Modifica los campos deseados |
| 4 | Frontend | Realiza `PUT /api.php?id={id}` con los datos actualizados |
| 5 | Backend (PHP) | Ejecuta `UPDATE empleados SET ... WHERE id=?` |
| 6 | Sistema | Recarga la lista actualizada |

**Endpoint:**
```
PUT http://localhost/web_analytics_api/api.php?id={id}
Body (JSON): (mismos campos que POST)
```

---

### 6.4 Proceso: Eliminar Empleado (DELETE)

| Paso | Actor | Acción |
|---|---|---|
| 1 | Admin | Hace clic en el ícono 🗑️ (Trash2) de un empleado |
| 2 | Sistema | Muestra diálogo de confirmación `window.confirm()` |
| 3 | Admin | Confirma la eliminación |
| 4 | Frontend | Realiza `DELETE /api.php?id={id}` |
| 5 | Backend (PHP) | Ejecuta `DELETE FROM empleados WHERE id=?` |
| 6 | Sistema | Recarga la lista sin el empleado eliminado |

**Endpoint:**
```
DELETE http://localhost/web_analytics_api/api.php?id={id}
```

---

## 7. Proceso de Comunicación Frontend ↔ Backend

### 7.1 Cabeceras CORS

El backend está configurado para aceptar peticiones desde cualquier origen (necesario para que React en `localhost:5173` pueda comunicarse con PHP en `localhost:80`):

```php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
```

### 7.2 Seguridad: Prepared Statements

Todas las consultas SQL usan **prepared statements** para prevenir inyección SQL:

```php
$stmt = $conn->prepare("SELECT * FROM empleados WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
```

### 7.3 Tabla de Endpoints del API

| Método | URL | Descripción | Respuesta |
|---|---|---|---|
| `GET` | `/api.php` | Lista todos los empleados | `[{...}, {...}]` |
| `GET` | `/api.php?id=1` | Obtiene un empleado por ID | `{...}` |
| `POST` | `/api.php` | Crea un empleado nuevo | `{"message": "Empleado agregado exitosamente"}` |
| `PUT` | `/api.php?id=1` | Actualiza un empleado | `{"message": "Empleado actualizado exitosamente"}` |
| `DELETE` | `/api.php?id=1` | Elimina un empleado | `{"message": "Empleado eliminado exitosamente"}` |
| `OPTIONS` | `/api.php` | Preflight CORS | HTTP 200 |

---

## 8. Instalación y Configuración

### 8.1 Pre-requisitos

Asegurarse de tener instalado:
- ✅ [XAMPP](https://www.apachefriends.org/) — Servidor Apache + MySQL
- ✅ [Node.js](https://nodejs.org/) (versión 18 o superior)
- ✅ npm (incluido con Node.js)

---

### 8.2 Paso 1: Configurar el Backend (PHP + MySQL)

#### a) Iniciar XAMPP
1. Abrir el **Panel de Control de XAMPP**
2. Iniciar los servicios **Apache** y **MySQL**

#### b) Copiar los archivos del backend
1. Ir a la carpeta de instalación de XAMPP (usualmente `C:\xampp\htdocs\`)
2. Crear la carpeta `web_analytics_api`
3. Copiar los archivos `api.php` y `db.php` dentro de esa carpeta

```
C:\xampp\htdocs\
└── web_analytics_api\
    ├── api.php
    └── db.php
```

#### c) Crear la base de datos

1. Abrir el navegador y ir a: `http://localhost/phpmyadmin`
2. Ir a la pestaña **SQL**
3. Ejecutar el siguiente script:

```sql
CREATE DATABASE IF NOT EXISTS web_analytics;
USE web_analytics;

CREATE TABLE IF NOT EXISTS empleados (
    id                INT AUTO_INCREMENT PRIMARY KEY,
    nombre            VARCHAR(255) NOT NULL,
    email             VARCHAR(255) NOT NULL,
    telefono          VARCHAR(20)  DEFAULT NULL,
    tipo              VARCHAR(50)  NOT NULL,
    departamento      VARCHAR(100) DEFAULT NULL,
    puesto            VARCHAR(100) DEFAULT NULL,
    fecha_contratacion DATE        DEFAULT NULL,
    estado            VARCHAR(20)  DEFAULT 'activo'
);

-- Datos de prueba (opcional)
INSERT INTO empleados (nombre, email, tipo, departamento, puesto, estado) VALUES
('Ana García', 'ana@empresa.com', 'Administrador', 'Administración', 'Gerente', 'activo'),
('Luis Torres', 'luis@empresa.com', 'Instructor', 'Educación', 'Instructor Senior', 'activo'),
('María Solis', 'maria@empresa.com', 'Instructor', 'Educación', 'Instructor Junior', 'activo');
```

4. Hacer clic en **Ejecutar / Go**

---

### 8.3 Paso 2: Configurar el Frontend (React)

#### a) Instalar dependencias

Abrir una terminal en la carpeta del proyecto frontend:

```bash
cd "d:\Tareas 5to ciclo\Tarea N2 Manco-Landa-Solis-Huaracha\web_analytics"
npm install
```

#### b) Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **`http://localhost:5173`**

---

### 8.4 Paso 3: Verificar la Conexión

1. Confirmar que XAMPP tiene Apache y MySQL **corriendo**
2. Probar el API directamente en el navegador: `http://localhost/web_analytics_api/api.php`
   - Debe retornar un JSON con los empleados (o `[]` si está vacío)
3. Abrir la app React en `http://localhost:5173`
4. Si los empleados aparecen en la interfaz → ✅ **Configuración correcta**

---

### 8.5 Posibles Problemas

| Problema | Causa | Solución |
|---|---|---|
| Error al cargar empleados | Apache o MySQL no están corriendo | Iniciar Apache y MySQL en XAMPP |
| Error de CORS | Headers no configurados | Verificar que `api.php` incluye los headers CORS |
| Error de conexión DB | Credenciales incorrectas | Verificar `db.php`: `localhost`, usuario `root`, contraseña vacía `""` |
| Puerto 5173 ocupado | Otro proceso en el puerto | Cambiar puerto en `vite.config.ts` |
| `npm install` falla | Node.js no instalado o versión antigua | Instalar Node.js 18+ |

---

## 9. Requisitos del Sistema

### 9.1 Requisitos de Hardware (mínimos)

| Componente | Mínimo | Recomendado |
|---|---|---|
| Procesador | Intel Core i3 / AMD Ryzen 3 | Intel Core i5 / AMD Ryzen 5 |
| Memoria RAM | 4 GB | 8 GB |
| Almacenamiento | 2 GB libres | 5 GB libres |
| Conexión de Red | LAN local | LAN local |

### 9.2 Requisitos de Software

| Software | Versión Mínima |
|---|---|
| Sistema Operativo | Windows 10 / macOS 11 / Ubuntu 20.04 |
| Navegador | Chrome 100+, Firefox 100+, Edge 100+ |
| XAMPP | 8.x (PHP 8.x + MySQL 8.x) |
| Node.js | 18.x LTS |
| npm | 9.x |

---

## 10. Estructura de Archivos del Proyecto

```
Tarea N2 Manco-Landa-Solis-Huaracha/
│
├── web_analytics/                   ← 📁 Proyecto Frontend (React)
│   ├── src/
│   │   ├── Page.tsx                 ← 🗂️ Componente principal con toda la UI
│   │   ├── main.tsx                 ← 🚀 Punto de entrada de React
│   │   └── index.css                ← 🎨 Estilos globales base
│   │
│   ├── index.html                   ← 📄 HTML raíz de la SPA
│   ├── package.json                 ← 📦 Dependencias del proyecto
│   ├── vite.config.ts               ← ⚡ Configuración de Vite
│   ├── tsconfig.json                ← 🔧 Configuración de TypeScript
│   └── eslint.config.js             ← 🔍 Configuración de ESLint
│
└── web_analytics_api/               ← 📁 Proyecto Backend (PHP)
    ├── api.php                      ← 🔌 API REST (GET, POST, PUT, DELETE)
    └── db.php                       ← 🗄️ Conexión a MySQL
```

### Descripción de Archivos Clave

| Archivo | Descripción |
|---|---|
| `Page.tsx` | Contiene toda la lógica y UI del dashboard. Gestiona estados, llamadas a la API, modales y vistas. |
| `main.tsx` | Punto de entrada de React. Monta el componente `Page` en el DOM. |
| `index.css` | Estilos CSS globales mínimos. Tailwind CSS maneja el resto. |
| `api.php` | Controla todos los endpoints REST. Maneja GET, POST, PUT, DELETE con prepared statements. |
| `db.php` | Establece y retorna la conexión a la base de datos MySQL mediante `mysqli`. |

---

## 11. Glosario

| Término | Definición |
|---|---|
| **API REST** | Interfaz de comunicación entre frontend y backend que usa métodos HTTP (GET, POST, PUT, DELETE) |
| **CORS** | Cross-Origin Resource Sharing. Política del navegador que controla peticiones entre distintos orígenes |
| **CRUD** | Create, Read, Update, Delete. Las cuatro operaciones básicas sobre datos |
| **Endpoint** | URL específica de una API que acepta un tipo de petición HTTP |
| **Frontend** | Parte del sistema que el usuario ve en el navegador (React) |
| **Backend** | Parte del sistema que procesa la lógica y los datos (PHP + MySQL) |
| **JSON** | JavaScript Object Notation. Formato estándar de intercambio de datos |
| **Prepared Statement** | Consulta SQL parametrizada que previene inyección SQL |
| **SPA** | Single Page Application. Aplicación de una sola página que no recarga el navegador |
| **useEffect** | Hook de React para ejecutar efectos secundarios (como llamadas a APIs) |
| **useState** | Hook de React para gestionar el estado local de un componente |
| **XAMPP** | Paquete de software que incluye Apache, MySQL y PHP para desarrollo local |

---

<div align="center">

**Sistema Web Analytics Dashboard**  
Tarea N2 — Grupo Manco · Landa · Solís · Huaracha  
5to Ciclo · 2026

</div>
