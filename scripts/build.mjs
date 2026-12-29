#!/usr/bin/env node
// Genera el sitio estático a partir de data/curso.json (qué material hay)
// y data/organizacion.json (en qué página y bloque va cada cosa).
//
//   node scripts/build.mjs
//
// Salida: site/index.html, site/estilos.css, site/buscador.js, site/secciones/<id>.html
// y el índice del README entre los marcadores INDICE:INICIO / INDICE:FIN.
//
// Sin frameworks, sin CDNs, sin build tools. Todo abre con doble clic (file://).
//
// Dirección de diseño: "blueprint de circuito". Es una materia de arquitectura,
// así que el sitio se ve como un plano técnico: malla de fondo, tipografía DIN
// de ingeniería, metadata en monoespaciada y un gradiente cian -> violeta que
// recorre las 8 unidades, de modo que el color te ubica en el cursado.

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

import { leerEjercicios } from './lib/ejercicios.mjs';
import { organizar } from './lib/organizacion.mjs';
import { RAIZ, esc, hrefDeRuta, tamanoLegible } from './lib/util.mjs';

const ENTRADA = path.join(RAIZ, 'data', 'curso.json');
const ORGANIZACION = path.join(RAIZ, 'data', 'organizacion.json');
const ROADMAP = path.join(RAIZ, 'data', 'roadmap.json');
const EJERCICIOS = path.join(RAIZ, 'data', 'ejercicios-examenes.md');
const SITIO = path.join(RAIZ, 'site');
const DIR_SECCIONES = path.join(SITIO, 'secciones');
const README = path.join(RAIZ, 'README.md');

/** Matiz por unidad: cian (inicio del cursado) -> violeta (final). */
const MATICES = [186, 198, 210, 222, 236, 252, 270, 290];
const MATIZ_INICIO = 172;
const MATIZ_EXTRA = 38;

function matizDe(seccion) {
  if (seccion.grupo === 'inicio') return MATIZ_INICIO;
  if (seccion.grupo === 'extras') return MATIZ_EXTRA;
  return MATICES[(seccion.orden - 1) % MATICES.length];
}

// ---------------------------------------------------------------------------
// Íconos — glifos de trazo, heredan color con currentColor
// ---------------------------------------------------------------------------

const TRAZO = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';

function hoja(interior) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z" ${TRAZO}/>
<path d="M14 2.5V7a.5.5 0 0 0 .5.5H19" ${TRAZO}/>
${interior}
</svg>`;
}

const ICONOS = {
  pdf: hoja(`<path d="M8.5 12.5h1.2a1.2 1.2 0 0 1 0 2.4H8.5zm0 4.6v-4.6" ${TRAZO}/><path d="M12.8 12.5v4.6h1a1.6 1.6 0 0 0 1.6-1.6v-1.4a1.6 1.6 0 0 0-1.6-1.6z" ${TRAZO}/>`),
  docx: hoja(`<path d="M8 12.5l1.4 4.6 1.6-3.4 1.6 3.4 1.4-4.6" ${TRAZO}/>`),
  xlsx: hoja(`<path d="M8.6 12.5l5 4.6M13.6 12.5l-5 4.6" ${TRAZO}/>`),
  ppt: hoja(`<path d="M9 17.1v-4.6h2a1.5 1.5 0 0 1 0 3H9" ${TRAZO}/>`),
  txt: hoja(`<path d="M8.4 13.4h6M8.4 15.6h6M8.4 17.8h3.6" ${TRAZO}/>`),
  zip: `<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M14 2.5H6.5A1.5 1.5 0 0 0 5 4v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5z" ${TRAZO}/>
<path d="M14 2.5V7a.5.5 0 0 0 .5.5H19" ${TRAZO}/>
<path d="M10.2 3v2M11.8 5v2M10.2 7v2M11.8 9v2M10.2 11v2" ${TRAZO}/>
<rect x="9.4" y="13.4" width="3.2" height="4.2" rx=".9" ${TRAZO}/>
</svg>`,
  imagen: `<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="3" y="4.5" width="18" height="15" rx="2" ${TRAZO}/>
<circle cx="8.6" cy="10" r="1.7" ${TRAZO}/>
<path d="M3.6 17.4l4.8-4.6 3.4 3.3 3-2.8 5.6 5" ${TRAZO}/>
</svg>`,
  video: `<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="2.5" y="5" width="19" height="14" rx="4" ${TRAZO}/>
<path d="M10.4 9.3l4.8 2.7-4.8 2.7z" fill="currentColor" stroke="none"/>
</svg>`,
  enlace: `<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M10.2 13.8a3.6 3.6 0 0 0 5.1 0l2.6-2.6a3.6 3.6 0 0 0-5.1-5.1l-1 1" ${TRAZO}/>
<path d="M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-2.6 2.6a3.6 3.6 0 0 0 5.1 5.1l1-1" ${TRAZO}/>
</svg>`,
  calendario: `<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="3" y="5" width="18" height="16" rx="2.4" ${TRAZO}/>
<path d="M3 10h18M8 3v4M16 3v4" ${TRAZO}/>
<path d="M7.4 13.8h2.2M12.2 13.8h2.2M7.4 17.2h2.2M12.2 17.2h2.2" ${TRAZO}/>
</svg>`,
  /* Chip de circuito: marca las unidades del cursado. */
  chip: `<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="6.5" y="6.5" width="11" height="11" rx="1.6" ${TRAZO}/>
<rect x="10" y="10" width="4" height="4" rx=".7" ${TRAZO}/>
<path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" ${TRAZO}/>
</svg>`,
  carpeta: `<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M3 7.2a1.8 1.8 0 0 1 1.8-1.8h4.3l2.2 2.6H19.2A1.8 1.8 0 0 1 21 9.8v8.4a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 18.2z" ${TRAZO}/>
</svg>`,
  /* Planilla con tildes: los bancos de preguntas se resuelven, no se bajan. */
  cuestionario: `<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M8.6 4H6.5A1.5 1.5 0 0 0 5 5.5v15A1.5 1.5 0 0 0 6.5 22h11a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 17.5 4h-2.1" ${TRAZO}/>
<rect x="8.6" y="2" width="6.8" height="3.4" rx="1.2" ${TRAZO}/>
<path d="M7.9 11.4l1.3 1.3 2.4-2.6" ${TRAZO}/>
<path d="M7.9 16.8l1.3 1.3 2.4-2.6" ${TRAZO}/>
<path d="M14.2 11.2h2.9M14.2 16.6h2.9" ${TRAZO}/>
</svg>`,
  /* Página para usar en el navegador (diagramas, simuladores, apuntes). */
  pagina: `<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="3" y="4.5" width="18" height="15" rx="2" ${TRAZO}/>
<path d="M3 9h18M6 6.8h.01M8.6 6.8h.01M9.8 12l-2 2.2 2 2.2M14.2 12l2 2.2-2 2.2" ${TRAZO}/>
</svg>`,
  otro: hoja(''),
};

/** Elige el ícono mirando primero la extensión concreta, después el tipo. */
function iconoDe(item) {
  if (item.tipo === 'enlace') return ICONOS.enlace;
  if (item.tipo === 'video') return ICONOS.video;
  if (item.tipo === 'cuestionario') return ICONOS.cuestionario;
  if (['zip', 'rar', '7z'].includes(item.ext)) return ICONOS.zip;
  if (['pptx', 'ppt'].includes(item.ext)) return ICONOS.ppt;
  if (item.ext === 'txt') return ICONOS.txt;
  return ICONOS[item.tipo] ?? ICONOS.otro;
}

/** Cada tipo de archivo tiene su matiz propio: se reconocen de un vistazo. */
function matizDeItem(item) {
  if (item.tipo === 'enlace') return 186;
  if (item.tipo === 'video') return 344;
  if (item.tipo === 'cuestionario') return 158;
  if (['zip', 'rar', '7z'].includes(item.ext)) return 38;
  if (item.tipo === 'pdf') return 6;
  if (item.tipo === 'docx') return 214;
  if (item.tipo === 'xlsx') return 152;
  if (item.tipo === 'imagen') return 276;
  if (item.tipo === 'pagina') return 186;
  return 220;
}

const ICONO_SECCION = {
  roadmap: ICONOS.calendario,
  videos: ICONOS.video,
  archivos: ICONOS.chip,
  cuestionarios: ICONOS.cuestionario,
};

// ---------------------------------------------------------------------------
// Estilos
// ---------------------------------------------------------------------------

const CSS = `/* =========================================================================
   Aula · Arquitectura de Computadoras — UTN FRRE
   Generado por scripts/build.mjs. No editar a mano: se pisa en cada build.

   Dirección: "blueprint de circuito". Malla técnica de fondo, DIN de
   ingeniería en los títulos, monoespaciada en toda la metadata, y un
   gradiente cian -> violeta que recorre las 8 unidades del cursado.
   ========================================================================= */

:root {
  /* Sin CDN no hay webfonts: exprimimos las familias locales con más carácter.
     Bahnschrift es la DIN 1451 que trae Windows — tipografía de señalética
     e ingeniería. Cascadia/Consolas para los números. */
  --display: "Bahnschrift", "DIN Alternate", "Oswald", "Segoe UI Variable Display", "Helvetica Neue", sans-serif;
  --texto: "Segoe UI Variable Text", "Segoe UI", -apple-system, system-ui, sans-serif;
  --mono: "Cascadia Mono", "Cascadia Code", Consolas, "SF Mono", "JetBrains Mono", ui-monospace, monospace;

  --tinta:    #e8edf5;
  --apagado:  #8a97ad;
  --tenue:    #5c697f;

  --fondo:    #070a11;
  --superficie: #0e131d;
  --elevada:  #141b28;
  --borde:    #1f2937;
  --borde-vivo: #2b3849;

  --malla:    rgba(120, 170, 220, .055);
  --senal:    186;

  --radio:    14px;
  --shell:    1120px;
  --lectura:  940px;

  color-scheme: dark;
}

@media (prefers-color-scheme: light) {
  :root {
    /* Contraparte en papel de calco: mismo plano, otra iluminación. */
    --tinta:    #141a24;
    --apagado:  #5a6779;
    --tenue:    #8b98aa;

    --fondo:    #eef1f6;
    --superficie: #ffffff;
    --elevada:  #f7f9fc;
    --borde:    #d9e0ea;
    --borde-vivo: #bcc8d8;

    --malla:    rgba(30, 80, 140, .07);

    color-scheme: light;
  }
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--fondo);
  color: var(--tinta);
  font-family: var(--texto);
  font-size: 15px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  overflow-x: hidden;
}

/* --- Malla de plano técnico + viñeta. Fija, no scrollea con el contenido. --- */
.malla {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image:
    linear-gradient(var(--malla) 1px, transparent 1px),
    linear-gradient(90deg, var(--malla) 1px, transparent 1px);
  background-size: 34px 34px;
  mask-image: radial-gradient(ellipse 85% 65% at 50% 0%, #000 20%, transparent 78%);
  -webkit-mask-image: radial-gradient(ellipse 85% 65% at 50% 0%, #000 20%, transparent 78%);
}

.resplandor {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(760px 420px at 18% -8%, hsl(var(--senal) 90% 55% / .17), transparent 62%),
    radial-gradient(680px 400px at 88% 2%, hsl(288 85% 60% / .13), transparent 60%);
}

@media (prefers-color-scheme: light) {
  .resplandor {
    background:
      radial-gradient(760px 420px at 18% -8%, hsl(var(--senal) 85% 52% / .13), transparent 62%),
      radial-gradient(680px 400px at 88% 2%, hsl(288 80% 58% / .10), transparent 60%);
  }
}

main, .top { position: relative; z-index: 1; }

a { color: inherit; text-decoration: none; }

/* =========================== Barra superior =========================== */

.top {
  border-bottom: 1px solid var(--borde);
  background: color-mix(in srgb, var(--fondo) 82%, transparent);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  position: sticky;
  top: 0;
  z-index: 20;
}

.top-int {
  max-width: var(--shell);
  margin: 0 auto;
  padding: 13px 26px;
  display: flex;
  align-items: center;
  gap: 14px;
  position: relative;
}

.marca { display: flex; align-items: center; gap: 11px; min-width: 0; }

.marca-ico {
  width: 30px; height: 30px;
  flex: 0 0 30px;
  display: grid;
  place-items: center;
  border: 1px solid hsl(var(--senal) 70% 50% / .4);
  border-radius: 8px;
  background: hsl(var(--senal) 80% 50% / .12);
  color: hsl(var(--senal) 85% 62%);
}
.marca-ico svg { width: 18px; height: 18px; }

.marca-txt { display: flex; flex-direction: column; line-height: 1.1; min-width: 0; }

.marca-nom {
  font-family: var(--display);
  font-weight: 600;
  font-size: 15px;
  letter-spacing: .055em;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.marca-sub {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .14em;
  color: var(--tenue);
  text-transform: uppercase;
}

/* ============================= Contenedor ============================= */

.envoltura { max-width: var(--shell); margin: 0 auto; padding: 0 26px 96px; }
.angosta { max-width: var(--lectura); }

/* =============================== Portada ============================== */

.hero { padding: 38px 0 0; position: relative; }

.kicker {
  font-family: var(--mono);
  font-size: 11.5px;
  letter-spacing: .24em;
  text-transform: uppercase;
  color: hsl(var(--senal) 80% 62%);
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

/* La "traza" es un cable de circuito que sale del kicker y se pierde. */
.kicker::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, hsl(var(--senal) 80% 55% / .55), transparent);
  max-width: 320px;
}

.hero h1 {
  font-family: var(--display);
  font-weight: 700;
  font-size: clamp(34px, 5.2vw, 58px);
  line-height: .98;
  letter-spacing: -.022em;
  margin: 0 0 14px;
  text-transform: uppercase;
}

/* "de Computadoras" viaja junto: partirlo deja un "DE" huerfano feisimo. */
.hero h1 .brillo { display: inline-block; white-space: nowrap; }

.hero h1 .brillo {
  background: linear-gradient(104deg, hsl(var(--senal) 88% 66%), hsl(288 82% 72%) 62%, hsl(38 92% 64%));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero p {
  margin: 0;
  max-width: 78ch;
  color: var(--apagado);
  font-size: 16px;
  line-height: 1.6;
}

/* --- Panel de lecturas, tipo instrumental --- */
.lecturas {
  display: flex;
  flex-wrap: wrap;
  gap: 1px;
  margin-top: 24px;
  background: var(--borde);
  border: 1px solid var(--borde);
  border-radius: var(--radio);
  overflow: hidden;
}

.lectura-celda { flex: 1 1 150px; background: var(--superficie); padding: 13px 18px; }

.lectura-celda .val {
  font-family: var(--mono);
  font-size: 23px;
  font-weight: 600;
  letter-spacing: -.02em;
  color: hsl(var(--senal) 82% 64%);
  line-height: 1.1;
}

.lectura-celda .etq {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .17em;
  text-transform: uppercase;
  color: var(--tenue);
  margin-top: 5px;
}

/* ========================== Títulos de bloque ========================= */

.bloque { margin-top: 38px; }

.bloque-tit {
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 22px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--borde);
}

.bloque-tit h2 {
  font-family: var(--display);
  font-size: 21px;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
  margin: 0;
}

.bloque-tit .nota {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--tenue);
  margin-left: auto;
}

/* ============================== Tarjetas ============================== */

.rejilla { display: grid; gap: 14px; }
.rejilla.dos { grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); }
.rejilla.tres { grid-template-columns: repeat(auto-fit, minmax(min(268px, 100%), 1fr)); }
.rejilla.pares { grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); }

.tarjeta {
  --h: var(--senal);
  position: relative;
  display: flex;
  align-items: center;
  gap: 17px;
  padding: 21px 22px;
  background: var(--superficie);
  border: 1px solid var(--borde);
  border-radius: var(--radio);
  overflow: hidden;
  isolation: isolate;
  transition: transform .22s cubic-bezier(.2,.7,.3,1), border-color .22s, box-shadow .22s;

  /* Entrada escalonada: el retardo lo pone build.mjs tarjeta por tarjeta. */
  opacity: 0;
  animation: asomar .55s cubic-bezier(.2,.7,.3,1) forwards;
}

@keyframes asomar {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .tarjeta { animation: none; opacity: 1; }
  html { scroll-behavior: auto; }
}

/* Halo que se enciende al pasar el mouse. */
.tarjeta::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(420px 150px at 0% 0%, hsl(var(--h) 85% 55% / .13), transparent 70%);
  opacity: 0;
  transition: opacity .24s;
}

/* Barra de señal en el borde izquierdo. */
.tarjeta::after {
  content: "";
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, hsl(var(--h) 88% 62%), hsl(var(--h) 88% 62% / 0));
  transform: scaleY(0);
  transform-origin: top;
  transition: transform .28s cubic-bezier(.2,.7,.3,1);
}

.tarjeta:hover {
  transform: translateY(-3px);
  border-color: hsl(var(--h) 60% 45% / .55);
  box-shadow: 0 16px 40px -16px hsl(var(--h) 80% 30% / .6);
}

.tarjeta:hover::before { opacity: 1; }
.tarjeta:hover::after { transform: scaleY(1); }

.tarjeta:focus-visible {
  outline: 2px solid hsl(var(--h) 85% 62%);
  outline-offset: 3px;
}

/* Numeral gigante de fondo: la unidad se lee incluso de reojo. */
.tarjeta .sello {
  position: absolute;
  right: 14px;
  bottom: -22px;
  z-index: -1;
  font-family: var(--mono);
  font-size: 86px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -.05em;
  color: hsl(var(--h) 70% 60% / .085);
  transition: color .24s, transform .28s cubic-bezier(.2,.7,.3,1);
}

.tarjeta:hover .sello {
  color: hsl(var(--h) 75% 62% / .16);
  transform: translateY(-3px);
}

.tarjeta-ico {
  flex: 0 0 42px;
  width: 42px; height: 42px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  border: 1px solid hsl(var(--h) 60% 50% / .32);
  background: hsl(var(--h) 80% 50% / .11);
  color: hsl(var(--h) 85% 64%);
  transition: background .24s, border-color .24s;
}

.tarjeta-ico svg { width: 21px; height: 21px; }
.tarjeta:hover .tarjeta-ico { background: hsl(var(--h) 80% 50% / .19); border-color: hsl(var(--h) 65% 55% / .5); }

.tarjeta-cuerpo { min-width: 0; flex: 1; }

.tarjeta-etq {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: hsl(var(--h) 60% 62%);
  display: block;
  margin-bottom: 4px;
}

.tarjeta-tit {
  overflow-wrap: anywhere;
  font-family: var(--display);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: .012em;
  display: block;
  line-height: 1.25;
}

.tarjeta-meta {
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--tenue);
  display: block;
  margin-top: 6px;
  letter-spacing: .04em;
}

.tarjeta .ir {
  flex: 0 0 auto;
  font-size: 19px;
  color: var(--tenue);
  transition: transform .24s cubic-bezier(.2,.7,.3,1), color .24s;
}

.tarjeta:hover .ir { transform: translateX(4px); color: hsl(var(--h) 85% 64%); }

/* ======================== Encabezado de sección ======================= */

.enc {
  --h: var(--senal);
  position: relative;
  padding: 52px 0 34px;
  border-bottom: 1px solid var(--borde);
  margin-bottom: 8px;
}

.enc-fila { display: flex; align-items: flex-start; gap: 22px; }

.enc-num {
  font-family: var(--mono);
  font-size: clamp(46px, 9vw, 74px);
  font-weight: 700;
  line-height: .86;
  letter-spacing: -.055em;
  color: hsl(var(--h) 85% 62%);
  flex: 0 0 auto;
  text-shadow: 0 0 44px hsl(var(--h) 90% 55% / .45);
}

.enc h1 {
  overflow-wrap: anywhere;
  font-family: var(--display);
  font-size: clamp(25px, 4.2vw, 40px);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -.012em;
  margin: 0;
  text-transform: uppercase;
}

.enc .sub {
  font-family: var(--mono);
  font-size: 11.5px;
  letter-spacing: .17em;
  text-transform: uppercase;
  color: hsl(var(--h) 55% 64%);
  display: block;
  margin-bottom: 9px;
}

.enc .conteo {
  font-family: var(--mono);
  font-size: 11.5px;
  letter-spacing: .09em;
  text-transform: uppercase;
  color: var(--tenue);
  margin-top: 12px;
  display: block;
}

/* ========================== Listado de material ======================= */

.lista { list-style: none; margin: 0; padding: 0; }

.lista li { border-bottom: 1px solid var(--borde); }
.lista li:last-child { border-bottom: 0; }
.lista .tema { padding: 11px 0; }
.lista .tema .fila-desc { display: block; max-width: none; }

.fila {
  --h: 220;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 15px 16px;
  margin: 0 -16px;
  border-radius: 11px;
  position: relative;
  transition: background .17s;
}

.fila:hover { background: var(--elevada); }

.fila:focus-visible {
  outline: 2px solid hsl(var(--h) 85% 62%);
  outline-offset: -2px;
}

.fila-ico {
  flex: 0 0 38px;
  width: 38px; height: 38px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  border: 1px solid hsl(var(--h) 55% 50% / .26);
  background: hsl(var(--h) 75% 50% / .09);
  color: hsl(var(--h) 80% 64%);
  transition: background .17s, border-color .17s, transform .22s cubic-bezier(.2,.7,.3,1);
}

.fila-ico svg { width: 19px; height: 19px; }

.fila:hover .fila-ico {
  background: hsl(var(--h) 75% 50% / .17);
  border-color: hsl(var(--h) 60% 55% / .45);
  transform: scale(1.06);
}

.fila-cuerpo { min-width: 0; flex: 1; }

.fila-nom {
  display: block;
  overflow-wrap: anywhere;
  font-size: 14.8px;
  line-height: 1.4;
  color: var(--tinta);
  transition: color .17s;
}

.fila:hover .fila-nom { color: hsl(var(--h) 80% 68%); }

.fila-pie {
  display: block;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--tenue);
  margin-top: 3px;
}

/* Qué entra en cada banco de preguntas: dos líneas y corta, para que la lista
   siga siendo una lista y no un muro de texto. */
.fila-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: 12.6px;
  line-height: 1.5;
  color: var(--tenue);
  margin-top: 4px;
  max-width: 68ch;
}

.fila-meta {
  flex: 0 0 auto;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .07em;
  color: var(--tenue);
  text-transform: uppercase;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 9px;
}

.fila-meta .accion {
  opacity: 0;
  color: hsl(var(--h) 80% 64%);
  transition: opacity .17s;
  font-size: 13px;
}

.fila:hover .fila-meta .accion { opacity: 1; }

/* Índice numerado de los videos. */
.fila-n {
  flex: 0 0 auto;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--tenue);
  width: 2.2ch;
  text-align: right;
}

/* Archivo que ya no está en disco. */
.falta { opacity: .45; }
.falta .fila-nom { text-decoration: line-through; }

.aviso {
  display: inline-block;
  margin-left: 9px;
  padding: 1px 8px;
  border-radius: 999px;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: .1em;
  text-transform: uppercase;
  background: hsl(38 80% 50% / .14);
  color: hsl(38 85% 62%);
  border: 1px solid hsl(38 70% 50% / .32);
  vertical-align: middle;
}

/* ====================== Agrupador dentro de sección =================== */

.grupo {
  display: flex;
  align-items: center;
  gap: 13px;
  margin: 38px 0 6px;
  font-family: var(--mono);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: .19em;
  text-transform: uppercase;
  color: hsl(var(--h, 186) 55% 62%);
}

.grupo::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--borde-vivo), transparent);
}

.grupo:first-of-type { margin-top: 26px; }

/* ================================ Roadmap ============================== */

.rm-tit { font-size: 1.35rem; margin: 44px 0 6px; scroll-margin-top: 110px; }
.rm-nota { color: var(--apagado); margin: 0 0 6px; }
.rm-nota a, .paso a { text-decoration: underline; text-underline-offset: 3px; }
.rm-sub { font-size: 1.08rem; margin: 30px 0 8px; }
.rm-nota strong, .paso strong { color: var(--tinta); }

.caminos { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 12px 0; }
.camino { display: flex; flex-direction: column; gap: 6px; border: 1px solid var(--borde); border-radius: 12px; background: var(--superficie); padding: 16px 18px; }
.camino:hover { background: var(--elevada); border-color: var(--borde-vivo); }
.camino b { font-size: 1.02rem; }
.camino span { color: var(--apagado); }
.camino .ir { margin-top: auto; padding-top: 6px; color: var(--tinta); font-size: .92rem; text-decoration: underline; text-underline-offset: 3px; }

.pasos { list-style: none; counter-reset: paso; padding: 0; margin: 12px 0; }
.paso { counter-increment: paso; position: relative; padding: 0 0 16px 46px; color: var(--apagado); }
.paso::before {
  content: counter(paso); position: absolute; left: 0; top: 0; width: 28px; height: 28px; border-radius: 50%;
  display: grid; place-items: center; font-family: var(--mono); font-size: .85rem; color: var(--tinta);
  border: 1px solid var(--borde-vivo); background: var(--superficie);
}
.paso strong { display: block; }

.paso p { margin: 3px 0 0; }
.paso p b { color: var(--tinta); font-weight: 600; }
@media (max-width: 720px) { .caminos { grid-template-columns: 1fr; } }

.parte { margin: 14px 0; }
.parte .parte { border-color: var(--borde-vivo); }
.parte summary { padding: 18px 20px; }
.parte summary h2 { flex: 1; min-width: 0; margin: 0; font-size: 1.2rem; }
.parte-cuerpo { padding: 14px 20px 20px; border-top: 1px solid var(--borde); }
.parte-cuerpo > .rm-sub:first-child { margin-top: 0; }

/* ========================= Ejercicios de examen ======================= */

.filtro { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 22px 0 0; }
.filtro select {
  font: inherit; font-size: .9rem; color: var(--tinta); background: var(--superficie); cursor: pointer;
  border: 1px solid var(--borde-vivo); border-radius: 999px; padding: 8px 14px; width: 290px; max-width: 100%;
}
.filtro option { background: var(--superficie); color: var(--tinta); }
.filtro a { color: var(--apagado); font-size: .9rem; margin-left: 6px; text-decoration: underline; text-underline-offset: 3px; }
.filtro a:hover { color: var(--tinta); }
.filtro button {
  font: inherit; font-size: .9rem; color: var(--apagado); cursor: pointer;
  background: var(--superficie); border: 1px solid var(--borde); border-radius: 999px; padding: 8px 16px;
}
.filtro button:hover { color: var(--tinta); }
.filtro button[aria-pressed="true"] { color: var(--fondo); background: var(--tinta); border-color: var(--tinta); }
.filtro button:focus-visible, .filtro select:focus-visible, .filtro a:focus-visible, .ej summary:focus-visible, .ej .tabla:focus-visible, .ej a:focus-visible {
  outline: 2px solid hsl(var(--senal) 80% 50%); outline-offset: 2px;
}

.ej { border: 1px solid var(--borde); border-radius: 10px; background: var(--superficie); margin: 8px 0; scroll-margin-top: 110px; }
.ej summary { display: flex; align-items: center; gap: 12px; padding: 13px 16px; cursor: pointer; list-style: none; }
.ej summary::-webkit-details-marker { display: none; }
.ej summary::before { content: "+"; font-family: var(--mono); color: var(--apagado); width: 1ch; flex: none; }
.ej[open] > summary::before, .programa[open] > summary::before { content: "−"; }
.ej summary:hover { background: var(--elevada); border-radius: 10px; }
.ej-tit { flex: 1; min-width: 0; font-weight: 600; }
.ej-marcas { display: flex; gap: 6px; flex: none; }
.ej .marca { font-size: .78rem; border: 1px solid var(--borde-vivo); border-radius: 999px; padding: 2px 9px; color: var(--apagado); }
.ej .marca.final { color: var(--tinta); border-color: currentColor; }
.ej .marca.resuelto { color: var(--tinta); border-color: transparent; background: hsl(var(--senal) 80% 50% / .22); }
.programa { margin: 16px 0 0; border: 1px solid var(--borde-vivo); border-radius: 8px; padding: 0 14px; }
.programa summary { margin: 0 -14px; }
.programa pre { margin: 12px 0 14px; padding: 14px; overflow-x: auto; border-radius: 8px; background: var(--elevada); font-size: .88rem; line-height: 1.5; overflow-wrap: normal; }
.ej-cuerpo { padding: 2px 16px 18px; border-top: 1px solid var(--borde); overflow-wrap: anywhere; }
.ej-cuerpo p { margin: 14px 0 0; max-width: 72ch; }
.ej-cuerpo ul { margin: 12px 0 0; padding-left: 20px; }
.ej-cuerpo li { margin: 5px 0; }
.ej-cuerpo .origenes { list-style: none; padding: 0; margin: 14px 0 0; color: var(--apagado); font-size: .92rem; }
.ej-cuerpo a, .tema-nota a { text-decoration: underline; text-underline-offset: 3px; }
.ej-cuerpo code { font-family: var(--mono); font-size: .92em; }
.ej-cuerpo img { display: block; max-width: 100%; max-height: 460px; height: auto; margin: 16px 0 0; border-radius: 6px; background: #fff; }
.neg { display: inline-block; border-top: 1px solid currentColor; line-height: 1.15; padding-top: 1px; margin: 2px 2px 0; }
.ej .tabla { overflow-x: auto; margin: 14px 0 0; }
.ej table { border-collapse: collapse; min-width: 100%; font-size: .92rem; }
.ej th, .ej td { border: 1px solid var(--borde); padding: 8px 10px; text-align: left; vertical-align: top; min-width: 9ch; overflow-wrap: normal; }
.ej th { background: var(--elevada); }
[hidden] { display: none !important; }

/* ============================ Pie de sección ========================== */

.nav-pies {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 13px;
  margin-top: 52px;
}

.nav-pies .hueco { visibility: hidden; }

.salto {
  min-width: 0;
  border: 1px solid var(--borde);
  border-radius: var(--radio);
  background: var(--superficie);
  padding: 16px 19px;
  transition: border-color .2s, transform .2s cubic-bezier(.2,.7,.3,1), background .2s;
  display: block;
}

.salto:hover {
  border-color: var(--borde-vivo);
  background: var(--elevada);
  transform: translateY(-2px);
}

.salto .etq {
  display: block;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .17em;
  text-transform: uppercase;
  color: var(--tenue);
  margin-bottom: 5px;
}

.salto .nom {
  overflow-wrap: anywhere;
  font-family: var(--display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .02em;
  display: block;
  line-height: 1.25;
}

.salto.der { text-align: right; }

.pie-sitio {
  margin-top: 74px;
  padding-top: 26px;
  border-top: 1px solid var(--borde);
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: .15em;
  text-transform: uppercase;
  color: var(--tenue);
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.vacio {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--tenue);
  padding: 30px 0;
}

/* ============================== Responsive ============================ */

@media (max-width: 720px) {
  .envoltura, .top-int { padding-left: 18px; padding-right: 18px; }
  .hero { padding: 28px 0 0; }
  .enc-fila { flex-direction: column; gap: 12px; }
  .enc-num { font-size: 44px; }
  .nav-pies { grid-template-columns: minmax(0, 1fr); }
  .nav-pies .hueco { display: none; }
  .fila { gap: 13px; padding: 14px 12px; margin: 0 -12px; }
  .fila-meta .tam { display: none; }
  .tarjeta .sello { font-size: 68px; }
}

@media (max-width: 420px) {
  .fila-meta { display: none; }

  /* Salvo en los bancos: cuantas preguntas tiene cada uno es lo que te hace
     elegir cual hacer, asi que ese dato sobrevive en pantalla chica. */
  .fila-meta.clave { display: flex; }
  .fila-meta.clave .accion { display: none; }

  /* El nowrap evita el "DE" huerfano, pero abajo de 420px "DE COMPUTADORAS"
     ya no entra en la pantalla: ahi preferimos que corte antes que desbordar. */
  .hero h1 .brillo { white-space: normal; }
}

/* ===================== Navegación, buscador y atajos ================== */

.nav { display: flex; gap: 4px; margin-left: auto; }
.nav a {
  font-size: 13.5px;
  padding: 7px 11px;
  border-radius: 8px;
  color: var(--apagado);
  white-space: nowrap;
  transition: color .16s, background .16s;
}
.nav a:hover { color: var(--tinta); background: var(--elevada); }
.nav a[aria-current] { color: var(--tinta); background: var(--elevada); }

.buscador input {
  width: 180px;
  font: inherit;
  font-size: 13.5px;
  color: var(--tinta);
  background: var(--superficie);
  border: 1px solid var(--borde-vivo);
  border-radius: 8px;
  padding: 6px 11px;
}
.panel-resultados {
  position: absolute;
  top: calc(100% + 6px);
  right: 26px;
  width: min(460px, calc(100% - 52px));
  max-height: min(70vh, 560px);
  overflow-y: auto;
  padding: 4px 18px 12px;
  background: var(--superficie);
  border: 1px solid var(--borde-vivo);
  border-radius: 12px;
  box-shadow: 0 18px 44px rgb(0 0 0 / .35);
}
.panel-resultados .fila { padding-top: 10px; padding-bottom: 10px; }
.buscador input:focus-visible, .nav a:focus-visible, .atajos a:focus-visible {
  outline: 2px solid hsl(var(--senal) 85% 62%);
  outline-offset: 2px;
}
.panel-resultados .estado { font-size: 13.5px; color: var(--apagado); margin: 10px 0 4px; }

.atajos { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
.atajos a {
  font-size: 13.5px;
  padding: 7px 12px;
  border: 1px solid var(--borde-vivo);
  border-radius: 8px;
  color: var(--apagado);
}
.atajos a:hover { color: var(--tinta); background: var(--elevada); }
.atajos b { color: var(--tinta); font-weight: 600; margin-left: 4px; }
h2.grupo, #temas { scroll-margin-top: 130px; }

/* Con poco ancho: nombre y buscador arriba, menú abajo. */
@media (max-width: 960px) {
  .top-int { flex-wrap: wrap; height: auto; padding-top: 10px; padding-bottom: 8px; row-gap: 6px; }
  .buscador { order: 1; margin-left: auto; }
  .nav { order: 2; margin: 0 -8px; width: calc(100% + 16px); }
  .nav a { padding: 7px 8px; }
}
@media (max-width: 560px) {
  .marca-txt { display: none; }
  .buscador { flex: 1; }
  /* 16px: con menos, el iPhone agranda la página al tocar el campo. */
  .buscador input { width: 100%; font-size: 16px; padding: 4px 11px; }
  .nav { justify-content: space-between; }
  .panel-resultados { left: 18px; right: 18px; width: auto; }
}

@media print {
  .malla, .resplandor, .top, .nav-pies { display: none; }
  body { background: #fff; color: #000; }
}
`;

// ---------------------------------------------------------------------------
// Helpers de HTML
// ---------------------------------------------------------------------------

const LOGO = ICONOS.chip;

/** El mismo chip para la pestaña del navegador: fondo propio, para que se vea con tema claro y oscuro. */
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" color="hsl(186 85% 62%)">
<rect width="24" height="24" rx="5.5" fill="hsl(186 60% 11%)"/>
${LOGO.replace(/<\/?svg[^>]*>\n?/g, '').trim()}
</svg>
`;

/**
 * Arma el href. `subida` es el prefijo hasta la raíz del repo ("../" o "../../").
 * Cada segmento se codifica por separado: las rutas tienen espacios, puntos
 * y acentos, y si codificáramos la ruta entera nos comeríamos las barras.
 */
const aArchivo = (subida, ruta) => hrefDeRuta(subida + ruta);

const ENTRADAS = [
  { id: '00-roadmap', nombre: 'Roadmap', href: 'secciones/00-roadmap.html' },
  { id: 'temas', nombre: 'Temas', href: 'index.html#temas' },
  { id: '00-videos-teoria', nombre: 'Videos', href: 'secciones/00-videos-teoria.html' },
  { id: '91-finales-parciales', nombre: 'Exámenes', href: 'secciones/91-finales-parciales.html' },
  { id: '90-apuntes-teoria', nombre: 'Apuntes', href: 'secciones/90-apuntes-teoria.html' },
];

function navegacion(subida, activa) {
  return `<nav class="nav" aria-label="Principal">${ENTRADAS.map(
    (e) =>
      `<a href="${subida}site/${e.href}"${e.id === activa ? ' aria-current="page"' : ''}>${esc(e.nombre)}</a>`,
  ).join('')}</nav>`;
}

// Cambia cuando cambia el archivo: así el navegador no usa una copia vieja
// de los estilos o del buscador con una página nueva.
const huella = (texto) => createHash('sha256').update(texto).digest('hex').slice(0, 8);
const version = { estilos: huella(CSS), buscador: '', favicon: huella(FAVICON) };
const iconoPestana = (subida) => `<link rel="icon" type="image/svg+xml" href="${subida}site/favicon.svg?v=${version.favicon}">`;

function pagina({ titulo, subida, activa, cuerpo, matiz = 186 }) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="color-scheme" content="dark light">
${iconoPestana(subida)}
<link rel="stylesheet" href="${subida}site/estilos.css?v=${version.estilos}">
</head>
<body style="--senal:${matiz}">
<div class="malla"></div>
<div class="resplandor"></div>

<header class="top">
  <div class="top-int">
    <a class="marca" href="${subida}site/index.html">
      <span class="marca-ico">${LOGO}</span>
      <span class="marca-txt">
        <span class="marca-nom">Arquitectura de Computadoras</span>
        <span class="marca-sub">UTN FRRE</span>
      </span>
    </a>
    ${navegacion(subida, activa)}
    <div class="buscador" role="search">
      <input id="buscar" type="search" autocomplete="off" placeholder="Buscar…" aria-label="Buscar en todo el material">
      <div class="panel-resultados" id="panel" hidden>
        <p class="estado" id="estado" role="status"></p>
        <ul class="lista" id="resultados"></ul>
      </div>
    </div>
  </div>
</header>

<main class="envoltura${cuerpo.angosta ? ' angosta' : ''}">
${cuerpo.html}
  <footer class="pie-sitio">
    <span>Arquitectura de Computadoras · UTN FRRE</span>
  </footer>
</main>
<script src="${subida}site/buscador.js?v=${version.buscador}"></script>
</body>
</html>
`;
}

/** Una fila de material: ícono + título + metadata a la derecha. */
function fila(item, subida, indice) {
  const h = matizDeItem(item);
  const esExterno = Boolean(item.url);

  const href = esExterno ? item.url : aArchivo(subida, item.archivo);
  // Los .docx/.xlsx/.zip no los renderiza el navegador: se bajan.
  const descarga =
    !esExterno &&
    (['docx', 'xlsx', 'otro'].includes(item.tipo) ||
      ['zip', 'rar', '7z'].includes(item.ext));

  const attrs = [
    'class="fila"',
    `style="--h:${h}"`,
    `href="${href}"`,
    descarga ? 'download' : '',
    esExterno ? 'target="_blank" rel="noopener"' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const esCuestionario = item.tipo === 'cuestionario';

  const pie = esExterno
    ? item.tipo === 'video'
      ? 'YouTube'
      : 'Enlace externo'
    : esCuestionario
      ? [item.unidad, item.temas ? `${item.temas} temas` : null]
          .filter(Boolean)
          .join('  ·  ')
      : '';

  // Un banco no se baja: se resuelve. El peso y la extensión no le dicen nada
  // a nadie, la cantidad de preguntas sí.
  const meta = esExterno
    ? `<span class="accion">↗</span>`
    : esCuestionario
      ? `<span>${esc(String(item.preguntas))} preguntas</span><span class="accion">→</span>`
      : [
          item.ext
            ? `<span>${item.tipo === 'pagina' ? 'Web' : esc(item.ext.toUpperCase())}</span>`
            : '',
          item.bytes ? `<span class="tam">${esc(tamanoLegible(item.bytes))}</span>` : '',
          `<span class="accion">${descarga ? '↓' : '→'}</span>`,
        ]
          .filter(Boolean)
          .join('');

  // Las partes opcionales se filtran antes de unirlas: interpolar un '' deja
  // una línea de espacios en blanco por cada item que no la tiene, y el HTML
  // generado termina lleno de huecos.
  const encabezado = [
    indice != null ? `<span class="fila-n">${esc(String(indice))}</span>` : null,
    `<span class="fila-ico">${iconoDe(item)}</span>`,
  ]
    .filter(Boolean)
    .join('\n        ');

  const cuerpo = [
    `<span class="fila-nom">${esc(item.titulo)}${item.faltante ? '<span class="aviso">falta</span>' : ''}</span>`,
    pie ? `<span class="fila-pie">${esc(pie)}</span>` : null,
    item.descripcion ? `<span class="fila-desc">${esc(item.descripcion)}</span>` : null,
  ]
    .filter(Boolean)
    .join('\n          ');

  return `      <li${item.faltante ? ' class="falta"' : ''}><a ${attrs}>
        ${encabezado}
        <span class="fila-cuerpo">
          ${cuerpo}
        </span>
        <span class="fila-meta${esCuestionario ? ' clave' : ''}">${meta}</span>
      </a></li>`;
}

// ---------------------------------------------------------------------------
// Render de secciones
// ---------------------------------------------------------------------------

/** Qué tiene adentro una página, en una línea. */
function conteoDe(seccion) {
  if (seccion.tipo === 'roadmap') {
    return `${seccion.datos.temas.reduce((n, t) => n + t.subtemas.length, 0)} temas para estudiar`;
  }

  const vivos = seccion.items.filter((i) => !i.faltante);
  const videos = vivos.filter((i) => i.tipo === 'video').length;
  const otros = vivos.filter((i) => i.tipo !== 'video' && i.tipo !== 'cuestionario').length;
  const preguntas = vivos.reduce((suma, i) => suma + (i.preguntas ?? 0), 0);
  return [
    seccion.ejercicios ? `${seccion.ejercicios.total} ejercicios por tema` : null,
    videos ? `${videos} video${videos === 1 ? '' : 's'}` : null,
    otros ? `${otros} material${otros === 1 ? '' : 'es'}` : null,
    preguntas ? `${preguntas} preguntas` : null,
  ]
    .filter(Boolean)
    .join('  ·  ');
}

function encabezadoSeccion(seccion) {
  const num =
    seccion.grupo === 'unidades' ? String(seccion.orden).padStart(2, '0') : null;

  const conteo = conteoDe(seccion);

  // El título de las unidades ya trae el número adelante: lo sacamos porque
  // el numeral gigante de la izquierda ya cumple ese rol.
  const titulo = num ? seccion.titulo.replace(/^\s*\d+\s*[.\-–]\s*/, '') : seccion.titulo;

  return `  <header class="enc">
    <div class="enc-fila">
      ${num ? `<div class="enc-num">${num}</div>` : ''}
      <div>
        ${seccion.subtitulo ? `<span class="sub">${esc(seccion.subtitulo)}</span>` : ''}
        <h1>${esc(titulo)}</h1>
        ${conteo ? `<span class="conteo">${esc(conteo)}</span>` : ''}
      </div>
    </div>
  </header>`;
}

/** Texto de roadmap.json: **negrita** y [texto](enlace). */
const conEnlaces = (texto) =>
  esc(texto)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

/** Una parte del roadmap. Arranca cerrada. */
const desplegable = (id, titulo, contenido, cuenta) => `    <details class="ej parte" id="${id}">
      <summary><h2>${esc(titulo)}</h2>${cuenta ? `<span class="marca">${esc(cuenta)}</span>` : ''}</summary>
      <div class="parte-cuerpo">
${contenido}
      </div>
    </details>`;

// Los links a una parte (#critico) la abren.
const ABRIR_PARTES = `
(function () {
  function abrir(id) {
    var e = id && document.getElementById(id);
    if (!e || !e.classList.contains('parte')) return;
    for (var p = e; p; p = p.parentElement) if (p.tagName === 'DETAILS') p.open = true;
    e.scrollIntoView();
  }
  function delHash() { abrir(decodeURIComponent(location.hash.slice(1))); }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('a[href^="#"]');
    if (a) setTimeout(function () { abrir(a.getAttribute('href').slice(1)); }, 0);
  });
  window.addEventListener('hashchange', delHash);
  delHash();
})();
`;

/** Consejos para elegir la teoría, estudiar cada tema y preparar el final. */
function guiaDeEstudio(guia, critico) {
  const { apertura, intro, teoria, teoria_nota: nota, profundidad, pasos, simulacro, orden, final } = guia;
  const parrafo = (texto) => `    <p class="rm-nota">${conEnlaces(texto)}</p>`;
  const enPasos = (lista) => `    <ol class="pasos">
${lista.map((p) => `      <li class="paso"><strong>${esc(p.titulo)}</strong>${conEnlaces(p.texto)}</li>`).join('\n')}
    </ol>`;
  const estudiar = `${parrafo(apertura)}
${parrafo(intro)}
    <h3 class="rm-sub">1. Elegí con qué aprender la teoría</h3>
    <div class="caminos">
${teoria.map((t) => `      <a class="camino" href="${t.enlace}"><b>${esc(t.titulo)}</b><span>${esc(t.texto)}</span><span class="ir">${esc(t.accion)}</span></a>`).join('\n')}
    </div>
${parrafo(nota)}
    <h3 class="rm-sub">2. No todo se estudia igual</h3>
${enPasos(profundidad)}
    <h3 class="rm-sub">3. En cada tema, seguí estos pasos</h3>
${enPasos(pasos)}
    <h3 class="rm-sub">4. Cerrá con simulacros</h3>
${parrafo(simulacro)}
    <h3 class="rm-sub">5. ¿Por qué tema empiezo?</h3>
${parrafo(orden)}`;
  const ruta = final.ruta
    .map(
      (t) => `      <li class="paso"><strong><a href="${t.pagina}.html">${esc(t.titulo)}</a></strong>
        <p><b>Teoría:</b> ${conEnlaces(t.teoria)}</p>
        <p><b>Práctica:</b> ${conEnlaces(t.practica)}</p></li>`,
    )
    .join('\n');
  const directo = `${parrafo(final.aclaracion)}
    <h3 class="rm-sub">El orden de temas</h3>
${parrafo(final.practica)}
    <ol class="pasos">
${ruta}
    </ol>
    <h3 class="rm-sub">La teoría que no puede faltar</h3>
${parrafo(final.teoria)}
${critico}
    <h3 class="rm-sub">Después, lo que falta de teoría</h3>
${parrafo(final.teoria_despues)}
${enPasos(final.teoria_orden)}
${parrafo(final.ritmo)}`;
  return `${desplegable('como-estudiar', 'Paso 1: cómo estudiar cada tema', estudiar)}
${desplegable('final', 'Paso 2: qué estudiar para el final', directo)}`;
}

/** La guía, con lo que seguro toman en teoría adentro de la parte del final, y todos los temas. */
function cuerpoRoadmap(seccion) {
  const { temas, seguro_en_teoria: seguro } = seccion.datos;
  const h = matizDe(seccion);
  const cuantos = (grupos, clave) => grupos.reduce((n, g) => n + g[clave].length, 0);
  const temaSuelto = ({ titulo, nota }) =>
    `      <li class="tema"><span class="fila-nom">${esc(titulo)}</span>${nota ? `<span class="fila-desc">${esc(nota)}</span>` : ''}</li>`;
  const filaTema = (titulo, pagina) => `      <li><a class="fila" style="--h:${h}" href="${encodeURIComponent(pagina)}.html">
        <span class="fila-cuerpo"><span class="fila-nom">${esc(titulo)}</span></span>
        <span class="fila-meta"><span class="accion">→</span></span>
      </a></li>`;
  const grupo = (titulo, filas) => `    <h3 class="grupo" style="--h:${h}">${esc(titulo)}</h3>
    <ul class="lista">
${filas.join('\n')}
    </ul>`;

  const lista = seguro
    .map((g) => grupo(g.titulo, g.temas.map(temaSuelto)))
    .join('\n');
  const completo = temas
    .map((t, i) =>
      grupo(`${i + 1}. ${t.titulo}`, t.subtemas.map((s) => filaTema(s.titulo, s.pagina ?? t.id))),
    )
    .join('\n');

  const nota = (texto) => `    <p class="rm-nota">${esc(texto)}</p>`;
  const critico = desplegable('critico', 'ESTO LE ENCANTA TOMAR A MAURO: ESTUDIAR SÍ O SÍ', `${nota('Temas de teoría. Es muy muy probable que te tome esto. Buscalos en el apunte que elegiste.')}\n${lista}`, `${cuantos(seguro, 'temas')} temas`);
  return `${guiaDeEstudio(seccion.datos.como_estudiar, critico)}
${desplegable('completo', 'Extra: lista de temas completa en orden', `${nota('Para quien está cursando o empieza de cero. Cada tema te lleva a su material: avanzá a tu ritmo, sin plazos.')}\n${completo}`, `${cuantos(temas, 'subtemas')} temas`)}
<script>${ABRIR_PARTES}</script>`;
}

/** Bloques de una página, con atajos arriba para saltar a cada uno. */
function cuerpoBloques(seccion, subida) {
  if (!seccion.items.length) {
    return `    <p class="vacio">Todavía no hay material en esta sección.</p>`;
  }
  const numerar = seccion.tipo === 'videos';
  const h = matizDe(seccion);

  const atajos = seccion.bloques
    .map((b, i) => `<a href="#b${i + 1}">${esc(b.titulo)}<b>${b.items.length}</b></a>`)
    .join('');
  const bloques = seccion.bloques
    .map(
      (b, i) => `    <h2 class="grupo" id="b${i + 1}" style="--h:${h}">${esc(b.titulo)}</h2>
    <ul class="lista">
${b.items.map((it) => fila(it, subida, numerar ? it.n : null)).join('\n')}
    </ul>`,
    )
    .join('\n');

  return `${seccion.bloques.length > 1 ? `    <nav class="atajos" aria-label="En esta página">${atajos}</nav>\n` : ''}${bloques}`;
}

const FILTRO_EJERCICIOS = `
(function () {
  var botones = [].slice.call(document.querySelectorAll('.filtro button'));
  var temas = [].slice.call(document.querySelectorAll('.tema'));
  var elegir = document.getElementById('elegir-tema');
  var cual = 'todos';
  function filtrar() {
    botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ver === cual)); });
    temas.forEach(function (t) {
      var visibles = 0;
      [].forEach.call(t.querySelectorAll('.ej'), function (e) {
        e.hidden = cual !== 'todos' && !e.hasAttribute('data-' + cual);
        if (!e.hidden) visibles++;
      });
      t.hidden = !visibles || (elegir.value !== '' && elegir.value !== t.id);
      var opcion = elegir.querySelector('option[value="' + t.id + '"]');
      opcion.disabled = !visibles;
      opcion.textContent = opcion.dataset.nombre + ' (' + visibles + ')';
    });
  }
  botones.forEach(function (b) {
    b.addEventListener('click', function () {
      cual = b.dataset.ver;
      // Si el tema elegido no tiene ejercicios de ese tipo, se vuelve a todos.
      var hay = cual === 'todos' || !elegir.value || document.querySelector('#' + elegir.value + ' .ej[data-' + cual + ']');
      if (!hay) elegir.value = '';
      filtrar();
    });
  });
  elegir.addEventListener('change', filtrar);
  function verTodo() { cual = 'todos'; elegir.value = ''; filtrar(); }
  // Un link a un ejercicio (por ejemplo, desde el buscador) lo muestra abierto.
  function abrir() {
    var e = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!e || !/^(ej|tema)$/.test(e.classList[0])) return;
    if (e.hidden || e.closest('[hidden]')) verTodo();
    if (e.tagName === 'DETAILS') e.open = true;
    e.scrollIntoView();
  }
  window.addEventListener('hashchange', abrir);
  filtrar();
  abrir();
})();
`;

/** Primero los ejercicios por tema; abajo, los exámenes de donde salieron. */
function cuerpoExamenes(seccion, subida) {
  const { ejercicios } = seccion;
  const cuantos = (clave) => ejercicios.temas.reduce((n, t) => n + t.ejercicios.filter((e) => e[clave]).length, 0);
  const opciones = ejercicios.temas
    .map((t) => `<option value="${t.id}" data-nombre="${esc(t.titulo)}">${esc(t.titulo)} (${t.ejercicios.length})</option>`)
    .join('');
  const uno = (e) => `      <details class="ej" id="${e.id}"${e.final ? ' data-final' : ''}${e.parcial ? ' data-parcial' : ''}>
        <summary><span class="ej-tit">${esc(e.titulo)}</span><span class="ej-marcas">${e.final ? '<span class="marca final">Final</span>' : ''}${e.parcial ? '<span class="marca">Parcial</span>' : ''}${e.resuelto ? '<span class="marca resuelto">Resuelto</span>' : ''}</span></summary>
        <div class="ej-cuerpo">
<ul class="origenes">${e.origenes.map((o) => `<li>${{ F: '<b>Final</b> · ', P: '<b>Parcial</b> · ', R: '' }[o.tipo]}${ejercicios.enLinea(o.texto, subida)}</li>`).join('')}</ul>
${ejercicios.cuerpo(e.lineas, subida)}${e.resuelto ? `
<details class="programa"><summary>Ver el programa resuelto</summary>
<p>Es la solución de un estudiante, no de la cátedra: intentá resolverlo antes de mirar.${e.resuelto.nota ? ` <b>${esc(e.resuelto.nota)}</b>` : ''}</p>
<pre tabindex="0"><code>${e.resuelto.codigo}</code></pre></details>` : ''}
        </div>
      </details>`;
  const temas = ejercicios.temas
    .map(
      (t) => `    <section class="tema" id="${t.id}">
      <h2 class="rm-tit">${esc(t.titulo)}</h2>
${t.nota ? `      <p class="rm-nota tema-nota">${ejercicios.enLinea(t.nota, subida)}</p>\n` : ''}${t.ejercicios.map(uno).join('\n')}
    </section>`,
    )
    .join('\n');

  return `    <p class="rm-nota">Todos los ejercicios de finales y parciales que tenemos, ordenados por tema. Los que se repiten están una sola vez, con todas las fechas en que se tomaron. “ver” abre el examen original.</p>
    <div class="filtro" role="group" aria-label="Qué ejercicios mostrar">
      <select id="elegir-tema" aria-label="Tema"><option value="">Todos los temas</option>${opciones}</select>
      <button type="button" data-ver="todos" aria-pressed="true">Todos (${ejercicios.total})</button>
      <button type="button" data-ver="final" aria-pressed="false">De finales (${cuantos('final')})</button>
      <button type="button" data-ver="parcial" aria-pressed="false">De parciales (${cuantos('parcial')})</button>
      <a href="#originales">Ver los exámenes originales</a>
    </div>
${temas}
    <h2 class="rm-tit" id="originales">Exámenes originales y material de repaso</h2>
    <p class="rm-nota">Las fotos y los PDF de donde salieron los ejercicios, separados en finales y parciales.</p>
${cuerpoBloques(seccion, subida)}
<script>${FILTRO_EJERCICIOS}</script>`;
}

function paginaSeccion(seccion, { anterior, siguiente } = {}) {
  const subida = '../../';

  const cuerpo =
    seccion.tipo === 'roadmap'
      ? cuerpoRoadmap(seccion)
      : seccion.ejercicios
        ? cuerpoExamenes(seccion, subida)
        : cuerpoBloques(seccion, subida);

  const salto = (s, lado) =>
    s
      ? `<a class="salto ${lado === 'der' ? 'der' : ''}" href="${encodeURIComponent(s.id)}.html">
      <span class="etq">${lado === 'der' ? 'Tema siguiente →' : '← Tema anterior'}</span>
      <span class="nom">${esc(s.titulo)}</span>
    </a>`
      : '<span class="hueco"></span>';
  const saltos =
    anterior || siguiente
      ? `
  <nav class="nav-pies" aria-label="Otros temas">
    ${salto(anterior, 'izq')}
    ${salto(siguiente, 'der')}
  </nav>`
      : '';

  return pagina({
    titulo: `${seccion.titulo} · Arquitectura de Computadoras`,
    subida,
    matiz: matizDe(seccion),
    activa: seccion.grupo === 'unidades' ? 'temas' : seccion.id,
    cuerpo: {
      angosta: true,
      html: `${encabezadoSeccion(seccion)}
  <section>
${cuerpo}
  </section>${saltos}`,
    },
  });
}

/** Direcciones de la organización anterior: que un link guardado no se rompa. */
const REDIRECCIONES = {
  '00-cronograma': '00-roadmap.html',
  '92-practica-extra': '../index.html#temas',
  '93-cuestionarios': '../index.html#temas',
  '94-material-propio': '../index.html#temas',
  '95-preparar-final': '91-finales-parciales.html',
};

function paginaRedireccion(destino) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${destino}">
<title>Arquitectura de Computadoras</title>
${iconoPestana('../../')}
</head>
<body>
<p>Esta página se mudó. <a href="${destino}">Ir a la nueva ubicación</a>.</p>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Portada
// ---------------------------------------------------------------------------

function tarjetaSeccion(seccion, retardo) {
  const h = matizDe(seccion);
  const meta = conteoDe(seccion) || 'vacío';

  const num = seccion.grupo === 'unidades' ? String(seccion.orden).padStart(2, '0') : null;
  const titulo = num ? seccion.titulo.replace(/^\s*\d+\s*[.\-–]\s*/, '') : seccion.titulo;

  return `    <a class="tarjeta" style="--h:${h}; animation-delay:${retardo}ms" href="secciones/${encodeURIComponent(seccion.id)}.html">
      ${num ? `<span class="sello">${num}</span>` : ''}
      <span class="tarjeta-ico">${ICONO_SECCION[seccion.tipo] ?? ICONOS.carpeta}</span>
      <span class="tarjeta-cuerpo">
        ${seccion.subtitulo ? `<span class="tarjeta-etq">${esc(seccion.subtitulo)}</span>` : ''}
        <span class="tarjeta-tit">${esc(titulo)}</span>
        <span class="tarjeta-meta">${esc(meta)}</span>
      </span>
      <span class="ir">→</span>
    </a>`;
}

function bloque(titulo, nota, secciones, columnas, baseRetardo, id = '') {
  if (!secciones.length) return '';
  return `  <section class="bloque">
    <div class="bloque-tit"${id ? ` id="${id}"` : ''}>
      <h2>${esc(titulo)}</h2>
      ${nota ? `<span class="nota">${esc(nota)}</span>` : ''}
    </div>
    <div class="rejilla ${columnas}">
${secciones.map((s, i) => tarjetaSeccion(s, baseRetardo + i * 55)).join('\n')}
    </div>
  </section>`;
}

/** Lo que recorre el buscador: cada material una vez, con todos sus lugares. */
function indiceDeBusqueda(paginas) {
  const entradas = new Map();
  for (const p of paginas) {
    entradas.set(p.id, { t: p.nombre, l: 'Página', u: `secciones/${p.id}.html`, k: '' });
    for (const t of p.ejercicios?.temas ?? []) {
      for (const e of t.ejercicios) {
        const u = `secciones/${p.id}.html#${e.id}`;
        entradas.set(u, { t: e.titulo, l: `Ejercicio de examen › ${t.titulo}`, u, k: e.texto.slice(0, 400) });
      }
    }
    for (const b of p.bloques ?? []) {
      for (const i of b.items) {
        if (i.faltante) continue;
        const u = i.url ?? aArchivo('../', i.archivo);
        const lugar = `${p.nombre} › ${b.titulo}`;
        const previa = entradas.get(u);
        // La lista completa de videos repite lo que ya está en cada tema.
        if (previa && p.tipo === 'videos') continue;
        if (previa) previa.l += ` / ${lugar}`;
        else entradas.set(u, { t: i.titulo, l: lugar, u, k: `${i.descripcion ?? ''} ${i.original ?? ''}`.trim() });
      }
    }
  }
  return JSON.stringify([...entradas.values()]);
}

/** Un solo archivo para todas las páginas. Los links del índice parten de site/. */
const buscadorJs = (paginas) => `(function () {
  var datos = ${indiceDeBusqueda(paginas)};
  var base = document.currentScript.src;
  var panel = document.getElementById('panel');
  var campo = document.getElementById('buscar');
  var lista = document.getElementById('resultados');
  var estado = document.getElementById('estado');
  var MAXIMO = 20;
  function plano(t) { return t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase(); }
  datos.forEach(function (d) { d.tp = plano(d.t); d.todo = plano(d.t + ' ' + d.l + ' ' + d.k); });
  function nodo(clase, texto) {
    var n = document.createElement('span');
    n.className = clase;
    n.textContent = texto;
    return n;
  }
  function buscar() {
    var palabras = plano(campo.value).split(/\\s+/).filter(Boolean);
    lista.textContent = '';
    panel.hidden = !palabras.length;
    if (!palabras.length) { estado.textContent = ''; return; }
    var hallados = datos.filter(function (d) {
      return palabras.every(function (p) { return d.todo.indexOf(p) >= 0; });
    });
    function puntos(d) { return palabras.filter(function (p) { return d.tp.indexOf(p) >= 0; }).length; }
    hallados.sort(function (a, b) { return puntos(b) - puntos(a); });
    estado.textContent = !hallados.length
      ? 'No hay resultados. Probá con otra palabra, por ejemplo: Hamming, biestables o memoria.'
      : hallados.length > MAXIMO
        ? 'Se muestran ' + MAXIMO + ' de ' + hallados.length + ' resultados. Agregá otra palabra para afinar.'
        : hallados.length + (hallados.length === 1 ? ' resultado' : ' resultados');
    hallados.slice(0, MAXIMO).forEach(function (d) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.className = 'fila';
      a.href = new URL(d.u, base).href;
      if (/^https?:/.test(d.u)) { a.target = '_blank'; a.rel = 'noopener'; }
      var cuerpo = nodo('fila-cuerpo', '');
      cuerpo.appendChild(nodo('fila-nom', d.t));
      cuerpo.appendChild(nodo('fila-desc', d.l));
      a.appendChild(cuerpo);
      li.appendChild(a);
      lista.appendChild(li);
    });
  }
  campo.addEventListener('input', buscar);
  campo.addEventListener('focus', buscar);
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest('.buscador') || ev.target.closest('#resultados a')) panel.hidden = true;
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') panel.hidden = true;
  });
})();
`;

function paginaIndice(curso, paginas) {
  const temas = paginas.filter((p) => p.grupo === 'unidades');
  const guias = ENTRADAS.map((e) => paginas.find((p) => p.id === e.id)).filter(Boolean);

  // Un material puede figurar en dos páginas: se cuenta una sola vez.
  const unicos = [
    ...new Map(
      paginas
        .flatMap((p) => p.items)
        .filter((i) => !i.faltante)
        .map((i) => [i.archivo ?? i.url, i]),
    ).values(),
  ];
  const videos = unicos.filter((i) => i.tipo === 'video').length;
  const materiales = unicos.filter((i) => i.tipo !== 'video' && i.tipo !== 'cuestionario').length;
  const preguntas = unicos.reduce((suma, i) => suma + (i.preguntas ?? 0), 0);

  const ejercicios = paginas.reduce((suma, p) => suma + (p.ejercicios?.total ?? 0), 0);

  const lecturas = [
    [temas.length, 'Temas'],
    [videos, 'Videos'],
    [ejercicios, 'Ejercicios de examen'],
    [preguntas, 'Preguntas'],
    [materiales, 'Apuntes y materiales'],
  ]
    .map(
      ([v, e]) =>
        `      <div class="lectura-celda"><div class="val">${v}</div><div class="etq">${esc(e)}</div></div>`,
    )
    .join('\n');

  return pagina({
    titulo: `${curso.curso} · Aula`,
    subida: '../',
    matiz: 186,
    cuerpo: {
      angosta: false,
      html: `  <section class="hero">
    <div class="kicker">UTN FRRE</div>
    <h1>Arquitectura<br><span class="brillo">de Computadoras</span></h1>
    <p>Elegí un tema y encontrá todo junto: videos, teoría, simuladores, guías resueltas y cuestionarios. Si no sabés por dónde arrancar, seguí el roadmap a tu ritmo.</p>
    <div class="lecturas">
${lecturas}
    </div>
  </section>

${bloque('Para organizarte', 'Qué estudiar y con qué practicar', guias, 'pares', 120)}

${bloque('Temas', 'Todo lo de cada tema, junto', temas, 'tres', 240, 'temas')}`,
    },
  });
}

// ---------------------------------------------------------------------------
// README
// ---------------------------------------------------------------------------

const MARCA_INICIO = '<!-- INDICE:INICIO -->';
const MARCA_FIN = '<!-- INDICE:FIN -->';

function indiceMarkdown(paginas) {
  const lineas = ['', '_Generado por `npm run build` — no lo edites a mano._', ''];

  for (const p of paginas) {
    lineas.push('<details>', `<summary><b>${esc(p.titulo)}</b></summary>`, '');
    if (p.tipo === 'roadmap') {
      lineas.push('Cómo estudiar, el recorrido completo y los temas de teoría que seguro toman.', '');
    }
    if (p.ejercicios) {
      lineas.push(`[${p.ejercicios.total} ejercicios de finales y parciales, por tema](data/ejercicios-examenes.md)`, '');
    }
    for (const b of p.bloques ?? []) {
      lineas.push(`**${b.titulo}**`, '');
      for (const i of b.items) {
        const marca = i.faltante ? ' ⚠️ _(falta el archivo)_' : '';
        lineas.push(`- [${i.titulo}](${i.url ?? hrefDeRuta(i.archivo)})${marca}`);
      }
      lineas.push('');
    }
    lineas.push('</details>', '');
  }

  return lineas.join('\n');
}

function actualizarReadme(paginas) {
  if (!fs.existsSync(README)) return false;

  const texto = fs.readFileSync(README, 'utf8');
  const i = texto.indexOf(MARCA_INICIO);
  const f = texto.indexOf(MARCA_FIN);
  if (i < 0 || f < 0) return false;

  fs.writeFileSync(
    README,
    texto.slice(0, i + MARCA_INICIO.length) + indiceMarkdown(paginas) + texto.slice(f),
    'utf8',
  );
  return true;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main() {
  if (!fs.existsSync(ENTRADA)) {
    console.error('No existe data/curso.json — corré "npm run scan" primero.');
    process.exit(1);
  }
  const curso = JSON.parse(fs.readFileSync(ENTRADA, 'utf8'));

  const organizacion = JSON.parse(fs.readFileSync(ORGANIZACION, 'utf8'));
  const roadmap = JSON.parse(fs.readFileSync(ROADMAP, 'utf8'));
  const { paginas, avisos } = organizar(curso, organizacion, roadmap);
  const temas = paginas.filter((p) => p.grupo === 'unidades');

  const examenes = paginas.find((p) => p.id === '91-finales-parciales');
  examenes.ejercicios = leerEjercicios(fs.readFileSync(EJERCICIOS, 'utf8'), (ruta) => fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));

  fs.mkdirSync(DIR_SECCIONES, { recursive: true });
  fs.writeFileSync(path.join(SITIO, 'estilos.css'), CSS, 'utf8');
  fs.writeFileSync(path.join(SITIO, 'favicon.svg'), FAVICON, 'utf8');
  const buscador = buscadorJs(paginas);
  version.buscador = huella(buscador);
  fs.writeFileSync(path.join(SITIO, 'buscador.js'), buscador, 'utf8');
  fs.writeFileSync(path.join(SITIO, 'index.html'), paginaIndice(curso, paginas), 'utf8');

  for (const p of paginas) {
    const i = temas.indexOf(p);
    const vecinos = i < 0 ? {} : { anterior: temas[i - 1], siguiente: temas[i + 1] };
    fs.writeFileSync(
      path.join(DIR_SECCIONES, `${p.id}.html`),
      paginaSeccion(p, vecinos),
      'utf8',
    );
  }
  for (const ruta of [...examenes.ejercicios.archivos(), ...examenes.ejercicios.figuras]) {
    if (!fs.existsSync(path.join(RAIZ, ruta))) avisos.push(`Falta un archivo de los ejercicios de examen: ${ruta}`);
  }
  for (const [id, destino] of Object.entries(REDIRECCIONES)) {
    fs.writeFileSync(path.join(DIR_SECCIONES, `${id}.html`), paginaRedireccion(destino), 'utf8');
  }

  // GitHub Pages sirve desde la raíz del repo: sin esto habría que entrar a
  // /site/ a mano. El meta refresh anda igual abriendo el archivo con file://.
  fs.writeFileSync(
    path.join(RAIZ, 'index.html'),
    `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=site/index.html">
<link rel="canonical" href="site/index.html">
<title>${esc(curso.curso)}</title>
${iconoPestana('')}
</head>
<body>
<p>Redirigiendo al aula… si no pasa nada, entrá a <a href="site/index.html">site/index.html</a>.</p>
</body>
</html>
`,
    'utf8',
  );

  const readmeOk = actualizarReadme(paginas);

  console.log('\nSitio generado en site/');
  console.log('  index.html             (redireccion para GitHub Pages)');
  console.log('  site/index.html');
  console.log('  site/estilos.css');
  console.log('  site/favicon.svg');
  console.log('  site/buscador.js');
  console.log(`  site/secciones/*.html  (${paginas.length} páginas)`);
  console.log(`  README.md              ${readmeOk ? 'índice actualizado' : '(sin marcadores, no se tocó)'}`);
  console.log('\nAbrilo con doble clic en site/index.html\n');

  for (const aviso of avisos) console.log(`  ⚠ ${aviso}`);
}

main();
