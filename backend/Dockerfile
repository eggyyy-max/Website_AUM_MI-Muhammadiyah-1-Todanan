FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    UV_PROJECT_ENVIRONMENT=/opt/venv \
    UV_COMPILE_BYTECODE=1 \
    PATH="/opt/venv/bin:$PATH"

WORKDIR /app

# 1. Pasang dependensi dulu supaya layer ini di-cache selama pyproject/uv.lock tidak berubah
RUN pip install --no-cache-dir uv
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project

# 2. Salin kode, lalu kumpulkan file statis (SECRET_KEY hanya dipakai saat build)
COPY . .
RUN SECRET_KEY=hanya-untuk-build python manage.py collectstatic --noinput

# 3. Jalankan sebagai pengguna biasa, bukan root (app perlu menulis db.sqlite3 dan media)
RUN useradd --create-home app && mkdir -p /app/media && chown -R app:app /app
USER app

EXPOSE 8000

# Migrasi otomatis saat start, lalu Gunicorn. Platform hosting biasanya mengisi PORT.
CMD ["sh", "-c", "python manage.py migrate --noinput && gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 2"]
