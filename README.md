# reforzan2

Landing estática para enseñar a negocios pequeños lo que ofrecemos: webs sencillas, tarjetas NFC, SEO local y programas a medida.

- `index.html`: landing para clientes, con animaciones GSAP y pensada primero para móvil.
- `vendedor.html`: guía interna para el equipo de ventas (guion, objeciones y reglas). No enlazarla desde la web pública.
- `assets/`: CSS, JS (GSAP + ScrollTrigger en local), fuentes autoalojadas (Aenigma LDR y Familjen Grotesk) e iconos del logo.

**Aviso de licencia:** Aenigma LDR es "free for personal use" y prohíbe alterarla. Antes de publicar la web hay que conseguir licencia comercial del autor (ver `assets/fonts/aenigma-ldr-LICENCIA.txt`).

## Verla en local

```bash
python3 -m http.server 5173
```

Abrir http://localhost:5173. Abriendo `index.html` con doble clic los scripts no cargan.

## Pendiente

- Poner el número real en los botones de WhatsApp y Llamar (buscar `TODO` en `index.html`).
