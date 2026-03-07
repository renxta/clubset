# Clubset MVP

MVP para organización de partidos y equipos (fútbol). Incluye login/registro, perfiles, equipos, matchmaking y agendamiento.

## Requisitos
- Node.js 20+
- Docker (opcional, recomendado para Postgres y Redis)

## Configuración
1) Copia variables de entorno:
- Duplica .env.example como .env y completa los valores.
- Para envío real de código de verificación por correo, completa también `SMTP_*`.

2) Levanta servicios:
- docker compose up -d

3) Prisma:
- npm run prisma:generate
- npm run prisma:migrate

4) Inicia el proyecto:
- npm run dev

## Rutas del MVP (API)
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/google (placeholder)
- GET/PUT /api/profile/:userId
- GET/POST /api/teams
- GET/POST /api/teams/:teamId/requests
- POST /api/teams/:teamId/members
- GET/POST /api/matches
- GET /api/matchmaking
- GET /api/admin/metrics



