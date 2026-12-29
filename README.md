# Arquitectura de Computadoras — UTN FRRE

Aula estática con todo el material de **Arquitectura de Computadoras**:
un roadmap para avanzar a tu ritmo, los 8 temas con sus videos, teoría, simuladores,
guías y cuestionarios juntos, y aparte los exámenes y los apuntes generales.

**Para usarla: abrí [`site/index.html`](site/index.html)** con doble clic. No necesita
servidor, ni internet, ni instalar nada.

---

## Cómo funciona

Hay dos fuentes: **las carpetas de material**, que dicen qué hay, y
**`data/organizacion.json`**, que dice en qué página y bloque va cada cosa.

```
carpetas de material  ──scan──>  data/curso.json ──┐
                                                   ├──build──>  site/
                          data/organizacion.json ──┘
```

| Comando | Qué hace |
|---|---|
| `npm run scan` | Regenera `data/curso.json` **desde cero**, pisando todo. |
| `npm run sync` | Actualiza `data/curso.json` **sin pisar** los títulos que editaste a mano. |
| `npm run build` | Genera `site/` y refresca el índice de este README. |
| `npm run actualizar` | `sync` + `build` de una. **Es el que vas a usar casi siempre.** |

Node 18 o superior. **Cero dependencias**: no hay `npm install` que hacer.

---

## Agregar material nuevo

### La forma fácil: la carpeta `_Entrada/`

Tirá los archivos en [`_Entrada/`](_Entrada/) sin pensar dónde van. La próxima vez
que corras `npm run sync` te los va a listar como *pendientes de clasificar*, y de
ahí se mueven a la sección que corresponda.

### La forma directa

1. Copiá el archivo dentro de la carpeta de la unidad, por ejemplo
   `Aula Cursado Especial/Archivos/4. ALU/`
2. Corré `npm run actualizar`
3. Ya aparece en el sitio, al final de su tema, en el bloque **Sin clasificar**,
   y el comando te lo avisa. Para ubicarlo bien, seguí el punto de abajo.

### Elegir dónde va algo y cómo se llama

Todo se maneja en `data/organizacion.json`. Cada página tiene bloques (`Entender`,
`Ver cómo funciona`, `Practicar`, `Comprobar`) y cada bloque, una lista ordenada:

```json
{ "archivo": "Aula Cursado Especial/Archivos/4. ALU/03-Guia ALU.pdf", "titulo": "Guía: ALU" }
```

- El orden de la lista es el orden en la página.
- Un material puede estar en más de una página: repetí la entrada.
- `titulo` y `descripcion` son opcionales. El archivo en disco no se toca.
- Los repetidos van en `ocultos`, con el motivo.

Después de editarlo, corré `npm run build`.

**Siempre usá `sync`, no `scan`.** `sync` respeta los títulos que hayas editado a
mano en `data/curso.json`; `scan` los borra y vuelve a poner el nombre del archivo.

### Agregar un link (video de YouTube, recurso del campus)

Creá o editá un `links.txt` dentro de la carpeta de la unidad. Cualquiera de estos
dos formatos funciona:

```
Video Resolución ejercicio 11 -> https://youtu.be/xxxxx

Video Explicación Ejercicio 5
https://youtu.be/yyyyy
```

### Cambiar los temas del roadmap

En `data/roadmap.json`, `seguro_en_teoria` es la lista de los temas que seguro toman,
agrupados por unidad; `pagina` dice a qué tema lleva y `nota` es opcional. `temas` es el
recorrido completo. Después corré `npm run build`.

### Agregar una unidad o una carpeta entera

- **Unidad nueva**: creá la carpeta `Aula Cursado Especial/Archivos/9. Lo que sea/`.
  Se detecta sola y se ordena por el número.
- **Carpeta suelta nueva**: agregá una entrada al array `EXTRAS` en
  [`scripts/scan.mjs`](scripts/scan.mjs) — son 5 líneas.

---

## Si borrás un archivo

`sync` no lo elimina del JSON: lo marca con `"faltante": true` y en el sitio
aparece tachado con un cartelito. Así te enterás de que algo se perdió en vez de
que desaparezca en silencio. Para sacarlo del todo, borrá el item de
`data/curso.json` a mano.

---

## Archivos pesados y material excluido

GitHub **rechaza** cualquier archivo de más de 100 MB y **avisa** arriba de 50 MB.
Ahora mismo no hay ninguno que se pase del límite duro.

| Archivo | Tamaño | Estado |
|---|---|---|
| `Recursos Extras/Teoria/Apunte Arquitectura.docx` | 85 MB | pasa, con aviso |
| `Recursos Extras/GuiaPracticaResueltaArquitectura.pdf` | 54 MB | pasa, con aviso |

La guía práctica resuelta pesaba **115 MB** y no entraba: son 154 páginas
escaneadas a 300 dpi, una imagen por página. Se recomprimió a 180 dpi calidad 82
con PyMuPDF y quedó en **54 MB** sin perder legibilidad — es material manuscrito
con diagramas a lápiz, así que se verificó la calidad antes de reemplazarlo. El
original sin tocar está en `_NoPublicar/Originales/`.

### Qué NO se publica


- **`_NoPublicar/Libros/`** — libros comerciales con derechos de autor
  (Stallings, Quiroga, Meinadier). Este repo es **público**: subirlos sería
  redistribuirlos, y eso puede terminar en un takedown de GitHub sobre la cuenta.
  Como material de estudio personal no hay problema — por eso quedan afuera del
  repo y no borrados.

`npm run scan` te avisa cada vez que aparece un archivo que se pasa del límite.

---

## Estructura del repo

```
Aula Cursado Especial/
  Archivos/<N>. <Tema>/     material de las 8 unidades (+ links.txt opcional)
  ImagenesOrden/            capturas del aula original, de referencia
  cronograma                planificación original del campus, de referencia
  Videos Teoria.docx        tabla de videos con sus links de YouTube
Recursos Extras/
  Teoria/                   apuntes completos y resúmenes
  Examenes/Finales/         finales: fotos, PDF y resueltos
  Examenes/Parciales/       parciales: enunciados y resueltos
  Material Propio/<N Tema>/ simuladores y apuntes propios, por tema
  Preparar el Final/        links a páginas de estudio
  *.pdf                     compilados y práctica suelta
_Entrada/                   buzón: tirá acá lo nuevo y después se clasifica
_NoPublicar/                fuera del repo: libros con copyright y originales
data/curso.json             inventario generado del material
data/ejercicios-examenes.md ejercicios de parciales y finales por tema (editable a mano)
data/figuras/               dibujos y circuitos de esos ejercicios
data/roadmap.json           temas del roadmap (editable a mano)
data/organizacion.json      dónde va cada cosa y cómo se llama (editable a mano)
scripts/
  scan.mjs                  disco  -> curso.json
  build.mjs                 curso.json + organizacion.json -> site/
  lib/                      lector de .docx, organización de páginas, utilidades
site/                       el sitio generado (no editar: se pisa en cada build)
```

El `Videos Teoria.docx` **se lee automáticamente**: se
abre con un lector de ZIP escrito en Node puro (`scripts/lib/docx.mjs`), así que
si actualizás el documento, `npm run actualizar` levanta la tabla nueva sola.

---

## Publicarlo en GitHub Pages

Settings → Pages → Source: `Deploy from a branch` → rama `main`, carpeta `/ (root)`.
El aula queda en `https://<usuario>.github.io/<repo>/site/`.

Tené en cuenta que el repo pesa ~424 MB. Anda, pero el `git clone` va a ser lento.

---

## Índice del curso

<!-- INDICE:INICIO -->
_Generado por `npm run build` — no lo edites a mano._

<details>
<summary><b>Roadmap</b></summary>

Cómo estudiar, el recorrido completo y los temas de teoría que seguro toman.

</details>

<details>
<summary><b>1. Sistemas de Numeración y Codificación</b></summary>

**Entender**

- [Teoría de Mauro: introducción a la arquitectura](https://www.youtube.com/watch?v=FB6VrGXU4N0)
- [Teoría de Mauro: codificación de la información](https://www.youtube.com/watch?v=rJL3HsV-lBk)
- [Teoría de Mauro: codificación (I)](https://www.youtube.com/watch?v=AR7f03055X0)
- [Teoría de Mauro: codificación (II) y combinacionales](https://www.youtube.com/watch?v=hqIV4yiuzHY)
- [Clase: codificación y Hamming](https://www.youtube.com/watch?v=7_SjaPZSfyE&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=1&pp=iAQB)
- [Clase: Hamming y combinacionales (1 de 4)](https://www.youtube.com/watch?v=fxc1kvNbM9A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=2&pp=iAQB0gcJCa0JAYcqIYzv)
- [Presentación: sistemas de numeración y codificación](Aula%20Cursado%20Especial/Archivos/1.%20Sistemas%20de%20Numeraci%C3%B3n%20y%20Codificaci%C3%B3n/02%20Sist%20Numeracion%20y%20Codificacion%20Power.pdf)
- [Cambios de base - guía](Recursos%20Extras/Material%20Propio/01%20Sistemas%20de%20Numeraci%C3%B3n/1%20Cambios%20de%20base%20-%20gu%C3%ADa.pdf)
- [Tabla ASCII y EBCDIC](Aula%20Cursado%20Especial/Archivos/1.%20Sistemas%20de%20Numeraci%C3%B3n%20y%20Codificaci%C3%B3n/02%20Tabla%20ASCII-EBCDIC.pdf)
- [Apunte de Nico: introducción, numeración y codificación](Recursos%20Extras/Teoria/U1y2%20NICO.pdf)

**Practicar**

- [Guía: sistemas de numeración](Aula%20Cursado%20Especial/Archivos/1.%20Sistemas%20de%20Numeraci%C3%B3n%20y%20Codificaci%C3%B3n/01%20Sist%20Numeracion%20y%20Codificacion%20Guia.pdf)
- [Guía de numeración: ejercicios resueltos](Aula%20Cursado%20Especial/Archivos/1.%20Sistemas%20de%20Numeraci%C3%B3n%20y%20Codificaci%C3%B3n/01%20Sist%20%20Numeraci%C3%B3n%20y%20Codificacion%20%20Resueltos.pdf)
- [Guía: codificación](Aula%20Cursado%20Especial/Archivos/1.%20Sistemas%20de%20Numeraci%C3%B3n%20y%20Codificaci%C3%B3n/00%20Codificacion%20Guia.pdf)
- [Codificación: ejercicios complementarios](Aula%20Cursado%20Especial/Archivos/1.%20Sistemas%20de%20Numeraci%C3%B3n%20y%20Codificaci%C3%B3n/00%20Codificaci%C3%B3n%20Ejercicios%20Complementarios.pdf)

**Comprobar**

- [Introducción y generaciones](Recursos%20Extras/Cuestionarios/01-introduccion.html)
- [Sistemas numéricos](Recursos%20Extras/Cuestionarios/02-sistemas-numericos.html)
- [Codificación y errores](Recursos%20Extras/Cuestionarios/03-codificacion.html)

</details>

<details>
<summary><b>2. Álgebra de Boole y Circuitos Combinacionales</b></summary>

**Entender**

- [Teoría de Mauro: codificación (II) y combinacionales](https://www.youtube.com/watch?v=hqIV4yiuzHY)
- [Reglas de Boole sin memorizar](https://www.youtube.com/watch?v=vOSCevaytLA&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=7&pp=iAQB)
- [Karnaugh: cómo se construye el mapa](https://www.youtube.com/watch?v=nIgIREYHbx4&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=4&pp=iAQB0gcJCa0JAYcqIYzv)
- [Karnaugh: cómo agrupar los globos](https://www.youtube.com/watch?v=vacBsx_ZljY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=5&pp=iAQB)
- [Karnaugh: cómo nombrar los globos](https://www.youtube.com/watch?v=9dd6eW6-p1M&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=6&pp=iAQB)
- [Clase: Hamming y combinacionales (1 de 4)](https://www.youtube.com/watch?v=fxc1kvNbM9A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=2&pp=iAQB0gcJCa0JAYcqIYzv)
- [Clase: combinacionales (2 de 4)](https://www.youtube.com/watch?v=oXysrypVWT8&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=9&pp=iAQB)
- [Clase: combinacionales (3 de 4)](https://www.youtube.com/watch?v=db0wj1N--Iw&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=8&pp=iAQB0gcJCa0JAYcqIYzv)
- [Clase: combinacionales (4 de 4)](https://www.youtube.com/watch?v=KmLKZ-SpzlQ&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=10&pp=iAQB)

**Practicar**

- [Guía de autoestudio: lógica](Aula%20Cursado%20Especial/Archivos/2.%20Algebra%20de%20Boole%20y%20Circuitos%20Combinacionales/00%20Logica%20Guia%20Autoestudio.pdf)
- [Guía de lógica resuelta](Aula%20Cursado%20Especial/Archivos/2.%20Algebra%20de%20Boole%20y%20Circuitos%20Combinacionales/00%20Logica%20Guia%20Resuelta.pdf)
- [Guía: circuitos combinacionales](Aula%20Cursado%20Especial/Archivos/2.%20Algebra%20de%20Boole%20y%20Circuitos%20Combinacionales/01%20Combinacionales%20Guia.pdf)
- [Combinacionales: ejercicio 4 resuelto](Aula%20Cursado%20Especial/Archivos/2.%20Algebra%20de%20Boole%20y%20Circuitos%20Combinacionales/01%20Combinacionales-Ej4.pdf)
- [Comparador de 4 bits: ejercicio 11 resuelto](Aula%20Cursado%20Especial/Archivos/2.%20Algebra%20de%20Boole%20y%20Circuitos%20Combinacionales/01%20Combinacionales%20Comparador%20de%204%20bits.pdf)
- [Comparador de 4 bits: video del ejercicio 11](https://drive.google.com/file/d/1GFWp-C5nn-bWs50dAUi_knfZ-R8OD5M3/view?usp=sharing)
- [Lógica y combinacionales: guía resuelta externa](Aula%20Cursado%20Especial/Archivos/2.%20Algebra%20de%20Boole%20y%20Circuitos%20Combinacionales/02%20Logica%20y%20Combinacionales%20Guia%20Resuelta%20Externa.pdf)

**Comprobar**

- [Álgebra de Boole](Recursos%20Extras/Cuestionarios/04-algebra-de-boole.html)
- [Circuitos combinacionales](Recursos%20Extras/Cuestionarios/05-combinacionales.html)

</details>

<details>
<summary><b>3. Circuitos Secuenciales</b></summary>

**Entender**

- [Teoría de Mauro: circuitos secuenciales](https://www.youtube.com/watch?v=F6nis6ZnLQU)
- [Teoría de Mauro: secuenciales II: flip flop](https://www.youtube.com/watch?v=ZM6P_jJiW9g)
- [Teoría de Mauro: buses y registros](https://www.youtube.com/watch?v=yeZdvzL6mGI)
- [Clase: circuitos secuenciales I](https://www.youtube.com/watch?v=VXX3jLUjJCQ&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=11&pp=iAQB)
- [Clase: circuitos secuenciales II](https://www.youtube.com/watch?v=6uRqHk3jAxg&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=13&pp=iAQB)
- [Biestables: funcionamiento y tabla](https://www.youtube.com/watch?v=Q29XnzI5G0k&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=14&pp=iAQB0gcJCa0JAYcqIYzv)
- [Contadores y descontadores](https://www.youtube.com/watch?v=E8I03zIU7tA&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=12&pp=iAQB)
- [Conversión y redefinición de biestables](https://www.youtube.com/watch?v=WIjwT9LepEE&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=15&pp=iAQB)
- [Secuenciales con entrada en serie I](https://www.youtube.com/watch?v=qzYIJL4bYrk&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=16&pp=iAQB)
- [Secuenciales con entrada en serie II](https://www.youtube.com/watch?v=QVj6zCwkDTQ&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=17&pp=iAQB)

**Ver cómo funciona**

- [Poner a 0 y a 1 con biestables D y T](Recursos%20Extras/Material%20Propio/03%20Circuitos%20Secuenciales/1%20Poner%20a%200%20y%20a%201%20con%20biestables%20D%20y%20T.html)

**Practicar**

- [Guía: circuitos secuenciales](Aula%20Cursado%20Especial/Archivos/3.%20Circuitos%20Secuenciales/02%20Secuenciales%20Guia.pdf)
- [Secuenciales: ejercicio 5 bis resuelto](Aula%20Cursado%20Especial/Archivos/3.%20Circuitos%20Secuenciales/02%20Secuenciales-Ejecicio5%20bis.pdf)
- [Contador 3, 2, 9, 7, 1, 0, 8, 6: video del ejercicio 5](https://youtu.be/8FPMyRe-NH8)
- [Entrada en serie: video de planteo](https://youtu.be/WNrSS4RMujA)
- [Ejercicios complementarios 3 y 4: video de planteo](https://youtu.be/32Nifrj8lrg)
- [Clase de ejercicios I](https://www.youtube.com/watch?v=lOPADeQ4RM0&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=18&pp=iAQB0gcJCa0JAYcqIYzv)
- [Clase de ejercicios II](https://www.youtube.com/watch?v=pj_t_Tf7oPY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=19&pp=iAQB)
- [Secuenciales: más ejercicios resueltos](Recursos%20Extras/EJERCICIOS%20RESUELTOS%20DE%20SECUENCIALES.pdf)
- [Separador de vigas: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/EJ1_PARCIAL.pdf)
- [Alarma con temporizador: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/EJERCICIO_Alarma.pdf)
- [Comparador de dos números en serie: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/Ejercicio%202.pdf)
- [Semáforo con pulsador peatonal: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/ARQ_FinalPractica_Diciembre_2025.pdf)

**Comprobar**

- [Circuitos secuenciales](Recursos%20Extras/Cuestionarios/06-secuenciales.html)

</details>

<details>
<summary><b>4. ALU</b></summary>

**Entender**

- [Teoría de Mauro: ALU de ABACUS](https://www.youtube.com/watch?v=F6TijvGL1Wk)
- [Teoría de Mauro: unidad de punto flotante](https://www.youtube.com/watch?v=L13o3Tx7OUg)
- [Teoría de Mauro: producto y división](https://www.youtube.com/watch?v=QJX36W2zLlQ)
- [Clase: ALU y suma](https://www.youtube.com/watch?v=4vzIbbw5kjc&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=20&pp=iAQB)
- [Clase: sumadores BCD](https://www.youtube.com/watch?v=PbXA3gbA3Bw&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=21&pp=iAQB)
- [Clase: operaciones y carga forzada](https://www.youtube.com/watch?v=pVWVH0sLw3Y&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=23&pp=iAQB0gcJCa0JAYcqIYzv)
- [Clase: ALU, memoria central y signo](https://www.youtube.com/watch?v=e4jHukp62gY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=24&pp=iAQB)
- [Clase: ALU e introducción a la memoria central](https://www.youtube.com/watch?v=tXEY-9wbM9A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=25&pp=iAQB)
- [Presentación: sumador quinario y sumador BCD](Aula%20Cursado%20Especial/Archivos/4.%20ALU/ALU-3SumQuinario-BCD.pdf)
- [Presentación: carga forzada con biestables JK, D y T](Aula%20Cursado%20Especial/Archivos/4.%20ALU/Carga%20Forzada.pdf)
- [Multiplicador y divisor - introducción](Recursos%20Extras/Material%20Propio/04%20ALU/2%20Multiplicador%20y%20divisor%20-%20introducci%C3%B3n.html)
- [Teoría redactada: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/1%20Teor%C3%ADa%20redactada%20para%20el%20parcial.pdf)
- [Apunte de Nico: ALU, memoria y unidad de control](Recursos%20Extras/Teoria/U3%20NICO.pdf)

**Ver cómo funciona**

- [Operador de suma flotante](Recursos%20Extras/Material%20Propio/04%20ALU/1%20Operador%20de%20suma%20flotante.html)
- [Multiplicador por suma y desplazamiento](Recursos%20Extras/Material%20Propio/04%20ALU/3%20Multiplicador%20por%20suma%20y%20desplazamiento.html)
- [Multiplicador celular](Recursos%20Extras/Material%20Propio/04%20ALU/4%20Multiplicador%20celular.html)
- [Divisor por resta y desplazamiento](Recursos%20Extras/Material%20Propio/04%20ALU/5%20Divisor%20por%20resta%20y%20desplazamiento.html)

**Practicar**

- [Guía: ALU](Aula%20Cursado%20Especial/Archivos/4.%20ALU/03-Guia%20ALU.pdf)
- [Mini ALU: ejercicio 5 resuelto](Aula%20Cursado%20Especial/Archivos/4.%20ALU/ALU-Ejercicio5-Mini%20ALU.pdf)

**Comprobar**

- [Unidad aritmético-lógica](Recursos%20Extras/Cuestionarios/08-alu.html)

</details>

<details>
<summary><b>5. Memoria Central</b></summary>

**Entender**

- [Teoría de Mauro: jerarquías de memoria](https://www.youtube.com/watch?v=1L7_Hkbmruo)
- [Teoría de Mauro: núcleos magnéticos, estáticas y dinámicas](https://www.youtube.com/watch?v=9PtzI_juHbA)
- [Teoría de Mauro: memorias 2D, 3D y 2½D](https://www.youtube.com/watch?v=tTJMzhr_5Cg)
- [Teoría de Mauro: direccionamientos](https://www.youtube.com/watch?v=Xg8W9cMag_U)
- [Clase: ALU e introducción a la memoria central](https://www.youtube.com/watch?v=tXEY-9wbM9A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=25&pp=iAQB)
- [Clase: memoria central (1 de 2)](https://www.youtube.com/watch?v=yhpzvWDRhM4&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=28&pp=iAQB)
- [Clase: memoria central (2 de 2)](https://www.youtube.com/watch?v=cVGrX93lEUo&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=29&pp=iAQB)
- [Presentación: memoria central, versión completa](Aula%20Cursado%20Especial/Archivos/5.%20Memoria%20Central/04-IntroMC%20(1).pdf)
- [Presentación: memoria central, versión corta](Aula%20Cursado%20Especial/Archivos/5.%20Memoria%20Central/04-IntroMC.pdf)
- [Teoría redactada: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/1%20Teor%C3%ADa%20redactada%20para%20el%20parcial.pdf)
- [Apunte de Nico: ALU, memoria y unidad de control](Recursos%20Extras/Teoria/U3%20NICO.pdf)

**Practicar**

- [Tabla de memoria 2D, 2½D y 3D](Recursos%20Extras/Material%20Propio/05%20Memoria%20Central/1%20Tabla%20de%20memoria%202D%2C%202%C2%BDD%20y%203D.html)
- [Guía: memoria central](Aula%20Cursado%20Especial/Archivos/5.%20Memoria%20Central/04-Guia%20Memoria%20Central.pdf)

**Comprobar**

- [Memoria central](Recursos%20Extras/Cuestionarios/09-memoria-central.html)

</details>

<details>
<summary><b>6. Unidad de Control</b></summary>

**Entender**

- [Teoría de Mauro: ruta de datos](https://www.youtube.com/watch?v=DE3GcYnI3II)
- [Teoría de Mauro: ruta de datos I](https://www.youtube.com/watch?v=_2kVqrubzng)
- [Teoría de Mauro: el secuenciador (ruta de datos II)](https://www.youtube.com/watch?v=AIWH0O9aI1g)
- [Teoría de Mauro: el secuenciador (ruta de datos III)](https://www.youtube.com/watch?v=bvIoU-jbT_c)
- [Teoría de Mauro: modelo de Wilkes](https://www.youtube.com/watch?v=UAac3iJ3VRc)
- [Clase: introducción a la unidad de control](https://www.youtube.com/watch?v=2gaW51ybRoI&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=27&pp=iAQB0gcJCa0JAYcqIYzv)
- [Clase: unidad de control (1 de 2)](https://www.youtube.com/watch?v=dwaUTG1oI1U&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=30&pp=iAQB)
- [Clase: unidad de control (2 de 2)](https://www.youtube.com/watch?v=PktryKiy6wU&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=31&pp=iAQB)
- [Presentación: unidad de control](Aula%20Cursado%20Especial/Archivos/6.%20Unidad%20de%20Control/05-IntroUC%20(1).pdf)
- [Teoría redactada: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/1%20Teor%C3%ADa%20redactada%20para%20el%20parcial.pdf)
- [Apunte de Nico: ALU, memoria y unidad de control](Recursos%20Extras/Teoria/U3%20NICO.pdf)

**Ver cómo funciona**

- [Distribuidor y secuenciador](Recursos%20Extras/Material%20Propio/06%20Unidad%20de%20Control/1%20Distribuidor%20y%20secuenciador.html)
- [Ecuaciones LEC y SRM](Recursos%20Extras/Material%20Propio/06%20Unidad%20de%20Control/2%20Ecuaciones%20LEC%20y%20SRM.html)

**Practicar**

- [Guía: unidad de control](Aula%20Cursado%20Especial/Archivos/6.%20Unidad%20de%20Control/05-GuiaUC.pdf)
- [Formato de instrucción - procedimiento](Recursos%20Extras/Material%20Propio/06%20Unidad%20de%20Control/3%20Formato%20de%20instrucci%C3%B3n%20-%20procedimiento.pdf)

**Comprobar**

- [Unidad de control](Recursos%20Extras/Cuestionarios/10-unidad-de-control.html)

</details>

<details>
<summary><b>7. Lenguaje de Máquina</b></summary>

**Entender**

- [Teoría de Mauro: RISC/CISC y lenguaje de máquina](https://www.youtube.com/watch?v=e10fMEpXHbk)
- [Teoría de Mauro: canales](https://www.youtube.com/watch?v=7_WCPcLicQs)
- [Teoría de Mauro: canales I](https://www.youtube.com/watch?v=nM3GGI9sHlk)
- [Teoría de Mauro: canales II](https://www.youtube.com/watch?v=KgTjRGx2-q8)
- [Clase: lenguaje de máquina](https://www.youtube.com/watch?v=oI5Oaq6hDw0&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=32&pp=iAQB)
- [Clase: uso de índices](https://www.youtube.com/watch?v=-J-ISd_xBwI&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=33&pp=iAQB)
- [Clase: direccionamiento indexado y con base](https://www.youtube.com/watch?v=8ReBwVOV19s&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=34&pp=iAQB)
- [Clase: recorrido de memoria](https://www.youtube.com/watch?v=8tbcAhEzNhc&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=35&pp=iAQB)
- [Mapa de lenguaje de máquina](Recursos%20Extras/Material%20Propio/08%20Lenguaje%20de%20M%C3%A1quina/1%20Mapa%20de%20lenguaje%20de%20m%C3%A1quina.html)
- [Teoría explicada - lenguaje de máquina y 8086](Recursos%20Extras/Material%20Propio/08%20Lenguaje%20de%20M%C3%A1quina/2%20Teor%C3%ADa%20explicada%20-%20lenguaje%20de%20m%C3%A1quina%20y%208086.html)
- [Presentación: introducción a lenguaje de máquina](Aula%20Cursado%20Especial/Archivos/7.%20Lenguaje%20de%20M%C3%A1quina/06-IntroLengMaquina-05.pdf)
- [Presentación: multiplicación en lenguaje de máquina](Aula%20Cursado%20Especial/Archivos/7.%20Lenguaje%20de%20M%C3%A1quina/06-IntroLengMaquina-Multi.pdf)

**Practicar**

- [Cómo resolver el ejercicio](Recursos%20Extras/Material%20Propio/08%20Lenguaje%20de%20M%C3%A1quina/3%20C%C3%B3mo%20resolver%20el%20ejercicio.html)
- [Guía: lenguaje de máquina](Aula%20Cursado%20Especial/Archivos/7.%20Lenguaje%20de%20M%C3%A1quina/06-GuiaLenguajeMaquina.pdf)
- [Ejercicio resuelto - mayor valor](Recursos%20Extras/Material%20Propio/08%20Lenguaje%20de%20M%C3%A1quina/4%20Ejercicio%20resuelto%20-%20mayor%20valor.pdf)

**Comprobar**

- [Lenguaje de máquina](Recursos%20Extras/Cuestionarios/11-lenguaje-de-maquina.html)

</details>

<details>
<summary><b>8. Assembler</b></summary>

**Entender**

- [Teoría de Mauro: arquitectura 8086/88 y assembler](https://www.youtube.com/watch?v=BCvq-S622qk)
- [Clase: procesador 8086 y 8088 (1 de 4)](https://www.youtube.com/watch?v=trp0d5mtG_A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=36&t=1088s&pp=iAQB)
- [Clase: procesador 8086 (2 de 4)](https://www.youtube.com/watch?v=8P1K0NE6PAg&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=37&pp=iAQB)
- [Clase: Assembler e interrupciones (3 de 4)](https://www.youtube.com/watch?v=yHmN1IkOMjo&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=38&pp=iAQB)
- [Clase: Assembler (4 de 4)](https://www.youtube.com/watch?v=7TzLDVMO8jE&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=39&pp=iAQB)
- [Presentación: 8086](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/Presentacion%208086.pdf)
- [Resumen propio del 8086](Recursos%20Extras/Teoria/8086%20resumen%20propio.pdf)
- [Arquitectura del 8086, resumida](Recursos%20Extras/Teoria/Arquitectura%208086.pdf)

**Ver cómo funciona**

- [Diagrama interactivo del 8086](Recursos%20Extras/Material%20Propio/09%208086%20y%20Assembler/1%20Diagrama%20interactivo%20del%208086.html)
- [Simulador de instrucciones](Recursos%20Extras/Material%20Propio/09%208086%20y%20Assembler/2%20Simulador%20de%20instrucciones.html)
- [Respuestas de examen del 8086](Recursos%20Extras/Material%20Propio/09%208086%20y%20Assembler/3%20Respuestas%20de%20examen%20del%208086.html)

**Practicar**

- [Guía: Assembler](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/Guia%20de%20TP%20Assembler.pdf)
- [Assembler: ejercicios básicos resueltos](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/EjerciciosResueltos_basicos.pdf)
- [Assembler: ejercicios resueltos](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/Assembler%20Ejercicios%20Resueltos.pdf)
- [Clase de ejercicios: control de flujo](https://www.youtube.com/watch?v=ei00SzlrtvA&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=40&pp=iAQB0gcJCa0JAYcqIYzv)
- [Assembler - parciales y finales](Recursos%20Extras/Material%20Propio/09%208086%20y%20Assembler/6%20Assembler%20-%20parciales%20y%20finales.html)

**Comprobar**

- [Assembler 8086](Recursos%20Extras/Cuestionarios/12-assembler.html)

**Tener a mano**

- [Assembler - chuleta](Recursos%20Extras/Material%20Propio/09%208086%20y%20Assembler/5%20Assembler%20-%20chuleta.pdf)
- [Resumen de instrucciones y saltos](Recursos%20Extras/Material%20Propio/09%208086%20y%20Assembler/4%20Resumen%20de%20instrucciones%20y%20saltos.pdf)
- [Resumen de instrucciones del 8086](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/RESUMEN%20instrucciones_8086.pdf)
- [Resumen de directivas](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/RESUMEN%20DIRECTIVAS%20(1).xlsx)
- [Código: partes del programa y modos de direccionamiento](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/PartesProgramayModosDir%20(1).zip)
- [Código: ejemplos de saltos](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/Ejemplos%20de%20Saltos.zip)
- [Instalador de Emu8086](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/Emu8086%20Setup%20(1).zip)
- [Manual de Emu8086 (en inglés)](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/emu8086.pdf)
- [Material complementario del 8086](Aula%20Cursado%20Especial/Archivos/8.%20Assembler/8086%20Material%20Complementario-20260915.zip)

</details>

<details>
<summary><b>Exámenes</b></summary>

[177 ejercicios de finales y parciales, por tema](data/ejercicios-examenes.md)

**Qué toman**

- [Ranking de temas de teoría, 2019 a 2022](Recursos%20Extras/ranking%20temas%20%202019%20a%202022.pdf)
- [Final teórico: análisis de 21 exámenes y apunte](https://claude.ai/artifact/VFch6YUXcjnCFj8DMXtvUR)

**Finales: originales**

- [Final práctico del 17-12-2026](Recursos%20Extras/Examenes/Finales/Final%2017-12-2026%20-%20enunciado.html)
- [Final del 06-03-2025](Recursos%20Extras/Examenes/Finales/Final%202025-03-06.jpg)
- [Final del 27-02-2025](Recursos%20Extras/Examenes/Finales/Final%202025-02-27.jpg)
- [Final del 20-02-2025](Recursos%20Extras/Examenes/Finales/Final%202025-02-20.jpg)
- [Final del 03-08-2023](Recursos%20Extras/Examenes/Finales/Final%202023-08-03.jpg)
- [Ejercicio de la alarma (sin fecha)](Recursos%20Extras/Examenes/Finales/Final%20sin%20fecha%20-%20alarma.jpg)

**Finales: resueltos y para practicar**

- [Separador de vigas: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/EJ1_PARCIAL.pdf)
- [Semáforo con pulsador peatonal: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/ARQ_FinalPractica_Diciembre_2025.pdf)
- [Alarma con temporizador: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/EJERCICIO_Alarma.pdf)
- [Comparador de dos números en serie: ejercicio resuelto](Recursos%20Extras/Examenes/Finales/Ejercicio%202.pdf)
- [Ejercicios de finales agrupados por tema](Recursos%20Extras/Examenes/Finales/Ejercicios%20de%20Examenes%20Finales%20-%20Arquitectura%20de%20Computadoras%20-%20By%20Geradem.pdf)
- [Finales prácticos: 75 ejercicios por tema](https://claude.ai/artifact/Tkhbp2MRymcW7zz9NkbLec)
- [Final: laboratorios, simulacros y flashcards](https://claude.ai/artifact/FTC3EEscvF89Y3L5U2zQhd)

**Parciales: originales**

- [Primer parcial resuelto](Recursos%20Extras/Examenes/Parciales/1er%20parcial%20resuelto.pdf)
- [Segundo parcial resuelto](Recursos%20Extras/Examenes/Parciales/2do%20parcial%20resuelto%20(1).pdf)
- [Tercer parcial resuelto](Recursos%20Extras/Examenes/Parciales/3er%20parcial%20resuelto.pdf)
- [Primer parcial: enunciados de varios años](Recursos%20Extras/Examenes/Parciales/09.%20Compilado%201er%20parcial.pdf)
- [Parciales anteriores](Recursos%20Extras/Cuestionarios/07-parciales-anteriores.html)

**Repasar antes del parcial**

- [Clase de repaso para el primer parcial](https://www.youtube.com/watch?v=nAs4gyHMfXY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=22&pp=iAQB)
- [Clase de consulta para el recuperatorio](https://www.youtube.com/watch?v=pu6gx_6tR_k&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=26&pp=iAQB)
- [Teoría redactada: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/1%20Teor%C3%ADa%20redactada%20para%20el%20parcial.pdf)
- [Teoría en versión simple: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/2%20Teor%C3%ADa%20en%20versi%C3%B3n%20simple.pdf)
- [Respuestas cortas: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/3%20Respuestas%20cortas.pdf)
- [Esquema de repaso: ALU, memoria y unidad de control](Recursos%20Extras/Material%20Propio/07%20Repaso%202do%20Parcial%20(ALU%2C%20memoria%20y%20UC)/4%20Esquema%20de%20repaso%20con%20palabras%20clave.html)

</details>

<details>
<summary><b>Apuntes generales</b></summary>

**Para empezar**

- [Teoría para el final](Recursos%20Extras/Teoria/Arquitectura%20-%20Teoria%20para%20final.pdf)
- [Apunte definitivo](Recursos%20Extras/Teoria/APUNTE%20TEORIA%20DEFINITIVO%20(1).pdf)

**Apuntes completos**

- [Apunte de Nicolás Alegre (2019)](Recursos%20Extras/Teoria/Apunte%20Arq%20de%20Comp%20(2019)%20-%20Nicol%C3%A1s%20Alegre.pdf)
- [Apunte de Albiach y Galliardi (2017)](Recursos%20Extras/Teoria/Apunte%20Arq%20de%20Computadoras%20UTN%20FRRE%202017.pdf)
- [Mega apunte de Mariano](Recursos%20Extras/Teoria/Mega%20apunte%20de%20Mariano.pdf)
- [Apunte de Black](Recursos%20Extras/Teoria/Apunte%20Arquitectura_Black.pdf)
- [Apunte de Aldo](Recursos%20Extras/Teoria/Apunte%20Arquitectura%20Aldo.pdf)
- [Resumen de Majo y Martín](Recursos%20Extras/Teoria/ResumenArqui_majoymartin.pdf)
- [Teoría completa con listas de videos](Recursos%20Extras/Teoria/ARQUITECTURA%20-%20TEORIA.pdf)
- [Resumen para el final, de UTN Córdoba (2015)](Recursos%20Extras/Teoria/Resumen_final_aco.pdf)

**Apuntes por unidad**

- [Apunte de Nico: introducción, numeración y codificación](Recursos%20Extras/Teoria/U1y2%20NICO.pdf)
- [Apunte de Nico: ALU, memoria y unidad de control](Recursos%20Extras/Teoria/U3%20NICO.pdf)

**Práctica de toda la materia**

- [Guía práctica resuelta a mano](Recursos%20Extras/GuiaPracticaResueltaArquitectura.pdf)

**Versiones en Word para editar**

- [Apunte definitivo, en Word](Recursos%20Extras/Teoria/APUNTE%20TEORIA.docx)
- [Apunte de Aldo, en Word](Recursos%20Extras/Teoria/Apunte%20Arquitectura.docx)

</details>

<details>
<summary><b>Todos los videos</b></summary>

**TEORÍA DE MAURO**

- [Introducción a la arquitectura](https://www.youtube.com/watch?v=FB6VrGXU4N0)
- [Codificación de la información](https://www.youtube.com/watch?v=rJL3HsV-lBk)
- [Codificación (I)](https://www.youtube.com/watch?v=AR7f03055X0)
- [Codificación (II) y combinacionales](https://www.youtube.com/watch?v=hqIV4yiuzHY)
- [Circuitos secuenciales](https://www.youtube.com/watch?v=F6nis6ZnLQU)
- [Secuenciales II: flip flop](https://www.youtube.com/watch?v=ZM6P_jJiW9g)
- [Buses y registros](https://www.youtube.com/watch?v=yeZdvzL6mGI)
- [ALU de ABACUS](https://www.youtube.com/watch?v=F6TijvGL1Wk)
- [Unidad de punto flotante](https://www.youtube.com/watch?v=L13o3Tx7OUg)
- [Producto y división](https://www.youtube.com/watch?v=QJX36W2zLlQ)
- [Jerarquías de memoria](https://www.youtube.com/watch?v=1L7_Hkbmruo)
- [Núcleos magnéticos, estáticas y dinámicas](https://www.youtube.com/watch?v=9PtzI_juHbA)
- [Memorias 2D, 3D y 2½D](https://www.youtube.com/watch?v=tTJMzhr_5Cg)
- [Direccionamientos](https://www.youtube.com/watch?v=Xg8W9cMag_U)
- [Ruta de datos](https://www.youtube.com/watch?v=DE3GcYnI3II)
- [Ruta de datos I](https://www.youtube.com/watch?v=_2kVqrubzng)
- [El secuenciador (ruta de datos II)](https://www.youtube.com/watch?v=AIWH0O9aI1g)
- [El secuenciador (ruta de datos III)](https://www.youtube.com/watch?v=bvIoU-jbT_c)
- [Modelo de Wilkes](https://www.youtube.com/watch?v=UAac3iJ3VRc)
- [RISC/CISC y lenguaje de máquina](https://www.youtube.com/watch?v=e10fMEpXHbk)
- [Canales](https://www.youtube.com/watch?v=7_WCPcLicQs)
- [Canales I](https://www.youtube.com/watch?v=nM3GGI9sHlk)
- [Canales II](https://www.youtube.com/watch?v=KgTjRGx2-q8)
- [Arquitectura 8086/88 y assembler](https://www.youtube.com/watch?v=BCvq-S622qk)

**CODIFICACIÓN Y CIRCUITOS COMBINACIONALES**

- [Practica, Clase Nro 1: Codificación y Hamming](https://www.youtube.com/watch?v=7_SjaPZSfyE&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=1&pp=iAQB)
- [Hamming y combinacionale 1/4](https://www.youtube.com/watch?v=fxc1kvNbM9A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=2&pp=iAQB0gcJCa0JAYcqIYzv)
- [Combinacionales 2/4](https://www.youtube.com/watch?v=oXysrypVWT8&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=9&pp=iAQB)
- [¿Cómo se construye un mapa de Karnaugh?](https://www.youtube.com/watch?v=nIgIREYHbx4&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=4&pp=iAQB0gcJCa0JAYcqIYzv)
- [¿Cómo inflar los GLOBOS en un mapa de karnaugh?](https://www.youtube.com/watch?v=vacBsx_ZljY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=5&pp=iAQB)
- [¿Cómo nombrar los globos de Karnaugh?](https://www.youtube.com/watch?v=9dd6eW6-p1M&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=6&pp=iAQB)
- [Reglas de Boole sin memorizar](https://www.youtube.com/watch?v=vOSCevaytLA&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=7&pp=iAQB)
- [Clase Nro 3: Circuitos combinacionales 3/4](https://www.youtube.com/watch?v=db0wj1N--Iw&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=8&pp=iAQB0gcJCa0JAYcqIYzv)
- [Clase Nro 4 Circuitos Combinacionales 4/4](https://www.youtube.com/watch?v=KmLKZ-SpzlQ&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=10&pp=iAQB)

**CIRCUITOS SECUENCIALES**

- [Circuitos Secuenciales I](https://www.youtube.com/watch?v=VXX3jLUjJCQ&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=11&pp=iAQB)
- [Secuenciales II](https://www.youtube.com/watch?v=6uRqHk3jAxg&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=13&pp=iAQB)
- [Contadores y descontadores](https://www.youtube.com/watch?v=E8I03zIU7tA&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=12&pp=iAQB)
- [Biestable Funcionamiento y tabla, Circuito Secuencial](https://www.youtube.com/watch?v=Q29XnzI5G0k&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=14&pp=iAQB0gcJCa0JAYcqIYzv)
- [Secuenciales Conversion y Redificion](https://www.youtube.com/watch?v=WIjwT9LepEE&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=15&pp=iAQB)
- [Secuenciales Seriales](https://www.youtube.com/watch?v=qzYIJL4bYrk&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=16&pp=iAQB)
- [Secuenciales Seriales II](https://www.youtube.com/watch?v=QVj6zCwkDTQ&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=17&pp=iAQB)
- [Ejercicios de Secuenciales](https://www.youtube.com/watch?v=lOPADeQ4RM0&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=18&pp=iAQB0gcJCa0JAYcqIYzv)
- [Ejercicios de Secuenciales II](https://www.youtube.com/watch?v=pj_t_Tf7oPY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=19&pp=iAQB)

**ALU Y MEMORIA CENTRAL**

- [ALU, SUMA](https://www.youtube.com/watch?v=4vzIbbw5kjc&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=20&pp=iAQB)
- [ALU Sumadores BCD](https://www.youtube.com/watch?v=PbXA3gbA3Bw&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=21&pp=iAQB)
- [Repaso previo al 1er parcial](https://www.youtube.com/watch?v=nAs4gyHMfXY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=22&pp=iAQB)
- [ALU Operaciones y Carga forzada](https://www.youtube.com/watch?v=pVWVH0sLw3Y&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=23&pp=iAQB0gcJCa0JAYcqIYzv)
- [ALU, MC, SIGNO](https://www.youtube.com/watch?v=e4jHukp62gY&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=24&pp=iAQB)
- [ALU e Introducción a la Memoria Central](https://www.youtube.com/watch?v=tXEY-9wbM9A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=25&pp=iAQB)
- [Memoria Central 1/2](https://www.youtube.com/watch?v=yhpzvWDRhM4&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=28&pp=iAQB)
- [Memoria Central 2/2](https://www.youtube.com/watch?v=cVGrX93lEUo&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=29&pp=iAQB)
- [Clase de consulta previo a Recuperatorio](https://www.youtube.com/watch?v=pu6gx_6tR_k&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=26&pp=iAQB)

**UNIDAD DE CONTROL, LENGUAJE DE MÁQUINA E INTEL 8086**

- [Introducción Unidad de Control](https://www.youtube.com/watch?v=2gaW51ybRoI&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=27&pp=iAQB0gcJCa0JAYcqIYzv)
- [Unidad de Control 1/2](https://www.youtube.com/watch?v=dwaUTG1oI1U&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=30&pp=iAQB)
- [Unidad de Control 2/2](https://www.youtube.com/watch?v=PktryKiy6wU&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=31&pp=iAQB)
- [Lenguaje de Maquina](https://www.youtube.com/watch?v=oI5Oaq6hDw0&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=32&pp=iAQB)
- [Lenguaje de Maquina Uso de Indices](https://www.youtube.com/watch?v=-J-ISd_xBwI&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=33&pp=iAQB)
- [Lenguaje de Maquina Direccionamiento Indexado y Base](https://www.youtube.com/watch?v=8ReBwVOV19s&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=34&pp=iAQB)
- [Lenguaje de Maquina recorrido de memoria](https://www.youtube.com/watch?v=8tbcAhEzNhc&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=35&pp=iAQB)
- [Procesador intel 8086 & 8088 (Parte 1/4)](https://www.youtube.com/watch?v=trp0d5mtG_A&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=36&t=1088s&pp=iAQB)
- [Procesador Intel 8086 (2/4)](https://www.youtube.com/watch?v=8P1K0NE6PAg&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=37&pp=iAQB)
- [Procesador Intel Assambler II Interrupciones (3/4)](https://www.youtube.com/watch?v=yHmN1IkOMjo&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=38&pp=iAQB)
- [Procesador Inten Asambler (4/4)](https://www.youtube.com/watch?v=7TzLDVMO8jE&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=39&pp=iAQB)
- [Ejercicios Complementarios Control de Flujo](https://www.youtube.com/watch?v=ei00SzlrtvA&list=PLnfu22OUNLKA4JOROay711pZN0WpZIYSi&index=40&pp=iAQB0gcJCa0JAYcqIYzv)

</details>
<!-- INDICE:FIN -->
