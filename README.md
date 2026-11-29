# StyleAI Store
Prototipo Full Stack académico. React/TypeScript, Django REST, JWT, PostgreSQL (Docker) o SQLite (local), recomendación TF-IDF y similitud coseno sobre catálogo. No es un modelo supervisado. Presupuesto por prenda, no por conjunto.
## Ejecutar en VS Code (Windows)
Terminal 1: `cd backend`, `python -m venv .venv`, `.venv\Scripts\activate`, `pip install -r requirements.txt`, `python manage.py makemigrations store`, `python manage.py migrate`, `python manage.py shell < seed.py` (usar CMD para redirección), `python manage.py createsuperuser`, `python manage.py runserver`.
Terminal 2: `cd frontend`, `npm install`, `npm run dev`. Abrir http://localhost:5173. Admin: http://localhost:8000/admin/.
Alternativa: `docker compose up --build` (si la BD aún no está lista, reiniciar backend); `docker compose exec backend python manage.py createsuperuser`.
Pruebas: `python manage.py test` desde backend después de generar migraciones; frontend `npm run build`.
## Publicación
Crear repositorio propio en GitHub y subir código sin secretos. Render: servicio Python con raíz backend, instalar requirements, generar y aplicar migraciones, configurar PostgreSQL con DB_HOST, POSTGRES_DB, POSTGRES_USER, POSTGRES_PASSWORD; configurar SECRET_KEY, DEBUG=0, ALLOWED_HOSTS, CORS_ORIGINS. Inicio: gunicorn store.wsgi:application. Vercel: raíz frontend, Vite, VITE_API_URL=https://TU-BACKEND/api/. Configurar HTTPS y archivos estáticos del admin antes de producción. No publicado ni probado en servicios externos.
## Límites
No hay pagos reales, Cloudinary, clasificador de imágenes, Teachable Machine, reportes avanzados, descuentos ni persistencia de favoritos/carrito. El catálogo usa tarjetas tipográficas hasta que el administrador cargue URLs de imágenes. API externa de tipo de cambio requiere Internet. No se han ejecutado pruebas de integración en este entorno.
