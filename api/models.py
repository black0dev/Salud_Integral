from django.db import models

class Consulta(models.Model):
    """
    Modelo que representa una consulta médica según los requerimientos
    del examen de suficiencia.
    """
    nombre_paciente = models.CharField(max_length=200, verbose_name="Nombre del Paciente")
    fecha_consulta = models.DateField(verbose_name="Fecha de Consulta")
    motivo_consulta = models.TextField(verbose_name="Motivo de la Consulta")
    diagnostico = models.TextField(verbose_name="Diagnóstico")
    tratamiento = models.TextField(verbose_name="Tratamiento Recomendado")

    class Meta:
        verbose_name = "Consulta"
        verbose_name_plural = "Consultas"
        ordering = ['-fecha_consulta'] # Ordenar por fecha descendente por defecto

    def __str__(self):
        return f"{self.nombre_paciente} ({self.fecha_consulta})"