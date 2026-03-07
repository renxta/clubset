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

## Pantallas MVP
- /
- /login
- /login-card
- /background

## Notas
- En desarrollo, si SMTP no está configurado, el registro responde con `debugCode`.
- En producción, si falla el envío SMTP para registro con email, responde `AUTH_VERIFICATION_EMAIL_FAILED`.
- No se incluye aún panel de canchas ni panel admin completo.



# contexto: 

- necesito desarrollar este pagina, enfocada en la organizacion de partidos, en el mcp de figma, en el archivo llamado mvp puedes ver el proyecto, la idea es desarrollar el mvp de la pagina, el login donde se registren los usuarios, ya sea con google o creandose directo en la pagina (como se ve en el figma), debes seguir todo el diseño que hay, si creees que puede haber una mejora en cuanto al diseño, proponmela y la aplicamos, ahora te explicare el contexto para que entiendas.
Esta aplicacion web, esta desarrollada para para buscar partidos, la idea es que cuando uno se cree la cuenta pueda creear su avatar (perfil) donde pueda escribir su posicion de juego, estilo de juego etc, muy parecido a como es en los juegos de futbol tipo fifa, ademas de que se puedan crear equipos y poder buscar eequipos para competir, ademas de solicitar unirse a equipos y exista un matchmaking de acuerdo al nivel de los jugadores, edad, etc. tipico matchmaking de juegos de este tipo, ademas de que se pueda buscar por comunas, todo esto es enfocado en chile, ademas de que se debe incluir un panel de administrador para el usuario donde se puedan obtener metricas que te dare mas adelante, ademas la idea es vender este producto a canchas de todo chile, donde puedan tener una idea de quienes, a que hora y los equipos que jugaran, debe verse todo eso en el panel de las canchas, aparte del de administrador, ademas de los jugadores tambien puedan agendar partidos, con fecha y hora, todo el flow y diseño de como se debe ver esta en el figma para que lo revises, estan en el que dice MVP, ademas de que de momento todo el mvp esta basado en el panel de los jugadores, de momento solo se aplica de lo que se ve en el figma, que esta enfocado en futbol, lo que haya sobre otro deporte no lo agregues


- next.js + Tailwind vamos con eso a demas debe estar todo el backend completo desde ya, ademas usa buenas practicas de programacion y solid, base de datos para toda la app debe ser en postgres con redis

# Clubset MVP