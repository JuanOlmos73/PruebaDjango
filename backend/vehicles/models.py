from django.db import models

class Vehicle(models.Model):
    BRAND_CHOICES = [
        ('Buick', 'Buick'),
        ('Chevrolet', 'Chevrolet'),
        ('Cadillac', 'Cadillac'),
        ('GMC', 'GMC'),
    ]
    marca = models.CharField(max_length=50, choices=BRAND_CHOICES)
    año = models.PositiveIntegerField()
    modelo = models.CharField(max_length=100)
    precio = models.DecimalField(max_digits=12, decimal_places=2)
    activo = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.marca} {self.modelo} ({self.año})"
