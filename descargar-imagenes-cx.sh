#!/bin/bash
# ─────────────────────────────────────────────────────────────────────
#  GRE · CX Real Estate™ — Descarga + Optimización WebP de imágenes
#  Descarga las 7 imágenes desde Higgsfield y las convierte a WebP (q82),
#  el formato que Google premia en PageSpeed / Core Web Vitals.
#
#  Ejecutar desde la RAÍZ del sitio:   bash descargar-imagenes-cx.sh
#
#  Requiere cwebp (recomendado) o ImageMagick. Instalar:
#    Ubuntu/Debian:  sudo apt-get install -y webp
#    macOS:          brew install webp
# ─────────────────────────────────────────────────────────────────────
set -e
mkdir -p assets/img && cd assets/img
B="https://d8j0ntlcm91z4.cloudfront.net/user_334FLLocDSeJJbm2NOQ9PFXZZcA"

# Fuente PNG (Higgsfield)                                          → nombre SEO destino
SRC=(
"hf_20260612_022442_4032ec84-921c-455a-9acc-7a15aa4caee2.png:cx-re-team-main"
"hf_20260612_022447_29836a55-9099-48c6-b42b-be8f80fa1724.png:cx-re-team-office"
"hf_20260612_022452_19f18692-3292-4998-90fa-569c7e18b984.png:cx-re-agentix"
"hf_20260612_022458_d1f82097-8cc5-4130-9933-ae8365b0be8d.png:cx-re-whatsapp"
"hf_20260612_022502_7c828fc7-c37c-491e-a18f-fa8be66bdb62.png:cx-re-callcenter"
"hf_20260612_022511_ab84ae70-60fc-4470-bbd6-717a16b6f24a.png:cx-re-dashboard"
"hf_20260612_022515_f1a63682-84d7-479a-9ffe-c90fa6c2ad3f.png:cx-re-property"
)

to_webp(){  # $1=png temporal  $2=nombre destino (sin extensión)
  if   command -v cwebp   >/dev/null 2>&1; then cwebp -q 82 -quiet "$1" -o "$2.webp"
  elif command -v magick  >/dev/null 2>&1; then magick "$1" -quality 82 "$2.webp"
  elif command -v convert >/dev/null 2>&1; then convert "$1" -quality 82 "$2.webp"
  else echo "  ⚠ Sin cwebp/ImageMagick — guardo PNG renombrado (instala webp y reejecuta)"; cp "$1" "$2.webp"; fi
  rm -f "$1"
}

echo "Descargando y optimizando 7 imágenes a WebP (q82)…"
for pair in "${SRC[@]}"; do
  src="${pair%%:*}"; name="${pair##*:}"
  echo "  ↓ $name"
  curl -fL --silent -o "_tmp.png" "$B/$src"
  to_webp "_tmp.png" "$name"
done
echo "✓ Listo: 7 imágenes WebP optimizadas en assets/img/ — formato ideal para Google."
