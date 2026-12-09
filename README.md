<div align="center">

<a href="https://mariohernandezdev.github.io/fachi/"><img src="docs/banner.jpg" alt="reforzan2: webs, programas, automatización y datos para negocios de Granada" width="100%"></a>

<br>

**Webs, programas, automatización y datos para negocios de Granada.**<br>
Hecho a mano, por gente de aquí.

<br>

[![Ver la web](https://img.shields.io/badge/Ver_la_web-01798a?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mariohernandezdev.github.io/fachi/)
[![Demo NFC](https://img.shields.io/badge/Demo_tarjeta_NFC-ffd21f?style=for-the-badge)](https://mariohernandezdev.github.io/fachi/pepe/)

![HTML5](https://img.shields.io/badge/HTML5-111?style=flat-square&logo=html5&logoColor=E34F26)
![CSS3](https://img.shields.io/badge/CSS3-111?style=flat-square&logo=css&logoColor=1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-111?style=flat-square&logo=javascript&logoColor=F7DF1E)
![GSAP](https://img.shields.io/badge/GSAP_3-111?style=flat-square&logo=greensock&logoColor=88CE02)
![PWA](https://img.shields.io/badge/PWA-111?style=flat-square&logo=pwa&logoColor=5A0FC8)
![Sin frameworks](https://img.shields.io/badge/sin_frameworks-111?style=flat-square)
![Sin build](https://img.shields.io/badge/sin_build-111?style=flat-square)

</div>

---

## Qué es esto

La web de **reforzan2**, dos amigos que recorren Granada a pie ofreciendo a los negocios de barrio lo que normalmente solo tienen las empresas grandes:

| Servicio | Para quién |
|---|---|
| **Webs**, de una página o completas, listas para salir en Google | Cualquier negocio sin web, o con una que da pena |
| **Inventario en tu PC o tablet**: entradas, salidas y avisos de stock, sin internet | Tiendas, ferreterías, bares y almacenes |
| **Automatización**: albaranes, presupuestos, el Excel de siempre, los pedidos por WhatsApp | Negocios que se pasan la tarde entre papeles |
| **Datos**: qué vas a vender, cuánto pedir y dónde se escapa el dinero | Quien ya vende y quiere decidir mejor |
| **Tarjetas NFC**: se acercan al móvil y abren tu web, tu WhatsApp o tus reseñas | El complemento de la web para el boca a boca |

Todo empieza con una charla gratis en el local.

---

## Pensada primero para el móvil

Los clientes de un negocio de barrio la abren desde el móvil, así que se diseñó a 360 px y después se amplió.

<div align="center">
<img src="docs/movil.jpg" alt="Cuatro pantallas de la web en móvil: portada, servicios, demo NFC y contacto" width="100%">
</div>

<table>
<tr>
<td width="38%" align="center">
<img src="docs/hero-movil.gif" alt="Animación de entrada de la portada en móvil" width="100%">
</td>
<td>

### La entrada

Al abrir la web, la tarjeta de reforzan2 llega de espaldas (con su QR), se da la vuelta en 3D y se queda flotando sobre la foto. Después entran el título y el botón.

- Tarjeta en **CSS 3D de verdad**: dos caras, canto con grosor y brillo que barre la superficie.
- Tamaño con **container queries** (`cqw` / `cqh`), así encaja en cualquier pantalla sin saltos.
- Alto con `100svh`, para que la barra del navegador no haga el «zoom raro» en Android.
- El balanceo se **pausa solo** cuando la portada sale de la pantalla (`IntersectionObserver`), y no gasta batería.
- En PC la tarjeta sigue al ratón con `gsap.quickTo`.

</td>
</tr>
</table>

---

## En el ordenador

<img src="docs/pc-hero.jpg" alt="Portada en el ordenador" width="100%">

<table>
<tr>
<td width="50%"><img src="docs/pc-servicios.jpg" alt="Sección Lo que hacemos"></td>
<td width="50%"><img src="docs/pc-datos.jpg" alt="Sección Del papel a la predicción, con la tablet de Ferretería Luis"></td>
</tr>
<tr>
<td align="center"><b>Lo que hacemos</b><br><sub>Las tarjetas se estiran al entrar con el scroll</sub></td>
<td align="center"><b>Del papel a la predicción</b><br><sub>Inventario de ejemplo con números que cuentan y gráfica que se dibuja</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/pc-demo.jpg" alt="Demo de la tarjeta NFC abriendo una web en un móvil"></td>
<td width="50%"><img src="docs/pc-proceso.jpg" alt="Cómo trabajamos: Hablamos, Diseñamos, Montamos, Seguimos"></td>
</tr>
<tr>
<td align="center"><b>La tarjeta NFC en acción</b><br><sub>Sección fijada: la tarjeta se acerca, el móvil vibra y se abre la web</sub></td>
<td align="center"><b>Cómo trabajamos</b><br><sub>Scroll horizontal en cuatro pasos</sub></td>
</tr>
</table>

<img src="docs/pc-faq.jpg" alt="Preguntas frecuentes" width="100%">

---

## Demo: Electricidad Pepe

<a href="https://mariohernandezdev.github.io/fachi/pepe/"><img src="docs/pepe.jpg" alt="Demo de página de negocio: Electricidad Pepe" width="100%"></a>

Un negocio inventado para enseñar en mano lo que abre una tarjeta NFC. Es una página aparte en [`pepe/`](pepe/), sin dependencias:

- **Botón gigante de llamar** y accesos a WhatsApp, guardar contacto y cómo llegar.
- **«Abierto ahora · hasta las 20:00»** calculado en hora de Madrid según el horario real del negocio.
- Trabajos recientes, reseñas, zona de trabajo y horario con el día de hoy marcado.
- Botón de llamar fijo abajo en cuanto el de arriba sale de la pantalla.
- En modo demo, los botones enseñan un aviso en vez de llamar a nadie.
- Fotos de Unsplash en WebP: unos 165 KB entre todas.

---

## Por dentro

```
fachi/
├── index.html              La página: HTML semántico + JSON-LD
├── assets/
│   ├── css/main.css        Todos los estilos, mobile-first
│   ├── js/main.js          Animaciones con GSAP + ScrollTrigger
│   ├── js/gsap.min.js      GSAP 3.13 servido desde aquí (sin CDN)
│   ├── fonts/              Aenigma LDR + Familjen Grotesk
│   └── img/                Iconos de la app, og.png y foto de portada en WebP
├── pepe/                   Demo de página de negocio para tarjeta NFC
├── manifest.webmanifest    App instalable
├── sw.js                   Funciona sin conexión
├── sitemap.xml · robots.txt · llms.txt
└── docs/                   Imágenes de este README
```

### Ligera de verdad

| Archivo | Peso |
|---|---|
| `index.html` | 30 KB |
| `main.css` | 27 KB |
| `main.js` | 18 KB |
| GSAP + ScrollTrigger | 116 KB |

Sin React, sin Tailwind, sin `node_modules`, sin paso de build. Se sube tal cual y funciona.

### Animaciones

- **GSAP 3 + ScrollTrigger** con `gsap.matchMedia()`: en móvil, animaciones más cortas; en PC, parallax y seguimiento del ratón.
- **Secciones fijadas** (*pin*) para la demo NFC y el proceso, creadas en orden para que los disparadores de debajo calculen bien su posición.
- Títulos partidos en letras que suben con máscara.
- Todo respeta `prefers-reduced-motion`.

### App instalable (PWA)

- Se instala en el móvil con el logo, a pantalla completa y con color de marca.
- **Service worker** con dos estrategias:
  - HTML, CSS y JS: primero la red (sin caché del navegador) y, sin cobertura, lo guardado.
  - Fuentes e imágenes: primero la caché.
- La demo de Pepe también funciona sin conexión, para enseñarla en un local sin cobertura.

### SEO local y búsqueda con IA

- Datos estructurados **JSON-LD** (`ProfessionalService` con zona de servicio en Granada, catálogo de servicios, `WebSite` y `FAQPage`).
- Meta `geo.region` / `geo.placename`, Open Graph y Twitter Card con imagen propia de 1200×630.
- `sitemap.xml` y `robots.txt` para Google Search Console.
- **`llms.txt`**: resumen en texto plano para que los asistentes con IA entiendan qué hacemos y dónde.
- Un `h1` real para lectores de pantalla y buscadores, aunque el título visible sea animado.

### Diseño

- Paleta corta: **verde azulado `#01798a`**, negro y blanco roto.
- **Aenigma LDR** para titulares y **Familjen Grotesk** para el texto.
- Iconos en SVG dibujados a mano. Nada de plantillas.

---

## Verla en local

```bash
python3 -m http.server 5173
```

Abre <http://localhost:5173>. Hace falta un servidor: con doble clic en `index.html` los scripts no cargan.

> **Al cambiar la web:** sube `VERSION` en `sw.js` y el `?v=` de `main.css` y `main.js` en `index.html`. Así los móviles que ya la tienen guardada cargan la versión nueva.

---

## Licencias

- Código y contenido: © reforzan2. Todos los derechos reservados.
- Aenigma LDR: © Luigi Della Rosa (ver [`assets/fonts/aenigma-ldr-LICENCIA.txt`](assets/fonts/aenigma-ldr-LICENCIA.txt)).
- Familjen Grotesk: SIL Open Font License.
- GSAP: licencia estándar de GreenSock.
- Fotos de la demo de Pepe: [Unsplash](https://unsplash.com/license).

<div align="center">
<br>
<sub>Hecho a mano en Granada · 2026</sub>
</div>
