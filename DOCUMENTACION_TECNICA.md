# Documentación Técnica - Salud Integral

## 1. Introducción
"Salud Integral" es una aplicación web moderna diseñada para la gestión eficiente de consultas médicas. Utiliza una arquitectura desacoplada con **Django REST Framework** en el backend para la lógica de negocio y persistencia de datos, y **React + Vite** en el frontend para una interfaz de usuario dinámica y responsiva.

## 2. Arquitectura del Sistema

El sistema sigue el patrón cliente-servidor:

*   **Backend (API)**: Expone endpoints RESTful para interactuar con la base de datos.
*   **Frontend (SPA)**: Consume la API para mostrar datos y enviar formularios sin recargar la página.

### Diagrama de Flujo de Datos
```mermaid
graph LR
    A[Usuario] -->|Interactúa| B(Frontend React)
    B -->|Solicitud HTTP JSON| C(Backend Django API)
    C -->|Consulta/Transacción| D[(Base de Datos SQLite)]
    D -->|Datos| C
    C -->|Respuesta JSON| B
    B -->|Actualiza UI| A
```

## 3. Backend (Django)

### 3.1 Modelo de Datos (`api/models.py`)
La entidad principal es `Consulta`, que almacena la información clínica.

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `nombre_paciente` | CharField | Nombre completo del paciente. |
| `fecha_consulta` | DateField | Fecha en que se realiza la atención. |
| `motivo_consulta` | TextField | Descripción de los síntomas o razón de la visita. |
| `diagnostico` | TextField | Conclusión médica. |
| `tratamiento` | TextField | Receta o indicaciones a seguir. |

### 3.2 API Views (`api/views.py`)
Utilizamos `ModelViewSet` para estandarizar las operaciones CRUD.

*   **Búsqueda Personalizada (`get_queryset`)**:
    *   Permite filtrar por `nombre` (búsqueda parcial, insensible a mayúsculas).
    *   Permite filtrar por `fecha` (coincidencia exacta).
    *   Ejemplo de llamada: `GET /api/consultas/?nombre=juan&fecha=2023-10-27`

*   **Transacciones Atómicas (`create`)**:
    *   Se utiliza `transaction.atomic()` para asegurar la integridad referencial.
    *   Si ocurre cualquier error durante el proceso de guardado, se realiza un *rollback* automático, evitando datos corruptos o incompletos en la base de datos.

## 4. Frontend (React + Vite)

### 4.1 Estructura Principal (`App.jsx`)
La aplicación es una *Single Page Application* (SPA) contenida principalmente en `App.jsx`.

*   **Estado (`useState`)**:
    *   `consultas`: Array que almacena la lista de consultas recuperadas del servidor.
    *   `formulario`: Objeto que mantiene los datos del formulario de nueva consulta.
    *   `busqueda`: Objeto para los filtros de búsqueda.
    *   `mensaje`: Controla las notificaciones tipo "toast" (éxito/error).

### 4.2 Comunicación con API (`axios`)
Se utiliza una instancia de `axios` configurada con la URL base del backend.

*   `cargarConsultas()`: Realiza un `GET` con parámetros opcionales.
*   `handleSubmit()`: Realiza un `POST` con los datos del formulario.
*   `handleDelete()`: Realiza un `DELETE` por ID.

### 4.3 Diseño (Tailwind CSS)
El diseño es completamente responsivo y utiliza una paleta de colores médicos (azules, verdes, blancos).
*   **Componentes**: Se usan iconos de `lucide-react` para mejorar la experiencia visual.
*   **Feedback**: Las notificaciones emergentes informan al usuario del resultado de sus acciones.

## 5. Flujo de Uso Típico

1.  **Inicio**: Al cargar la página, `useEffect` dispara `cargarConsultas()` para llenar la tabla.
2.  **Registro**:
    *   El usuario llena el formulario.
    *   Al enviar, se valida el formulario HTML5.
    *   Se envía POST al backend.
    *   Si es exitoso, se limpia el formulario y se recarga la tabla.
3.  **Búsqueda**:
    *   El usuario escribe un nombre o selecciona una fecha.
    *   Al dar clic en "Buscar", se recarga la tabla con los filtros aplicados.
