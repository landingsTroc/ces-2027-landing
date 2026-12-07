# T-ROC @ CES 2027 — landing

Landing page comercial para la asistencia de T-ROC al CES 2027
(6–9 de enero de 2027, Las Vegas Convention Center).

**En vivo:** https://landingstroc.github.io/ces-2027-landing/

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `index.html` | La página entera |
| `styles.css` | Sistema de diseño: tipografía de T-ROC + tokens de color del CES |
| `script.js` | Cuenta atrás, reveal al hacer scroll, contador de cifras, barra de progreso |
| `assets/` | Fotografía del CES, logo y las tres fuentes Neue Haas |

## Agendamiento

El calendario de HubSpot (`meetings.hubspot.com/santiago230`) está **dos veces**:
en el hero (`#book`) y al cierre (`#ready`). El loader de HubSpot inicializa
cada `.meetings-iframe-container` de la página, así que ambos funcionan de forma
independiente. Los CTA por debajo del hero apuntan a `#ready` para que un clic
siempre baje, nunca suba.

## Tipografía

`assets/fonts/` lleva las tres Neue Haas Grotesk Text Pro (400/500/700) que
sirve trocglobal.com. El `@font-face` las declara en local primero y con la URL
de trocglobal.com como segundo origen. **No existe archivo Light**: cualquier
`font-weight:300` se sintetiza.

## Cifras

Todas las cifras de la página salen de páginas públicas de T-ROC y llevan la
fuente anotada en comentarios dentro de `index.html`. No hay datos inventados ni
placeholders.

## Fotografía

Las imágenes vienen de la galería del CES. Cada encuadre está recortado para
dejar fuera marcas de terceros. Las personas que aparecen son asistentes del
show, no personal ni clientes de T-ROC, y así lo dice la página.

> Antes de publicar en un dominio de T-ROC conviene confirmar con el CES el
> alcance de la licencia de estas fotos para uso comercial.

## Pendiente

- Número de stand (se añade cuando el CES publique el plano)
- Más ejecutivos en la sección "Who you'll meet"
- `assets/og-ces-2027.jpg` tiene el titular en Arial: reexportar con la fuente de marca
