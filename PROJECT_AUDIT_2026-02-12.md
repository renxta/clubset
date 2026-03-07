# Auditoría de avance Figma vs implementación (2026-02-12)

## Criterio de "vista completa"
Una vista se considera completa solo si:
1. Frontend está implementado y alineado visualmente con Figma.
2. Backend asociado está implementado.
3. Flujo tiene autenticación y permisos correctos.

---

## Resumen ejecutivo
- Rutas de pantallas detectadas: **32**
- Rutas con consumo directo de API (`fetch('/api/...')`): **12**
- Endpoints API implementados: **18**
- Flujo de partido privado + pago (Transbank): **avanzado y funcional (parcialmente productizable)**
- Bloque principal para declarar "completo": **auth/permisos transversales y hardening backend**

---

## Matriz de estado por módulo

### 1) Autenticación y registro
**Rutas UI**
- `/login`
- `/register`
- `/register/verify`

**API**
- `/api/auth/login`
- `/api/auth/register`
- `/api/auth/verify`
- `/api/auth/google`

**Estado**
- Frontend: **Parcial-alto**
- Backend: **Parcial-alto**
- Auth/Permisos: **Parcial**

**Observaciones**
- Login/register/verify funcionales para MVP.
- Verificación ahora permite flujo por sesión activa sin depender de `userId` en frontend.
- Google OAuth sigue pendiente (`501` en backend).

---

### 2) Perfil / Player Card
**Rutas UI**
- `/player-card`
- `/player-card/general`
- `/player-card/position`
- `/player-card/skills`
- `/player-card/stats`
- `/player-card/photo`
- `/player-card/photo-picker`
- `/player-card/final`

**API**
- `/api/profile/[userId]`
- `/api/player-card/remove-bg`

**Estado**
- Frontend: **Parcial**
- Backend: **Parcial**
- Auth/Permisos: **Bajo**

**Observaciones**
- Hay cobertura de pantallas y endpoint de perfil.
- Falta control de acceso: hoy se puede consultar/editar por `userId` sin política RBAC centralizada.

---

### 3) Equipos
**Rutas UI**
- `/equipos/registro`

**API**
- `/api/teams`
- `/api/teams/[teamId]`
- `/api/teams/[teamId]/members`
- `/api/teams/[teamId]/requests`

**Estado**
- Frontend: **Parcial-alto**
- Backend: **Parcial-alto**
- Auth/Permisos: **Parcial**

**Observaciones**
- CRUD base de equipos y membresía está encaminado.
- UI de registro de equipos ya está alineada con backend por sesión (sin `ownerId`/`userId` manual).
- Se aplicó RBAC por `OWNER/CAPTAIN` en gestión de miembros y moderación de solicitudes.
- Endpoint `PATCH /api/teams/[teamId]/requests` disponible para aprobar/rechazar solicitudes.
- Frontend de equipos ya conecta la moderación (carga, aprobar y rechazar) contra el endpoint `PATCH`.

---

### 4) Matchmaking / amistoso / revanchas
**Rutas UI**
- `/amistoso/buscar`
- `/amistoso/crear`
- `/amistoso/crear/amistoso`
- `/amistoso/crear/clubest`
- `/revanchas`
- `/buscador`

**API**
- `/api/matches`
- `/api/matchmaking`

**Estado**
- Frontend: **Parcial**
- Backend: **Parcial**
- Auth/Permisos: **Bajo**

**Observaciones**
- Flujo base existe.
- Creación de partidos ahora valida permisos de gestión sobre equipos asociados (`OWNER/CAPTAIN` o `ADMIN`).
- Falta normalizar reglas de negocio finales y validaciones de cierre por estado.

---

### 5) Partido privado + invitaciones + pago
**Rutas UI**
- `/partido-privado`
- `/partido-privado/invitar`
- `/partido-privado/esperando`
- `/partido-privado/confirmado`
- `/partido-privado/pago`
- `/partido-privado/pago/redirigiendo`
- `/partido-privado/pago/confirmado`

**API**
- `/api/private-matches/invites`
- `/api/private-matches/invites/[inviteId]`
- `/api/private-matches/payments/intent`
- `/api/private-matches/payments/return`
- `/api/private-matches/payments/[paymentId]`

**Estado**
- Frontend: **Alto (parcialmente completo)**
- Backend: **Alto (parcialmente completo)**
- Auth/Permisos: **Parcial-bajo**

**Observaciones**
- Es el módulo más avanzado.
- Se reforzó precondición de ownership: para invitar en privado se exige gestionar al menos un equipo (excepto admin).
- Diseño de confirmación post-pago ya alineado con Figma target solicitado.

---

### 6) Dashboard / comentarios / menú
**Rutas UI**
- `/dashboard`
- `/comentarios`
- `/menu`
- `/background`
- `/login-card`
- `/`

**API**
- `/api/admin/metrics`

**Estado**
- Frontend: **Parcial**
- Backend: **Bajo-parcial**
- Auth/Permisos: **Bajo**

**Observaciones**
- Dashboard consume métricas, pero no está protegido por rol admin en backend.

---

## Brechas críticas para declarar "completo"
1. Middleware de autenticación en API y/o edge middleware para rutas privadas.
2. RBAC real en endpoints (admin, capitán, jugador).
3. Validaciones Zod homogéneas en todos los endpoints. ✅ *Muy avanzado en APIs principales*
4. Google OAuth productivo.
5. Cierre visual final de pantallas contra Figma (pixel-similar por módulo).
6. Datos reales en pantallas todavía con placeholders.

---

## Plan de cierre sugerido (orden recomendado)
1. **Seguridad base transversal**
   - Middleware JWT + extracción de usuario autenticado.
   - Utilidades de autorización por rol y ownership.

2. **Hardening backend**
   - Zod en todas las rutas API.
   - Errores estandarizados y códigos consistentes.

3. **Cierre por verticales de negocio**
   - Auth y sesión.
   - Equipos.
   - Matchmaking/amistosos/revanchas.
   - Partido privado + pago.

4. **Cierre visual Figma por bloques**
   - Menú y navegación.
   - Registro/login.
   - Equipo y dashboard.
   - Vistas de búsqueda/agendamiento.

5. **QA funcional final**
   - Smoke tests por flujo principal.
   - Casos de permisos no autorizados.

---

## Definición operativa de avance (hoy)
- Proyecto global: **parcial avanzado**.
- Módulo más cercano a "completo": **Partido privado + pago** (aún requiere auth/permiso robusto para cerrar).
