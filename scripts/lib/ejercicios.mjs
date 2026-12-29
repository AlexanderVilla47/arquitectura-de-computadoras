// Lee data/ejercicios-examenes.md y lo convierte en temas con ejercicios.
// El formato está explicado al principio de ese archivo.

import { esc, hrefDeRuta, slug } from './util.mjs';

const DIR_FIGURAS = 'data/figuras/';

/** "~X" y "~(A + B)" pasan a ir con la barra de negado arriba; admite anidados. */
function formula(texto) {
  let salida = '';
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] !== '~') {
      salida += esc(texto[i]);
      continue;
    }
    let fin = i + 2;
    if (texto[i + 1] === '(') {
      let nivel = 1;
      while (fin < texto.length && nivel > 0) {
        if (texto[fin] === '(') nivel++;
        if (texto[fin] === ')') nivel--;
        fin++;
      }
      if (nivel) throw new Error(`Paréntesis sin cerrar en la fórmula: ${texto}`);
    }
    salida += `<span class="neg">${formula(texto.slice(i + 1, fin))}</span>`;
    i = fin - 1;
  }
  return salida;
}

/** Programas de una página de resueltos: título de cada <details> y su código, ya escapado. */
function leerResueltos(html) {
  const programas = [];
  for (const [, titulo, codigo] of html.matchAll(/<summary>(.*?)<\/summary><pre><code[^>]*>([\s\S]*?)<\/code>/g)) {
    programas.push({ titulo: titulo.replace(/<[^>]+>/g, ''), codigo: codigo.replace(/[ \t]+$/gm, '').trim() });
  }
  return programas;
}

/** `leer` recibe la ruta de una fuente y devuelve su contenido. */
export function leerEjercicios(texto, leer) {
  const fuentes = new Map();
  const temas = [];
  const ids = new Set();
  const figuras = new Set();
  let tema = null;
  let ejercicio = null;

  const idUnico = (base) => {
    let id = base;
    for (let n = 2; ids.has(id); n++) id = `${base}-${n}`;
    ids.add(id);
    return id;
  };

  for (const linea of texto.replace(/<!--[\s\S]*?-->/, '').split(/\r?\n/)) {
    let m;
    if ((m = linea.match(/^\[fuente\] (\w+) = (.+)$/))) {
      fuentes.set(m[1], m[2].trim());
    } else if ((m = linea.match(/^# (.+)$/))) {
      tema = { titulo: m[1].trim(), id: idUnico(`tema-${slug(m[1])}`), nota: '', ejercicios: [] };
      temas.push(tema);
      ejercicio = null;
    } else if ((m = linea.match(/^## (.+)$/))) {
      ejercicio = { titulo: m[1].trim(), id: idUnico(`ej-${slug(m[1])}`), origenes: [], lineas: [] };
      tema.ejercicios.push(ejercicio);
    } else if (!ejercicio && (m = linea.match(/^> (.+)$/))) {
      tema.nota = m[1];
    } else if (ejercicio && (m = linea.match(/^@([FPR]) (.+)$/))) {
      ejercicio.origenes.push({ tipo: m[1], texto: m[2] });
    } else if (ejercicio && (m = linea.match(/^@S (\w+): (.+?)(?: \|\| (.+))?$/))) {
      ejercicio.resuelto = { fuente: m[1], titulo: m[2].trim(), nota: m[3] ?? '' };
    } else if (ejercicio) {
      ejercicio.lineas.push(linea);
    } else if (linea.trim()) {
      throw new Error(`Línea fuera de un ejercicio: ${linea}`);
    }
  }

  const rutaDe = (clave) => {
    const ruta = fuentes.get(clave);
    if (!ruta) throw new Error(`Fuente desconocida en ejercicios-examenes.md: [${clave}]`);
    return ruta;
  };
  const resueltos = new Map();
  const programaDe = ({ fuente, titulo }) => {
    if (!resueltos.has(fuente)) resueltos.set(fuente, leerResueltos(leer(rutaDe(fuente))));
    const hallados = resueltos.get(fuente).filter((p) => p.titulo.startsWith(titulo));
    if (hallados.length !== 1) throw new Error(`"${titulo}" coincide con ${hallados.length} programas de [${fuente}]`);
    return hallados[0].codigo;
  };
  const href = (clave, pagina, subida) => {
    const ruta = rutaDe(clave);
    const base = /^https?:/.test(ruta) ? ruta : hrefDeRuta(subida + ruta);
    return pagina ? `${base}#page=${pagina}` : base;
  };

  /** Negrita, código, links a otras páginas y links al original. */
  const enLinea = (t, subida) =>
    t
      .split(/(`[^`]+`)/)
      .map((parte) =>
        parte.startsWith('`')
          ? `<code>${formula(parte.slice(1, -1))}</code>`
          : esc(parte)
              .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
              .replace(/\[([^\]]+)\]\((\w+)\)/g, (_, rotulo, c) => `<a href="${href(c, null, subida)}">${rotulo}</a>`)
              .replace(/\[([a-z]+\d*)(?::(\d+))?\]/g, (_, c, p) => {
                const externo = /^https?:/.test(rutaDe(c));
                const nombre = externo ? 'página externa' : rutaDe(c).split('/').pop() + (p ? `, página ${p}` : '');
                return `<a class="ver" href="${href(c, p, subida)}" target="_blank" rel="noopener" title="${esc(nombre)}" aria-label="Ver el original: ${esc(nombre)}">ver</a>`;
              }),
      )
      .join('');

  const celdas = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

  const cuerpo = (lineas, subida) => {
    const html = [];
    for (let i = 0; i < lineas.length; ) {
      const l = lineas[i];
      let m;
      if (!l.trim()) {
        i++;
      } else if ((m = l.match(/^!\[(.+)\]\((.+)\)$/))) {
        figuras.add(DIR_FIGURAS + m[2]);
        html.push(`<img src="${hrefDeRuta(subida + DIR_FIGURAS + m[2])}" alt="${esc(m[1])}" loading="lazy">`);
        i++;
      } else if (l.startsWith('- ')) {
        const filas = [];
        while (i < lineas.length && lineas[i].startsWith('- ')) filas.push(`<li>${enLinea(lineas[i++].slice(2), subida)}</li>`);
        html.push(`<ul>${filas.join('')}</ul>`);
      } else if (l.startsWith('|')) {
        const filas = [];
        while (i < lineas.length && lineas[i].startsWith('|')) filas.push(celdas(lineas[i++]));
        const [cabeza, , ...resto] = /^-+$/.test(filas[1]?.[0] ?? '') ? filas : [null, null, ...filas];
        const mal = resto.find((f) => cabeza && f.length !== cabeza.length);
        if (mal) throw new Error(`Fila con otra cantidad de columnas: ${mal.join(' | ')}`);
        const fila = (f, e) => `<tr>${f.map((c) => `<${e}>${enLinea(c, subida)}</${e}>`).join('')}</tr>`;
        html.push(`<div class="tabla" tabindex="0"><table>${cabeza ? `<thead>${fila(cabeza, 'th')}</thead>` : ''}<tbody>${resto.map((f) => fila(f, 'td')).join('')}</tbody></table></div>`);
      } else {
        const parrafo = [];
        while (i < lineas.length && lineas[i].trim() && !/^(- |\||!\[)/.test(lineas[i])) parrafo.push(lineas[i++]);
        html.push(`<p>${enLinea(parrafo.join(' '), subida)}</p>`);
      }
    }
    return html.join('\n');
  };

  const plano = (t) => t.replace(/\[\w+(?::\d+)?\]/g, '').replace(/[`*|~]|-{3,}/g, ' ').replace(/\s+/g, ' ').trim();

  return {
    temas: temas.map((t) => ({
      ...t,
      ejercicios: t.ejercicios.map((e) => ({
        id: e.id,
        titulo: e.titulo,
        final: e.origenes.some((o) => o.tipo === 'F'),
        parcial: e.origenes.some((o) => o.tipo === 'P'),
        origenes: e.origenes,
        lineas: e.lineas,
        resuelto: e.resuelto && { codigo: programaDe(e.resuelto), nota: e.resuelto.nota },
        texto: plano([...e.origenes.map((o) => o.texto), ...e.lineas.filter((l) => !l.startsWith('!['))].join(' ')),
      })),
    })),
    total: temas.reduce((n, t) => n + t.ejercicios.length, 0),
    archivos: () => [...fuentes.values()].filter((r) => !/^https?:/.test(r)),
    figuras,
    enLinea,
    cuerpo,
  };
}
