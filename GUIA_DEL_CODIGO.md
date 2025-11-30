# Guía del Código - Salud Integral

Esta guía proporciona una explicación detallada del código fuente del proyecto, archivo por archivo, para entender cómo funciona internamente cada componente.

## Backend (Django)

### `api/models.py`
Define la estructura de la base de datos.

```python
class Consulta(models.Model):
    # ... campos ...
```
*   **`Consulta`**: Es la clase que representa la tabla en la base de datos. Hereda de `models.Model`.
*   **Campos**:
    *   `nombre_paciente`: Texto (CharField) para el nombre.
    *   `fecha_consulta`: Fecha (DateField).
    *   `motivo_consulta`, `diagnostico`, `tratamiento`: Texto largo (TextField) para la información médica.
*   **`class Meta`**: Metadatos del modelo. `ordering = ['-fecha_consulta']` asegura que las consultas más recientes aparezcan primero por defecto.
*   **`__str__`**: Define cómo se ve el objeto cuando se imprime (ej. en el panel de administración).

### `api/serializers.py`
Transforma los objetos de Python a JSON y viceversa.

```python
class ConsultaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Consulta
        fields = '__all__'
```
*   **`ModelSerializer`**: Clase mágica de Django REST Framework que crea automáticamente un serializador basado en el modelo `Consulta`.
*   **`fields = '__all__'`**: Indica que todos los campos del modelo deben ser incluidos en la API.

### `api/views.py`
Contiene la lógica de negocio y respuesta a las peticiones HTTP.

```python
class ConsultaViewSet(viewsets.ModelViewSet):
    # ...
```
*   **`ConsultaViewSet`**: Provee automáticamente las acciones `list`, `create`, `retrieve`, `update`, `destroy`.

#### Método `get_queryset(self)`
Personaliza qué datos se devuelven en las listas y búsquedas.
1.  **`queryset = Consulta.objects.all()`**: Empieza con todas las consultas.
2.  **Filtros**:
    *   `nombre`: Usa `icontains` para buscar coincidencias parciales (ej. "Juan" encuentra "Juan Pérez").
    *   `fecha`: Busca coincidencia exacta.
3.  **Retorno**: Devuelve la lista filtrada.

#### Método `create(self, request, ...)`
Maneja la creación de nuevas consultas con seguridad.
*   **`transaction.atomic()`**: Inicia una transacción de base de datos.
    *   Si el código dentro del bloque `with` se ejecuta sin errores, los cambios se guardan (*commit*).
    *   Si ocurre una excepción, se deshacen todos los cambios (*rollback*). Esto es crucial para mantener la integridad de los datos.

---

## Frontend (React + Vite)

### `src/App.jsx`
Es el componente principal y único de esta aplicación.

#### 1. Configuración Inicial
```javascript
const api = axios.create({ baseURL: '...' });
```
Crea una instancia de `axios` pre-configurada para no repetir la URL del backend en cada llamada.

#### 2. Estados (`useState`)
*   `consultas`: Lista de objetos consulta traídos del backend.
*   `busqueda`: Objeto `{ nombre, fecha }` que guarda lo que el usuario escribe en el buscador.
*   `formulario`: Objeto con los campos del formulario de registro (`nombre_paciente`, etc.).
*   `mensaje`: Controla la notificación flotante (toast).
*   `loading`: Booleano (`true`/`false`) para mostrar el spinner de carga.

#### 3. Funciones Principales

*   **`cargarConsultas(params)`**:
    *   Activa `loading`.
    *   Construye los parámetros de consulta (query params) basados en los filtros.
    *   Hace una petición `GET` al backend.
    *   Actualiza el estado `consultas` con la respuesta.

*   **`handleSubmit(e)`**:
    *   Previene la recarga de la página (`e.preventDefault()`).
    *   Hace una petición `POST` con los datos del `formulario`.
    *   Si es exitoso: muestra mensaje de éxito, limpia el formulario y recarga la lista.

*   **`handleDelete(id)`**:
    *   Pide confirmación al usuario (`window.confirm`).
    *   Hace una petición `DELETE` al backend usando el ID.
    *   Recarga la lista tras eliminar.

#### 4. Renderizado (JSX)
El HTML retornado por el componente utiliza clases de **Tailwind CSS** para el diseño.

*   **Navbar**: Barra superior estática.
*   **Grid Layout**: `grid-cols-1 lg:grid-cols-12` divide la pantalla en dos columnas en escritorio:
    *   **Izquierda (4 col)**: Formulario de registro.
    *   **Derecha (8 col)**: Buscador y Tabla de resultados.
*   **Mapeo de Datos**:
    ```javascript
    consultas.map((c) => ( ... ))
    ```
    Recorre el array `consultas` y crea una fila de tabla (`<tr>`) por cada registro.
