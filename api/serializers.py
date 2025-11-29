from rest_framework import serializers
from .models import Consulta

class ConsultaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Consulta
        fields = '__all__' # Incluye todos los campos (id, nombre, fecha, motivo, etc.)