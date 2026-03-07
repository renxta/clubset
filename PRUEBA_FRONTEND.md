# Prueba Técnica Frontend — Clubset

**Duración máxima:** 60 minutos  
**Stack:** Next.js 16 + React 19 + Tailwind CSS v4 + TypeScript  
**Objetivo:** Evaluar habilidades de maquetación, componentización, manejo de estado y patrones de integración con API.

---

## Contexto del Proyecto

**Clubset** es una app deportiva chilena (mobile-first) con temática visual oscura y efectos de glow/gradiente. Se proporcionan los siguientes recursos que ya existen en el proyecto y que **puedes y debes usar**:

### Design Tokens (ya definidos en `globals.css`)

```
--background: #010101
--brand-purple: #1f002d
--brand-gold: #ffe100
--brand-lime: #9dff00
```

### Componentes UI disponibles (`@/components/ui`)

- `PageHeader` — header con redes sociales + logo
- `SponsorBar` — barra de sponsors
- `GradientText` — texto con gradiente (props: `from`, `to`, `children`)
- `GlowButton` — botón CTA con glow (props: `href`, `variant`, `children`)

### Sistema de temas por posición (`@/lib/player-card-theme.ts`)

```typescript
type CardTheme = {
  role: "GOALKEEPER" | "DEFENDER" | "MIDFIELDER" | "FORWARD";
  primary: string;   // color principal
  secondary: string; // color secundario (oscuro)
  glow: string;      // rgba para efectos de glow
};

// Importar:
import { getPlayerCardTheme } from "@/lib/player-card-theme";

// Uso:
const theme = getPlayerCardTheme("MC"); // retorna el tema de MIDFIELDER
// theme.primary = "#9dff00", theme.glow = "rgba(157,255,0,0.52)"
```

Mapeo de posiciones → roles:
| Rol | Posiciones | Color |
|---|---|---|
| GOALKEEPER | ARQ, GK, POR | Naranja `#ff8a2b` |
| DEFENDER | LD, LI, DFC, DEF, CB, LB, RB | Celeste `#39c8ff` |
| MIDFIELDER | MC, MCD, MCO, MED, CM, CDM, CAM | Verde `#9dff00` |
| FORWARD | DC, ED, EI, DEL, ST, LW, RW | Rojo `#ff3b3b` |

### Patrón de manejo de errores (ya existente)

```typescript
import { ApiClientError, throwApiError } from "@/lib/client-api";

// En un fetch:
const res = await fetch("/api/...");
if (!res.ok) await throwApiError(res, "Mensaje fallback");

// En el catch:
catch (err) {
  if (err instanceof ApiClientError) {
    setError(err.message);    // mensaje amigable
    setErrorCode(err.code);   // código como "AUTH_INVALID_CREDENTIALS"
  }
}
```

---

## Datos Mock

Usa estos datos directamente en tu código (no necesitas llamar a ninguna API real):

```typescript
const MOCK_PLAYERS = [
  { id: "1", name: "Matías Rojas", position: "MC", rating: 82, commune: "Ñuñoa", avatar: null },
  { id: "2", name: "Diego Sánchez", position: "ARQ", rating: 78, commune: "Las Condes", avatar: null },
  { id: "3", name: "Tomás Vergara", position: "DC", rating: 85, commune: "Providencia", avatar: null },
  { id: "4", name: "Sebastián Mora", position: "DFC", rating: 74, commune: "La Florida", avatar: null },
  { id: "5", name: "Nicolás Fuentes", position: "ED", rating: 80, commune: "Maipú", avatar: null },
  { id: "6", name: "Felipe Araya", position: "MCD", rating: 77, commune: "Ñuñoa", avatar: null },
  { id: "7", name: "Andrés Pizarro", position: "LD", rating: 71, commune: "Puente Alto", avatar: null },
  { id: "8", name: "Ignacio Castro", position: "MCO", rating: 88, commune: "Providencia", avatar: null },
  { id: "9", name: "Cristóbal Reyes", position: "DEL", rating: 83, commune: "Santiago", avatar: null },
  { id: "10", name: "Joaquín Muñoz", position: "LI", rating: 76, commune: "La Reina", avatar: null },
];

const MOCK_NOTIFICATIONS = [
  { id: "n1", type: "invite", title: "Invitación a partido", body: "Team Wolves te invitó a jugar el sábado 15 de marzo", time: "Hace 2 horas", read: false },
  { id: "n2", type: "result", title: "Resultado del partido", body: "Tu equipo ganó 3-1 contra Los Halcones", time: "Hace 1 día", read: true },
  { id: "n3", type: "team_request", title: "Solicitud de equipo", body: "Carlos Pérez quiere unirse a tu equipo", time: "Hace 3 horas", read: false },
  { id: "n4", type: "invite", title: "Invitación a partido", body: "Partido amistoso el domingo 16 en Cancha Lo Prado", time: "Hace 5 horas", read: false },
  { id: "n5", type: "result", title: "Resultado del partido", body: "Empate 2-2 contra Dragones FC", time: "Hace 2 días", read: true },
];
```

---

## Ejercicio 1 — Componente `PlayerMiniCard` (20 min)

**Archivo a crear:** `src/components/PlayerMiniCard.tsx`

Crea un componente reutilizable que muestre la información resumida de un jugador.

### Requisitos

1. **Props del componente:**
   ```typescript
   type PlayerMiniCardProps = {
     name: string;
     position: string;
     rating: number;
     commune: string;
     avatar?: string | null;
     onClick?: () => void;
   };
   ```

2. **Visual obligatorio:**
   - Borde izquierdo coloreado según la posición del jugador (usar `getPlayerCardTheme`)
   - Fondo oscuro semi-transparente (`bg-black/30`) con `backdrop-blur`
   - El rating debe mostrarse en un círculo con el color del tema de la posición
   - Mostrar la posición como un "badge" pequeño con fondo del color primario del tema
   - Si no hay avatar, mostrar un círculo con las iniciales del jugador (las 2 primeras letras del nombre)
   - Hover: escalar `1.02`, borde cambiar a color primario del tema

3. **Responsive:**
   - Mobile: layout vertical compacto
   - Desktop (`sm:`): layout horizontal con más espacio

4. **Accesibilidad:**
   - Si `onClick` está definido, el componente debe ser un `<button>`
   - Si no, debe ser un `<div>`

### Criterios de evaluación
- [ ] Usa `getPlayerCardTheme` correctamente
- [ ] Colores dinámicos según posición
- [ ] Tipado correcto de props
- [ ] Manejo del caso sin avatar (iniciales)
- [ ] Transición hover suave
- [ ] Código limpio, sin lógica duplicada

---

## Ejercicio 2 — Página de Notificaciones (20 min)

**Archivo a crear:** `src/app/notificaciones/page.tsx`

Crea una página completa de notificaciones que simule una carga desde API.

### Requisitos

1. **Debe ser un Client Component** (`"use client"`)

2. **Simular fetch con delay:**
   ```typescript
   // Simular carga de API con 1.5s de delay
   const fetchNotifications = () =>
     new Promise<typeof MOCK_NOTIFICATIONS>((resolve) =>
       setTimeout(() => resolve(MOCK_NOTIFICATIONS), 1500)
     );
   ```

3. **Tres estados visuales obligatorios:**
   - **Loading:** skeleton/placeholder animado (al menos 3 placeholders)
   - **Error:** mensaje de error con código y botón "Reintentar"
   - **Datos:** lista de notificaciones

4. **Cada notificación debe mostrar:**
   - Ícono según tipo: `Mail` para invite, `Trophy` para result, `Users` para team_request (usar `lucide-react`)
   - Indicador visual de "no leída" (punto verde o fondo distinto)
   - Botón/acción según tipo:
     - `invite` → botón "Ver invitación"
     - `result` → botón "Ver detalle"
     - `team_request` → botones "Aceptar" / "Rechazar"
   - Timestamp en texto secundario

5. **Header de la página:**
   - Usar `PageHeader` del sistema UI existente
   - Contador de notificaciones no leídas: ej. "Notificaciones (3)"
   - Botón "Marcar todas como leídas" que actualice el estado local

6. **Estilo consistente:**
   - Fondo oscuro, bordes con `border-white/10`
   - Glow sutil en notificaciones no leídas (`shadow-[0px_0px_10px_rgba(157,255,0,0.15)]`)
   - Animación `fade-in` al cargar los items

### Criterios de evaluación
- [ ] Loading state con skeletons (no solo texto "Cargando...")
- [ ] Manejo correcto del estado (loading → data | error)
- [ ] Renderizado condicional limpio por tipo de notificación
- [ ] Estado local funciona (marcar como leídas)
- [ ] Diseño consistente con el resto de la app
- [ ] Tipado TypeScript correcto

---

## Ejercicio 3 — Filtro Interactivo con `PlayerMiniCard` (20 min)

**Archivo a crear:** `src/app/jugadores/page.tsx`

Crea una página que combine búsqueda, filtros y el componente del Ejercicio 1.

### Requisitos

1. **Barra de búsqueda:**
   - Input con ícono de `Search` (lucide-react)
   - Estilo: fondo `#d9d9d9`, texto `#333`, rounded
   - Filtra por nombre del jugador (case-insensitive)

2. **Filtro por rol (pills):**
   - 5 pills: "Todos", "Arquero", "Defensa", "Medio", "Delantero"
   - La pill activa debe tener el color correspondiente al rol (naranja, celeste, verde, rojo)
   - "Todos" activo = pill blanca
   - Transición animada al seleccionar (escala + cambio de color suave)

3. **Contador visible:**
   - Mostrar: "Mostrando X de Y jugadores"
   - Debe actualizarse dinámicamente al filtrar

4. **Lista de jugadores:**
   - Usar `PlayerMiniCard` del Ejercicio 1 (o una versión simplificada si no lo completaste)
   - Si no hay resultados, mostrar un empty state con ícono y texto: "No se encontraron jugadores"
   - Animación de entrada al filtrar (transición con `opacity` y `transform`)

5. **Estado de la URL (bonus):**
   - Reflejar filtros en query params: `?rol=FORWARD&q=diego`
   - Al recargar la página, restaurar los filtros desde la URL

### Criterios de evaluación
- [ ] Búsqueda funciona correctamente (case-insensitive)
- [ ] Filtro por rol funciona con mapeo correcto de posiciones
- [ ] Ambos filtros se combinan (búsqueda + rol)
- [ ] Pills con colores dinámicos del tema
- [ ] Empty state bien diseñado
- [ ] Rendimiento: uso de `useMemo` donde corresponda
- [ ] Código limpio y bien organizado

---

## Reglas Generales

1. **No instalar librerías adicionales.** Todo lo necesario ya está en el proyecto (React, Next.js, Tailwind CSS, lucide-react).

2. **Usar TypeScript.** Todos los props, estados y funciones deben estar tipados. Evitar `any`.


3. **Seguir los patrones existentes:**
   - Comentarios de sección con `/* --- */`
   - Nombres de componentes descriptivos
   - Props tipados con `type` (no `interface`)
   - Archivos `page.tsx` bajo `src/app/` (App Router)

4. **No pedir ayuda a IA ni copiar código externo.** Puedes consultar la documentación oficial de React, Next.js y Tailwind CSS.

---

## Entrega

- Los 3 archivos creados: `PlayerMiniCard.tsx`, `notificaciones/page.tsx`, `jugadores/page.tsx`
- El proyecto debe compilar sin errores (`npm run build`)
- Opcional: capturas de pantalla del resultado visual

---

## Rúbrica de Evaluación

| Criterio | Peso | Detalle |
|---|---|---|
| **Componentización** | 25% | Props bien definidos, componentes SRP, reutilizables |
| **Manejo de Estado** | 20% | useState/useEffect correctos, estados derivados, sin bugs |
| **Diseño Visual** | 20% | Consistencia con design system, responsive, transiciones |
| **TypeScript** | 15% | Tipado correcto, sin `any`, types bien definidos |
| **Calidad de Código** | 10% | Legibilidad, nombres claros, sin código muerto |
| **Bonus** | 10% | URL state sync, skeletons avanzados, animaciones extra |

**Puntaje mínimo para aprobar: 60%**

---

## Setup y Entrega

### 1. Clonar el proyecto

```bash
git clone https://github.com/Takeshi32/clubset.git
cd clubset
npm install
npm run dev
```

La app estará corriendo en `http://localhost:3000`.

### 2. Crear tu rama de trabajo

**Antes de empezar a codear**, crea una rama con tu nombre:

```bash
git checkout -b prueba/nombre-apellido
```

Ejemplo:

```bash
git checkout -b prueba/renata-quinteros
git checkout -b prueba/nicolas-gomez
```

### 3. Desarrollar los ejercicios

Trabaja normalmente en tu rama. Los archivos que debes crear son:

- `src/components/PlayerMiniCard.tsx`
- `src/app/notificaciones/page.tsx`
- `src/app/jugadores/page.tsx`

### 4. Verificar que compila

Antes de subir, asegúrate de que el proyecto compila sin errores:

```bash
npm run build
```

### 5. Subir tu rama

```bash
git add .
git commit -m "Prueba frontend - Tu Nombre"
git push origin prueba/nombre-apellido
```

### 6. Crear un Pull Request

1. Ir a **https://github.com/Takeshi32/clubset/pulls**
2. Click en **"New pull request"**
3. En **"compare"**, seleccionar tu rama (`prueba/nombre-apellido`)
4. Crear el PR con título: **`Prueba Frontend - Tu Nombre`**

> **⚠️ La rama `main` está protegida.** No se puede hacer push directo. Todo debe ir por Pull Request.

---

## Archivos de referencia

Puedes consultar estos archivos durante la prueba para entender los patrones del proyecto:

| Archivo | Qué contiene |
|---|---|
| `src/components/ui/index.tsx` | Componentes UI reutilizables (`PageHeader`, `GlowButton`, etc.) |
| `src/lib/player-card-theme.ts` | Sistema de temas por posición de jugador |
| `src/lib/client-api.ts` | Manejo de errores de API |
| `src/app/globals.css` | Tokens CSS y animaciones |
| `src/app/menu/page.tsx` | Ejemplo de página con cards y navegación |
| `src/app/buscador/page.tsx` | Ejemplo de búsqueda y filtros |
| `src/app/login/page.tsx` | Ejemplo de formulario con manejo de errores |
