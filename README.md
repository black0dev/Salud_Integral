# Salud Integral - Sistema de Gestión de Consultas Médicas

Este proyecto es una aplicación web para la gestión de consultas médicas, desarrollada con Django (Backend) y React + Vite (Frontend).

## Requisitos Previos

Asegúrate de tener instalado:
- [Python](https://www.python.org/downloads/) (v3.10 o superior)
- [Node.js](https://nodejs.org/) (v18 o superior)
- [Git](https://git-scm.com/)

## Configuración del Proyecto

### 1. Clonar el repositorio (o descargar el código)

Si tienes el código en una carpeta local, abre una terminal en la raíz del proyecto (`Salud_Integral`).

### 2. Configuración del Backend (Django)

1.  **Navega a la carpeta raíz** (donde está `manage.py`).
2.  **Crea un entorno virtual**:
    ```bash
    python -m venv venv
    ```
3.  **Activa el entorno virtual**:
    -   Windows: `venv\Scripts\activate`
    -   macOS/Linux: `source venv/bin/activate`
4.  **Instala las dependencias**:
    ```bash
    pip install -r requirements.txt
    ```
5.  **Aplica las migraciones de base de datos**:
    ```bash
    python manage.py migrate
    ```
6.  **Inicia el servidor de desarrollo**:
    ```bash
    python manage.py runserver
    ```
    El backend estará corriendo en `http://127.0.0.1:8000`.

### 3. Configuración del Frontend (React + Vite)

1.  **Abre una nueva terminal** (mantén la del backend corriendo).
2.  **Navega a la carpeta del frontend**:
    ```bash
    cd frontend
    ```
3.  **Instala las dependencias de Node**:
    ```bash
    npm install
    ```
4.  **Inicia el servidor de desarrollo**:
    ```bash
    npm run dev
    ```
    El frontend estará disponible generalmente en `http://localhost:5173`.

## Uso de la Aplicación

1.  Abre tu navegador en la URL que te indica el frontend (ej. `http://localhost:5173`).
2.  **Registrar Consulta**: Completa el formulario de la izquierda con los datos del paciente y la consulta.
3.  **Buscar Consultas**: Usa el buscador de la derecha para filtrar por nombre de paciente o fecha.
4.  **Eliminar Consulta**: Usa el icono de basura en la tabla para borrar un registro.

## Estructura del Proyecto

-   `api/`: Aplicación de Django con los modelos, vistas y serializadores.
-   `backend/`: Configuración principal del proyecto Django.
-   `frontend/`: Proyecto React con Vite.
-   `db.sqlite3`: Base de datos SQLite (se crea automáticamente).
-   `manage.py`: Script de gestión de Django.
