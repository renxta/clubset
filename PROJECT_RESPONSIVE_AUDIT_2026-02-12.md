# Responsive + diseño audit (2026-02-12)

## Alcance verificado
- Revisión de páginas en `src/app/**/page.tsx`.
- Detección automática de clases con tamaños rígidos (`w-[NNNpx]`, `h-[NNNpx]`, `min-w-[NNNpx]`, etc.).
- Ajustes visuales manteniendo estilo Figma-like del MVP.

## Cambios aplicados (hoy)

### Diseño Figma-like + responsive mejorado
- `src/app/equipos/registro/page.tsx`
  - Jerarquía visual reforzada (header social, paneles, estados, cards).
  - Flujo de moderación integrado visualmente.
  - Ajuste responsive de ancho en bloque de moderación (`w-full` + `md:min-w-[240px]`).

- `src/app/menu/page.tsx`
  - Tamaños de ilustraciones cambiados a `clamp(...)` para escalar mejor en móviles/tablets.

- `src/app/partido-privado/page.tsx`
  - Card de equipo con ancho/alto fluidos (`clamp`) para evitar rigidez en pantallas pequeñas.

- `src/app/partido-privado/invitar/page.tsx`
  - Grid del bloque principal actualizado a `minmax(...)`.
  - Escalado fluido del logo de equipo.

- `src/app/partido-privado/esperando/page.tsx`
  - Grid adaptativo con `minmax(...)` y logo fluido.

- `src/app/partido-privado/confirmado/page.tsx`
  - Grid adaptativo con `minmax(...)` y logo fluido.

- `src/app/amistoso/crear/page.tsx`
  - Altura de cover principal movida a `clamp(...)`.

- `src/app/player-card/position/page.tsx`
  - Selector visual con `min-w` por `clamp(...)` y círculo central escalable con `clamp(...)`.

## Resultado de verificación automática
- Hotspots rígidos iniciales: múltiples módulos.
- Hotspots rígidos finales (segunda pasada): **0** en `src/app/**/page.tsx` para clases tipo `w/h/min/max-[NNNpx]`.
- Se reemplazaron los últimos puntos residuales por `clamp(...)` manteniendo el estilo visual del MVP.

## Estado
- Objetivo cumplido: diseño general muy similar a Figma con mejoras de UX/responsive sin romper lógica.
- Compilación: sin errores en los archivos modificados.

## Tercera pasada (ajuste fino)
- Se reemplazaron referencias remotas a `figma.com/api/mcp/asset` por assets locales del proyecto en módulos `player-card`.
- Se unificó branding visual (`CLUBEST`) y header social en shells/vistas clave (`home`, `login-card`, `private-match`, `player-card`).
- Se normalizó jerarquía visual en `login` y `register` (social header + badge de marca) y se eliminaron los últimos tamaños rígidos residuales en `equipos/registro`.
- Verificación final:
  - `src/app/**/page.tsx` sin clases rígidas tipo `w/h/min/max-[NNNpx]`.
  - `src/**` sin referencias a assets remotos de Figma.
