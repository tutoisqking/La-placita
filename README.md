# La Placita · Plaza Gastronómica (Chihuahua)

Sitio web oficial desarrollado en HTML5, CSS3 y JavaScript modular sin dependencias externas.

## Estructura del proyecto

- `index.html`: Documento principal con HTML semántico, metadatos SEO locales y Schema.org (`Restaurant`).
- `css/styles.css`: Sistema de diseño con variables CSS (`#F7F5F0`, `#18181B`, `#C85A32`, `#3F5E4D`), enfoque *mobile-first*, animaciones suaves y accesibilidad.
- `js/menu-data.js`: Datos verificados del negocio y catálogo completo del menú.
- `js/app.js`: Filtros del menú, buscador, armador de pedidos por WhatsApp, indicador de horario en vivo, *scrollytelling* y galería con *lightbox*.
- `assets/favicon.svg` y `assets/images/`: Logotipo vectorial y fotografías optimizadas.

## Cómo ejecutarlo en tu computadora

Debido a que `js/app.js` usa módulos ES (`type="module"`), debes abrirlo mediante un servidor local (no haciendo doble clic directo en `index.html`):

```bash
# Opción 1: con Python 3
python3 -m http.server 8080

# Opción 2: con Node.js
npx serve .
```

Después abre `http://localhost:8080` en tu navegador.

## Cómo publicarlo en internet (gratis)

1. **Netlify Drop (más rápido):** Entra a [app.netlify.com/drop](https://app.netlify.com/drop) y arrastra la carpeta completa `la-placita-web/`.
2. **Vercel / Cloudflare Pages / GitHub Pages:** Sube esta carpeta a un repositorio en GitHub y conéctalo con cualquiera de estos servicios; no requiere paso de compilación (*build*).
3. **Hosting tradicional (cPanel):** Sube todo el contenido de la carpeta dentro de `public_html/`.
