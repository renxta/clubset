# 🌍 GLOBAL PROJECT CONTEXT & RULES

## 1. Project Philosophy (The "North Star")
Este proyecto es una aplicación web Fullstack escalable, segura y mantenible.
**Regla de Oro:** NO COPIAR ciegamente desde Figma. Figma es una referencia visual, no una fuente de verdad para el código. La implementación debe ser "Pixel-Similar" pero "Code-Superior".

---

## 2. Tech Stack & Architecture

### Frontend
- **Framework:** React (Vite/Next.js según configuración actual).
- **Styling:** Tailwind CSS (Mobile-First approach).
- **State Management:** (Definir: Context API, Zustand, o Redux Toolkit).
- **Icons:** Lucide React o Heroicons (No usar SVGs inline gigantes).

### Backend
- **Runtime:** Node.js.
- **Framework:** Express / NestJS (según el proyecto).
- **Architecture:** Layered Architecture (Controller -> Service -> Repository/Model).
- **Validation:** Zod / Joi para validar TODOS los inputs antes de procesarlos.

### Database
- **Type:** Relacional (PostgreSQL/MySQL) o NoSQL (MongoDB) - *[Ajustar según tu preferencia]*.
- **ORM:** Prisma / TypeORM / Mongoose.

---

## 3. Strict Coding Standards (The "Must-Haves")

### 🎨 Frontend Rules (UI/UX)
1.  **NO Absolute Positioning:** Prohibido usar `absolute`, `top`, `left` para layouts estructurales. Usa **Flexbox** y **Grid** exclusivamente.
2.  **Responsiveness:** Todo componente debe ser fluido (`w-full`, `max-w-...`) y funcionar en Móvil, Tablet y Desktop.
3.  **No Hardcoded Values:** No uses píxeles mágicos (`margin-top: 137px`). Usa la escala de Tailwind (`mt-4`, `p-6`).
4.  **Semantic HTML:** Usa `<main>`, `<section>`, `<button>`, `<form>` en lugar de `<div>` para todo.
5.  **Asset Management:** NUNCA uses enlaces a la API de Figma (`figma.com/api/...`). Usa placeholders locales o URLs de bucket S3/Cloudinary.

### ⚙️ Backend Rules (SOLID & Security)
1.  **Single Responsibility:** Un archivo/función hace UNA sola cosa.
2.  **Security First:**
    - Inputs validados con esquemas estrictos (Zod).
    - Contraseñas hasheadas (Argon2 o Bcrypt).
    - Protección contra SQL Injection (usar ORM o prepared statements).
    - CORS configurado estrictamente.
3.  **Error Handling:** Bloques `try/catch` en controladores. Respuesta de error estandarizada JSON (no HTML stack traces).

---

## 4. Workflow for AI Assistance

Cuando te pida implementar una pantalla o feature, sigue este proceso:

1.  **Análisis:** Identifica los componentes reutilizables (Atomic Design).
2.  **Estructura:** Define la arquitectura de datos y endpoints necesarios.
3.  **Implementación:** Escribe el código siguiendo las reglas de Frontend/Backend arriba mencionadas.
4.  **Refactorización:** Revisa si rompiste alguna regla SOLID o de Responsividad antes de entregar.

---

## 5. Figma Integration Protocol
- **Input:** Links de Figma (Node-IDs).
- **Action:** Interpretar estilos (colores, fuentes, sombras) y espaciados visuales.
- **Forbidden:** Copiar CSS generado automáticamente por Figma (especialmente `position: absolute` y `width` fijos).