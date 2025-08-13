from rest_framework import viewsets
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Vehicle
from .serializers import VehicleSerializer

class VehicleViewSet(viewsets.ModelViewSet):
    queryset = Vehicle.objects.filter(activo=True).order_by("-año", "marca", "modelo")
    serializer_class = VehicleSerializer
    filter_backends = [SearchFilter, DjangoFilterBackend, OrderingFilter]
    search_fields = ['modelo', 'marca']
    filterset_fields = {
        'año': ['exact'],
        'precio': ['gte', 'lte'],
        'marca': ['exact'],
    }
    ordering_fields = ['precio', 'año', 'marca', 'modelo']
