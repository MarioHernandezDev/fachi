# Antes de publicar reforzan2

## Imprescindible (bloquea la publicación)

1. **Dominio.** La web da por hecho `https://reforzan2.es/`. Si el dominio es otro, cambiarlo en:
   `index.html` (canonical, og:url, og:image y el JSON-LD), `sitemap.xml`, `robots.txt` y `llms.txt`.
   Buscar `reforzan2.es` en todo el proyecto.
2. **Teléfono y WhatsApp reales.** Los botones de la sección final apuntan a `#`. Buscar `TODO` en `index.html`:
   - WhatsApp: `https://wa.me/34XXXXXXXXX`
   - Llamar: `tel:+34XXXXXXXXX`
   Cuando estén, añadir `"telephone"` al JSON-LD.
3. **Licencia de la fuente Aenigma LDR.** Es gratis solo para uso personal. Para una web comercial hay que comprar la licencia al autor (ver `assets/fonts/aenigma-ldr-LICENCIA.txt`) o cambiar de fuente.
4. **Aviso legal (LSSI).** En España, una web que promociona una actividad económica tiene que mostrar quién está detrás:
   nombre o razón social, NIF, domicilio, email de contacto y, si existe, datos de registro.
   Hace falta una página `aviso-legal.html` enlazada desde el pie.
5. **Política de privacidad (RGPD).** La web no tiene formularios, pero recogeréis datos de clientes por WhatsApp y teléfono.
   Hay que poner una política sencilla: quién trata los datos, para qué, cuánto tiempo y cómo ejercer los derechos.
   Puede ir en la misma página que el aviso legal.
6. **No publicar archivos internos.**
   - `vendedor.html` es la guía de ventas. Ya lleva `noindex`, pero cualquiera con el enlace podría verla. Mejor sacarla de la carpeta que se sube al hosting.
   - Tampoco subir `.claude/`, `README.md` ni este archivo.

## No hace falta (de momento)

- **Banner de cookies.** La web no usa cookies, analítica ni fuentes de Google; las fuentes van en el propio servidor. La caché offline de la app es técnica y está exenta. Si algún día se añade Google Analytics, Meta Pixel o un mapa de Google incrustado, entonces sí hará falta el banner.
- **Condiciones de venta.** No se vende nada online desde la web.

## Hosting

- Necesita HTTPS, porque la app instalable y el service worker solo funcionan con HTTPS.
- Opciones que sirven con un repositorio privado: Cloudflare Pages o Netlify, con despliegue automático al hacer push.
- GitHub Pages con repositorio privado requiere un plan de pago.

## SEO y Google, al publicar

1. **Google Search Console.**
   - Verificar el dominio. Lo más cómodo es el registro DNS que da Google.
   - Enviar `https://reforzan2.es/sitemap.xml`.
   - Pedir la indexación de la portada.
2. **Perfil de Empresa en Google (Google Maps).** Es lo que más pesa para salir en búsquedas de Granada.
   - Crear el perfil como *empresa de servicios en una zona*, sin mostrar la dirección.
   - Zona: Granada y el área metropolitana.
   - Categoría: *Diseñador de sitios web* o *Consultor informático*.
   - Poner el enlace a la web y pedir reseñas a los primeros clientes.
3. **Validar los datos estructurados** con la [prueba de resultados enriquecidos](https://search.google.com/test/rich-results) y el [validador de schema.org](https://validator.schema.org/).
4. **Probar cómo se comparte** pegando el enlace en WhatsApp: tiene que salir la imagen `og.png`.
5. **Medir con PageSpeed Insights** sobre la URL publicada.

Ya está hecho en el código:
- Título, descripción y H1 con «Granada».
- Datos estructurados: ProfessionalService con zona de servicio, catálogo de servicios sin precios y FAQPage.
- Sección de preguntas frecuentes visible.
- Open Graph con imagen 1200×630.
- `sitemap.xml`, `robots.txt` y `llms.txt` para buscadores con IA.
- Etiquetas geo.

## App instalable (para enseñarla a clientes)

- **Android (Chrome):** abrir la web, menú ⋮, *Añadir a pantalla de inicio* o *Instalar aplicación*.
- **iPhone (Safari):** botón Compartir, *Añadir a pantalla de inicio*.

Se abre a pantalla completa con el logo y funciona sin cobertura después de abrirla una vez con internet.

**Al cambiar la web:** subir `VERSION` en `sw.js` (por ejemplo `r2-v2`) para que los móviles con la app descarguen la versión nueva.

## Más adelante

- Actualizar `vendedor.html` con la lista de servicios nueva. Ahora tiene la oferta antigua.
- Cuando haya clientes, añadir casos reales (fotos y frase del cliente). Ayudan mucho al SEO local y a vender.
