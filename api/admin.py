from django.contrib import admin
from .models import Consulta

@admin.register(Consulta)
class ConsultaAdmin(admin.ModelAdmin):
    # OJO: Aquí deben ir los nombres EXACTOS que pusiste en el modelo
    list_display = ('nombre_paciente', 'fecha_consulta', 'diagnostico') 
    search_fields = ('nombre_paciente', 'diagnostico')
    list_filter = ('fecha_consulta',)