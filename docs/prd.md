# PRD & SPRINT ROADMAP — LIBERTY HOME CONSTRUCTION INC.

**Documento:** Product Requirements Document + Plan de Sprints
**Producto:** Sitio web corporativo multipage de alta conversión
**Cliente:** Liberty Home Construction Inc. (Elgin, IL)
**Versión:** 1.0
**Autor:** Equipo de Producto / Arquitectura Web
**Audiencia:** Stakeholders del cliente, equipo de desarrollo, agentes IA ejecutores

---

## ÍNDICE

1. Resumen Ejecutivo y Objetivos del Producto
2. Investigación y Posicionamiento Competitivo
3. Buyer Personas y User Journeys
4. Arquitectura de la Información
5. Sistema de Diseño y Lineamientos Visuales
6. Stack Tecnológico
7. Requisitos Funcionales por Página
8. Requisitos No Funcionales (Performance, SEO, A11y, Seguridad)
9. Integraciones y Servicios de Terceros
10. Estructura de Archivos del Proyecto (Next.js 14 App Router)
11. Plan de Sprints (Sprint 0 → Sprint 10)
12. Definition of Done y Criterios de Aceptación Globales
13. Métricas de Éxito y Dashboards Post-Launch
14. Riesgos y Mitigaciones
15. Anexos (Copy base, paleta exacta, prompts para assets generativos)

---

## 1. RESUMEN EJECUTIVO Y OBJETIVOS DEL PRODUCTO

### 1.1 Visión

Construir el sitio web  **referente del sector roofing/siding en Illinois** : una experiencia web que combine la solidez técnica de los líderes de la construcción con la sofisticación visual de marcas premium. La web debe  **vender por sí sola** , convirtiendo visitantes anónimos en leads calificados sin fricción y posicionando a Liberty Home como la opción "obvia" en el área de Elgin y el Chicagoland.

### 1.2 Objetivos de Producto (SMART)

| #  | Objetivo                                                                        | KPI                                                 | Target           | Plazo             |
| -- | ------------------------------------------------------------------------------- | --------------------------------------------------- | ---------------- | ----------------- |
| O1 | Maximizar conversión a "Free Estimate"                                         | CVR formulario hero                                 | ≥ 6.5%          | Mes 3 post-launch |
| O2 | Ser el resultado #1 orgánico para "roofing Elgin IL" y 15 keywords secundarias | Posición media SERP                                | Top 3            | Mes 6             |
| O3 | Reducir tiempo a primera interacción significativa                             | Time-to-First-Lead-Action                           | ≤ 25 s          | Mes 1             |
| O4 | Posicionar el programa de referidos como canal de adquisición                  | Leads/mes vía referidos                            | ≥ 12            | Mes 4             |
| O5 | Performance técnica de élite                                                  | Lighthouse mobile (perf, a11y, best practices, SEO) | ≥ 95 los cuatro | Launch            |
| O6 | Confianza de marca (trust signals)                                              | Bounce rate home                                    | ≤ 38%           | Mes 2             |

### 1.3 Propuesta de Valor del Sitio

> "El sitio web traduce los tres pilares de Liberty Home — *licensed & insured* ,  *premium materials* ,  *family-owned craftsmanship* — en una experiencia visual industrial-premium que demuestra la promesa antes de pedir confianza."

### 1.4 Out of Scope (v1.0)

* E-commerce de materiales.
* Portal de cliente con tracking de obra (puede planificarse para v2).
* Aplicación móvil nativa.
* Reservas con pago online (los estimates siguen siendo gratuitos y agendados).
* Internacionalización completa (el sitio nace en EN; ES queda preparado en arquitectura pero sin traducción inicial).

---

## 2. INVESTIGACIÓN Y POSICIONAMIENTO COMPETITIVO

### 2.1 Benchmark de competidores directos (Chicagoland)

Se analizan tres tipos de competidor:

* **Locales tradicionales** (Cedar Roofing, Showalter Roofing, Tukos): sitios funcionales pero estética datada, con stock photography genérica y sin narrativa visual.
* **Cadenas nacionales** (GAF Master Elite contractors, Mr. Roof): plantillas corporativas, optimizadas para SEO local pero impersonales.
* **Disruptores premium** (Roofstars, ciertos contractors de Texas/California que están subiendo el listón): video hero, mascotas/branding fuerte, calculadoras instantáneas.

### 2.2 Diferenciadores que la web debe expresar

1. **Empresa familiar con 8+ años de experiencia comprobable** → narrativa humana con video de fondo del equipo trabajando.
2. **Servicio de emergencia 24/7** → CTA flotante persistente con número de teléfono e indicador "live".
3. **Mascota propia (águila constructor)** → diferenciador único en el sector, casi inexistente entre competidores. La elevamos sin hacerla caricaturesca.
4. **Cobertura completa** : roofing + siding + gutters + emergency = one-stop-shop visualizado en un módulo "Total Exterior Protection".
5. **Programa de referidos $200** : pocos competidores lo destacan. Aquí será un pilar.

### 2.3 Tono de marca

* **Confiable** sin ser corporativo.
* **Industrial** sin ser rudo.
* **Premium** sin ser elitista.
* **Cercano** (familia) sin perder profesionalismo.

Voz: directa, en segunda persona ("Your home deserves…"), evitando jerga técnica salvo que sume autoridad.

---

## 3. BUYER PERSONAS Y USER JOURNEYS

### 3.1 Personas

**Persona A — "Mark, el homeowner planificado"**

* 45-60 años, dueño de casa en suburbios de Elgin/Schaumburg/Naperville.
* Detectó que su techo tiene 18+ años o ve manchas en techo interior.
* Investiga 3-5 contratistas, lee reviews, pide múltiples estimates.
* **Lo que necesita ver:** licencias, fotos reales de proyectos, garantías, proceso claro, calculadora orientativa.
* **Friction killers:** formulario corto (≤ 4 campos en hero), llamada visible, prueba social inmediata.

**Persona B — "Linda, la dueña post-tormenta"**

* 35-55 años, post evento de granizo o viento fuerte.
* Tiene fuga activa o tejas desprendidas.
* Busca  **emergencia** , no comparativa.
* **Lo que necesita ver:** botón 24/7 grande, número de teléfono one-tap, "we tarp today", testimonios de tormenta.
* **Friction killers:** sticky emergency bar, formulario express con foto del daño.

**Persona C — "Rick, el contratista referidor"**

* Otro tradesman (HVAC, plumber, painter) que envía clientes.
* Ya conoce a Liberty Home.
* **Lo que necesita ver:** programa de referidos claro, $200 visible, formulario simple para enviar el lead, dashboard simple de seguimiento (v2).

**Persona D — "Karen, el property manager"**

* Maneja 5-30 unidades multifamiliares o pequeños comerciales.
* Necesita TPO, siding masivo, gutters.
* **Lo que necesita ver:** página comercial diferenciada, capacidad de proyecto, NET-30 o invoicing.

### 3.2 Critical User Journey (CUJ) principal

```
Anuncio Meta/Google → Landing Home →
  Ve video hero + headline + CTA "Free Estimate" →
  Scroll → Servicios (3D cards) →
  Scroll → Proceso 3 pasos animado →
  Scroll → Galería antes/después →
  Scroll → Reviews + badges →
  CTA final (mascota + form) → Submit → Thank you →
  Email automation → Llamada del equipo en < 2h hábiles
```

Tiempo objetivo del journey:  **< 90 segundos hasta submit** .

---

## 4. ARQUITECTURA DE LA INFORMACIÓN

### 4.1 Sitemap (multipage)

```
/                                  Home
├── /services                      Services Hub
│   ├── /services/roofing          Roofing (con anchors a Metal, Asphalt, TPO)
│   ├── /services/siding           Siding (Wood, Vinyl)
│   ├── /services/gutters          Gutters & Gutter Guards
│   └── /services/emergency-24-7   Emergency Services
├── /projects                      Projects Gallery (filterable)
│   └── /projects/[slug]           Project detail page
├── /process                       Our 3-Step Process (timeline interactiva)
├── /about                         About Us (familia, equipo, certificaciones)
├── /referrals                     Referral Program ($200)
├── /blog                          Blog Index
│   └── /blog/[slug]               Blog post
├── /free-estimate                 Estimate request landing (form largo + calc)
├── /contact                       Contact (mapa, formulario, datos)
├── /privacy-policy
├── /terms-of-service
├── /accessibility-statement
├── /sitemap.xml                   Auto-generado
└── /robots.txt                    Auto-generado
```

### 4.2 Componentes de navegación

**Header (sticky, blur on scroll)**

* Logo (LOGOTIPO-CURVAS.png en versión SVG/optimizada).
* Menú principal: Services ▾ | Projects | Process | About | Blog | Referrals.
* CTA primario: **"Free Estimate"** (botón con gradient cian).
* CTA secundario: **"(773) 739-4196"** con ícono tel.
* Indicador "24/7 Emergency" con dot verde pulsante.
* Mobile: drawer con animación slide + mascota ilustrada en footer del drawer.

**Footer**

* 4 columnas: Services / Company / Resources / Contact.
* Logo + tagline.
* Redes sociales (FB, IG, TikTok).
* Dirección + horario + emergency line.
* License numbers + insured badge.
* Copyright + privacy/terms links.
* **Easter egg:** mascota peeking desde una esquina con animación al hover.

**Sticky elements**

* Mobile bottom bar: Call | Text | Quote (siempre visible scroll-down).
* Desktop right rail: Free Estimate flotante después del primer scroll.

---

## 5. SISTEMA DE DISEÑO Y LINEAMIENTOS VISUALES

### 5.1 Paleta de colores (extraída del logo)

```
/* Brand core */
--lh-bg-primary:       #000000;   /* Fondo dominante */
--lh-bg-secondary:     #0A0F1A;   /* Secciones alternas */
--lh-bg-tertiary:      #111827;   /* Cards / surfaces */
--lh-surface-elev:     #1A2332;   /* Cards elevadas */

/* Texto */
--lh-text-primary:     #FFFFFF;
--lh-text-secondary:   #C9D1D9;
--lh-text-muted:       #8B95A5;
--lh-text-disabled:    #4A5568;

/* Acentos (gradient brand) */
--lh-accent-cyan:      #00D4FF;   /* Cian del logo */
--lh-accent-blue:      #1E90FF;   /* Azul medio */
--lh-accent-deep:      #0066CC;   /* Azul profundo */

/* Gradient principal */
--lh-gradient-primary: linear-gradient(135deg, #00D4FF 0%, #1E90FF 50%, #0066CC 100%);
--lh-gradient-glow:    radial-gradient(circle, rgba(0,212,255,0.35) 0%, rgba(0,212,255,0) 70%);

/* Estados / utilitarios */
--lh-success:          #10B981;
--lh-warning:          #F59E0B;
--lh-danger:           #EF4444;
--lh-emergency:        #FF3B30;   /* Para sticky 24/7 */
```

**Regla cromática:** El acento cian/azul nunca compite con el contenido. Se usa para CTAs, hovers, líneas de proceso, glows sutiles, bordes activos. Nada de fondos planos cian — siempre como gradient o glow.

### 5.2 Tipografía

```
Display (H1, hero):        "Space Grotesk" 700 / o "Bebas Neue" para industrial
Headings (H2-H4):          "Inter" 600/700
Body:                      "Inter" 400/500
Mono (specs técnicas):     "JetBrains Mono" 500
Numerals destacados:       "Space Grotesk" tabular-nums
```

Escala tipográfica (clamp para fluidez):

```
--lh-text-xs:   clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--lh-text-sm:   clamp(0.875rem, 0.85rem + 0.25vw, 1rem);
--lh-text-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
--lh-text-lg:   clamp(1.125rem, 1.05rem + 0.5vw, 1.375rem);
--lh-text-xl:   clamp(1.375rem, 1.25rem + 0.75vw, 1.75rem);
--lh-text-2xl:  clamp(1.75rem, 1.5rem + 1.25vw, 2.5rem);
--lh-text-3xl:  clamp(2.25rem, 1.85rem + 2vw, 3.5rem);
--lh-text-4xl:  clamp(3rem, 2.4rem + 3vw, 5rem);     /* Hero H1 */
--lh-text-hero: clamp(3.5rem, 2.5rem + 5vw, 7.5rem); /* Display gigante */
```

### 5.3 Spacing, radius, shadows

```
/* Spacing (tailwind-compatible) */
4 | 8 | 12 | 16 | 24 | 32 | 48 | 64 | 96 | 128 px

/* Radius */
--lh-radius-sm:   6px;
--lh-radius-md:   12px;
--lh-radius-lg:   20px;
--lh-radius-xl:   32px;
--lh-radius-pill: 9999px;

/* Shadows (sobre fondo oscuro, glow + lift) */
--lh-shadow-sm:    0 2px 8px rgba(0,0,0,0.4);
--lh-shadow-md:    0 8px 24px rgba(0,0,0,0.5);
--lh-shadow-lg:    0 16px 48px rgba(0,0,0,0.6);
--lh-shadow-glow:  0 0 32px rgba(0,212,255,0.25),
                   0 0 64px rgba(0,212,255,0.15);
--lh-shadow-cta:   0 8px 24px rgba(0,212,255,0.35),
                   inset 0 1px 0 rgba(255,255,255,0.1);
```

### 5.4 Iconografía

* **Lucide React** como sistema base (consistente, tree-shakeable).
* **Custom SVG** para íconos de servicios (techo, siding, canaleta, emergencia) — 4 piezas en línea ultra fina, animables con stroke-dashoffset.
* Sin Font Awesome (legacy del sitio anterior).

### 5.5 Imagery & multimedia

* **Stock fuente:** Unsplash, Pexels (gratis), y bancos premium si presupuesto: Stocksy, Shutterstock, Envato Elements.
* **Criterios:** fotos reales de techos, casas suburbanas Midwest (no McMansions exageradas), trabajadores con EPP, atardeceres sobre tejados, planos cenitales con drone.
* **Tratamiento:** color grading con leve azul en las sombras + grano sutil para cohesión. LUT consistente.
* **Video hero:** 12-18 s loop, sin audio por defecto, MP4 + WebM, < 4 MB.
* **Video sección procesos:** clips cortos (3-6 s) por paso, mismos color grading.

### 5.6 Mascota — guía de uso

La mascota (águila con overol) es un activo poderoso pero debe  **integrarse, no decorar** . Reglas:

* **Sí** : estados de carga, modales de bienvenida, confirmaciones (thank-you), tooltip del programa de referidos, easter egg en footer, error 404, badge sticky de emergency cuando se activa el live chat.
* **No** : junto al logo, en hero principal de servicios técnicos, dentro del header, a tamaño grande en cards de servicio.
* **Versiones a generar (assets):**
  * Hero pose (la actual).
  * Pulgar arriba (success states).
  * Apuntando con dedo (CTA).
  * Saludando (welcome modal).
  * Con casco azul + planos (process step 2).
  * Versión "vector simplificado" para favicon y loading spinner SVG.

> **Recomendación:** producir 6 versiones a partir de la mascota base con un ilustrador o usando IA generativa con la imagen como referencia visual estricta. Mantener mismo estilo de línea, paleta y proporciones.

---

## 6. STACK TECNOLÓGICO

### 6.1 Core

| Capa           | Tecnología                 | Versión           | Rol                                  |
| -------------- | --------------------------- | ------------------ | ------------------------------------ |
| Framework      | **Next.js**           | 14.2+ (App Router) | SSR/SSG, routing, image optimization |
| Lenguaje       | **TypeScript**        | 5.4+               | Type safety end-to-end               |
| Estilos        | **Tailwind CSS**      | 3.4+               | Utility-first styling                |
| Componentes UI | **shadcn/ui**+ custom | latest             | Base accesible y headless            |
| Validación    | **Zod**               | 3.23+              | Schemas + inferencia de tipos        |
| Forms          | **React Hook Form**   | 7.51+              | Performance + RSC compatible         |
| Iconos         | **Lucide React**      | latest             | Sistema base de iconos               |

### 6.2 Animación & 3D

| Librería                                                     | Uso                                                                  |
| ------------------------------------------------------------- | -------------------------------------------------------------------- |
| **GSAP**+ ScrollTrigger                                 | Timeline interactiva, scroll-driven animations, draw-line effect     |
| **Framer Motion**                                       | Micro-interacciones, page transitions, hover states                  |
| **Three.js**+**React Three Fiber**+**drei** | Hero 3D layer, geometría arquitectónica, partículas, model viewer |
| **@lottiefiles/dotlottie-react**                        | Animaciones Lottie (proceso 3 pasos, mascota, success states)        |
| **Splide**o**Embla Carousel**                     | Carruseles de proyectos/testimonios                                  |
| **vaul**                                                | Drawer mobile premium                                                |

### 6.3 Contenido & Backend ligero

| Servicio                                     | Uso                                                                                |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| **Sanity.io**                          | CMS para blog y proyectos (alternativa: Contentlayer + MDX si prefieren git-based) |
| **Resend**                             | Emails transaccionales (lead notifications, referral confirmations)                |
| **Vercel KV**o**Upstash Redis**  | Rate limiting de formularios                                                       |
| **Vercel Postgres**o**Supabase** | Persistencia de leads y referidos (Jose ya usa Supabase — recomendado)            |
| **Cloudinary**o**Vercel Image**  | Optimización de imágenes y videos                                                |

### 6.4 SEO, analytics, observabilidad

| Herramienta                                         | Uso                                                          |
| --------------------------------------------------- | ------------------------------------------------------------ |
| **next-seo**                                  | Metadata por página                                         |
| **next-sitemap**                              | sitemap.xml + robots.txt automatizados                       |
| **schema-dts**                                | JSON-LD tipado (LocalBusiness, Service, Article, FAQ)        |
| **Vercel Analytics**+**Speed Insights** | Core Web Vitals reales                                       |
| **Plausible**o**GA4**                   | Analytics de tráfico (Plausible recomendado por privacidad) |
| **Hotjar**o**Microsoft Clarity**        | Heatmaps + session recordings (Clarity gratis)               |
| **Sentry**                                    | Error tracking                                               |

### 6.5 DevEx & QA

* **pnpm** como package manager.
* **Biome** o **ESLint + Prettier** para lint/format.
* **Husky + lint-staged** para pre-commit.
* **Playwright** para E2E.
* **Vitest** + **React Testing Library** para unit/integration.
* **Storybook** (opcional pero recomendado) para el design system.
* **Chromatic** o screenshots con Playwright para visual regression.

### 6.6 Hosting & deploy

* **Vercel** (Pro plan recomendado por funciones: Image Optimization, Analytics, Edge Middleware).
* Dominio: `libertyhomeconstructioninc.com` (mantener actual con redirects 301 si cambian estructuras).
* DNS: Cloudflare (recomendado por DDoS + caching agresivo).
* SSL: automático Vercel/Cloudflare.

---

## 7. REQUISITOS FUNCIONALES POR PÁGINA

> Convención: `RF-[Página]-[Número]` para trazabilidad en backlog.

### 7.1 Home `/`

**RF-HOME-01 — Hero cinemático**

* Video de fondo loop (residencial Midwest con dron sobre techo nuevo) con overlay `linear-gradient(180deg, rgba(0,0,0,0.4), rgba(0,0,0,0.85))`.
* H1: "Your Trusted Roofing & Siding Experts."
* Subhead: "Family-owned. Fully insured. 8+ years protecting Illinois homes."
* CTA primario: "Get Free Estimate" → scroll a form o `/free-estimate`.
* CTA secundario: "Call (773) 739-4196".
* Capa 3D React Three Fiber: partículas sutiles (puntos azules flotando) que reaccionan al cursor con paralaje suave (no consumir > 30% CPU mobile).
* Trust strip inferior: "Licensed & Insured" + "8+ Years" + "100% Satisfaction" + "24/7 Emergency".

**RF-HOME-02 — Bloque "Total Exterior Protection"**

* 4 cards (Roofing / Siding / Gutters / Emergency) en grid responsive.
* Cada card: ícono SVG animado (stroke-draw on view), título, 1 línea, link "Explore →".
* Hover: lift + glow cian + ícono completa animación.
* En mobile: scroll horizontal con snap.

**RF-HOME-03 — Sección Proceso (mini-preview de timeline)**

* Versión compacta del timeline interactiva (3 pasos en horizontal desktop / vertical mobile).
* CTA: "See how we work →" lleva a `/process`.

**RF-HOME-04 — Galería de proyectos featured**

* 6 proyectos destacados en masonry o grid.
* Hover: imagen escala 1.05 + overlay con título + año + ubicación.
* CTA: "View all projects →".

**RF-HOME-05 — Bloque testimonios**

* Carousel con 5+ testimonios reales.
* Avatar (iniciales si no hay foto) + nombre + ciudad + 5 estrellas + texto.
* Auto-play 6s, pausable on hover.
* Logos de plataformas (Google, Yelp, BBB) con rating agregado.

**RF-HOME-06 — Bloque Mascota + Referidos teaser**

* Hero secundario: mascota con dedo apuntando + texto "Know someone who needs a new roof? Earn $200."
* CTA: "Refer a friend →" lleva a `/referrals`.

**RF-HOME-07 — Bloque blog featured**

* 3 últimos posts con thumbnail + título + fecha + reading time.

**RF-HOME-08 — CTA final fullwidth**

* Fondo: video o imagen aérea de un proyecto Liberty.
* H2: "Ready to protect what matters?"
* Form inline (Name, Phone, Zip, Service) o CTA "Get Free Estimate".

### 7.2 Services Hub `/services`

**RF-SVC-01** — Hero con grid 2x2 de los 4 servicios principales (cada uno con video corto en hover).
**RF-SVC-02** — Sección "Why Liberty" con 4 pilares: Licensed & Insured / Premium Materials / Family-Owned / 24/7 Emergency.
**RF-SVC-03** — FAQ acordeón con 8-10 preguntas comunes (markup FAQPage schema).
**RF-SVC-04** — CTA final.

### 7.3 Service detail `/services/[slug]`

Plantilla común para Roofing / Siding / Gutters / Emergency.

**RF-SVD-01 — Hero específico**

* Video hero del servicio.
* H1 dinámico.
* Sub-CTA: "Get Free Estimate for [Servicio]".

**RF-SVD-02 — Tabla/cards de subtipos**

* Roofing: Metal (3 tipos) | Asphalt (3 tipos) | TPO.
* Siding: Wood | Vinyl.
* Gutters: Seamless | Repair | Cleaning | Guards (3 tipos).
* Emergency: Leaks | Storm | Lost shingles | Gutter overflow | Tarping.

Cada subtipo: imagen + título + 2-3 bullets + CTA.

**RF-SVD-03 — Sección de beneficios** (3D iconos animados con react-three-fiber: edificio low-poly girando suavemente).

**RF-SVD-04 — Comparativa visual** (slider antes/después con `react-compare-slider`).

**RF-SVD-05 — Mini timeline del proceso** (link a `/process`).

**RF-SVD-06 — FAQ específico** del servicio.

 **RF-SVD-07 — CTA contextual** .

### 7.4 Process `/process`

**RF-PROC-01 — Hero**

* Video aéreo o renderizado 3D del proceso.
* H1: "Three steps. Zero surprises."

**RF-PROC-02 — Timeline interactiva (CORE FEATURE)**

* Tres pasos verticales (mobile) / horizontales (desktop).
* **Línea conectora dibujada con GSAP ScrollTrigger** (`stroke-dasharray` animado al scroll).
* Cada paso:
  * **Step 1 — Contact:** Lottie de teléfono + waves; copy "Free consultation, on your schedule".
  * **Step 2 — Estimate:** Lottie de clipboard con checks apareciendo; copy "Detailed, transparent quote — no surprises".
  * **Step 3 — Execution:** Lottie de casa siendo construida (techo apareciendo); copy "On time, premium materials, guaranteed work".
* Mascota aparece al final del timeline con animación entrando desde la derecha + frase: "And that's how a Liberty project gets done."

**RF-PROC-03 — Bloque garantías y certificaciones**

* Logos de proveedores (GAF, CertainTeed, Owens Corning si aplica).
* License numbers Illinois.
* Insurance carrier badge.

**RF-PROC-04 — CTA final con form embebido.**

### 7.5 Projects `/projects`

**RF-PRJ-01 — Hero** + filtros (Service type, Year, City).
**RF-PRJ-02 — Grid masonry con lazy loading + lightbox.**
**RF-PRJ-03 — Cada card abre modal con galería + datos del proyecto + link a página detalle si existe.**
**RF-PRJ-04 — CTA "Start your project".**

### 7.6 Project detail `/projects/[slug]`

**RF-PRD-01** — Hero con galería tipo carousel con thumbnails.
**RF-PRD-02** — Datos: ubicación, año, servicio, materiales usados, duración del proyecto.
**RF-PRD-03** — Antes/después slider.
**RF-PRD-04** — Testimonio del cliente si está disponible.
**RF-PRD-05** — "Related projects" (3 sugerencias).

### 7.7 About `/about`

**RF-ABT-01** — Story narrative con video de fondo (familia trabajando).
**RF-ABT-02** — Timeline de la empresa (8 años, hitos).
**RF-ABT-03** — Bloque equipo (foto + nombre + rol).
**RF-ABT-04** — Valores (4 pilares con iconografía).
**RF-ABT-05** — Service area map (mapbox o Leaflet con polígonos de zonas atendidas).
**RF-ABT-06** — Certificaciones y licencias.

### 7.8 Referrals `/referrals` ⭐

**RF-REF-01 — Hero con mascota grande**

* Mascota apuntando con dedo, animación parallax al scroll.
* H1: "Earn $200 for Every Friend You Refer."
* Subhead: "Know someone needing a new roof, siding, or gutters? Send them our way and pocket $200 when they sign."

**RF-REF-02 — Cómo funciona (3 pasos visuales)**

1. Submit your friend's info.
2. We give them a free estimate.
3. When they sign, you get $200. Easy.

**RF-REF-03 — Formulario referidos**
Campos:

* Tu nombre*, tu teléfono*, tu email*.
* Nombre del referido*, teléfono del referido*, ciudad del referido*.
* Servicio que necesitan (select: Roofing/Siding/Gutters/Emergency/Not sure).
* Notas (opcional).
* Checkbox: "I confirm my friend agreed to be contacted."
* Submit con animación de éxito (mascota da pulgar arriba).

**RF-REF-04 — FAQ de referidos**

* ¿Cuándo recibo el pago? (después del down payment del referido).
* ¿Hay límite? (no).
* ¿Cómo se paga? (cheque o Zelle).

**RF-REF-05 — Wall of fame**

* Lista de referidores top del mes (solo nombres con permiso).
* Contador "$X paid in referrals this year".

**RF-REF-06 — Mascota como mascota oficial del programa**

* Branded como "Liberty Loyalty Program — powered by Eddie the Eagle" (o el nombre que el cliente elija).

### 7.9 Blog `/blog` y `/blog/[slug]`

**RF-BLG-01** — Index con filtro por categoría (Maintenance, Materials, Storm Damage, Tips).
**RF-BLG-02** — Post detail con TOC sticky, related posts, share buttons, CTA inline.
**RF-BLG-03** — RSS feed automático.
**RF-BLG-04** — Reading progress bar superior.

### 7.10 Free Estimate `/free-estimate`

**RF-EST-01 — Wizard multi-step (4 pasos)**

1. Service type (visual cards selector).
2. Property info (address, type of home, year built optional).
3. Project details (size estimate, urgency, photos optional).
4. Contact info + preferred contact time.

**RF-EST-02** — Progress bar arriba.
**RF-EST-03** — Validación con Zod en tiempo real.
**RF-EST-04** — Submit a Resend (al equipo) + Supabase (persistencia) + auto-reply al cliente.
**RF-EST-05** — Thank you page con next steps + mascota saludando.

### 7.11 Contact `/contact`

**RF-CON-01** — Hero con mapa interactivo (Mapbox dark theme matching brand).
**RF-CON-02** — Datos: dirección, teléfono, email, horario, emergency 24/7.
**RF-CON-03** — Formulario corto.
**RF-CON-04** — Links sociales (FB, IG, TikTok).

### 7.12 404, Loading & Error states

**RF-ERR-01** — `/not-found` con mascota confundida + "Looks like this page flew away." + links útiles.
**RF-ERR-02** — `loading.tsx` global con mascota animada en Lottie + skeleton de la página.
**RF-ERR-03** — `error.tsx` con mascota con casco roto + opción de retry.

---

## 8. REQUISITOS NO FUNCIONALES

### 8.1 Performance

| Métrica                 | Target Mobile    | Target Desktop |
| ------------------------ | ---------------- | -------------- |
| LCP                      | < 2.5 s          | < 2.0 s        |
| FID / INP                | < 200 ms         | < 150 ms       |
| CLS                      | < 0.1            | < 0.05         |
| TTFB                     | < 600 ms         | < 400 ms       |
| Lighthouse Performance   | ≥ 90            | ≥ 95          |
| JS bundle inicial        | < 180 KB gzipped | —             |
| Total page weight (home) | < 2.5 MB         | < 4 MB         |

**Estrategias:**

* Server Components por defecto, "use client" solo donde necesario (animaciones, forms).
* Imágenes con `next/image` + AVIF/WebP, sizing correcto, priority en hero.
* Videos con `<video preload="metadata">` y poster image inmediato.
* Three.js cargado dinámicamente (`next/dynamic` con `ssr: false`).
* Lottie también lazy con `IntersectionObserver`.
* Fonts: `next/font` con subset + display swap.
* Sin librerías UI pesadas (no MUI, no Bootstrap).

### 8.2 SEO

* **Meta:** title + description únicos por página.
* **Open Graph + Twitter Cards** con imagen 1200x630 brandeada.
* **Schema.org JSON-LD:**
  * `LocalBusiness` (con `RoofingContractor` subtype) en home.
  * `Service` por cada página de servicio.
  * `FAQPage` en hubs y service pages.
  * `Article` en cada blog post.
  * `BreadcrumbList` en todas las internas.
  * `Review` agregadas si se importan testimonios.
* **Sitemap.xml** generado automáticamente, segmentado.
* **robots.txt** correcto, sitemap referenciado.
* **Canonical URLs** explícitas.
* **hreflang** preparado para futuro `es-US`.
* **Internal linking** estratégico (breadcrumbs, related, contextual).
* **Local SEO:** página por ciudad atendida (Elgin, Schaumburg, Naperville, etc.) — fase 2 si hay tiempo.

### 8.3 Accesibilidad (WCAG 2.1 AA)

* Contraste mínimo 4.5:1 (texto normal), 3:1 (texto grande).
* Foco visible (outline cian glow) en todos los interactivos.
* ARIA labels en iconos sin texto.
* `prefers-reduced-motion` respetado: deshabilita 3D, reduce GSAP, Lottie a estática.
* Navegación 100% por teclado.
* `lang="en"` (cambiar a `"es"` cuando se traduzca).
* Skip-to-content link.
* Form errors anunciados con aria-live.
* Videos con `<track>` para captions (al menos descriptivos).

### 8.4 Seguridad

* HTTPS forzado.
* HSTS preload.
* CSP estricta (script-src self + Vercel + Sanity + analytics).
* Headers: X-Frame-Options, X-Content-Type-Options, Referrer-Policy.
* Rate limiting en endpoints /api/*: 5 req/min por IP en formularios.
* Honeypot + Turnstile (Cloudflare) en formularios para anti-spam.
* Sanitización con Zod + DOMPurify en inputs ricos.
* Secrets en variables de entorno Vercel; nunca en cliente.

### 8.5 Mantenibilidad

* 90% Server Components.
* Componentes < 200 líneas; si crecen, partir.
* Naming consistente (PascalCase componentes, camelCase funciones, kebab-case archivos rutas).
* Storybook para design system.
* Documentación inline (TSDoc) en componentes públicos.
* README.md con setup, comandos, deploy.
* ARCHITECTURE.md describiendo decisiones.

---

## 9. INTEGRACIONES Y SERVICIOS DE TERCEROS

| Integración               | Propósito                          | Implementación sprint |
| -------------------------- | ----------------------------------- | ---------------------- |
| Google Maps Embed o Mapbox | Mapas en /contact y /about          | Sprint 7               |
| Resend                     | Emails transaccionales              | Sprint 7               |
| Supabase                   | DB de leads y referidos             | Sprint 7               |
| Sanity.io                  | CMS para blog                       | Sprint 8               |
| Cloudflare Turnstile       | Anti-spam en forms                  | Sprint 7               |
| Vercel Analytics           | Core Web Vitals                     | Sprint 9               |
| Microsoft Clarity          | Session recordings                  | Sprint 9               |
| Sentry                     | Error tracking                      | Sprint 9               |
| Google Business Profile    | Reviews scraping (manual o API)     | Sprint 6               |
| WhatsApp Click-to-Chat     | Botón flotante (formato `wa.me`) | Sprint 7               |

---

## 10. ESTRUCTURA DE ARCHIVOS DEL PROYECTO

```
liberty-home/
├── .github/
│   └── workflows/
│       └── ci.yml
├── .husky/
├── public/
│   ├── fonts/
│   ├── videos/
│   │   ├── hero-loop.mp4
│   │   ├── hero-loop.webm
│   │   ├── process-step-1.mp4
│   │   └── ...
│   ├── lottie/
│   │   ├── process-contact.lottie
│   │   ├── process-estimate.lottie
│   │   ├── process-execution.lottie
│   │   ├── mascot-thumbsup.lottie
│   │   ├── mascot-loading.lottie
│   │   └── mascot-pointing.lottie
│   ├── mascot/
│   │   ├── eagle-hero.png
│   │   ├── eagle-pointing.png
│   │   ├── eagle-thumbsup.png
│   │   ├── eagle-welcome.png
│   │   └── eagle-404.png
│   ├── logo/
│   │   ├── liberty-home-light.svg
│   │   ├── liberty-home-dark.svg
│   │   └── liberty-home-mark.svg
│   ├── og/
│   │   └── default-og.jpg
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx                      # /
│   │   │   ├── services/
│   │   │   │   ├── page.tsx                  # /services
│   │   │   │   └── [slug]/page.tsx           # /services/roofing etc.
│   │   │   ├── projects/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── process/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── referrals/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── free-estimate/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── (legal)/
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── terms-of-service/page.tsx
│   │   │   └── accessibility-statement/page.tsx
│   │   ├── api/
│   │   │   ├── leads/route.ts
│   │   │   ├── referrals/route.ts
│   │   │   ├── estimate/route.ts
│   │   │   └── revalidate/route.ts
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── loading.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                               # shadcn primitives
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileBottomBar.tsx
│   │   │   ├── EmergencyBanner.tsx
│   │   │   └── StickyCta.tsx
│   │   ├── home/
│   │   │   ├── HeroCinematic.tsx
│   │   │   ├── ServicesGrid.tsx
│   │   │   ├── ProcessPreview.tsx
│   │   │   ├── ProjectsFeatured.tsx
│   │   │   ├── TestimonialsCarousel.tsx
│   │   │   ├── ReferralTeaser.tsx
│   │   │   └── BlogFeatured.tsx
│   │   ├── services/
│   │   │   ├── ServiceHero.tsx
│   │   │   ├── ServiceTypeCard.tsx
│   │   │   └── BeforeAfterSlider.tsx
│   │   ├── process/
│   │   │   ├── InteractiveTimeline.tsx       # CORE
│   │   │   ├── TimelineStep.tsx
│   │   │   └── DrawnLine.tsx
│   │   ├── referrals/
│   │   │   ├── ReferralForm.tsx
│   │   │   ├── ReferralHero.tsx
│   │   │   └── ReferralFaq.tsx
│   │   ├── mascot/
│   │   │   ├── MascotLoader.tsx
│   │   │   ├── MascotWelcomeModal.tsx
│   │   │   ├── MascotCta.tsx
│   │   │   └── MascotEasterEgg.tsx
│   │   ├── three/
│   │   │   ├── HeroParticles.tsx             # R3F scene del hero
│   │   │   ├── ServiceIcon3D.tsx
│   │   │   └── SceneWrapper.tsx
│   │   ├── lottie/
│   │   │   └── LazyLottie.tsx
│   │   ├── forms/
│   │   │   ├── EstimateWizard.tsx
│   │   │   ├── EstimateStep1.tsx
│   │   │   ├── EstimateStep2.tsx
│   │   │   ├── EstimateStep3.tsx
│   │   │   ├── EstimateStep4.tsx
│   │   │   ├── ContactForm.tsx
│   │   │   └── HoneypotField.tsx
│   │   ├── blog/
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostBody.tsx
│   │   │   └── ReadingProgress.tsx
│   │   └── shared/
│   │       ├── SectionHeading.tsx
│   │       ├── GradientText.tsx
│   │       ├── GlowButton.tsx
│   │       ├── TrustBadges.tsx
│   │       └── AnimatedCounter.tsx
│   ├── lib/
│   │   ├── seo.ts
│   │   ├── analytics.ts
│   │   ├── resend.ts
│   │   ├── supabase.ts
│   │   ├── sanity.ts
│   │   ├── schemas.ts                        # Zod schemas
│   │   ├── constants.ts                      # PHONE, EMAIL, ADDRESS
│   │   ├── utils.ts
│   │   └── motion.ts                         # GSAP plugins config
│   ├── hooks/
│   │   ├── useReducedMotion.ts
│   │   ├── useScrollProgress.ts
│   │   ├── useMediaQuery.ts
│   │   └── useIsomorphicLayoutEffect.ts
│   ├── content/                              # Si se usa MDX en lugar de Sanity
│   │   ├── blog/
│   │   ├── projects/
│   │   └── faqs/
│   ├── styles/
│   │   ├── tokens.css                        # variables CSS
│   │   └── animations.css                    # keyframes globales
│   ├── types/
│   │   ├── content.ts
│   │   └── api.ts
│   └── middleware.ts                         # rate limiting + redirects
├── tests/
│   ├── e2e/
│   │   ├── home.spec.ts
│   │   ├── estimate.spec.ts
│   │   └── referrals.spec.ts
│   └── unit/
├── .env.example
├── .gitignore
├── biome.json
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
├── playwright.config.ts
├── README.md
└── ARCHITECTURE.md
```

---

## 11. PLAN DE SPRINTS

> **Cadencia:** sprints de 1 semana (5 días hábiles). Total:  **11 sprints (≈ 11 semanas)** . Cada sprint termina con demo + retro + branch a `staging`.
> **Definición:** cada tarea está formulada para que un desarrollador o agente IA pueda ejecutarla con mínima ambigüedad.

---

### 🔧 SPRINT 0 — DISCOVERY & FOUNDATION (Semana 1)

**Objetivo:** dejar el entorno listo para que el equipo arranque a velocidad máxima desde el sprint 1.

**Tareas atómicas:**

* **T0.1** — Crear repo `liberty-home` en GitHub con `pnpm` y `Next.js 14` (App Router, TS, Tailwind). Comando inicial: `pnpm create next-app@latest liberty-home --ts --tailwind --eslint --app --src-dir --import-alias "@/*"`.
* **T0.2** — Configurar `tailwind.config.ts` extendiendo el theme con los tokens de marca (paleta, tipografía, radius, shadows del §5).
* **T0.3** — Instalar dependencias core:
  ```
  pnpm add framer-motion gsap @react-three/fiber @react-three/drei three \  @lottiefiles/dotlottie-react react-hook-form zod @hookform/resolvers \  lucide-react clsx tailwind-merge class-variance-authority \  next-seo schema-dts @vercel/analytics @vercel/speed-insights resendpnpm add -D @types/three biome husky lint-staged playwright \  vitest @testing-library/react @testing-library/jest-dom
  ```
* **T0.4** — Configurar Biome (`biome.json`) con reglas estrictas. Pre-commit con Husky.
* **T0.5** — Setup de `next.config.mjs`: imágenes (dominios Sanity, Cloudinary, etc.), headers de seguridad, redirects placeholder.
* **T0.6** — Crear `src/styles/tokens.css` con todas las variables CSS del §5.
* **T0.7** — Configurar fuentes con `next/font` (Space Grotesk + Inter + JetBrains Mono).
* **T0.8** — Crear `src/lib/constants.ts` con datos de contacto reales (PHONE, EMAIL, ADDRESS, EMERGENCY_LINE).
* **T0.9** — CI workflow `.github/workflows/ci.yml`: lint + typecheck + build + Playwright smoke.
* **T0.10** — Vercel: conectar repo, ambientes `production` (main) y `preview` (PRs). Variables de entorno definidas en `.env.example`.
* **T0.11** — Setup Sentry + Vercel Analytics + Speed Insights (sin enviar datos hasta launch).
* **T0.12** — Documentar en `README.md`: setup, scripts, deploy. Y `ARCHITECTURE.md`: decisiones clave.
* **T0.13** — Setup Storybook con tema dark configurado (opcional pero recomendado).

**Entregable:** repo listo, CI pasando, deploy de Vercel "Hello World" con tokens aplicados.

**Definition of Done:**

* ✅ `pnpm build` ok.
* ✅ `pnpm lint` ok.
* ✅ Vercel preview funcional.
* ✅ Tokens visibles en una página de prueba.

---

### 🎨 SPRINT 1 — DESIGN SYSTEM & LAYOUT BASE (Semana 2)

**Objetivo:** todos los primitives reusables listos antes de tocar páginas.

**Tareas:**

* **T1.1** — `components/ui/Button.tsx` con variants (`primary`, `secondary`, `ghost`, `glow`, `emergency`) usando CVA.
* **T1.2** — `components/ui/Input.tsx`, `Textarea.tsx`, `Select.tsx`, `Checkbox.tsx`, `RadioGroup.tsx`. Estilos consistentes con tokens, estados (hover, focus, error, disabled).
* **T1.3** — `components/ui/Card.tsx` con variants (`default`, `elevated`, `glow`, `glass`).
* **T1.4** — `components/shared/GradientText.tsx` para titulares con gradient cian.
* **T1.5** — `components/shared/SectionHeading.tsx` (eyebrow + H2 + subhead, opcional).
* **T1.6** — `components/shared/GlowButton.tsx` (CTA con sombra glow + animación shimmer).
* **T1.7** — `components/layout/Header.tsx`: logo, nav desktop, mobile drawer, sticky con blur on scroll, indicador 24/7.
* **T1.8** — `components/layout/Footer.tsx`: 4 columnas, redes, license info, mascota easter egg.
* **T1.9** — `components/layout/MobileBottomBar.tsx`: Call | Text | Quote, sticky bottom.
* **T1.10** — `components/layout/EmergencyBanner.tsx`: dismissible top banner para 24/7.
* **T1.11** — `app/layout.tsx` global con header, footer, providers, fonts, metadata base.
* **T1.12** — `app/globals.css` con resets + utilidades custom (text-balance, scroll-margin).
* **T1.13** — `loading.tsx` global con skeleton + mascota loader.
* **T1.14** — `not-found.tsx` con mascota 404.
* **T1.15** — `error.tsx` con mascota + retry.
* **T1.16** — Storybook stories para todos los componentes UI (si Storybook está activo).

**Entregable:** Storybook navegable + página `/components-preview` con todos los primitives.

**DoD:** todos los componentes accesibles (axe pass), responsive en 320/768/1280/1920, dark mode nativo.

---

### 🦅 SPRINT 2 — HOME PAGE FASE 1 (Hero + Servicios) (Semana 3)

**Objetivo:** la mitad superior de la home, lista y wow.

**Tareas:**

* **T2.1** — Implementar `components/home/HeroCinematic.tsx`:
  * `<video>` background loop con poster, MP4 + WebM.
  * Overlay gradient.
  * H1 + subhead + CTAs con animación de entrada (Framer Motion stagger).
  * Trust strip animada (números countup con `useInView`).
* **T2.2** — Crear escena 3D React Three Fiber `components/three/HeroParticles.tsx`:
  * `<Canvas>` con partículas (puntos azules) usando `<Points>` y shader simple.
  * Paralaje al mover el mouse (mapeo de coordenadas).
  * Cargado dinámicamente con `next/dynamic({ ssr: false })`.
  * Disable si `prefers-reduced-motion`.
* **T2.3** — `components/home/ServicesGrid.tsx`: 4 cards (Roofing/Siding/Gutters/Emergency).
* **T2.4** — Crear iconos SVG custom para los 4 servicios (`/public/icons/service-*.svg`) con paths animables.
* **T2.5** — Implementar animación stroke-draw on view en cada ícono (Framer Motion `whileInView`).
* **T2.6** — Hover state en cards: lift + glow + animación de ícono completa.
* **T2.7** — Responsive: scroll-snap horizontal en mobile.

**Entregable:** ruta `/` con hero + servicios funcionales, lighthouse mobile ≥ 85.

**DoD:** video reproduce sin layout shift, hero LCP < 2.8 s, animaciones 60fps en MacBook M1, escena 3D < 30% CPU mobile, accesibilidad pasa axe.

---

### 🎬 SPRINT 3 — HOME PAGE FASE 2 + 3D POLISH (Semana 4)

**Objetivo:** completar home + integrar mascota.

**Tareas:**

* **T3.1** — `components/home/ProjectsFeatured.tsx`: grid masonry con 6 proyectos (mock data en sprint, real en sprint 6).
* **T3.2** — Lightbox al click usando `vaul` o `dialog` shadcn.
* **T3.3** — `components/home/TestimonialsCarousel.tsx` con Embla Carousel.
* **T3.4** — `components/home/ReferralTeaser.tsx`:
  * Mascota apuntando, parallax al scroll (Framer `useScroll` + `useTransform`).
  * $200 destacado con gradient.
  * CTA a `/referrals`.
* **T3.5** — `components/home/BlogFeatured.tsx` (mock data hasta sprint 8).
* **T3.6** — CTA final fullwidth con form inline.
* **T3.7** — Implementar `components/mascot/MascotEasterEgg.tsx` en footer (peek + wave on hover).
* **T3.8** — Animaciones de entrada por sección con Framer Motion (`whileInView`, viewport once).
* **T3.9** — Implementar `useReducedMotion` y aplicarlo globalmente.

**Entregable:** Home page 100% funcional, scroll completo wow.

**DoD:** Lighthouse mobile ≥ 90 perf, ≥ 95 a11y/SEO/best practices. Cero CLS.

---

### ⏱️ SPRINT 4 — INTERACTIVE PROCESS TIMELINE (Semana 5)

**Objetivo:** entregar la pieza estrella narrativa.

**Tareas:**

* **T4.1** — Crear/contratar 3 archivos Lottie (`.lottie` o `.json`):
  * `process-contact.lottie` (teléfono + ondas).
  * `process-estimate.lottie` (clipboard + checks).
  * `process-execution.lottie` (casa construyéndose).
  * Encargar a ilustrador o usar LottieFiles marketplace + ajustar colores.
* **T4.2** — Crear `app/(marketing)/process/page.tsx` con hero.
* **T4.3** — `components/process/InteractiveTimeline.tsx`:
  * Tres `TimelineStep` componentes.
  * Detección de scroll con `gsap.registerPlugin(ScrollTrigger)`.
  * SVG `<path>` connector con `stroke-dasharray` animado por progreso de scroll.
  * Cada step revela su Lottie cuando entra a viewport.
* **T4.4** — `components/process/DrawnLine.tsx` con SVG path responsive (vertical mobile, horizontal desktop).
* **T4.5** — `components/lottie/LazyLottie.tsx`: wrapper con IntersectionObserver para cargar Lottie solo cuando entra.
* **T4.6** — Mascota apareciendo al final del timeline con animación entrada lateral + frase.
* **T4.7** — Bloque garantías y certificaciones (logos placeholder, reales en sprint 5).
* **T4.8** — Versión condensada del timeline en home (`components/home/ProcessPreview.tsx`).
* **T4.9** — Adaptar comportamiento si `prefers-reduced-motion`: línea aparece estática, Lotties como imagen estática (frame 0).

**Entregable:** ruta `/process` lista, timeline animada perfectamente.

**DoD:** scroll suave 60fps, línea se dibuja sin saltos, Lotties no bloquean main thread > 50ms, demo aprobada por stakeholders.

---

### 🛠️ SPRINT 5 — SERVICE PAGES (Semana 6)

**Objetivo:** las 4 páginas de servicio listas.

**Tareas:**

* **T5.1** — Estructurar contenido en `src/content/services/` (MDX) con frontmatter (title, slug, hero video, subtypes, faqs).
* **T5.2** — Crear `app/(marketing)/services/page.tsx` (hub) con grid 2x2 + Why Liberty + FAQ + CTA.
* **T5.3** — Crear `app/(marketing)/services/[slug]/page.tsx` dinámica con `generateStaticParams`.
* **T5.4** — Componentes `ServiceHero.tsx`, `ServiceTypeCard.tsx`.
* **T5.5** — Implementar `BeforeAfterSlider.tsx` (libreria `react-compare-slider` o custom).
* **T5.6** — 3D icon en cada service page con `components/three/ServiceIcon3D.tsx` (low-poly building).
* **T5.7** — FAQ acordeón accesible (radix Accordion).
* **T5.8** — CTA contextual al final.
* **T5.9** — Schema.org Service por página + FAQPage.
* **T5.10** — Crear copy real para cada servicio (basado en `info.md`).
* **T5.11** — Sourcing de imágenes y videos por servicio (placeholder en sprint, finales en sprint 9).

**Entregable:** 4 service pages completas + hub.

**DoD:** SEO meta correcta, schema validado en Rich Results Test, todas accesibles.

---

### 🖼️ SPRINT 6 — PROJECTS GALLERY + ABOUT (Semana 7)

**Objetivo:** showcase visual completo + página corporativa.

**Tareas:**

* **T6.1** — Definir modelo de datos `Project` en `src/types/content.ts` (title, slug, service, year, city, description, gallery[], beforeAfter[], testimonial?).
* **T6.2** — Mock data en `src/content/projects/*.mdx` o JSON (15-20 proyectos iniciales con imágenes reales del cliente).
* **T6.3** — `app/(marketing)/projects/page.tsx`:
  * Hero.
  * Filtros (Service, Year, City) con URL params.
  * Grid masonry responsive.
  * Lightbox.
* **T6.4** — `app/(marketing)/projects/[slug]/page.tsx` con galería, antes/después, testimonio, related.
* **T6.5** — `app/(marketing)/about/page.tsx`:
  * Hero con video familia trabajando.
  * Story narrative.
  * Timeline de la empresa.
  * Equipo (placeholder de fotos).
  * Valores.
  * Service area map (Mapbox dark theme con polígono).
  * Certificaciones.
* **T6.6** — Setup Mapbox token en env, tema dark custom matching brand.
* **T6.7** — Schema.org `Place` y `Organization` en about.

**Entregable:** dos páginas completas con datos placeholder de calidad.

**DoD:** filtros funcionan sin recarga, lightbox keyboard-accessible, mapa responsive.

---

### 💸 SPRINT 7 — REFERRALS + FREE ESTIMATE + CONTACT + BACKEND (Semana 8)

**Objetivo:** conversión total + formularios productivos.

**Tareas:**

* **T7.1** — Setup Supabase: tablas `leads`, `referrals`, `estimates`. Schemas + RLS.
* **T7.2** — `src/lib/supabase.ts` con client server-only.
* **T7.3** — Setup Resend: dominio verificado, templates HTML para:
  * Notificación interna nuevo lead.
  * Auto-reply al cliente.
  * Notificación interna nuevo referido.
  * Confirmación al referidor.
* **T7.4** — `src/lib/resend.ts` con helpers tipados.
* **T7.5** — Schemas Zod en `src/lib/schemas.ts`: `ContactSchema`, `ReferralSchema`, `EstimateSchema`.
* **T7.6** — API routes:
  * `app/api/leads/route.ts` POST (Contact form).
  * `app/api/referrals/route.ts` POST.
  * `app/api/estimate/route.ts` POST.
  * Cada uno: validación Zod + Turnstile verify + rate limit + Supabase insert + Resend send.
* **T7.7** — `app/(marketing)/free-estimate/page.tsx` con `EstimateWizard` multi-step.
* **T7.8** — Componentes `EstimateStep1` (service selector visual), `EstimateStep2` (property), `EstimateStep3` (project), `EstimateStep4` (contact).
* **T7.9** — Progress bar + animaciones step transitions con Framer Motion.
* **T7.10** — `app/(marketing)/referrals/page.tsx`:
  * Hero con mascota grande.
  * Cómo funciona.
  * Formulario `ReferralForm.tsx`.
  * FAQ.
  * Wall of fame (mock data).
* **T7.11** — `app/(marketing)/contact/page.tsx`:
  * Mapa.
  * Datos.
  * Formulario corto.
* **T7.12** — Cloudflare Turnstile en todos los formularios.
* **T7.13** — Rate limiting middleware con Vercel KV o Upstash.
* **T7.14** — Honeypot field en cada form.
* **T7.15** — Thank-you pages personalizadas con mascota saludando.
* **T7.16** — Botón flotante WhatsApp (wa.me) con número del cliente.
* **T7.17** — Sticky right-rail "Free Estimate" desktop.

**Entregable:** todas las conversiones cerradas end-to-end.

**DoD:** envíos llegan a inbox del cliente, datos persisten en Supabase, no se puede spammear (rate limit + Turnstile probados), mensajes de error humanos, success states mascota animada.

---

### 📰 SPRINT 8 — BLOG + CMS (Semana 9)

**Objetivo:** contenido editorial vivo y SEO escalable.

**Tareas:**

* **T8.1** — Decidir CMS final: **Sanity.io** recomendado (otra opción: MDX local). Asumimos Sanity.
* **T8.2** — Crear estudio Sanity con schemas `post`, `category`, `author`, `project`, `testimonial`, `faq`.
* **T8.3** — Setup `src/lib/sanity.ts` con client + queries GROQ.
* **T8.4** — `app/(marketing)/blog/page.tsx` con paginación + filtros por categoría.
* **T8.5** — `app/(marketing)/blog/[slug]/page.tsx`:
  * Hero con cover.
  * TOC sticky desktop.
  * Reading progress bar superior.
  * PortableText render con componentes custom (CTA inline, callout, image).
  * Author bio.
  * Related posts.
  * Share buttons.
* **T8.6** — Schema.org `Article` + `BreadcrumbList`.
* **T8.7** — RSS feed `/feed.xml`.
* **T8.8** — Sitemap actualizado con posts.
* **T8.9** — Importar 3 posts iniciales (basados en blog actual del cliente).
* **T8.10** — Webhook Sanity → Vercel `revalidate` endpoint para publicar instant.

**Entregable:** blog 100% funcional, editor del cliente entrenado.

**DoD:** publicar un post desde Sanity y aparece en < 30s. Schema validado.

---

### 🚀 SPRINT 9 — SEO, PERFORMANCE, A11Y, ANIMACIONES PREMIUM (Semana 10)

**Objetivo:** llevar todo al nivel "best in class".

**Tareas:**

* **T9.1** — Auditoría Lighthouse mobile + desktop en cada ruta. Documentar issues.
* **T9.2** — Optimización imágenes: convertir todas a AVIF/WebP, sizing correcto, blur placeholders.
* **T9.3** — Optimización videos: re-encode con Handbrake (H.265 + WebM VP9), reducir bitrate, generar posters.
* **T9.4** — Auditoría JS: análisis con `@next/bundle-analyzer`. Code-splitting agresivo, dynamic imports en componentes pesados.
* **T9.5** — Pre-render selectivo: SSG donde posible, ISR para blog/projects.
* **T9.6** — Implementar todas las metadatas + JSON-LD por página.
* **T9.7** — Verificar schema en Rich Results Test (Google) — todos verdes.
* **T9.8** — Sitemap + robots.txt finales.
* **T9.9** — Auditoría a11y con axe-core + revisión manual con teclado + lector de pantalla.
* **T9.10** — Fix focus traps, ARIA labels faltantes, contrastes.
* **T9.11** — Pulir animaciones: easings consistentes (`expo.out`, `power3.inOut`), durations balanceadas.
* **T9.12** — Page transitions con `app/template.tsx` (fade + slide subtle).
* **T9.13** — Refinar mascota: revisar todas sus apariciones, tamaños, momentos.
* **T9.14** — Microinteracciones extra: cursores custom en ciertas zonas, magnetic buttons en CTAs principales.
* **T9.15** — Verificar `prefers-reduced-motion` en TODAS las animaciones.

**Entregable:** Lighthouse 95+ en todas las rutas. axe sin errores críticos.

**DoD:** stakeholder approval del polish. Reporte de auditoría Lighthouse + axe adjunto en PR.

---

### 🧪 SPRINT 10 — QA, TESTING, CONTENIDO REAL & DEPLOY (Semana 11)

**Objetivo:** lanzar con confianza.

**Tareas:**

* **T10.1** — Reemplazar TODO el placeholder copy/imágenes/videos por activos finales (cliente entrega, equipo cura).
* **T10.2** — Sesión de fotografía/video con cliente (recomendado): hero shot, equipo, proyectos recientes.
* **T10.3** — Sourcing premium stock (Stocksy/Envato) para huecos pendientes.
* **T10.4** — E2E tests Playwright:
  * Home: hero carga, CTAs funcionan, formulario inline submite.
  * `/free-estimate`: wizard completo end-to-end.
  * `/referrals`: form submit y success state.
  * `/contact`: form submit.
  * Navegación mobile drawer.
  * Emergency banner dismissible.
* **T10.5** — Unit tests Vitest para utils críticos (validators, formatters).
* **T10.6** — Visual regression con Playwright screenshots por ruta.
* **T10.7** — Smoke tests cross-browser: Chrome, Firefox, Safari (desktop + iOS), Edge.
* **T10.8** — Cross-device: iPhone SE (320px), iPhone 14, iPad, MacBook 13", desktop 1920px.
* **T10.9** — Verificar emails llegan correctamente (cliente confirma).
* **T10.10** — Configurar dominio en Vercel + redirects 301 desde URLs antiguas a las nuevas.
* **T10.11** — Setup analytics finales: GA4/Plausible, Microsoft Clarity, Vercel Analytics, Sentry.
* **T10.12** — Configurar Google Search Console + envío de sitemap.
* **T10.13** — Configurar Google Business Profile (ya existe; vincular).
* **T10.14** — Documento de handover: cómo publicar blog, cómo modificar contenido CMS, dashboards a revisar.
* **T10.15** — Training session con cliente (1h grabada).
* **T10.16** — Preview a clientes/amigos para feedback final (smoke test humano).
* **T10.17** — Deploy a producción.
* **T10.18** — Post-launch: monitor primeras 48h con Sentry + Vercel logs + Clarity.

**Entregable:** sitio en producción, cliente entrenado, métricas instrumentadas.

**DoD:** Lighthouse 95+, todos los formularios productivos, redirects 301 funcionando, cliente satisfecho.

---

## 12. DEFINITION OF DONE GLOBAL

Una tarea/feature se considera **DONE** solo si cumple TODOS:

1. ✅ Código revisado por al menos 1 persona (PR aprobado).
2. ✅ Tests unitarios/integración relevantes escritos y pasando.
3. ✅ Pasa lint + typecheck sin warnings.
4. ✅ Funciona en mobile (320px+), tablet (768px), desktop (1280px+).
5. ✅ Pasa axe sin errores críticos.
6. ✅ Lighthouse perf ≥ 90 mobile en la ruta afectada.
7. ✅ Respeta `prefers-reduced-motion`.
8. ✅ Documentación inline si es componente público.
9. ✅ Storybook story (si aplica).
10. ✅ Demo aprobada por PM.

---

## 13. MÉTRICAS DE ÉXITO POST-LAUNCH

### 13.1 Dashboards a configurar

* **Vercel Analytics** : vitals reales por ruta.
* **GA4 / Plausible** : tráfico, fuentes, journeys.
* **Microsoft Clarity** : heatmaps, scroll depth, rage clicks.
* **Sentry** : errores en producción.
* **Supabase** : leads y referrals diarios/semanales.

### 13.2 KPIs a vigilar semanalmente

| KPI                            | Fuente                                 | Target inicial  |
| ------------------------------ | -------------------------------------- | --------------- |
| Visitas únicas                | Plausible/GA4                          | +20% MoM        |
| Conversión a Free Estimate    | Form submits / sessions                | ≥ 6.5%         |
| Conversión a Referral         | Form submits / sessions referrals page | ≥ 12%          |
| Bounce rate home               | Analytics                              | ≤ 38%          |
| Time on page proceso           | Analytics                              | ≥ 90s          |
| Llamadas desde web             | Tracking number                        | ≥ 25/mes       |
| Posición SERP "roofing elgin" | Ahrefs/SE Ranking                      | Top 3 mes 6     |
| Core Web Vitals (LCP/INP/CLS)  | Vercel Speed Insights                  | Green ≥ 90%    |
| Errores Sentry                 | Sentry                                 | < 0.5% sessions |

### 13.3 Reviews quincenales

* Análisis de heatmaps Clarity → ajustes de copy/CTAs.
* Análisis de form abandons → simplificación.
* Top blog posts → identificar topics ganadores.
* Reviews entrantes → integración a página `/about` y home.

---

## 14. RIESGOS Y MITIGACIONES

| Riesgo                                | Probabilidad | Impacto | Mitigación                                                               |
| ------------------------------------- | ------------ | ------- | ------------------------------------------------------------------------- |
| Mascota se ve "kitsch" si se usa mal  | Media        | Alto    | Reglas estrictas §5.6 + revisión por sprint                             |
| Performance pobre por 3D + videos     | Media        | Alto    | Code-splitting + lazy + reduced-motion + perf budgets                     |
| Cliente no entrega contenido a tiempo | Alta         | Alto    | Stock premium + IA generativa como backup; copy interno                   |
| Spam en formularios                   | Alta         | Medio   | Turnstile + honeypot + rate limit + validación Zod                       |
| Animaciones GSAP licencia Premium     | Baja         | Medio   | Usar plugins gratuitos (ScrollTrigger es free); evitar SplitText/MorphSVG |
| Sanity costos escalan                 | Baja         | Bajo    | Plan free hasta 3 users / 10k docs es suficiente; alternativa MDX         |
| Browser compatibility (Safari quirks) | Media        | Medio   | Testing temprano (sprint 3 ya), polyfills si necesario                    |
| SEO no indexa rápido                 | Baja         | Medio   | Sitemap + Search Console + internal linking + backlinks desde GBP         |

---

## 15. ANEXOS

### 15.1 Copy base (inglés) para hero principal

```
EYEBROW: Family-Owned · Licensed & Insured · 8+ Years
H1:      Your Trusted Roofing & Siding Experts.
SUBHEAD: Premium craftsmanship. Honest estimates.
         Real protection for the home you love — backed by guarantees you can hold us to.
CTA1:    Get My Free Estimate
CTA2:    Call (773) 739-4196
TRUST:   100% Licensed & Insured  ·  8+ Years Experience  ·  100% Satisfaction Guarantee  ·  24/7 Emergency Response
```

### 15.2 Brand voice — do's & don'ts

✅ "Your home deserves better than 'good enough'."
✅ "We tarp the leak today. We fix the roof tomorrow. We back it for years."
✅ "Eight years. Hundreds of homes. Zero shortcuts."

❌ "We are the best contractor in the area."
❌ "Synergistic exterior solutions."
❌ Cualquier cosa que suene a plantilla de SaaS B2B.

### 15.3 Variables de entorno requeridas

```bash
# Public
NEXT_PUBLIC_SITE_URL=https://libertyhomeconstructioninc.com
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=

# Server only
RESEND_API_KEY=
RESEND_FROM_EMAIL=hello@libertyhomeconstructioninc.com
INTERNAL_NOTIFICATION_EMAIL=libertyhome2400@gmail.com

SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

SANITY_PROJECT_ID=
SANITY_DATASET=production
SANITY_API_TOKEN=

TURNSTILE_SECRET_KEY=

UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

SENTRY_DSN=
SENTRY_AUTH_TOKEN=
```

### 15.4 Prompts sugeridos para generar variantes de la mascota (si se usa IA)

> **Estilo base a mantener:** "Cartoon mascot illustration, bald eagle wearing blue denim overalls, white t-shirt, brown work boots, brown leather tool belt, bold black outline, vibrant colors, Liberty Home Construction logo on chest pocket, professional construction worker character, full body, white background isolated, sticker style, high detail."

Variantes:

1. **Pulgar arriba (success):** "...holding a thumbs up gesture, smiling confidently..."
2. **Apuntando (CTA):** "...pointing forward with right index finger, encouraging gesture..."
3. **Saludando (welcome):** "...waving with right wing, friendly welcoming pose..."
4. **Con planos (process step):** "...holding architectural blueprints in left wing, pencil on right ear, blue safety helmet..."
5. **404 confundido:** "...with confused expression, scratching head, hard hat slightly tilted..."
6. **Carga (loading):** "...running pose with hammer raised, motion lines suggesting movement..."

### 15.5 Checklist de assets a obtener antes de Sprint 5

* [ ] Logo en SVG vector (preferible al PNG actual).
* [ ] Mascota en SVG/PSD (capas separadas).
* [ ] 6 variantes de mascota.
* [ ] 3 archivos Lottie para proceso.
* [ ] 1 Lottie de mascota loader.
* [ ] Hero video residencial (15s).
* [ ] 4 videos cortos de servicios (5-8s c/u).
* [ ] 20+ fotos reales de proyectos del cliente.
* [ ] Fotos del equipo (5-8 personas).
* [ ] Logos de proveedores certificados (GAF, etc.).
* [ ] License numbers oficiales Illinois.
* [ ] Texto del seguro (carrier + policy info publicable).
* [ ] Lista de testimonios reales con permiso de publicación.

---

## RESUMEN EJECUTIVO FINAL

**11 sprints. 11 semanas. Un sitio que vende.**

Este PRD entrega un plan **ejecutable por agentes IA o equipo humano** sin ambigüedades. Cada sprint tiene tareas atómicas con rutas de archivo, dependencias y criterios de aceptación. El stack es moderno, el diseño está pensado al detalle, y los pilares de marca (familia, premium, industrial) están traducidos a decisiones concretas de UX/UI.

La mascota se integra como diferenciador estratégico sin saturar. La timeline de proceso es la pieza narrativa estrella. El programa de referidos tiene su lugar protagónico. La performance no se negocia: 95+ Lighthouse o no se lanza.

**Próximos pasos inmediatos:**

1. Aprobación del PRD por el cliente.
2. Kick-off Sprint 0 (configuración técnica).
3. Sesión de assets con cliente (fotos, videos, mascota).
4. Cotización ilustrador para mascota multi-pose si es necesaria.
5. Provisión de cuentas: Vercel, Sanity, Resend, Supabase, Mapbox, Cloudflare, Sentry.

---

**Fin del documento — v1.0**
