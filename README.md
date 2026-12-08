# fachi

Landing estática para enseñar a negocios pequeños lo que ofrecemos: webs sencillas, tarjetas NFC, SEO local y programas a medida.

- `index.html`: landing para clientes, con animaciones GSAP y pensada primero para móvil.
- `vendedor.html`: guía interna para el equipo de ventas (guion, objeciones y reglas). No enlazarla desde la web pública.
- `assets/`: CSS, JS (GSAP + ScrollTrigger en local) y fuentes autoalojadas (Anybody y Familjen Grotesk).

## Verla en local

```bash
python3 -m http.server 5173
```

Abrir http://localhost:5173. Abriendo `index.html` con doble clic los scripts no cargan.

## Pendiente

- Poner el número real en los botones de WhatsApp y Llamar (buscar `TODO` en `index.html`).
