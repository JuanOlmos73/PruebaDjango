from django.contrib import admin
from .models import Vehicle

@admin.register(Vehicle)
class VehicleAdmin(admin.ModelAdmin):
    list_display = ("marca", "modelo", "año", "precio", "activo")
    list_filter = ("marca", "año", "activo")
    search_fields = ("modelo", "marca")
