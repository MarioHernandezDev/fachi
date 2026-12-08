# reforzan2

Web de reforzan2: webs, programas de inventario, automatización y consultoría de datos para negocios de Granada.

Web estática, sin frameworks ni proceso de build:

- `index.html`: la página, pensada primero para móvil.
- `assets/css/main.css` y `assets/js/main.js`: estilos y animaciones con [GSAP](https://gsap.com/) + ScrollTrigger (incluidos en `assets/js`).
- `manifest.webmanifest` y `sw.js`: app instalable (PWA) que funciona sin conexión. Al cambiar la web, sube `VERSION` en `sw.js`.
- `sitemap.xml`, `robots.txt` y `llms.txt`: para buscadores.

## Verla en local

```bash
python3 -m http.server 5173
```

Abre http://localhost:5173. Abriendo `index.html` con doble clic los scripts no cargan.

## Licencias

- Código y contenido: © reforzan2. Todos los derechos reservados.
- Aenigma LDR: © Luigi Della Rosa (ver `assets/fonts/aenigma-ldr-LICENCIA.txt`).
- Familjen Grotesk: SIL Open Font License.
- GSAP: licencia estándar de GreenSock.
