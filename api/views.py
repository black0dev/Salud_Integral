from rest_framework import viewsets
from .models import Consulta
from .serializers import ConsultaSerializer

class ConsultaViewSet(viewsets.ModelViewSet):
    """
    ViewSet que maneja automáticamente las operaciones CRUD:
    - Crear (Registrar)
    - Leer (Listar y Buscar)
    - Actualizar
    - Eliminar
    """
    queryset = Consulta.objects.all()
    serializer_class = ConsultaSerializer

    def get_queryset(self):
        """
        Sobrescribimos este método para implementar la BÚSQUEDA personalizada
        requerida en el examen (Punto 2 de Requerimientos Funcionales).
        """
        queryset = Consulta.objects.all()
        
        # Obtener parámetros de la URL
        nombre = self.request.query_params.get('nombre', None)
        fecha = self.request.query_params.get('fecha', None)

        # Filtro por Nombre del Paciente (búsqueda parcial e insensible a mayúsculas)
        if nombre:
            queryset = queryset.filter(nombre_paciente__icontains=nombre)
        
        # Filtro por Fecha de Consulta (coincidencia exacta)
        if fecha:
            queryset = queryset.filter(fecha_consulta=fecha)

        return queryset