FROM python:3.12-slim
WORKDIR /app
COPY . .
RUN pip install --no-cache-dir -r requirements.txt
CMD ["sh","-c","python manage.py makemigrations store && python manage.py migrate && python manage.py shell < seed.py && python manage.py runserver 0.0.0.0:8000"]
