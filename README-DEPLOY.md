# GIN Real Estate · Source Kit v1.0 — Deploy-Ready
### Ecosistema web de ultra-conversión · Powered by Xplorers Startups

Sitio estático, sin dependencias de build. Se sube tal cual a cualquier hosting estático.

---

## 1. Qué incluye
**16 páginas:** index · diagnostico · agentix-ia · produccion-audiovisual · experiencias-tecnologia · showroom-vr · inteligencia · membresias · casos · como-funciona · demo · about · aviso-de-privacidad · cookies · terminos · 404.

**Sistema compartido:** `assets/gre.css` (diseño), `assets/gre.js` (comportamiento + formularios), `assets/gre-wa.js` (WhatsApp).

**Marca:** `assets/logo-mark.png` (blanco), `assets/logo-mark-color.png`, favicons (16/32/48 + apple-touch 180 + maskable 192/512), `assets/og-default.jpg`.

**Infraestructura:** `manifest.webmanifest`, `sw.js` (offline), `sitemap.xml`, `robots.txt` (permisos para crawlers de IA), `llms.txt` + `llms-full.txt`, `_headers` + `netlify.toml` + `.htaccess` (seguridad + URLs limpias), `.well-known/security.txt`.

---

## 2. Datos confirmados (ya en el sitio)
- Dominio: ginrealestate.mx
- WhatsApp: +52 55 7509 1151 (`5215575091151`)
- Correo: proyecta@ginrealestate.com
- Domicilio: Calle 18, Fracc. Monterreal, Mérida, Yucatán, C.P. 97133
- Tipografías: Rubik + Fira Sans · Colores: #0064B1 / #00A5DF / #e3e0e5

---

## 3. Deploy en 1 paso
- Netlify / Cloudflare Pages / Vercel: sube el contenido de la carpeta o conéctalo a un repo. `_headers`/`netlify.toml` aplican seguridad y URLs limpias.
- Apache / cPanel: sube todo a `public_html`. El `.htaccess` fuerza HTTPS, URLs limpias y headers.
- Deja `manifest.webmanifest`, `sw.js`, `sitemap.xml` y `robots.txt` en la RAÍZ del dominio.

---

## 4. Para quedar 100% en vivo — pendientes de tu dato

### 4.1 Webhook GoHighLevel (captura de leads)
Reemplaza TODAS las apariciones de `PEGA_AQUI_TU_WEBHOOK_GHL` por la URL de tu Inbound Webhook:
- `assets/gre.js` (formularios de páginas nuevas, incluida la Demo)
- `index.html`, `diagnostico.html`, `agentix-ia.html`, `membresias.html`
Cada form envía un `source` distinto + UTM + consentimiento.

### 4.2 Analítica (GA4 + Meta Pixel)
- Reemplaza `G-XXXXXXX` por tu ID de GA4 (en `assets/gre.js` y los 6 originales).
- Agrega los snippets de GA4 (`gtag.js`) y Meta Pixel en el `<head>`. El Consent Mode v2 ya está cableado.
- Eventos listos: cta_click, lead_submit, assessment_completed, radar_subscribe, schedule_request, whatsapp_click, video_play, consent_accept.

### 4.3 VSL (video)
Reemplaza `[VALIDAR-YOUTUBE-ID]` por el ID de YouTube en `agentix-ia.html` y `produccion-audiovisual.html`.

### 4.4 Casos / prueba social
`casos.html` tiene datos `[VALIDAR]` (proyectos, métricas, cita de Gigi). No publicar hasta validar permisos y cifras.

### 4.5 Legal
- Aviso de Privacidad: texto oficial integrado (C.P. 97133, RGPD, ARCO 20 días).
- Términos y Cookies: redactados a la medida; revísalos con tu asesor legal antes de publicar.

### 4.6 WhatsApp (ya funcionando)
Al tocar un botón de WhatsApp se precarga el mensaje + la URL donde navega el usuario. Para cambiar el número, edita `NUM` en `assets/gre-wa.js`.

---

## 5. Notas técnicas
- URLs: enlaces internos en `.html` (portabilidad). Canonical en URL limpia; Netlify/Apache sirven ambas.
- PWA: instalable; `sw.js` cachea el core con fallback offline. Para forzar actualización, sube `gre-v1` -> `gre-v2` en `sw.js`.
- OG: todas usan `assets/og-default.jpg`. Opcional: OG por página.
- Seguridad: CSP/HSTS/X-Frame/Referrer/Permissions ya configurados. Si agregas dominios externos, súmalos a `connect-src`/`frame-src` en `_headers` y `.htaccess`.

---

## 6. ScoreCard
Global 80/100 (SÓLIDO). Las palancas a ~95 son los datos de la sección 4, no construcción. Ver `GRE_ScoreCard.html`.

---
Source Kit v1.0 · GIN Real Estate · Mérida, Yucatán · Powered by Xplorers Startups · Ed Zam
