// Roadmap interactivo. El build lo incrusta en site/secciones/00-roadmap.html.
(function () {
  var CLAVE = 'arqui-roadmap-puntajes';
  var MAXIMO = 5;
  var TIPOS = [['teoria', 'Teoría'], ['practica', 'Práctica']];
  var NIVELES = [
    [5, 'Primero: importancia 5'],
    [4, 'Después: importancia 4'],
    [3, 'Si te queda tiempo: importancia 3'],
  ];

  var publicado = JSON.parse(document.getElementById('datos-roadmap').textContent);
  var raiz = document.getElementById('roadmap');
  var contenido = document.getElementById('roadmap-lista');
  var nota = document.getElementById('roadmap-nota');
  var salida = document.getElementById('roadmap-salida');
  var estado = document.getElementById('roadmap-estado');
  var propios = leer();
  var vista = location.hash === '#critico' ? 'critico' : 'completo';
  var filtro = 'ambas';
  var editando = false;

  function leer() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAVE));
      return v && typeof v === 'object' ? v : {};
    } catch (e) { return {}; }
  }
  function guardar() {
    try {
      if (Object.keys(propios).length) localStorage.setItem(CLAVE, JSON.stringify(propios));
      else localStorage.removeItem(CLAVE);
      return true;
    } catch (e) { return false; }
  }
  function valido(n) { return Number.isInteger(n) && n >= 0 && n <= MAXIMO; }
  function puntaje(s, tipo) {
    var mio = propios[s.id] && propios[s.id][tipo];
    return valido(mio) ? mio : s[tipo];
  }
  function puntuar(s, tipo, n) {
    var mios = propios[s.id] || {};
    // Solo se guarda lo que difiere de lo publicado.
    if (n === s[tipo]) delete mios[tipo]; else mios[tipo] = n;
    if (Object.keys(mios).length) propios[s.id] = mios; else delete propios[s.id];
    estado.textContent = guardar()
      ? 'Guardado en este navegador.'
      : 'Este navegador no permite guardar. Copiá los puntajes antes de cerrar la página.';
  }
  function crear(etiqueta, clase, texto) {
    var n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }

  function escala(s, tema, tipo, nombre) {
    var valor = puntaje(s, tipo);
    var caja = crear('span', 'escala ' + tipo);
    caja.appendChild(crear('span', 'escala-nom', nombre));
    var puntos = crear('span', 'escala-puntos');
    if (editando) {
      puntos.setAttribute('role', 'group');
      puntos.setAttribute('aria-label', nombre + ' de ' + s.titulo);
    } else {
      puntos.setAttribute('role', 'img');
      puntos.setAttribute('aria-label', nombre + ': ' + (valor ? valor + ' de ' + MAXIMO : 'sin puntaje'));
    }
    for (var n = 1; n <= MAXIMO; n++) puntos.appendChild(punto(s, tema, tipo, n, valor));
    caja.appendChild(puntos);
    caja.appendChild(crear('span', 'escala-num', valor ? String(valor) : '–'));
    return caja;
  }
  function punto(s, tema, tipo, n, valor) {
    var p = crear(editando ? 'button' : 'span', 'punto' + (n <= valor ? ' lleno' : ''));
    if (!editando) return p;
    p.type = 'button';
    p.id = [s.id, tipo, n].join('-');
    p.setAttribute('aria-label', n === valor ? 'Quitar puntaje ' + n : 'Puntuar ' + n);
    p.setAttribute('aria-pressed', String(n === valor));
    p.addEventListener('click', function () {
      puntuar(s, tipo, n === valor ? 0 : n);
      // Solo se redibuja esta fila: si se reordenara acá, el tema saltaría de lugar.
      p.closest('li').replaceWith(filaDe(s, tema));
      actualizarControles();
      var otra = document.getElementById(p.id);
      if (otra) otra.focus();
    });
    return p;
  }

  function filaDe(s, tema) {
    var li = crear('li', 'subtema');
    var texto = crear('div', 'subtema-txt');
    var a = crear('a', 'fila-nom', s.titulo);
    a.href = (s.pagina || tema.id) + '.html';
    texto.appendChild(a);
    texto.appendChild(crear('span', 'fila-desc', (vista === 'critico' ? tema.titulo + '. ' : '') + s.motivo));
    li.appendChild(texto);
    var notas = crear('div', 'subtema-notas');
    TIPOS.forEach(function (t) {
      if (vista === 'completo' || filtro === 'ambas' || filtro === t[0]) notas.appendChild(escala(s, tema, t[0], t[1]));
    });
    li.appendChild(notas);
    return li;
  }
  function grupo(titulo, filas) {
    contenido.appendChild(crear('h2', 'grupo', titulo));
    var ul = crear('ul', 'lista');
    filas.forEach(function (f) { ul.appendChild(f); });
    contenido.appendChild(ul);
  }

  function dibujarCritico() {
    var todos = [];
    publicado.temas.forEach(function (tema) {
      tema.subtemas.forEach(function (s) {
        var t = puntaje(s, 'teoria');
        var p = puntaje(s, 'practica');
        todos.push({
          s: s, tema: tema,
          valor: filtro === 'ambas' ? Math.max(t, p) : puntaje(s, filtro),
          suma: t + p,
        });
      });
    });
    todos.sort(function (a, b) { return b.valor - a.valor || b.suma - a.suma; });
    var hay = false;
    NIVELES.forEach(function (nivel) {
      var filas = todos.filter(function (x) { return x.valor === nivel[0]; });
      if (!filas.length) return;
      hay = true;
      grupo(nivel[1], filas.map(function (x) { return filaDe(x.s, x.tema); }));
    });
    if (!hay) contenido.appendChild(crear('p', 'vacio', 'No hay temas con puntaje 3 o más. Tocá "Puntuar temas" para marcarlos.'));
  }

  function dibujar() {
    contenido.textContent = '';
    if (vista === 'critico') dibujarCritico();
    else publicado.temas.forEach(function (tema, i) {
      grupo((i + 1) + '. ' + tema.titulo, tema.subtemas.map(function (s) { return filaDe(s, tema); }));
    });
    actualizarControles();
  }

  function actualizarControles() {
    var cambios = Object.keys(propios).length > 0;
    nota.textContent = vista === 'critico'
      ? 'Si tenés poco tiempo, empezá por acá. Se ordena según los puntajes. Es orientativo, no una garantía.'
      : 'Todos los temas, en orden y sin plazos: avanzá a tu ritmo.';
    raiz.querySelectorAll('[data-vista]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.vista === vista));
    });
    raiz.querySelectorAll('[data-filtro]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.filtro === filtro));
    });
    document.getElementById('roadmap-filtros').hidden = vista !== 'critico';
    var editar = document.getElementById('roadmap-editar');
    editar.setAttribute('aria-pressed', String(editando));
    editar.textContent = editando ? 'Terminar' : 'Puntuar temas';
    document.getElementById('roadmap-ayuda').hidden = !editando;
    document.getElementById('roadmap-propios').hidden = !cambios;
    raiz.classList.toggle('editando', editando);
    if (!cambios) salida.hidden = true;
  }

  function paraPublicar() {
    var copia = JSON.parse(JSON.stringify(publicado));
    copia.temas.forEach(function (tema) {
      tema.subtemas.forEach(function (s) {
        var t = puntaje(s, 'teoria');
        var p = puntaje(s, 'practica');
        s.teoria = t;
        s.practica = p;
      });
    });
    return JSON.stringify(copia, null, 2) + '\n';
  }

  raiz.querySelectorAll('[data-vista]').forEach(function (b) {
    b.addEventListener('click', function () { vista = b.dataset.vista; dibujar(); });
  });
  raiz.querySelectorAll('[data-filtro]').forEach(function (b) {
    b.addEventListener('click', function () { filtro = b.dataset.filtro; dibujar(); });
  });
  document.getElementById('roadmap-editar').addEventListener('click', function () {
    editando = !editando;
    estado.textContent = '';
    dibujar();
  });
  document.getElementById('roadmap-copiar').addEventListener('click', function () {
    var campo = salida.querySelector('textarea');
    campo.value = paraPublicar();
    salida.hidden = false;
    campo.select();
    var aMano = function () { estado.textContent = 'No se pudo copiar solo. El texto quedó seleccionado: copialo con Ctrl+C.'; };
    if (!navigator.clipboard) { aMano(); return; }
    navigator.clipboard.writeText(campo.value).then(function () {
      estado.textContent = 'Puntajes copiados.';
    }, aMano);
  });
  document.getElementById('roadmap-restaurar').addEventListener('click', function () {
    if (!confirm('¿Descartar tus puntajes y volver a los publicados?')) return;
    propios = {};
    guardar();
    estado.textContent = 'Volviste a los puntajes publicados.';
    dibujar();
  });
  window.addEventListener('hashchange', function () {
    if (location.hash !== '#critico' && location.hash !== '#completo') return;
    vista = location.hash.slice(1);
    dibujar();
  });

  dibujar();
})();
