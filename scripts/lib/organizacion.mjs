// Cruza el material que hay (data/curso.json) con el lugar que le toca
// (data/organizacion.json) y devuelve las páginas listas para publicar.

const clave = (item) => item.archivo ?? item.url;

/** Lo que no tiene lugar asignado se muestra igual, en un bloque aparte. */
const SIN_CLASIFICAR = 'Sin clasificar';
const PAGINA_POR_DEFECTO = '90-apuntes-teoria';

const PROPIAS = {
  '90-apuntes-teoria': { titulo: 'Apuntes generales', subtitulo: 'Los que cubren toda la materia', tipo: 'archivos' },
  '91-finales-parciales': { titulo: 'Exámenes', subtitulo: 'Finales, parciales y repaso', tipo: 'cuestionarios' },
};

const sinNumero = (titulo) => titulo.replace(/^\s*\d+\s*[.\-–]\s*/, '');

export function organizar(curso, organizacion, roadmap) {
  const avisos = [];
  const material = new Map();
  const seccionDe = new Map();
  for (const s of curso.secciones) {
    for (const i of s.items) {
      material.set(clave(i), i);
      seccionDe.set(clave(i), s.id);
    }
  }

  const ubicados = new Set((organizacion.ocultos ?? []).map(clave));
  const paginas = [];
  const secciones = new Map(curso.secciones.map((s) => [s.id, s]));

  paginas.push({
    id: '00-roadmap',
    grupo: 'inicio',
    tipo: 'roadmap',
    titulo: 'Roadmap',
    nombre: 'Roadmap',
    subtitulo: 'Importante: cómo estudiar',
    datos: roadmap,
    items: [],
  });

  for (const def of organizacion.paginas) {
    const base = { ...secciones.get(def.id), ...PROPIAS[def.id] };
    if (def.titulo) base.titulo = def.titulo;
    const bloques = def.bloques.map((b) => ({
      titulo: b.titulo,
      items: b.items.flatMap((ref) => {
        const item = material.get(clave(ref));
        if (!item) {
          avisos.push(`Está en organizacion.json pero no en el material: ${clave(ref)}`);
          return [];
        }
        ubicados.add(clave(ref));
        return [{ ...item, ...ref, original: item.titulo }];
      }),
    }));
    paginas.push({ ...base, id: def.id, nombre: sinNumero(base.titulo), bloques });
  }

  // Una carpeta de unidad nueva todavía no tiene página: se le crea una.
  for (const s of curso.secciones) {
    if (s.grupo === 'unidades' && !paginas.some((p) => p.id === s.id)) {
      paginas.push({ ...s, nombre: sinNumero(s.titulo), bloques: [] });
    }
  }

  for (const [k, item] of material) {
    if (ubicados.has(k)) continue;
    const pagina =
      paginas.find((p) => p.bloques && p.id === seccionDe.get(k)) ??
      paginas.find((p) => p.id === PAGINA_POR_DEFECTO);
    avisos.push(`Sin clasificar, va al final de "${pagina.nombre}": ${k}`);
    let bloque = pagina.bloques.find((b) => b.titulo === SIN_CLASIFICAR);
    if (!bloque) pagina.bloques.push((bloque = { titulo: SIN_CLASIFICAR, items: [] }));
    bloque.items.push(item);
  }

  // Lista completa de videos, en el orden en que se dictaron.
  const videos = curso.secciones.find((s) => s.tipo === 'videos');
  if (videos) {
    const grupos = new Map();
    for (const i of videos.items) grupos.set(i.grupo, [...(grupos.get(i.grupo) ?? []), i]);
    paginas.push({
      ...videos,
      titulo: 'Todos los videos',
      nombre: 'Todos los videos',
      subtitulo: 'En el orden en que se dictaron',
      bloques: [...grupos].map(([titulo, items]) => ({ titulo, items })),
    });
  }

  for (const p of paginas) {
    if (!p.bloques) continue;
    p.bloques = p.bloques.filter((b) => b.items.length);
    p.items = p.bloques.flatMap((b) => b.items);
  }

  return { paginas, avisos };
}
