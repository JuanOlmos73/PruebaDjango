# GM Vehicles - Proyecto Django + React + Postgres con Docker

Este proyecto permite gestionar vehículos de las marcas Buick, Chevrolet, Cadillac y GMC.  
Está desarrollado con Django REST Framework para el backend, React para el frontend y PostgreSQL como base de datos, usando Docker Compose para orquestar los servicios.

---

## Requisitos previos

- Docker y Docker Compose instalados.
- Git instalado (para subir el proyecto a GitHub).

---

## Pasos para ejecutar la aplicación localmente

1. Clona o descarga el repositorio en tu máquina local.

2. Entra a la carpeta raíz del proyecto donde está el archivo `docker-compose.yml`.

3. Levanta los contenedores con:
   
Bash
docker-compose up --build

En otra terminal, crea un superusuario para el admin de Django con:
docker-compose exec backend python manage.py createsuperuser

Si haces cambios en los modelos, recuerda crear y aplicar migraciones:
docker-compose exec backend python manage.py makemigrations
docker-compose exec backend python manage.py migrate
docker-compose down


Accede al frontend React desde tu navegador:
http://localhost:3000
Accede al panel de administración de Django:
http://localhost:8000/admin
