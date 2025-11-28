#!/bin/bash

# Start MongoDB (if not running)
if ! pgrep -x "mongod" > /dev/null; then
    echo "Starting MongoDB..."
    sudo systemctl start mongod || echo "MongoDB not installed or failed to start"
fi

# Activate virtual environment
source venv/bin/activate

# Start Django migrations
echo "Running Django migrations..."
cd backend/django_app
python manage.py makemigrations
python manage.py migrate
python manage.py collectstatic --noinput

# Create superuser if needed (optional)
echo "from django.contrib.auth.models import User; User.objects.create_superuser('admin', 'admin@example.com', 'admin123') if not User.objects.filter(username='admin').exists() else None" | python manage.py shell

# Start Django admin in background
echo "Starting Django admin server..."
python manage.py runserver 8001 &
DJANGO_PID=$!

cd ../../

# Start FastAPI server
echo "Starting FastAPI server..."
cd backend/fastapi_app
uvicorn main:app --host 0.0.0.0 --port 8000 --reload &
FASTAPI_PID=$!

echo "Services started:"
echo "- FastAPI: http://localhost:8000"
echo "- Django Admin: http://localhost:8001/admin"
echo "- API Docs: http://localhost:8000/docs"

# Wait for interrupt
trap "kill $DJANGO_PID $FASTAPI_PID" EXIT
wait
