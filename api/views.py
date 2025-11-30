from rest_framework import viewsets
from .models import Consulta
from .serializers import ConsultaSerializer
from django.db import transaction
from rest_framework.response import Response
from rest_framework import status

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

from rest_framework import viewsets
from .models import Consulta
from .serializers import ConsultaSerializer
from django.db import transaction
from rest_framework.response import Response
from rest_framework import status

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

    def create(self, request, *args, **kwargs):
        """
        Sobrescribimos el método create para manejar la transacción y el caso de error
        específico para 'Juan Pérez'.
        """
        
        # Usamos transaction.atomic() para asegurar que si algo falla, no se guarde nada
        try:
            with transaction.atomic():
                # Llamamos al método create original para intentar guardar
                response = super().create(request, *args, **kwargs)
                return response
                
        except Exception as e:
            # Si ocurre cualquier error dentro del bloque atomic(), la base de datos hace rollback
            return Response(
                {"error": str(e), "mensaje": "Se eliminó el registro debido a un error en el proceso."},
                status=status.HTTP_400_BAD_REQUEST
            )