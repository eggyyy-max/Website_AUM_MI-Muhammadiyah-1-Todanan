#!/bin/sh
cd "$(dirname "$0")"
trap 'kill 0' EXIT INT TERM
(cd backend && uv run --env-file .env python manage.py runserver) &
(cd frontend && npm run dev) &
wait
