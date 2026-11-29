# StyleAI Store

Tienda virtual académica de ropa con catálogo responsive, colección de mujer, favoritos, bolsa de compras y recomendaciones según estilo y presupuesto.

## Qué incluye

- Frontend React, TypeScript y Vite.
- API Django REST con autenticación JWT.
- Catálogo de prendas, filtro por categoría y búsqueda.
- Siete productos nuevos de mujer, además del blazer, con imágenes locales.
- Recomendaciones con TF-IDF y similitud coseno; no es un modelo supervisado.
- Registro e inicio de sesión, historial de pedidos y panel de administración.
- PostgreSQL con Docker Compose o SQLite para desarrollo local.

Las imágenes de productos están incluidas en `frontend/public/images/`. El catálogo se crea o actualiza desde `backend/seed.py`; la base de datos local no se sube al repositorio.

## Inicio rápido con Docker

Requisitos: Docker Desktop y Docker Compose.

Desde la raíz del proyecto:

```powershell
docker compose up --build
```

La API aplica las migraciones y carga el catálogo al iniciar.

- Tienda: http://localhost:5173
- API: http://localhost:8000/api/products/
- Administración: http://localhost:8000/admin/

Para crear un usuario administrador:

```powershell
docker compose exec backend python manage.py createsuperuser
```

Los valores de PostgreSQL del `docker-compose.yml` son solo para desarrollo local; configúralos de forma segura antes de publicar.

## Inicio local en Windows

Terminal 1, backend:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
Get-Content .\seed.py -Raw | python manage.py shell
python manage.py createsuperuser
python manage.py runserver
```

Terminal 2, frontend:

```powershell
cd frontend
npm ci
npm run dev
```

Abre http://localhost:5173. Sin `DB_HOST`, Django usa SQLite local.

## Validación

```powershell
# Desde backend
python manage.py test

# Desde frontend
npm run build
```

## Límites del prototipo

No procesa pagos reales. Los favoritos y la bolsa viven en el navegador y no se conservan al recargar. El servicio de tipo de cambio requiere Internet. Para producción, configura secretos, CORS, HTTPS, PostgreSQL y archivos estáticos del administrador.
