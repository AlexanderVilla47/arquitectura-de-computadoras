<!--
Ejercicios de parciales y finales, por tema. De acá sale la página "Exámenes".
Después de editar: npm run build

  # Tema            ## Ejercicio            > Nota del tema
  @F fuente         sale marcada como Final      @P fuente   como Parcial
  @R texto          resolución
  @S clave: título || nota   programa resuelto: el que empieza con ese título en la página [clave]
  [clave] o [clave:página]   link al original (las claves están abajo)
  ![descripción](figura.jpg) figura guardada en data/figuras/
  `~X` y `~(A + B)` dentro de una fórmula: negado, con la barra arriba
  Tablas, listas con "- ", **negrita** y `código`.
-->
[fuente] f261217 = Recursos Extras/Examenes/Finales/Final 17-12-2026 - enunciado.html
[fuente] f250306 = Recursos Extras/Examenes/Finales/Final 2025-03-06.jpg
[fuente] f250227 = Recursos Extras/Examenes/Finales/Final 2025-02-27.jpg
[fuente] f250220 = Recursos Extras/Examenes/Finales/Final 2025-02-20.jpg
[fuente] f230803 = Recursos Extras/Examenes/Finales/Final 2023-08-03.jpg
[fuente] falarma = Recursos Extras/Examenes/Finales/Final sin fecha - alarma.jpg
[fuente] ger = Recursos Extras/Examenes/Finales/Ejercicios de Examenes Finales - Arquitectura de Computadoras - By Geradem.pdf
[fuente] vigas = Recursos Extras/Examenes/Finales/EJ1_PARCIAL.pdf
[fuente] alarma = Recursos Extras/Examenes/Finales/EJERCICIO_Alarma.pdf
[fuente] ej2 = Recursos Extras/Examenes/Finales/Ejercicio 2.pdf
[fuente] sem = Recursos Extras/Examenes/Finales/ARQ_FinalPractica_Diciembre_2025.pdf
[fuente] p1 = Recursos Extras/Examenes/Parciales/1er parcial resuelto.pdf
[fuente] p2 = Recursos Extras/Examenes/Parciales/2do parcial resuelto (1).pdf
[fuente] p3 = Recursos Extras/Examenes/Parciales/3er parcial resuelto.pdf
[fuente] comp = Recursos Extras/Examenes/Parciales/09. Compilado 1er parcial.pdf
[fuente] asm = Recursos Extras/Material Propio/09 8086 y Assembler/6 Assembler - parciales y finales.html
[fuente] lab = https://claude.ai/artifact/FTC3EEscvF89Y3L5U2zQhd
[fuente] pract = https://claude.ai/artifact/Tkhbp2MRymcW7zz9NkbLec
[fuente] roadmap = site/secciones/00-roadmap.html

# Códigos y Hamming

## Decodificar un mensaje en Hamming de 12 bits
@P Primer parcial, casi todos los años
@F Finales, 10 a 15%
Determinar si el mensaje es correcto y, si no lo es, indicar la posición del error y corregirlo. Extraer los bits de paridad y descifrar la información según los códigos que se piden.

| Mensaje | Códigos pedidos | Dónde se tomó |
|---|---|---|
| `110111001011` | Aiken | Parcial 24-09-2011, tema 1 (15%) [p1:10] |
| `110111001011` | ASCII, Gray, Aiken y exceso en 3 | Parcial 05-10-2023, tema 1 (20%) [comp:12] |
| `0100100011..` (los dos últimos bits no se leen en la foto) | Gray | Parcial 24-09-2011, tema 2 (15%) [p1:10] |
| `111110101010` | Gray | Parcial 05-07-2013, tema 1 (15%) [p1:39] |
| `111110101010` | Exceso en 3, 84-2-1, Gray y ASCII | Parcial 05-09-2015, tema 2 (20%) [comp:8] |
| `111110101010` | 84-2-1, Gray y ASCII | Final sin fecha (10%) [ger:2] |
| `001100100010` | Aiken, Gray y ASCII | Parcial 06-09-2014, tema 1 (20%) [p1:20] |
| `001100100010` | ASCII, Gray, exceso en 3 y Aiken | Parcial 05-10-2023, tema 2 (20%) [comp:13] |
| `010011110111` | Exceso en 3, 84-2-1, Gray y ASCII | Parcial 05-09-2015, tema 1 (20%) [p1:1] |
| `010011110111` | Exceso en 3 (número de dos dígitos) | Final sin fecha (10%) [ger:2] |
| `000011100101` | Exceso en 3, Gray y ASCII | Parcial 02-06-2016, tema 2 (20%) [p1:44] |
| `101010000101` | BCD, Gray y ASCII | Parcial 04-10-2024, tema 1 (20%) [comp:14] |
| `101010000101` | ASCII, Gray y Aiken | Finales 12-12-2024, ej. 3 y 18-12-2025, ej. 2 (10%) [pract] |
| `101010000101` | Gray y Aiken (número de dos dígitos) | Final sin fecha (10%) [ger:2] |
| `101010000101` | Gray (número de dos dígitos) | Final sin fecha (15%) [ger:2] |
| `011011100000` | Exceso en 3, Gray y EBCDIC | Parcial 17-05-2025, tema 1 (15%) [comp:15] |
| `010100110010` | Gray, 84-2-1 y ASCII | Parcial 17-05-2025, tema 2 (15%) [comp:16] |

## Decodificar un mensaje en Hamming de 16 y 17 bits
@P Primer parcial 2022 y 2026
@F Final 27-02-2025, ej. 2 (10%) [f250227]
Mismo procedimiento, con más bits de paridad.

| Mensaje | Qué se pide además | Dónde se tomó |
|---|---|---|
| `00100111010011110` | Aiken, exceso en 3 y Gray. Codificar en ASCII octal la cadena FIN | Parcial 21-05-2022, tema A (25%) [comp:9] |
| `00111001100101010` | Aiken, exceso en 3 y Gray. Codificar en ASCII octal la cadena FIN | Parcial 21-05-2022, tema B (25%) [comp:10] |
| `00100111010011110` | Aiken, exceso en 3 y Gray. Codificar en ASCII octal la cadena PARCIAL | Parcial sin fecha (25%) [comp:11] |
| `0011010000110101` | Exceso en 3, Gray y ASCII, a partir de la cadena original sin corregir | Parcial 16-05-2026, tema 1 (20%) [comp:17] |
| `0011011000110101` | Exceso en 3, Gray y ASCII, a partir de la cadena original sin corregir | Parcial 16-05-2026, tema 2 (20%) [comp:18] |
| `00010110011101100` | Explicar cada paso y decir qué número es si está en Gray | Final 27-02-2025 (10%) [f250227] |
| `11101010001101100` | Explicar cada paso y decir qué número es si está en Aiken | Final sin fecha (10%) (por el resto del examen, sería el 08-07-2020) [pract] |

## Hamming y pasaje directo entre bases
@F Final 03-08-2023, ej. 3 (10%) [f230803]
@F 20-12-2018, ej. 1 (10%) [pract]
@F Sin fecha (10%), recopilación de Geradem [ger:2]
Verificar con el método de Hamming si la cadena `100011000011000` es correcta. Si no lo es, indicar la posición del error y extraer los bits de paridad.
- Final 03-08-2023: los bits restantes están en base 9; convertirlos a base 3 por pasaje directo.
- Final 20-12-2018: igual, de base 9 a base 3. En la transcripción la cadena tiene un cero menos: `10001100011000`.
- Otra versión: los bits restantes están en octal; convertirlos a hexadecimal por pasaje directo.

## Codificar un número y aplicarle Hamming
@F Finales de 2026 y sin fecha, 10 a 15%
@P Primer parcial sin fecha, ej. 3 [p1:25] [p1:40] [p1:42]
Representar el número en el código pedido y después codificar el resultado con Hamming.

| Número | Código | Dónde se tomó |
|---|---|---|
| 467 | Aiken | Final 10-06-2026, ej. 2 (10%) [pract] |
| 743 | Gray (no aclara si es por dígito o del número binario) | Final 05-03-2026, ej. 1 (10%) [pract] |
| 625 | Aiken | Final 19-02-2026, ej. 3 (15%) [pract] |
| 386 | Aiken | Final sin fecha, ej. 2 (10%) (por el resto del examen, sería el 18-02-2021) [pract] |
| 81 | Gray | Parcial, serie A, tema 1 [p1:25] |
| 81 | BCD (corregido a mano sobre EBCDIC) | Parcial, serie A, tema 2 [p1:25] |
| 74 | 84-2-1 | Parcial, serie B, tema 1 [p1:40] |
| 81 | Aiken | Parcial, serie B, tema 2 [p1:41] |
| 79 | 84-2-1 | Parcial, serie C, tema 1 [p1:42] |
| 79 | ASCII | Parcial, serie C, tema 2 [p1:43] |

## Codificar −52
@F Sin fecha (10%), recopilación de Geradem [ger:2]
a) Codificar el número −52 en Aiken, exceso en 3 y BCD zoneado y empaquetado con signo.
b) Al valor obtenido en Aiken, aplicarle Hamming.

# Álgebra de Boole y circuitos combinacionales

## Simplificar una función con las leyes del álgebra de Boole
@P Primer parcial, casi todos los años
Simplificar indicando en cada paso la ley aplicada.

| Función | Se pide además | Dónde se tomó |
|---|---|---|
| `F = X~ZY + (X~ZY + Z~X)[Y(Z + X) + ~YZ + ~YX~Z]` | | Parcial 24-09-2011, tema 1 (15%) [p1:10] |
| `F = (X + ~Y~X)(XZ + X~ZY + X~Z~Y)` | | Parcial 24-09-2011, tema 2 (15%) [p1:10] |
| `F = X~ZY + (X~ZY + Z~X)[Y(Z + X) + ~YZ + X~Y~Z]` | Expresarla con NAND | Parcial 05-07-2013, tema 1 (15%) [p1:39] |
| `F = xyz~w + xz(~y~w + y~z) + ~x(yw + z~w) + ~(x(y + z))` | Solo con NAND | Parcial 06-09-2014, tema 1 (15%) [p1:20]; sin fecha, serie B, tema 1 (NAND y NOT) [p1:40] |
| `F = X·~Y·(~X + Z)·(YZ + X~Y)` | Solo con NAND | Parcial 02-06-2016, tema 2 (15%) [p1:44] |
| `S = ~(~(C·D) + A) + A + C·D + A·B` | | Parcial 05-10-2023, tema 1 (20%) [comp:12] |
| `S = ~(W·[X + Y·(Z + ~W)])` | | Parcial 05-10-2023, tema 2 (20%) [comp:13] |
| `F = ~(A ⊕ ~D) + ~((A~B + C)(AB + ~CD)) + ~(C + B)` | | Parcial 17-05-2025, tema 1 (25%) [comp:15] |
| `F = ~((~(A·B·~C) + ~B + C)·(~(A·C) + B) + ~A)` | | Parcial 17-05-2025, tema 2 (25%) [comp:16] |
| `[(A + ~BC)(A + B)(C + D) + (~A + B)(A + ~B)(C + D) + AB~C]·(A + B + ~B)(C + ~C)` | | Parcial 16-05-2026, tema 1 (20%) [comp:17] |
| `[(A + B)(~A + C)(B + C) + (A + ~C)(~A + D)(C + D) + AB~D]·(A + B + ~B)(C + D + ~D)` | | Parcial 16-05-2026, tema 2 (20%) [comp:18] |
| `F = ~D~CA + ~D~A + ~DB + D~B + ~B~A + ~C~BA + ~D~BA` | Dibujar el circuito con NAND | Parcial sin fecha, serie A, tema 1 (10%) [p1:25] |
| `F = CA + ~D~CB + D~C~A + ~DCB + DCA + D~B~A + ~CB~A + CBA + D~BA + ~C~A` | Dibujar el circuito con NAND y ORX | Parcial sin fecha, series A y B, tema 2 [p1:25] [p1:41] |

## Simplificar por Karnaugh y dibujar con un solo tipo de compuerta
@P Primer parcial 05-09-2015

| Función | Compuertas | Dónde se tomó |
|---|---|---|
| `F = A~B + A·~(B ⊗ C) + B(B ⊗ C)` | NAND | Parcial 05-09-2015, tema 1 (15%) [p1:1] |
| `F = (~A + ~B) + C(A ⊗ B) + A(B ⊗ C)` | NOR | Parcial 05-09-2015, tema 2 (15%) [comp:8] |

El símbolo ⊗ está copiado como aparece en el enunciado.

## Obtener la función de un circuito y simplificarla (entradas A, B, C, D)
@P 21-05-2022, tema A, ej. 1 (30%) [comp:9]
@P Sin fecha, ej. 3 (20%) [comp:11]
Obtener la expresión del circuito y simplificarla con las leyes del álgebra de Boole, escribiendo en cada paso la ley aplicada. Dibujar el circuito simplificado con compuertas NAND.
![Circuito combinacional con entradas A, B, C y D](combinacional-abcd.jpg)

## Obtener la función de un circuito y simplificarla (entradas A, E, B, F)
@P 21-05-2022, tema B, ej. 1 (30%) [comp:10]
Obtener la expresión del circuito y simplificarla con las leyes del álgebra de Boole, escribiendo en cada paso la ley aplicada. Dibujar el circuito simplificado con compuertas NAND.
![Circuito combinacional con entradas A, E, B y F](combinacional-abef.jpg)

## Semáforo de una autopista con un camino de acceso
@P 21-05-2022, tema A, ej. 3 (45%) [comp:9]
Hay sensores de vehículos en los carriles C y D (camino principal, E-W) y en los carriles A y B (camino de acceso, N-S). Cada sensor da 0 si no pasa ningún vehículo y 1 si pasa alguno. El semáforo sigue esta lógica:
- a) E-W en verde siempre que C y D estén ocupados.
- b) E-W en verde siempre que C o D estén ocupados, pero A y B no lo estén.
- c) N-S en verde siempre que A y B estén ocupados, pero C y D no lo estén.
- d) N-S en verde cuando A y B estén ocupados en tanto que C y D estén vacantes.
- E-W en verde cuando no haya vehículos transitando.

Diseñar el circuito con entradas A, B, C y D y dos salidas, N/S y E/W, que pasen a 1 cuando la luz correspondiente esté en verde. Se pide tabla de verdad, simplificación por Karnaugh y circuito.
![Cruce de la autopista con el camino de acceso](semaforo-cruce.jpg)

## Control de cuatro motores de una fábrica de muebles
@P 21-05-2022, tema B, ej. 2 (45%) [comp:10]
Cuatro motores ponen en marcha una cinta transportadora (M1), su bomba de lubricación (M2), una sierra de cinta (M3) y una sierra de corte (M4). Cada interruptor Si pone en marcha o para el motor Mi.
- Cuando la cinta funciona, la lubricación debe funcionar: M1 funciona solo si S1 y S2 están activados.
- Las sierras no requieren lubricación, pero nunca deben funcionar al mismo tiempo. Si S3 y S4 se activan a la vez, el sistema se para por completo, incluidas la cinta y la lubricación.
- La cinta y la sierra de corte tampoco pueden funcionar al mismo tiempo.
- Ante cualquier condición no permitida, el control para completamente el sistema.

Se pide tabla de verdad, simplificación por Karnaugh y circuito.

## Detector de caracteres válidos
@P Sin fecha, serie C, ej. 2 (20%) [p1:42] [p1:43]
Diseñar un circuito combinacional que detecte los caracteres válidos del código.
- Tema 1: código Aiken, solo con compuertas NAND.
- Tema 2: código 84-2-1, solo con compuertas NOR.

# Biestables

## Tabla de excitación y conversión de un biestable dado por su ecuación
@P Primer parcial 2016 y de 2023 a 2026
Obtener la tabla de funcionamiento y la de excitación, y hacer la conversión pedida.

| Biestable | Ecuación | Conversión | Dónde se tomó |
|---|---|---|---|
| MN | `Q(t+1) = M·Q + N·~Q` | D a partir de MN | Parcial 02-06-2016, tema 2 (10%) [p1:44] |
| BC | `Q(t+1) = ~B·C + Q·(~B + C)` | A JK | Parcial 05-10-2023, tema 1 (15%) [comp:12] |
| KP | `Q(t+1) = ~P·Q + K·P·Q` | A D | Parcial 05-10-2023, tema 2 (15%) [comp:13] |
| UZ | `Q(t+1) = ~Z·(U + ~Q) + U·~Q` | JK a partir de UZ | Parcial 04-10-2024, tema 1 (20%) [comp:14] |
| AC | `Q(t+1) = A·~C + (Q ⊕ (~A·C))` | A T, y graficar | Parcial 17-05-2025, tema 1 (20%) [comp:15] |
| XR | `Q(t+1) = ~X·R + (Q ⊕ (X·R))` | A D, y graficar | Parcial 17-05-2025, tema 2 (20%) [comp:16] |
| YZ | `Q(t+1) = ~Y·~Z + Q·(~Y + ~Z)` | A D | Parcial 16-05-2026, tema 1 (20%) [comp:17] |
| BC | `Q(t+1) = B + Q·(~B + C)` | A T | Parcial 16-05-2026, tema 2 (20%) [comp:18] |

## Conversión de un biestable dado por su tabla
@P Primer parcial 2012, 2013 y sin fecha
@F Sin fecha (20%), recopilación de Geradem [ger:6]
Cada columna indica cuánto vale `Q(t+1)` para esa combinación de entradas.

| Biestable | 00 | 01 | 10 | 11 | Conversión | Dónde se tomó |
|---|---|---|---|---|---|---|
| PM | `Q` | 1 | 0 | `Q` | A partir de JK | Parcial 12-07-2012, tema 1 (30%) [p1:34] |
| MP | `Q` | `~Q` | `~Q` | 1 | A partir de JK | Parcial 12-07-2012, tema 2 (30%) [comp:4] |
| VW | `~Q` | 1 | `Q` | 0 | A T | Parcial 05-07-2013, tema 1 (15%) [p1:39] y final sin fecha [ger:6] |
| UP | `~Q` | `Q` | `Q` | 1 | A RS | Parcial sin fecha (15%) [comp:11] |

## Diseñar un biestable descripto con palabras
@P Primer parcial 2011 y sin fecha
- **XZ:** la entrada X es igual a la R de un RS y la Z es igual a la S negada. Construir las tablas de estado y excitación. Parcial 24-09-2011, tema 1 (20%) [p1:10]
- **SD:** la entrada S es igual a la J negada de un JK y la D es igual a la K. Construir las tablas de estado y excitación. Parcial 24-09-2011, tema 2 (10%) [p1:10]
- **VW a partir de JK:** si V = W mantiene el estado; si V ≠ W toma el valor de W. Serie A, tema 1 (10%) [p1:25]
- **PD a partir de RS:** con P = 0 cambia de estado solo si Q = 1; con P = 1 y D = 0 se pone a 1; con P = 1 y D = 1 cambia de estado. Serie A, tema 2 [p1:25]
- **D a partir de JK.** Serie B, tema 1 [p1:40]
- **JK a partir de D.** Serie B, tema 2 [p1:41]

## Dibujar un biestable con compuertas y explicarlo
@P Primer parcial 2011, 2014 y sin fecha
- RS sincrónico solo con NAND: funcionamiento y tabla. Parcial 24-09-2011, tema 1 (20%) [p1:10] y serie C, tema 1 (20%) [p1:42]
- JK sincrónico solo con NOR. Serie C, tema 2 (20%) [p1:43]
- JK amo-esclavo: cómo funciona y cuándo es necesario. Parcial 06-09-2014, tema 1 (20%) [p1:20]

# Analizar un circuito secuencial

> Pedido típico: a) tabla de estados; b) redefinir las entradas de los biestables con la tabla de excitación; c) simplificarlas; d) dibujar el circuito resultante; e) dibujar el diagrama de transición de estados. Si algún ejercicio pide algo distinto, lo aclara.

## Ecuaciones con T, D y JK (entrada E, salida S)
@P 06-09-2014, tema 1, ej. 2 (45%) [p1:20]
Pedido típico, más: f) ¿qué función cumple el circuito?
- `Ta = E·B·(A ⊕ C)`
- `Db = ~E·B + B·~(A ⊕ C) + ~E·~B·C`
- `Jc = E·(~A + ~B)`
- `Kc = ~(A ⊕ C)`
- `S = E·A·B·~C`

## Ecuaciones con JK, T y JK (entrada X, salida Z)
@P 05-07-2013, tema 1, ej. 3 (40%) [p1:39]
Pedido típico.
- `JA = B`
- `KA = B·C`
- `TB = (A ⊕ B)·X + C`
- `JC = A + ~B`
- `KC = X + (A ⊕ B)`
- `Z = C·~(A·B)`

## Ecuaciones con D, MN y JK (salida S)
@P 02-06-2016, tema 2, ej. 2 (35%) [p1:44]
Tabla de estados, redefinición y simplificación de las entradas y circuito. El biestable MN cumple `Q(t+1) = M·Q + N·~Q`.
- `DA = (C ⊕ B) + (~A·~C)`
- `MB = A·X + ~A·~C`
- `NB = A ⊕ (~C + X)`
- `JC = B ⊕ (A + ~X)`
- `KC = ~X + C`
- `S = ~(A·C·B) + C`

## Ecuaciones con JK, JK y T: primer bit, el de menor peso (tema 1)
@P 05-10-2023, tema 1, ej. 4 (45%) [comp:12]
Pedido típico, y determinar la función del circuito considerando que el primer bit que ingresa es el de menor peso.
- `JA = X·~A + ~X·B`
- `KA = A·B·C`
- `JB = ~X·~B + A·~B`
- `KB = ~X·~(A ⊕ C)`
- `TC = A·(~C + X·B)`
- `S = A·(X ⊕ B ⊕ C)`

## Ecuaciones con JK, JK y T: primer bit, el de menor peso (tema 2)
@P 05-10-2023, tema 2, ej. 4 (45%) [comp:13]
Pedido típico, y determinar la función del circuito considerando que el primer bit que ingresa es el de menor peso.
- `JA = ~A·B·~C + X·~A·~B·C`
- `KA = A`
- `JB = ~A·(X ⊕ C) + B`
- `KB = ~X·B + X·B·(A ⊕ C)`
- `TC = ~A·~(X ⊕ C) + ~X·~A·B + A·~B·C`
- `S = ~X·A·~C + X·A·(B ⊕ C)`

## Ecuaciones con JK, T y D, y circuito solo con NAND
@P 04-10-2024, tema 1, ej. 3 (45%) [comp:14]
Tabla de estados, redefinición y simplificación de las entradas y circuito solo con compuertas NAND.
- `JA = XBC`
- `KA = X + ~B`
- `TB = BC + C(X ⊕ A)`
- `DC = ~X·~(B ⊕ C) + XB~C`

## Ecuaciones con T y JK, dos entradas X e Y (tema 1)
@P 17-05-2025, tema 1, ej. 2 (40%) [comp:15]
Pedido típico.
- `Ta = ~(Y ⊕ ((~A·X) + B))`
- `Jb = (Y ⊕ X) ⊕ A`
- `Kb = (A·~((X·Y) + B)) + (B·X)`
- `S = A(~X + ~B)`

## Ecuaciones con T y JK, dos entradas X e Y (tema 2)
@P 17-05-2025, tema 2, ej. 2 (40%) [comp:16]
Pedido típico.
- `Tb = ~((X + (B·Y)) ⊕ A)`
- `Ka = (B·X) + (~(X + (A·B))·Y)`
- `Ja = (Y ⊕ B) ⊕ A`
- `S = A(Y + ~B)`

## Ecuaciones con RS, JK y T (entrada X, salida S)
@P 16-05-2026, tema 1, ej. 3 (40%) [comp:17]
Pedido típico, más: f) indicar la función del circuito, que analiza paquetes de 3 bits e ingresan por el de mayor peso.
- `Ra = (A·~B) + (A·B·~C) + (~A·B·C)`
- `Sa = ~A·((~B·C) + (~X·B·~C))`
- `Jb = (~A·(X ⊕ C)) + (A·B)`
- `Kb = (X ⊕ B) + (X·(A + (B·C)))`
- `Tc = (C·(~X + A)) + (~A·~(X ⊕ B))`
- `S = (A·C) + (X·((A·~B) + (B·C)))`

## Ecuaciones con RS, JK y T (entrada H, salida S)
@P 16-05-2026, tema 2, ej. 3 (40%) [comp:18]
Pedido típico, más: f) indicar la función del circuito, que analiza paquetes de 3 bits e ingresan por el de mayor peso.
- `Rx = (X·~Z) + (X·~Y·Z) + (~H·~Y·~Z)`
- `Sx = ((~H·Y·~Z) + (~Y·Z))·~X`
- `Jy = (~X·(H ⊕ Z)) + (X·Y)`
- `Ky = (Y·((H·X) + Z)) + (H ⊕ Y)`
- `Tz = (~X·~(H ⊕ Y)) + (Z·(~H + X))`
- `S = (H·((X·Y) + (Y·Z))) + (X·Z)`

## Circuito con JK, T y D (entrada X, salida Z)
@P 24-09-2011, tema 1, ej. 3 (40%) [p1:10]
@P Sin fecha, serie A, tema 1, ej. 1 (45%) [p1:25]
Pedido típico, a partir del circuito.
![Circuito secuencial con entrada X y salida Z](circuito-2011-t1.jpg)

## Circuito con dos JK, A y B (entradas X e Y, salida S)
@P 24-09-2011, tema 2, ej. 3 (40%) [p1:10]
Pedido típico, a partir del circuito.
![Circuito secuencial con dos biestables JK](circuito-2011-t2.jpg)

## Circuito con un biestable XY, un D y un JK
@P 05-09-2015, tema 1, ej. 2 (30%) y ej. 3 (15%) [p1:1]
Pedido típico, a partir del circuito. El biestable XY funciona así: 00 mantiene `Q`; 01 pone a 1; 10 pone a 0; 11 mantiene `Q`.

Ejercicio 3: ¿se puede usar un biestable XY en lugar del D de este circuito?
![Circuito secuencial con biestables XY, D y JK](circuito-2015-t1.jpg)

## Circuito con un D, un biestable AB y un JK
@P 05-09-2015, tema 2, ej. 2 (30%) y ej. 3 (15%) [comp:8]
Pedido típico, a partir del circuito. El biestable AB cumple `Q(t+1) = A·~Q + B·Q`.

Ejercicio 3: ¿se puede sustituir el biestable AB por un D?
![Circuito secuencial con biestables D, AB y JK](circuito-2015-t2.jpg)

## Circuito con JK, T y D (entrada E, salida W)
@P Sin fecha, serie A, tema 2, ej. 1 (45%) [p1:25]
Pedido típico, a partir del circuito.
![Circuito secuencial con entrada E y salida W](circuito-ew.jpg)

## Circuito con JK, T y D (entrada H, salida S)
@P Sin fecha, serie B, tema 1, ej. 1 [p1:40]
Pedido típico, a partir del circuito.
![Circuito secuencial con entrada H y salida S](circuito-hs.jpg)

## Circuito con JK, D y T (salida F)
@P Sin fecha, serie B, tema 2, ej. 1 [p1:41]
Pedido típico, a partir del circuito.
![Circuito secuencial con biestables JK, D y T y salida F](circuito-jk-d-t.jpg)

## Circuito con JK y D (entradas M y S, salida F)
@P Sin fecha, serie C, tema 1, ej. 1 [p1:42]
Pedido típico, a partir del circuito.
![Circuito secuencial con entradas M y S y salida F](circuito-ms-f.jpg)

## Circuito con RS y D (entradas Y y Z, salida X)
@P Sin fecha, serie C, tema 2, ej. 1 [p1:43]
Pedido típico, a partir del circuito.
![Circuito secuencial con entradas Y y Z y salida X](circuito-yz-x.jpg)

# Diseñar un secuencial: secuencias de bits

## Autómata XY/Z: la salida cambia cuando baja una entrada
@F 03-08-2023, ej. 1 (45%, JK) [f230803]
Dos entradas X e Y y una salida Z. Cuando X pasa de 1 a 0, Z = 1; cuando Y pasa de 1 a 0, Z = 0; en cualquier otro caso Z no cambia. X e Y no pueden valer 1 a la vez y, de un ciclo al siguiente, solo cambia una de las dos. Se pide diagrama de transición simplificado, tabla de verdad con JK, simplificación por Karnaugh y circuito.

## Reconocedor que se habilita con 110 y detecta 101 y 110
@F 17-12-2026, ej. 3 (20%, solo el diagrama de estados) [f261217]
El sistema recibe bits por una única entrada y empieza fuera de servicio. Se habilita con 1, 1, 0 y sigue en servicio hasta recibir 0, 0, 0. Habilitado, detecta la secuencia A (1, 0, 1) y la B (1, 1, 0), con solapamiento, incluso entre secuencias distintas. El último bit de la habilitación no se puede usar como primer bit de lo que se detecta. Salidas: S (en servicio), A y B.

## En servicio con 111, fuera con 000, detecta 101
@F 06-08-2026 (45%, T) [lab]
Una entrada y dos salidas. Entra en servicio tras 1, 1, 1 y sale tras 0, 0, 0. En servicio detecta 1, 0, 1 con solapamiento, pero el último 1 de la puesta en servicio no vale como primer 1. Una salida indica si está en servicio y la otra, cuándo se detectó la secuencia. Se pide diagrama, tabla con biestables T, Karnaugh y circuito.

## Detector de 10010 con solapamiento
@F 20-10-2026 (10%, solo el diagrama de estados) [lab]
Una entrada X por la que llegan bits en serie, primero los de mayor peso, y una salida Z que vale 1 al llegar el último bit de la secuencia 10010.

## Detector solapado de 010, 1011 y 1101
@F 26-02-2026 (45%, D) [lab]
Por una única entrada X llega un flujo continuo de bits. Cada vez que se detecta un patrón se activa su salida durante un solo ciclo: S1 para 010, S2 para 1011 y S3 para 1101. Después de detectar no vuelve al estado inicial y permite solapamientos (11011 contiene 1011). Se pide diagrama, tabla de transición y salida e implementación con D.

## Salida en 1 desde 001 hasta 100
@P 04-10-2024, tema 1, ej. 4 (15%, solo el diagrama) [comp:14]
El circuito recibe una transmisión en serie, primero los bits de mayor peso. Al detectar 001 pone la salida en 1 y la mantiene hasta detectar 100; ahí pasa a 0 y se mantiene hasta un nuevo 001. Indicar cuántos biestables necesita la solución.

## Detector del patrón 001011
@F 20-12-2018, ej. 3 (45%; JK, T y D) [pract]
La entrada E llega en serie, de izquierda a derecha. La salida S vale 1 en el instante en que se reconoce el patrón 001011 y 0 en los demás casos. Un bit fuera de secuencia no invalida necesariamente lo anterior: si llegan 3 ceros seguidos, los 2 últimos son parte de una secuencia correcta.
- a) Diagrama de estados.
- b) Tabla de verdad con biestables JK, T y D, de más a menos significativo.
- c) Circuito simplificado.

## Tres o más unos seguidos
@F 18-02-2016 (45%, JK) [lab]
@F 20-02-2020, ej. 2: corregir un circuito dado [pract]
@F Sin fecha (45%, JK), recopilación de Geradem [ger:3]
Un sistema recibe datos de 1 bit por X. Diseñar un circuito que dé Z = 1 cuando se haya recibido X = 1 durante tres o más intervalos.
- X: `011001011101111110`
- Z: `000000000100011110`

Se pide diagrama de estados, tabla, simplificaciones y circuito con JK.

En el final del 20-02-2020 daban dibujado un circuito que intentaba detectar esto y tenía un fallo: había que indicar cuál era y corregirlo.

## NORTE-ESTE-ESTE o SUR-ESTE-ESTE
@F Sin fecha (45%, T), recopilación de Geradem [ger:3]
En cada ciclo el sistema recibe X = NORTE, SUR, ESTE u OESTE. La salida Z vale 1 si en los últimos tres ciclos se detectó NORTE-ESTE-ESTE o SUR-ESTE-ESTE; en los demás casos vale 0. Se pide definir entradas, salidas y estados, diagrama, tabla, circuito con T y circuito simplificado solo con NAND.

## Dos ceros en una cadena de tres bits
@F Sin fecha (40%, T), recopilación de Geradem [ger:5]
Detectar si una cadena de tres bits que ingresa en serie tiene 2 ceros, sin importar la posición. El primer bit es el de menor peso y después de cada cadena vuelve al estado inicial. Se pide diagrama, tabla con T y circuito simplificado con NAND.

## Dos unos en una cadena de cuatro bits
@F Sin fecha (35%, D), recopilación de Geradem [ger:6]
Detectar si una cadena de cuatro bits que ingresa en serie tiene 2 unos, sin importar la posición. Se pide diagrama, tabla de estados y circuito simplificado con biestables D.

## Carácter válido o erróneo en un código, en serie
@F 20-12-2012 (45%) y 15-02-2013 (40%): Gray válido, JK [lab]
@F Sin fecha (40%): Gray válido, JK; hay versiones con BCD y con base 7 [ger:5]
@P 12-07-2012, tema 1, ej. 2 (50%): BCD erróneo, JK [p1:34]
@P 12-07-2012, tema 2, ej. 2 (50%): BCD válido, JK [comp:4]
Por la entrada X llegan caracteres en serie, primero el bit de mayor peso. El circuito activa la salida en cuanto se sabe que el carácter es válido (o erróneo, según el tema) y la mantiene hasta recibir los cuatro bits. Se pide diagrama de transición y circuito con JK.

## Bit de paridad de un número en serie
@F 16-02-2012 (45%, JK) [lab]
@F Sin fecha (45%, JK), recopilación de Geradem [ger:5]
Generar el bit de paridad impar de un número de 3 bits que ingresa en serie, primero el de menor peso, y volver al estado inicial después de cada número. Se pide diagrama, tabla con JK y circuito simplificado solo con NAND.

## Paridad par de paquetes de 4 bits con solapamiento
@F 01-08-2024 (40%, T) [lab]
Generar el bit de paridad par de una entrada en serie, analizando paquetes de 4 bits de manera continua y solapada, de izquierda a derecha. No se consideran los tres primeros bits: empieza a analizar en el cuarto.
- X: `000110101…`
- Z: `100110…`

Se pide diagrama de estados, tabla, funciones y circuito con T.

## Complemento a la base menos uno de 3 bits, en serie
@F 04-04-2013 (40%, RS) [lab]
@F Sin fecha (40%, RS), recopilación de Geradem [ger:4]
El número ingresa en serie, primero el bit de menor peso, y el circuito vuelve al estado inicial después de la operación. Se pide diagrama de transición y tabla de estados con RS.

## Complemento a la base de 3 bits, en serie
@F Sin fecha (45%, RS), recopilación de Geradem [ger:5]
El número ingresa en serie, primero el bit de menor peso, y el circuito vuelve al estado inicial después de la operación. Se pide diagrama, tabla con RS y circuito simplificado solo con NAND.

## Suma en serie de dos registros de 4 bits
@F 06-03-2025, ej. 1 (45%, JK y/o D) [f250306]
El resultado se guarda en uno de los registros y, si hay acarreo, se indica en el bit de estado. Se pide tabla de estados, diagrama de transición, circuito simplificado con JK y/o D, y la lógica de funcionamiento y control para hacer la operación y guardar el resultado.

## Resta en serie de dos números de 3 bits
@F 18-12-2025 (45%, JK) [lab]
Los números llegan en serie por dos entradas distintas, primero los bits de menor peso. El resultado se guarda en un registro de cuatro bits y, si hay acarreo, se indica en el bit de estado; los negativos se guardan en complemento a dos. Se pide diagrama, tabla de estados, circuito simplificado con JK y la lógica de funcionamiento y control.

## Menor y mayor de dos números en serie
@F 03-03-2022 (45%, T) [lab]
@R Resuelto en PDF [ej2]
R1 y R2 son registros de desplazamiento de 8 bits que guardan N1 y N2. Por las entradas x1 y x2 entran esos números bit a bit, desde el más significativo. Por la salida z1 sale el menor y por z2, el mayor.
- a) Definir los estados y su codificación.
- b) Diagrama de estados y tablas de transición y excitación con T.
- c) Ecuaciones de z1 y z2 con NAND, y de excitación con AND e inversores.

## N mayor o menor que el valor anterior
@F 01-08-2012 (45%, JK) [lab]
@F Sin fecha (45%, JK), recopilación de Geradem [ger:4]
Las entradas X1 y X2 forman un número natural N de 2 bits. Si N es mayor que el valor inmediatamente anterior, Z1 = 1; si es menor, Z2 = 1; en otro caso, Z1 = Z2 = 0. Se pide diagrama, tabla, simplificaciones y circuito con JK.

## Cuántos ceros faltan para un múltiplo de 4
@F 01-03-2018, según lo recordado por un estudiante [pract]
El circuito cuenta los ceros que entran por dos entradas. Las dos salidas avisan cuántos ceros faltan para que la cantidad total sea múltiplo de 4. Ejemplo: si llega 10, faltan 3 ceros y la salida es 11; si después entra 00, falta 1 y la salida es 01.

## Descontador módulo 3 con enable y reset
@F 28-02-2013 (40%, JK) [lab]
@F Sin fecha (40%, JK), recopilación de Geradem [ger:6]
Con E = 1 descuenta y con E = 0 mantiene la cuenta. Con R = 0 vuelve al estado inicial sin importar E; con R = 1 se habilita la operación según E. E y R son síncronas.

## Circuito a partir de un diagrama de dos estados
@P Sin fecha, ej. 4 (40%, JK) [comp:11]
Obtener el circuito que corresponde al diagrama, con entradas X e Y y salida S, usando biestables JK.
![Diagrama de estados con q0 y q1](diagrama-q0-q1.jpg)

# Diseñar un secuencial: sistemas

## Separador de vigas largas y cortas
@F 20-02-2025, ej. 1 (45%, JK) [f250220]
@F 03-04-2023 (40%, D) y 18-02-2021 (45%, JK) [lab]
@R Resuelto en PDF [vigas]
Una cinta transportadora tiene dos sensores, X1 y X2, separados una longitud L. Si la viga mide L o más es larga; si mide menos, es corta. Una vez identificada, se habilita un camino u otro hacia su almacén: un motor de paso mueve la cinta a un lado u otro según las señales que se activen. Se pide tabla de estados, diagrama de transición y circuito simplificado.
![Cinta con los sensores X1 y X2](vigas.jpg)

## Cinta de cajas con tres pelotas de tenis
@F 27-02-2025, ej. 3 (45%, T) [f250227]
Las pelotas caen en una caja. Cuando la caja tiene 3 pelotas, la cinta da un paso para colocar una nueva. Un sensor S da un pulso por cada pelota que cae y los pulsos no se solapan. Diseñar el circuito secuencial.
![Cinta con cajas y pulsos del sensor](pelotas.jpg)

## Alarma con sensor, pulsador, bocina y temporizador
@F 21-12-2023 (45%, T) [lab]
@F Sin fecha en la foto (45%, T) [falarma]
@R Resuelto en PDF [alarma]
Al pulsar para activar, el circuito arranca un temporizador que a los 30 minutos activa la alarma; mientras tanto está semiactivada. Activada, se puede desactivar con el pulsador, o puede detectar movimiento y hacer sonar la bocina hasta que se pulse.
- a) Diagrama de estados, explicando entradas, estados y salidas.
- b) Circuito con biestables T.
- c) Indeterminaciones y configuraciones imposibles.
![Esquema de la alarma](alarma.jpg)

## Semáforos de un cruce con pulsador peatonal
@F Diciembre de 2025, ej. 2 [sem]
@R Resuelto en el mismo PDF [sem]
Las calles Norte-Sur y Este-Oeste tienen paso intercalado, un minuto cada una. Si un peatón presiona el pulsador (asincrónico), se corta el tránsito en ambas calles durante un minuto; después sigue la calle que corresponde según la secuencia normal.

| Pulsador y temporizador | Qué hace |
|---|---|
| 00 | Se queda en el estado actual |
| 01 | Pasó 1 minuto: cambia de estado |
| 10 | Se pulsó el botón: se detiene todo |
| 11 | Se pulsó en el instante en que pasa 1 minuto: se detiene todo |

## Inspección de piezas: bronce, plata, oro o desecho
@F 16-04-2026 (45%, JK) [lab]
La estación evalúa tres parámetros de cada pieza, siempre en el mismo orden y uno por ciclo: diámetro, peso y rugosidad. Al terminar el tercer ciclo activa una salida: Bronce (cumplió solo el primero), Plata (los dos primeros), Oro (los tres) o Desecho (falló el primero, sin importar los demás). Se pide diagrama, tabla de estados y circuito simplificado con JK.

## Esterilización por calor con válvula de alivio
@F 10-06-2026 (45%, JK) [lab]
Hay un sensor de temperatura crítica, un pulsador de marcha y parada, una válvula de alivio y un temporizador. Al pulsar arranca el temporizador (precalentamiento) y a los 30 segundos pasa a esterilización activa. En ese estado, el pulsador lo desactiva; si el sensor detecta exceso de calor, se abre la válvula y queda abierta hasta que se pulse. Se pide diagrama explicando entradas, estados y salidas, y circuito simplificado con JK.

## Dosificador de caramelos: cuatro por bolsa
@F 05-03-2026 (45%, T) [lab]
Una envasadora agrupa 4 caramelos por bolsa. Entradas: un sensor de caída y una fotocélula que detecta si la bolsa está rota o mal colocada. La salida se activa cuando se completa la cantidad en una bolsa correcta. Se pide diagrama, tabla con T y circuito.

## Tarjeta magnética con niveles de acceso
@F 19-02-2026 (45%, T) [lab]
Se verifica en serie un código de 4 dígitos, desde las unidades; una entrada indica si cada dígito coincide. Al terminar los 4 dígitos se indica A1 (coincide el primero), A2 (los dos primeros), A3 (los cuatro) o acceso denegado.

## Llave de seguridad con clave 2103
@F 29-02-2024 (45%, T) [lab]
Un teclado permite ingresar dígitos de 0 a 3 y la clave fija es 2103 (el 2 es el primero y el 3, el último). Si los cuatro coinciden, el vehículo queda preparado para arrancar. Si alguno no coincide, no queda preparado y el sistema se inicializa después de los 4 números.

## Control del nivel de emisión de un móvil
@F 12-12-2024 (45%, JK) [lab]
Las entradas E1 E0 informan la estimación: 00 no válida, 01 demasiado baja, 10 adecuada, 11 demasiado alta. Se sube el nivel (salida S) si las dos últimas estimaciones válidas fueron bajas y se baja (salida B) si fueron altas. No hay solapamiento después de un cambio, y S y B se activan un solo ciclo.

## Montacargas de tres niveles
@F 22-02-2024, ej. 2 (45%, T); en otra parte de la recopilación figura como 24-02-2022 [pract]
Un montacargas se mueve entre planta baja, entrepiso y planta alta. El circuito analiza una cadena de 2 bits que ingresa en serie y determina qué acciones realizar y en qué lugar debe quedar.
- a) Definir entradas, salidas y estados.
- b) Diagrama y tabla de estados.
- c) Circuito con biestables T.

## Detector de vehículos en sentido contrario
@F 19-12-2022, ej. 2 (45%, JK) [pract]
Detectar los vehículos que circulan en dirección contraria por una carretera; ingresa uno solo por vez. Las entradas e1 y e2 vienen de dos células fotoeléctricas, separadas por una distancia menor que el largo del vehículo y que la separación entre vehículos. El orden en que se activan indica el sentido: el que circula bien pasa por los estados m1, m2, m3 y m4 (primero e1 y después e2); el que circula mal, por m1, m5, m6 y m7 (al revés).
- a) Diagrama de transición, aclarando entradas, salidas y estados.
- b) Tabla de estados.
- c) Simplificación por Karnaugh.
- d) Circuito con JK.

## Barreras de un paso a nivel
@F 22-02-2024 (40%, T) y 19-02-2015 (T) [lab]
@F Sin fecha (T), recopilación de Geradem [ger:4]
Una vía férrea corta una calle de doble circulación. A 500 m del cruce, a cada lado, hay un detector: X1 y X2. Las barreras bajan cuando se acerca un tren por cualquiera de los lados y suben cuando el último vagón se aleja más de esa distancia, sin importar el largo del tren. Para subir se activa R0 durante un tiempo y para bajar, R1. Se pide definir entradas, salidas y estados, diagrama, tabla y circuito con T.
![Paso a nivel con detectores, motores y barreras](barreras.jpg)

## Mansión hechizada: canto y risa
@F 28-02-2019 (45%, JK para el canto y D para la risa) [lab]
Una mansión tiene dos sonidos, un canto (C) y una risa (R), que dependen de un órgano (O) y de un incienso (I).
- El canto conserva su estado, salvo que en el minuto actual no se oiga la risa y se toque el órgano: ahí cambia.
- Sin incienso, la risa imita al canto con un minuto de retardo; con incienso hace lo contrario.

Se pide tabla de estados, diagrama, implementación, simplificación y circuito.

## Expendedora de gaseosas
@F 12-07-2012 (40%, JK) [lab]
@F Sin fecha (40%), recopilación de Geradem [ger:6]
La gaseosa cuesta $1. El usuario pone monedas hasta llegar a ese importe; ahí la máquina entrega la gaseosa (G = 1) y devuelve el cambio (C1 C0). Ejemplo: una moneda de 25 y dos de 50 dan G C1 C0 = 1 0 1.

| Código | Moneda (M1 M2) | Cambio (C1 C0) |
|---|---|---|
| 00 | No hay moneda | No hay cambio |
| 01 | $0,25 | $0,25 |
| 10 | $0,50 | $0,50 |
| 11 | $1 | $0,75 |

## Intermitentes de un auto con emergencia
@F Sin fecha (45%, T), recopilación de Geradem [ger:2]
@F 03-03-2016 (D) [lab]
Con la palanca a la DERECHA parpadea la luz D; a la IZQUIERDA, la luz I; en APAGADO, ninguna. Con EMERGENCIA parpadean las dos, sin importar la palanca: tiene prioridad absoluta. Todo va sincronizado con un reloj de 1 Hz.
- a) Diseñar el circuito adicional para que nunca entre más de una señal activa al codificador y dar la tabla de salida del codificador.
- b) Definir los estados, su codificación y el diagrama.
- c) Tabla de excitación.
- d) Implementar el circuito.
![Palanca, codificador y circuito a diseñar](intermitentes.jpg)

## Premio de un boleto de tres cifras
@F Sin fecha (45%, JK), recopilación de Geradem [ger:5]
Un comparador indica si cada cifra del boleto coincide con la del número premiado, en serie y desde las unidades. Al terminar las tres cifras el autómata indica el premio y vuelve al estado inicial: P1 si coinciden las unidades, P2 si coinciden las dos últimas cifras, P3 si coinciden las tres, o sin premio. Se pide diagrama, tabla, funciones y circuito con JK.

## Juguete de la bolita con niveladores
@F Sin fecha (40%, JK o D según el tema), recopilación de Geradem [ger:4]
Se deja caer una bolita por A o por B, nunca a la vez. Los niveladores X1, X2 y X3 la desvían a la izquierda o a la derecha, y cada vez que una bolita choca un nivelador, este cambia de lado. Una bolita en A se representa con entrada 0 y en B, con 1. Se pide definir entradas, salidas y estados, diagrama, tabla y circuito.
![Juguete con entradas A y B, niveladores y salidas C y D](juguete.jpg)

## Persiana cerrada, a medias o abierta
@F Sin fecha (45%, D), recopilación de Geradem [ger:4]
La persiana puede estar cerrada, a medias o abierta. El circuito analiza una cadena de 2 bits que ingresa en serie y que determina cómo debe quedar y qué acción realizar. Se pide definir entradas, salidas y estados, diagrama, tabla y circuito con D.

## Escalera mecánica bidireccional
@F Sin fecha (45%, JK), recopilación de Geradem [ger:5]
Hay dos sensores de presión, P1 y P2. Al activarse uno, la escalera anda hacia el otro y no para hasta que se active el otro sensor. La máquina debe mostrar la dirección de los motores y si está encendida o apagada. Se pide tabla de estados, diagrama y circuito simplificado con JK.
![Escalera con los sensores P1 y P2](escalera.jpg)

# ALU: registros y operaciones

> Pedido típico: dibujar el registro con la lógica combinacional necesaria para realizar las operaciones de la tabla. ORX es el "o exclusivo".

## Registro A de 3 bits con RS, T y D
@F 17-12-2026, ej. 2 (40%) [f261217]
RS para A2, T para A1 y D para A0.

| Operación |
|---|
| a) Cargar A con el complemento a la base menos uno del Bus M |
| b) Desplazamiento a derecha con ingreso de 0 |
| c) Cargar A con (A negado) NOR (Bus M) |
| d) Poner a cero |

## Registro A de 3 bits con JK, D y T
@F 20-10-2026 (45%) [lab]
JK para A2, D para A1 y T para A0.

| Código | Operación |
|---|---|
| 00 | Cargar A con el complemento a la base del Bus M |
| 01 | Desplazamiento a izquierda con ingreso de 0 |
| 10 | Cargar A con (A) ORX (Bus M) |
| 11 | Poner a uno |

## Registro A de 3 bits con D (22-02-2024)
@F 22-02-2024 (10%) [lab]

| Código | Operación |
|---|---|
| 00 | Cargar A con (A) ORX (complemento a la base del Bus M) |
| 01 | Desplazamiento cíclico a izquierda |
| 10 | Transferir al Bus M el complemento a la base menos uno de A |
| 11 | Detectar A = 100 |

## Registro A de 3 bits con D (29-02-2024)
@F 29-02-2024 (10%) [lab]

| Código | Operación |
|---|---|
| 00 | Cargar A con (A) NOR (Bus M) |
| 01 | Detectar A = 111 |
| 10 | Poner a cero |

## ALU de 3 bits: A con RS y B con JK
@F Sin fecha (30%), recopilación de Geradem [ger:7]
@P 26-10-2012, tema 1, ej. 3 (30%) [p2:18]

| Código | Operación |
|---|---|
| 00 | Transferir al Bus M el complemento a la base de A |
| 01 | Cargar B con (A) ORX (B) |
| 10 | Desplazamiento cíclico a izquierda de A |
| 11 | Detectar A = 101 |

## ALU de 3 bits: A con T y B con JK
@P Recuperatorio 27-02-2014, tema 1, ej. 2 (40%) [p2:25]

| Código | Operación |
|---|---|
| 000 | Cargar B con (A) OR (B) |
| 001 | Cargar A con el complemento a la base menos uno de B |
| 010 | Desplazamiento a izquierda de B, no cíclico, con ingreso de 1 |
| 011 | Detectar A = 000 |
| 100 | Poner a cero A y B |

## ALU de 3 bits: A con T y B con RS
@P 31-10-2015, tema 2, ej. 1 (30%) [p2:1]

| Código | Operación |
|---|---|
| 000 | Cargar B con el complemento a la base de A |
| 001 | Desplazamiento cíclico a izquierda de A |
| 010 | Transferir al Bus M (A) ORX (B) |
| 011 | Poner a uno B |
| 100 | Detectar A = 010 |
| 101 | Cargar B con (A) NOR (Bus M) |

## Registro B de 3 bits con JK (tres temas de 2011)
@P 04-11-2011, tema 1, ej. 2 (30%) [p2:12]
@P 04-11-2011, tema 2 [p2:37]
@P 08-11-2011, tema 1, ej. 4 (25%) [p2:38]

| Código | 04-11-2011, tema 1 | 04-11-2011, tema 2 | 08-11-2011, tema 1 |
|---|---|---|---|
| 000 | Al Bus M el complemento a la base de B | Al Bus M el complemento a la base menos uno de B | Al Bus M el complemento a la base menos uno de B |
| 001 | Cargar B con el complemento a la base menos uno del Bus M | Cargar B con el complemento a la base del Bus M | NAND entre B y el Bus M |
| 010 | Desplazamiento cíclico a izquierda | Desplazamiento cíclico a derecha | Desplazamiento cíclico a derecha |
| 011 | Detectar B = 111 | Detectar B = 000 | Detectar B = 111 |
| 100 | Poner a cero | Poner a uno | Poner a uno |

## Registro A de 3 bits con RS
@P 08-11-2011, tema 2, ej. 4 (25%) [p2:39]
@P Sin fecha legible, tema 1, ej. 2 (25%) [p2:6]

| 08-11-2011, tema 2 | Sin fecha, tema 1 |
|---|---|
| 000: al Bus M el complemento a la base de A | 00: al Bus M el complemento a la base menos uno de A |
| 001: ORX entre A y el Bus M | 01: cargar A con (A) ORX (Bus M) |
| 010: desplazamiento a izquierda, no cíclico, con ingreso de 1 | 10: desplazamiento a izquierda, no cíclico, con ingreso de unos |
| 011: detectar A = 110 | 11: detectar A = 110 |
| 100: poner a cero | |

## Registro AC de 3 bits con JK
@P 06-10-2016, tema 2, ej. 2 (25%) [p2:29]

| Código | Operación |
|---|---|
| 000 | Desplazamiento cíclico a izquierda del complemento a la base de AC |
| 001 | (AC) XOR (Bus M) |
| 010 | Detectar AC = 010 |
| 011 | Poner a uno |

## Registro AC de 4 bits con sumador
@P 11-10-2013, tema 1, ej. 3 (30%): JK y sumador base 11 [p2:22]
@F 28-04-2022, ej. 3, según lo recordado por un estudiante: sumador base 13 de dos bloques [pract]
@F Sin fecha (40%): T y sumador base 9, recopilación de Geradem [ger:7]
@F Sin fecha (45%): T y sumador base 13, recopilación de Geradem [ger:7]
Además del registro, diseñar el sumador con su detector y su corrector. El sumador hace AC ← (AC) + (Bus M).

| Operación | Base 11, JK | Base 9, T | Base 13, T |
|---|---|---|---|
| Sumador | 00 | 00 | 000 |
| Poner a cero todos los bits | 01 | 01 | 001 |
| Cargar AC con el complemento del Bus M | 10, base menos uno | 10, a la base | |
| Transferir al Bus M el complemento a la base de AC | | | 010 |
| Detección | 11, AC = 1010 | 11, AC = 1010 | 011, AC = 1011 |
| Desplazamiento cíclico a izquierda | | | 100 |

En el final del 28-04-2022 las operaciones eran sumador base 13, desplazamiento cíclico a izquierda, detección de AC igual a cero y complemento a la base de AC.

## Registro de 3 bits con carga y salida en paralelo
@F Sin fecha (35%, T), recopilación de Geradem [ger:8]
Con C = 1 el registro se pone a cero y con L = 1 se hace una carga en paralelo. La entrada llega por E2, E1 y E0, y la salida se obtiene por S2, S1 y S0. Dos entradas de control eligen la función:

| C1 C2 | Función |
|---|---|
| 00 | Mantiene su valor |
| 01 | Corrimiento a izquierda |
| 10 | Decrementa en 1 |
| 11 | Complemento a 2 |

## Transferencia entre registros por el Bus M
@P Sin fecha, serie B, tema 1, ej. 5 [p1:40]
@P Sin fecha, serie B, tema 2, ej. 5 [p1:41]
- Tema 1: explicar buses y registros, y la transferencia de A a B por el Bus M, con su cronograma.
- Tema 2: explicar la transferencia entre el registro A y el Bus M, con su cronograma.

# ALU: sumadores, multiplicación y división

## Sumador paralelo en otra base
@P Segundo parcial, casi todos los años
Diseñar el sumador, el detector y el corrector.

| Base | Detalle | Dónde se tomó |
|---|---|---|
| 11 | | 04-11-2011, tema 2 [p2:37]; 11-10-2013, tema 1 (15%) [p2:22]; sin fecha, tema 1 (15%) [p2:6] |
| 11 | 2 dígitos, en bloque | 06-10-2016, tema 2 (20%) [p2:29] |
| 12 | 2 dígitos, en bloque | 08-11-2011, tema 1 (20%) [p2:38] |
| 13 | 2 dígitos, en bloque | 08-11-2011, tema 2 (20%) [p2:39] |
| 13 | 2 dígitos | 31-10-2015, tema 2 (20%) [p2:1] |
| 14 | | 04-11-2011, tema 1 [p2:12] |
| 14 | Con semisumador, sumador completo, detector y corrector | Recuperatorio 27-02-2014, tema 1 (30%) [p2:25] |

## Sumador de dos dígitos en base 13, 12 u 11 con lógica de control
@F Sin fecha, ej. 3 (45%): base 12 (por el resto del examen, sería el 08-07-2020) [pract]
@F Sin fecha (45%), recopilación de Geradem: base 13 [ger:7]
@F Sin fecha (45%), recopilación de Geradem: base 11 [ger:8]
Diseñar el sumador, el detector y el corrector, y agregar la lógica de control para transferir el resultado al registro AC, construido con biestables T.
- **Base 13:** además, detectar resultado igual a cero y desplazamiento cíclico a derecha de AC.
- **Base 12 y base 11:** además, detectar resultado igual a cero, desplazamiento cíclico a izquierda y complemento a la base de AC.

## Sumador BCD ALFA de dos dígitos
@F Sin fecha (45%), recopilación de Geradem [ger:7]
Dada la tabla del código BCD ALFA, construir un sumador paralelo de 2 dígitos cuyo resultado se guarde en serie en un registro con biestables JK.
- a) Diseñar semisumador, sumador y detector-corrector.
- b) Dibujar la lógica de control para el almacenamiento en serie y sus conexiones con los registros de la ALU.

| 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| 0000 | 0001 | 0010 | 0011 | 0101 | 0110 | 0111 | 1001 | 1010 | 1111 |

En una variante, el 9 es 1011.

## Suma binaria de dos números BCD en AC
@F Sin fecha (45%), recopilación de Geradem [ger:3]
Dados dos números naturales de dos dígitos BCD, N1 y N2, diseñar un circuito que haga la suma binaria y guarde el resultado, en binario, en AC. Diseñar: a) el sumador; b) el conversor; c) la lógica asociada al AC y al registro de estado.
![Diagrama en bloques: conversores, sumador binario y AC](suma-bcd-ac.jpg)

## Sumador BCD con una ALU de un bit
@F Sin fecha (45%), recopilación de Geradem [ger:8]
Usar la siguiente ALU de un bit para construir un sumador BCD.
- a) Esquema general del circuito en bloque (15%).
- b) Diseño del circuito detector (15%).
- c) Diseño del circuito corrector (15%).
![ALU de un bit](alu-1-bit.jpg)

## Multiplicación, división y suma: explicar el funcionamiento
@P Segundo parcial de 2011, 2015 y 2016
- Multiplicador cociente: funcionamiento. 04-11-2011, tema 1 [p2:12]
- Divisor sin comparador: funcionamiento. 04-11-2011, tema 2 [p2:37]
- Suma en serie. 08-11-2011, tema 2 [p2:39]
- Cómo se soluciona el signo (la foto está cortada y no se lee en qué operación). 31-10-2015, tema 2 [p2:1]
- Multiplicación en Abacus. 06-10-2016, tema 2 (20%) [p2:29]
- Cronograma de la suma en Abacus. 06-10-2016, tema 1 [p2:36]

# Memoria central

## Completar la tabla de compuertas y deducir el tamaño
@P Segundo parcial, casi todos los años
@F Finales, 10 a 20%
Con los datos conocidos, calcular el resto de la tabla: compuertas AND y entradas de decodificadores, puntos de memoria, lectura, escritura y totales. Determinar el tamaño de la memoria y el de la palabra.

| Organización 2D | Organización 2½D | Organización 3D | Dónde se tomó |
|---|---|---|---|
| Sin datos | Puntos, entradas 83886080; escritura, entradas 2048 | Decodificadores, AND 2048 | Final 06-03-2025, ej. 2 (10%) [f250306]; final 16-04-2026, ej. 2 (10%) [pract] |
| No se pide | Puntos, entradas 268307456 (así figura; por los otros datos debería ser 268435456); escritura, entradas 2048 | Decodificadores, AND 2048 | Final 06-08-2026, ej. 2 (10%) [pract] |
| Decodificadores, AND 1024010 (así figura) | Sin datos | Lectura, entradas 16 | Final 22-02-2024, ej. 3 (10%) [pract] |
| No se pide | Puntos, entradas 268435456; escritura, entradas 2048 | Decodificadores, AND 2048 | Final 21-12-2023, ej. 3 (10%) [pract] |
| Sin datos | Decodificadores, AND 1536; puntos, entradas 54525952; lectura, entradas 13338; escritura, entradas 1024 | No se pide el 19-12-2022; sin datos el 03-03-2022 | Finales 19-12-2022 y 03-03-2022, ej. 3 (10%) [pract] |
| Puntos, AND 2359296 y entradas 6291456 | Decodificadores, AND 384; lectura, AND 3096; escritura, entradas 256 | Sin datos (en algunos temas no está y vale 10%) | Final sin fecha (15%) [ger:9] |
| Puntos, entradas 33554432 | Decodificadores, AND 768; lectura, AND 8224; escritura, entradas 512 (en otra versión, 256) | No se pide | Final sin fecha (20%) [ger:9] |
| Puntos, entradas 33554432 | Decodificadores, AND 768; lectura, AND 8224 y entradas 16448; escritura, AND 256 y entradas 512 | Puntos, entradas 46137344 | Final sin fecha (20%) [ger:9] |
| Puntos, AND 393216 | Decodificadores, AND 384; puntos, AND 393216; lectura, entradas 1032; escritura, AND 128 | No se pide | Final sin fecha (20%) [ger:9] |
| Puntos, AND 393216 | Decodificadores, AND 384; puntos, AND 393216; lectura, entradas 1032; escritura, AND 128 | Sin datos | Parcial 11-10-2013, tema 1 (20%) [p2:22] |
| Sin datos | Decodificadores, AND 128; puntos, entradas 262144; lectura, entradas 1040; escritura, entradas 128 | Sin datos | Parcial 04-11-2011, tema 1 [p2:12]; recuperatorio 27-02-2014, tema 1 (30%) [p2:25] |
| Puntos, entradas 24320000 | Decodificadores, AND 768; lectura, AND 520 y entradas 1040 | Puntos, entradas 33440000 | Parcial 04-11-2011, tema 2 [p2:37] |
| Puntos, AND 37748736 | Escritura, entradas 1024 | Decodificadores, AND 1536 | Parcial 08-11-2011, tema 1 (20%) [p2:38] |
| Puntos, entradas 268435456 | Escritura, entradas 2048 | Decodificadores, AND 2048 | Parcial 08-11-2011, tema 2 [p2:39] |
| Puntos, entradas 33554432 | Decodificadores, AND 768; lectura, AND 8224 | No figura | Parcial 26-10-2012, tema 1 (20%) [p2:18] |
| Lectura, entradas 30 | Puntos, entradas 120000000 | Sin datos | Parcial 31-10-2015, tema 2 (30%) [p2:1] |

## Calcular compuertas y entradas de una memoria 2½D
@F Sin fecha (10%), recopilación de Geradem [ger:9]
Calcular la cantidad de compuertas AND y entradas considerando decodificadores, puntos de memoria, lectura y escritura. Agregar una breve descripción de cada paso.
- 130.000 palabras de 24 bits.
- 128.000 palabras de 24 bits.

## ¿Qué organización es más económica?
@F Sin fecha (10%), recopilación de Geradem: 1K palabras de 32 bits, 2D o 3D [ger:9]
@F Sin fecha (10%), recopilación de Geradem: 2^20 palabras de 4 bytes, 3D o 2½D [ger:10]
@P 06-10-2016, tema 2, ej. 1 (20%): 1.048.576 palabras de 32 bits, 3D y 2½D [p2:29]
- **1K × 32:** comparar 2D y 3D según la cantidad de elementos activos (diodos o transistores) del dispositivo de selección y del conjunto de puntos de memoria.
- **2^20 × 4 bytes** y **1.048.576 × 32 bits** (es el mismo tamaño): comparar 3D y 2½D según las entradas a compuertas AND de decodificadores, punto de memoria, lectura y escritura.

En la recopilación dice "220 palabras": es 2^20 con el exponente perdido.

## Compuertas a partir de un punto de memoria dado
@P Sin fecha legible, tema 1, ej. 1 (20%) [p2:6]
Con este punto de memoria, determinar la cantidad de compuertas AND, NOR y NOT, y de entradas, para las organizaciones 2D y 2½D (decodificador, puntos de memoria, lectura y escritura). La memoria tiene 263.000 palabras de 24 bits. ¿Qué modificación habría que hacerle para usarlo como 3D? Organizar los resultados en una tabla.
![Punto de memoria con entradas s, w y c](punto-memoria.jpg)

# Unidad de control: instrucción, buses y registros

## Bits de buses y registros, y compuertas de una memoria 2½D
@F 20-02-2025, ej. 2 (10%) [f250220]
@F 28-04-2022, ej. 1, sin los datos [pract]
@F Sin fecha (20%) y (10%), recopilación de Geradem [ger:8]
Para una máquina Von Neumann, determinar cuántos bits tiene cada bus y cada registro. Calcular compuertas AND y entradas si la memoria es 2½D, para el decodificador, los puntos de memoria, la lectura y la escritura. Justificar.

| Memoria | Repertorio | Direccionamiento | Dónde se tomó |
|---|---|---|---|
| 40 K palabras de 16 bits | 34 instrucciones | Directo, inmediato e indirecto | Final 20-02-2025 [f250220] |
| 64 K palabras de 8 K | 32 instrucciones | Directo, inmediato e indirecto | Final sin fecha (20%) [ger:8] |
| 28 K palabras de 15 bits | 32 instrucciones | Directo, inmediato e indirecto | Final sin fecha (10%) [ger:8] |

## Diseñar el formato de la instrucción
@P Segundo y tercer parcial, casi todos los años
@F Sin fecha (30%), recopilación de Geradem [ger:7]
Determinar el formato de la instrucción con los bits de cada parte, los bits de buses y registros, y el tamaño máximo de memoria con cada direccionamiento. Algunos temas piden también el esquema de la máquina.

| Memoria | Operaciones | Direccionamiento | Registros | Dónde se tomó |
|---|---|---|---|---|
| 32 bits por palabra | 650 | Directo, inmediato e indirecto | 10 índice de 10 bits, 2 base de 17, 8 accesorios | Final sin fecha (30%) [ger:7]; parcial 26-10-2012, tema 1 (30%) [p2:18] |
| 121.000 palabras de 24 bits | 80 | Inmediato, directo e indirecto | 2 índice, 2 base, 2 accesorios | Parcial 04-11-2011, tema 1 [p2:12] |
| 133.000 palabras de 25 bits | 100 | Inmediato, directo e indirecto | 3 índice, 2 base, 2 accesorios | Parcial 04-11-2011, tema 2 [p2:37] |
| 32 bits por palabra | 600 | Directo, inmediato, indirecto, indexado y base con desplazamiento | 7 índice de 10 bits, 3 base de 17, 3 accesorios | Parcial 08-11-2011, tema 1 (15%) [p2:38] |
| 95.000 palabras de 32 bits | 550 | Inmediato, directo, indexado e indirecto | 8 índice, 3 accesorios | Parcial 08-11-2011, tema 2 [p2:39] |
| 32 bits por palabra, D de 13 bits | | Directo, indirecto, indexado y base | 10 índice de 10 bits, 2 base de 18, 7 accesorios | Tercer parcial 29-11-2013, tema 1 (20%) [p3:19] |
| 105.000 palabras | 750 | 3 tipos | 5 índice, 3 accesorios | Tercer parcial 05-12-2015, tema 1 (20%) [p3:12] |
| 106.000 palabras | 700 | Inmediato, directo e indirecto | 6 índice, 3 accesorios | Tercer parcial 05-12-2015, tema 2 (20%) [p3:16] |
| 263.000 palabras | 30 | Directo, indexado, base e inmediato | 5 índice, 1 base | Tercer parcial 12-12-2024, fila 1, ej. 1 (20%) |
| 121.000 palabras | 80 | Directo, indexado, base e inmediato | 2 índice, 2 base, 2 accesorios | Tercer parcial 12-12-2024, fila 2, ej. 1 (20%) |
| 940.000 palabras de 38 bits | 720 | Directo, inmediato e indirecto | Índices (la cantidad está cortada en la foto), 3 base de 15 bits, 6 accesorios | Parcial sin fecha, ej. 2 (25%) |
| No la dice | 630 | Indexado, inmediato, base y desplazamiento, directo e indirecto | 8 índice de 15 bits, 2 base de 16, 6 accesorios | Parcial sin fecha, ej. 2 (20%) |
| RI de 20 bits | 50 | 3 tipos | 1 índice de 16 bits, 1 base de 17 | Parcial 06-10-2016, tema 2 (15%) [p2:29] |

El final pide además el máximo valor que entra en una palabra de memoria, con y sin signo. El de 2016 pide los bits de RPM, RS, índice, base, AC, auxiliares y CP.
- **Filas 1 y 2 de 2024:** la cantidad máxima de palabras con cada tipo de direccionamiento y con sus posibles combinaciones.
- **940.000 palabras:** formato, bits de buses y registros, tamaño de la memoria con cada direccionamiento y esquema de la máquina.
- **630 operaciones:** no da la cantidad de palabras ni el ancho de palabra; en la copia está escrito a mano "Zona D = 12 bits". Pide el formato; los bits del registro de palabra de memoria, de selección, contador de programa, acumulador y accesorios; el tamaño de la palabra; los bits de los buses de datos y de direcciones; el esquema; y el tamaño de la memoria con cada direccionamiento, indicando la máxima capacidad direccionable.

## Analizar un formato de instrucción dado
@P Sin fecha legible, tema 1, ej. 4 (20%) [p2:6]
Una computadora tiene una memoria de 263.000 palabras y este registro de instrucción:

| CO | MD | Ix | B | D |
|---|---|---|---|---|
| bits 0 a 4 | bits 5 y 6 | bits 7 a 9 | bits 10 y 11 | desde el bit 12 (el final está corregido a mano y no se lee bien) |

Determinar:
- a) cantidad y tamaño de los registros y buses;
- b) cantidad de operaciones que se pueden implementar;
- c) modos de direccionamiento;
- d) máxima cantidad de palabras accesibles con cada direccionamiento;
- e) mayor y menor número, con y sin signo, que entra en una palabra;
- f) esquema de la máquina.

## Orden de las señales para ejecutar una instrucción
@F Sin fecha (20%), recopilación de Geradem: OR directo [ger:11]
@P 11-10-2013, tema 1, ej. 4 (20%): cargar AC [p2:22]
Dar el orden de las señales que se activan en la búsqueda, la ejecución y la preparación de la siguiente instrucción. Para cada señal, mostrar en una tabla cómo cambian los registros y buses: CP, Bus S, RS, dirección en MP, RPM, Bus M, RI y AC. Usar hexadecimal. MD: 00 y 01 son inmediato o directo según el tema; 10 es indirecto.

| | Final (Geradem) | Parcial 11-10-2013 |
|---|---|---|
| Instrucción | OR, MD 01, dirección 0x08 | Cargar AC, MD 00, dirección 0x08 |
| Modos | 00 inmediato, 01 directo, 10 indirecto | 00 directo, 01 inmediato, 10 indirecto |
| Contenidos | (CP) = 0x0A, (AC) = 0xED, (0x08) = 0x7F | (CP) = 0x02, (AC) = 0x80, (0x08) = 0x70, (0x70) = 0x02 |

## Buses y registros de una máquina Harvard
@F Sin fecha (20%), recopilación de Geradem [ger:17]
Determinar cuántas líneas tienen el bus de instrucciones y el bus de datos, y cuántos biestables tiene el CP. Justificar.
- Memoria de instrucciones: 64 K palabras.
- Repertorio: 32 instrucciones.
- Direccionamiento: directo, inmediato e indirecto.
- Memoria de datos: 8 K palabras de 24 bits.

# Lenguaje de máquina

> Pedido típico: diagrama de flujo y programa, con las direcciones en hexadecimal. Cada enunciado trae el formato de la instrucción y el set de instrucciones de su máquina: no son iguales entre sí.

## Pares a un intervalo y complemento de los impares a otro
@F 06-03-2025, ej. 3 (45%) [f250306]
Recorrer [0x3C; 0x50]. Si el contenido es par, moverlo al intervalo que empieza en 0x51; si es impar, mover su complemento al que empieza en 0x80.

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 3, D 12. CD: 0 inmediato, 1 directo. Ix: 000 no usa, 001 Ix1, 010 Ix2, 011 Ix3. Acc: 0 no usa, 1 Acc1.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Salto si AC = 0 · 1000 AND · 1001 XOR · 1010 NOR · 1011 OR · 1100 Restar · 1101 Incrementar Ix · 1110 Sumar · 1111 Salto si AC < 0

## Sumar los caracteres numéricos y copiar los demás
@F 16-04-2026 (45%) [lab]
El intervalo [0x3C; 0x50] está cargado con caracteres ASCII. Determinar cuáles son números, hacer su suma algebraica y guardarla en 0x60. Los no numéricos se copian al intervalo que empieza en 0x80.

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 2, D 8. El set es el mismo del final del 06-03-2025.

## Combinar los estados de alarmas de un robot en un byte
@F 12-12-2024 (45%) [lab]
En [0x7FF; 0x806] están los estados de las alarmas de un robot: 0x01 activa y 0x00 no activa. Generar en 0x14 la combinación de 8 bits con el estado de todas.

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 1, B 1, D 10. CD: 0 inmediato, 1 directo.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Almacenar AC · 0011 Cargar Ix · 0100 Cargar B · 0101 Salto incondicional · 0110 Salto si Ix = 0 · 0111 Salto si AC = 0 · 1000 Salto si AC < 0 · 1001 XOR · 1010 Restar · 1011 Incrementar Ix · 1100 Decrementar Ix · 1101 AND · 1110 Rotar a derecha · 1111 Rotar a izquierda

## Complemento a la base de los menores o iguales a 0x0F
@F 03-03-2022, ej. 1 (45%) [pract]
Recorrer el intervalo A = [0x3A; 0x45]. Si el contenido es menor o igual a 0x0F, poner su complemento a la base en el intervalo B, que empieza en 0x10; si no, poner en 0 esa posición de A. Además, contar las posiciones con un valor menor o igual a 0x0F y guardar la cantidad en 0x50. Se pide diagrama de flujo y programa.

**Formato:** CO bits 0 a 3, MD 4 y 5, Ix 6 y 7, Acc 8, D 9 a 20. MD: 00 inmediato, 01 directo, 10 indirecto. Ix: 00 no usa, 01 Ix1, 10 Ix2, 11 Ix3. Acc: 0 no usa, 1 usa accesorio.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Sumar · 0111 Restar · 1000 Decrementar Ix · 1001 Salto si AC < 0 · 1010 Salto si AC = 0 · 1011 Salto si AC > 0 · 1100 AND · 1101 Incrementar Ix · 1110 XOR

## Mayor o menor valor de un intervalo
@F 08-07-2020, ej. 2 (45%): mayor valor [lab]
@F 18-02-2021, ej. 3 (45%): menor valor [lab]
Recorrer [0x3C; 0x4F], determinar el contenido de mayor (o menor) valor y guardarlo en 0x1FF.

**Formato:** CO 4 bits, CD 2, Ix 1, D 8. CD: 00 inmediato, 01 directo, 10 indirecto.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Sumar · 1000 Restar · 1001 Salto si AC = 0 · 1010 Salto si AC < 0 · 1011 AND · 1100 XOR

## Horas del horno con variación de temperatura
@F 17-09-2020 y 03-03-2016 (45%) [lab]
El intervalo [0x000; 0x059] guarda las lecturas de temperatura de un horno, tomadas cada 15 minutos durante un día. Guardar a partir de 0x7FF las horas en que la temperatura no se mantuvo constante. La última lectura de una hora es la primera de la siguiente.

Ejemplo: la hora 0 con 360, 360, 360, 380 varió, así que guarda 0; la hora 1 no cambió; la hora 2 con 380, 385, 380 varió, así que guarda 2 en la segunda posición.

## Ordenar un intervalo en forma descendente
@F 15-02-2017 (45%) [lab]
El intervalo [0x1A; 0x2A] contiene enteros positivos. Ordenarlo de mayor a menor y guardar el resultado en [0x6A; 0x7A].

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 1, B 1, D 10.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Almacenar AC · 0011 Cargar Ix · 0100 Cargar B · 0101 Salto incondicional · 0110 Salto si Ix = 0 · 0111 Salto si AC = 0 · 1000 Salto si AC < 0 · 1001 XOR · 1010 Restar · 1011 Incrementar Ix · 1100 Decrementar Ix · 1101 Sumar

## Suma BCD de posiciones contiguas
@F 10-12-2015 (45%) [lab]
@F Sin fecha (45%), recopilación de Geradem [ger:10]
En [0x7B; 0x8E] hay números en BCD de dos dígitos. Sumar los contenidos de las posiciones contiguas; cada número se suma una sola vez. Guardar los resultados, en BCD, a partir de 0x10. Se pide diagrama de flujo, definición del RI, definición del set de instrucciones y programa.

## Suma BCD de dos intervalos en un tercero
@F 20-02-2020, ej. 1, según lo recordado por un estudiante [pract]
Sumar los contenidos de un intervalo, números BCD de un dígito, con los de las posiciones análogas de otro y guardar los resultados en las posiciones análogas de un tercero. El set de instrucciones no traía una para sumar y la cátedra la agregó durante el examen. No se pedía el diagrama de flujo, pero descontaban puntos si faltaba.

## Mover los contenidos distintos o mayores que 0xFA
@F 01-08-2012 (40%): distintos, a partir de 0x71 [lab]
@F Sin fecha (40%): distintos, a partir de 0x71, recopilación de Geradem [ger:10]
@P 05-12-2015, tema 1, ej. 1 (30%): distintos, a partir de 0x72 [p3:12]
@P 05-12-2015, tema 2, ej. 1: mayores, a partir de 0x72 [p3:16]
Recorrer [0x1C; 0x60] y mover los contenidos distintos de 0xFA (o mayores, según el tema) al intervalo de destino.

**Formato:** CO bits 0 a 3, CD bit 4, Ix bits 5 y 6, D bits 7 a 16. CD: 0 inmediato, 1 directo. Ix: 00 no usa, 01 Ix1, 10 Ix2, 11 Ix3.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Salto si AC = 0 · 1000 AND · 1001 XOR · 1010 Restar · 1011 Incrementar Ix

## Mover los contenidos mayores que 0xF0
@P 29-11-2013, tema 1, ej. 2 (35%) [p3:19]
Recorrer [0x1C; 0x60] y mover los contenidos mayores que 0xF0 al intervalo que empieza en 0x71.

**Formato:** CO bits 0 a 3, CD desde el bit 4, Ix bits 5 y 6, D bits 7 a 16. MD: 00 inmediato, 01 directo, 10 indirecto. Así está en el enunciado: el campo tiene un bit y los modos, dos.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Sumar · 0111 Restar · 1000 Decrementar Ix · 1001 Salto si AC < 0 · 1010 Salto si AC = 0 · 1011 AND · 1100 XOR · 1101 Incrementar Ix · 1110 Salto si AC > 0

## Copiar los múltiplos de 4 a [0x7FF; 0x80E]
@F 04-04-2013 (40%) [lab]
@F Sin fecha (45%) y (40%), recopilación de Geradem [ger:10]
Recorrer [0x000; 0x00F] y copiar a [0x7FF; 0x80E] los contenidos que sean múltiplos de 4; en caso contrario, poner a cero la dirección del segundo intervalo.

**Formato:** CO bits 0 a 3, CD bit 4, Acc bit 5, Ix bit 6, B bit 7, D bits 8 a 17. CD: 0 inmediato, 1 directo.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Almacenar AC · 0011 Cargar Ix · 0100 Cargar B · 0101 Salto incondicional · 0110 Salto si Ix = 0 · 0111 Salto si AC < 0 · 1000 Restar · 1001 Decrementar Ix

La versión del 45% pregunta además:
- ¿Cuántas posiciones se recorren en cada intervalo?
- ¿Qué longitud mínima deben tener los registros índice, base y accesorio?
- ¿Qué cambios harían falta en una máquina sin registros base?

La variante del 40% cambia el set desde 0111: 0111 Salto si AC = 0 · 1000 Salto si AC < 0 · 1001 XOR · 1010 Restar · 1011 Incrementar Ix · 1100 Decrementar Ix.

## Copiar los múltiplos de 0x008 a [0x7FF; 0x80E]
@F Sin fecha (45%), recopilación de Geradem [ger:12]
Recorrer [0x001; 0x010] y copiar a [0x7FF; 0x80E] los contenidos que sean múltiplos de 0x008; en caso contrario, poner a cero la dirección del segundo intervalo.

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 1, B 1, D 10. CD: 0 inmediato, 1 directo. Ix1 y la base 1 son de 10 bits.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Almacenar AC · 0011 Cargar Ix · 0100 Cargar B · 0101 Salto incondicional · 0110 Salto si Ix = 0 · 0111 Salto si AC = 0 · 1000 Salto si AC < 0 · 1001 XOR · 1010 Restar · 1011 Incrementar Ix · 1100 Decrementar Ix

## Múltiplos de 4 a 30h y el resto a 80h
@F Sin fecha, recopilación de Geradem [ger:14]
Recorrer [0x0C; 0x20]. Mover los múltiplos de 4 a la zona que empieza en 30h y los demás a la que empieza en 80h.

**Formato:** CO bits 0 a 3, CD bit 4, Acc bit 5, Ix bits 6 a 8, D bits 9 a 18. CD: 0 inmediato, 1 directo. Ix: 000 no usa, 001 a 100 son Ix1 a Ix4.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Salto si AC = 0 · 1000 Salto si AC < 0 · 1001 XOR · 1010 Restar · 1011 Incrementar Ix

Además del flujo y el programa, según el registro de instrucción: cantidad y tamaño de registros y buses, cantidad de operaciones posibles, palabras accesibles con cada direccionamiento, y mayor y menor número con y sin signo en una palabra.

## XOR entre dos intervalos
@P Cuarto parcial 12-11-2022, tema 1, ej. 1 (45%)
@F Sin fecha (45%), recopilación de Geradem [ger:13]
Hacer el XOR entre las posiciones análogas de [0x30; 0x3F] y [0x50; 0x5F]. Si el resultado es distinto de cero, copiar a [0xF0; 0xFF] el valor del primer intervalo; si no, el del segundo.

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 1, B 2, D 8. CD: 0 inmediato, 1 directo. B: 00 no usa, 01 base 1, 10 base 2. El índice y las bases son de 10 bits. En el parcial de 2022, D es de 10 bits.

**Set:** el mismo del ejercicio de los múltiplos de 0x008.

## Complemento a la base de las posiciones múltiplo de 3
@F 24-02-2011 (45%) [lab]
@F Sin fecha (45%), recopilación de Geradem [ger:13]
Recorrer [0x003; 0x090] y complementar a la base el contenido de cada posición múltiplo de 3, dejando el resultado en la misma dirección. Diagrama de flujo (15%), programa con las direcciones en hexadecimal y el resto en binario (15%) y esquema de la arquitectura (15%).

**Formato:** CO bits 0 a 3, CD bit 4, Ix bit 5, D bits 6 a 15. CD: 1 inmediato, 0 directo. El índice es de 10 bits.

**Set:** 0000 Fin · 1001 Salto si AC < 0 · 1010 Cargar Ix · 1011 Almacenar AC · 1100 Cargar AC · 1101 Salto incondicional · 1110 XOR · 1111 Sumar · 0100 Salto si Ix = 0 · 0001 Decrementar Ix · 0010 OR · 0011 Restar

## Mínimo y máximo de un intervalo
@F Sin fecha (45%), recopilación de Geradem [ger:12]
El intervalo [0x070; 0x08F] guarda resultados de procesos estadísticos. Encontrar el mínimo y el máximo, y guardarlos en 0x002 y 0x003. Limitarse a las condiciones dadas.

**Formato:** CO, MD, Ix, Aux y D. MD: 00 inmediato, 01 directo, 10 indirecto. Ix: 0 no usa, 1 usa el índice 1. Aux: 0 no usa, 1 usa el auxiliar.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Sumar · 0111 Restar · 1000 Decrementar Ix · 1001 Salto si AC < 0 · 1010 Salto si AC = 0 · 1011 AND · 1100 XOR · 1101 Incrementar Ix

## Mover solo los mayores que el contenido de 0x100
@F Sin fecha, recopilación de Geradem [ger:14]
@R Otra versión, sin fecha, ej. 1 (40%); no se sabe si es de parcial o de final
Mover los contenidos de [3F; 4D] a [17F; 18D], en hexadecimal, solo si son mayores que el contenido de 0x100; si no, poner a cero. La otra versión aclara que, si no son mayores, se pone a cero el contenido de esa dirección del primer intervalo.

**Formato:** CO bits 0 a 3, CD bit 4, Ix bit 5, B bit 6, D bits 7 a 14. CD: 0 inmediato, 1 directo. Ix1 es de 4 bits.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Cargar B · 1000 Restar · 1001 Salto si AC = 0 · 1010 Salto si AC < 0 · 1011 AND · 1100 XOR

## Complemento a la base de los iguales a 10001000
@P Tercer parcial 12-12-2024, fila 1, ej. 2 (40%)
Recorrer [0x08; 0x30] y hacer el complemento a la base de los contenidos que son iguales a 10001000. Guardar el resultado en el intervalo que empieza en 0x40. Se pide diagrama de flujo, con todas las direcciones en hexadecimal.

**Formato:** CO 4 bits, CD 1, Ix 2, Acc 1, Dir 8. CD: 0 inmediato, 1 directo. Ix: 00 no usa, 01 Ix1, 10 Ix2, 11 Ix3. Acc: 0 no direcciona, 1 Acc1.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Salto si AC = 0 · 1000 AND · 1001 XOR · 1010 Restar · 1011 Sumar · 1100 Salto si AC > 0 · 1101 Salto si AC < 0 · 1110 Incrementar Ix (agregada a mano en la copia)

## XOR con 10001000 y guardar si es par
@P Tercer parcial 12-12-2024, fila 2, ej. 2 (40%)
Recorrer [0x03; 0x33] y hacer el XOR entre cada contenido y 10001000. Si el resultado es par, guardarlo en el intervalo que empieza en 0x40. Se pide diagrama de flujo, con todas las direcciones en hexadecimal.

**Formato y set:** los mismos de la fila 1, el ejercicio anterior.

## Mover los distintos de 0xFF y contar los impares
@P Tercer parcial 07-12-2023, tema 1, ej. 1 (50%)
Recorrer [0x2C; 0x50]. Mover los contenidos distintos de 0xFF al intervalo que empieza en 0x52, contar todos los valores impares del intervalo y guardar la cantidad en 0x51. Incluir diagrama de flujo o algoritmo, con todas las direcciones en hexadecimal.

**Formato:** CO 4 bits, CD 1, Acc 1, Ix 2, D 12. CD: 0 inmediato, 1 directo. Ix: 00 no usa, 01 Ix1, 10 Ix2, 11 Ix3. Acc: 0 no direcciona, 1 Acc1.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Decrementar Ix · 0111 Salto si AC = 0 · 1000 AND · 1001 XOR · 1010 NOR · 1011 OR · 1100 Restar · 1101 Incrementar Ix · 1110 Sumar · 1111 Salto si AC < 0

## Complemento a la base de los mayores que 0x1F, en su posición
@P "Escenario", sin fecha, ej. 1 (40%)
En una arquitectura Von Neumann, recorrer [0x010; 0x023] y obtener el complemento a la base de los contenidos mayores que el literal 0x1F, guardándolos en su misma posición. Se pide diagrama de flujo y programa, con las direcciones en hexadecimal y un comentario por instrucción.

**Formato:** CO, MD, Ix y D. MD: 00 inmediato, 01 directo, 10 indirecto. Ix: 00 no usa, 01 índice 1, 10 índice 2, 11 índice 3.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Sumar · 0111 Restar · 1000 Decrementar Ix · 1001 Salto si AC < 0 · 1010 Salto si AC = 0 · 1011 AND · 1100 XOR · 1101 Incrementar Ix

En la foto, los significados de 0100, 1000, 1001 y 1010 están cortados. Se completaron con el set de "Mínimo y máximo de un intervalo", que tiene los mismos códigos en el mismo orden.

## Contar los múltiplos de 5
@P Tercer parcial sin fecha, ej. 2 (40%) [p3:1]
Recorrer [0x1F; 0x60], contar los contenidos múltiplos de 5 y guardar la cantidad en 0x61.

**Formato:** CO bits 0 a 3, CD bits 4 y 5, Ix bits 6 y 7, Acc bit 8, D bits 9 a 20. CD: 00 inmediato, 01 directo, 10 indirecto. Ix: 00 no usa, 11 Ix3.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 AND · 0111 Salto si AC < 0 · 1000 Salto si AC = 0 · 1001 Salto si AC > 0 · 1010 OR · 1011 Decrementar Ix · 1100 Sumar · 1101 Restar · 1110 Incrementar Ix · 1111 ORX

## OR de cada contenido con una dirección fija
@P Recuperatorio del tercer parcial, sin fecha, ej. 1 (40%) [p3:4]
Recorrer [0x013; 0x03F] y hacer el OR lógico entre cada contenido y el de la dirección (0x0FF), dejando el resultado en la misma dirección. Diagrama de flujo (15%), programa (15%) y esquema de la arquitectura (10%).

**Formato:** CO bits 0 a 3, CD bit 4, Ix bit 5, D bits 6 a 15. CD: 1 inmediato, 0 directo. Ix: 1 no usa, 0 usa.

**Set:** 0000 Fin · 1001 Cargar AC · 1010 Cargar Ix · 1011 Almacenar AC · 1100 Salto si Ix = 0 · 1101 Salto incondicional · 1110 AND · 1111 Salto si AC < 0 · 0100 OR · 0001 Decrementar Ix · 0010 Sumar · 0011 Restar

## Incrementar en dos cada contenido
@P Tercer parcial sin fecha, tema 2, ej. 1 [p3:8]
Recorrer [0x015; 0x047] e incrementar en dos cada contenido.

**Formato:** CO bits 0 a 3, CD bit 4, Ix bit 5, D bits 6 a 15. CD: 0 inmediato, 1 directo. Ix: 0 no usa, 1 usa.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 AND · 0111 Salto si AC < 0 · 1000 OR · 1001 Decrementar Ix · 1010 Sumar · 1011 Restar

## Multiplicar cada contenido por 0x04
@P 06-12-2014, tema 1, ej. 2 (40%) [p3:23]
Recorrer [0x04; 0x3D] y multiplicar cada contenido por 0x04.

**Formato:** CO bits 0 a 3, MD bit 4, Acc bit 5, Ix bits 6 y 7, D bits 8 a 15.

**Set:** 0000 Fin · 0001 Cargar AC · 0010 Cargar Ix · 0011 Almacenar AC · 0100 Salto si Ix = 0 · 0101 Salto incondicional · 0110 Sumar · 0111 Restar · 1000 Desplazar AC a izquierda, no cíclico, con ingreso de 0 · 1001 Salto si AC < 0 · 1010 Salto si AC = 0 · 1011 AND · 1100 XOR · 1101 Incrementar Ix · 1110 Decrementar Ix

# Assembler 8086

> Los que dicen “Resuelto” traen el programa adentro. También están todos juntos en [Assembler: parciales y finales](asm).

## Sustituir cada letra por la siguiente
@F 17-12-2026, ej. 1 (40%) [f261217]
Leer una cadena por teclado hasta ENTER y reemplazar cada letra por su sucesora en el alfabeto, conservando mayúsculas y minúsculas. Los espacios y demás caracteres no cambian. Mostrar la cadena resultante. Ejemplo: `ESTA es una PRUEBA` da `FTUB ft vob QSVFCB`.

## Sumar o restar según el último signo
@F 20-10-2026 (45%) [lab]
Ingresar dígitos de manera consecutiva. Cuando el último ingreso es un signo + o −, hacer esa operación sobre los valores ingresados y mostrar el resultado. Usar solo interrupciones, sin la librería emu8086. Ejemplos: `5 3 2 +` da 10; `9 4 2 −` da 3.

## Múltiplos pares en orden descendente
@F 06-08-2026 (45%) [lab]
@S asm: Múltiplos pares
Ingresar un dígito e imprimir sus primeros múltiplos, solo si el resultado es par y de mayor a menor. Ejemplo con 7: `7 x 8 = 56`, `7 x 6 = 42`, `7 x 4 = 28`, `7 x 2 = 14`.

## Palíndromo
@F 10-06-2026 (45%) [lab]
@S asm: Palíndromo
Ingresar por teclado una cadena sin espacios, de longitud variable, e indicar si es un palíndromo. Ejemplos: `yohagoyogahoy`, `radar`.

## Suma de los que no son el número objetivo
@F 05-03-2026 (45%) [lab]
Ingresar 5 números de dos dígitos y un sexto, el número objetivo. Mostrar la suma de los que no son iguales al objetivo. Usar solo interrupciones.

## Registro académico de 8 alumnos
@F 26-02-2026 (45%) [lab]
Ingresar 8 calificaciones de 0 a 9 y mostrar el promedio del curso, el total de aprobados (nota 6 o más) y la calificación más baja. Usar solo interrupciones.

## Máximo, pares y suma de 10 dígitos
@F 19-02-2026 (45%) [lab]
@S asm: 10 dígitos por teclado
Ingresar 10 dígitos e imprimir el valor máximo, la cantidad de pares y la suma de todos. Usar solo interrupciones.

## Vector con los códigos ASCII de una cadena
@F 18-12-2025 (45%) [lab]
Ingresar una cadena alfanumérica. Al presionar ENTER, generar un vector con el valor ASCII de cada carácter e imprimirlo.

## Reverso de una cadena terminada en $
@F 27-02-2025, ej. 1 (45%) [f250227]
@S asm: Invertir una cadena
Analizar una cadena de longitud n guardada en un vector y terminada en $, escribir su reverso en otro vector e imprimirlo.

## Separar dígitos del resto de los caracteres
@F 20-02-2025, ej. 3 (45%) [f250220]
@F 01-08-2024 (40%) [lab]
- **20-02-2025:** ingresar 10 caracteres, guardar los dígitos en un vector y el resto en otro, e imprimir el de números.
- **01-08-2024:** ingresar caracteres hasta ENTER, separar números de cualquier otro carácter en dos arreglos e imprimir los dos.

## Simular la multiplicación en Abacus
@F 29-02-2024 (45%) [lab]
Definir un vector AC-MC y otro B, precargados con el multiplicador y el multiplicando en binario. Reproducir la multiplicación por el método de Meinadier e imprimir el resultado.

## Cadena binaria convertida en F y V
@F 22-02-2024 (40%) [lab]
@S asm: Cadena binaria
Ingresar una cadena binaria y guardarla en memoria. Recorrerla y generar un vector con F por cada 0 y V por cada 1. Imprimirlo.

## Tabla de multiplicar
@F 21-12-2023 (45%) [lab]
Imprimir la tabla de multiplicar, del 1 al 10, del valor ingresado.

## Bit de paridad impar de ceros
@F 05-10-2023 (45%) [lab]
Ingresar una cadena binaria. Al presionar ENTER, devolver el bit de paridad impar de ceros.

## Contar las coincidencias de un carácter
@F 03-08-2023, ej. 2 (45%) [f230803]
@S asm: Coincidencias
Ingresar un carácter y una cadena. Al presionar ENTER, indicar cuántas veces aparece el carácter en la cadena.

## Cifrado César
@F 03-04-2023 (40%) [lab]
Pedir un factor de codificación, entero y con signo, y una cadena alfabética de longitud variable. Al presionar ENTER, devolverla codificada. Incluir el diagrama. Ejemplo con +3: A da D, X da A.

## Vocales a mayúscula
@F 19-12-2022 (45%) [lab]
Ingresar una cadena en minúscula y convertir sus vocales a mayúscula. La carga termina con ENTER.

## Mayores que el número ingresado
@F 28-04-2022 [lab]
@P Recuperatorio del cuarto parcial, 03-12-2022 [lab]
Dado un arreglo precargado de 12 números y uno ingresado por teclado, guardar en otro arreglo los que son mayores al ingresado e imprimirlos separados por coma.

## Contenidos de un vector que son dígitos en ASCII
@F 24-02-2022 (45%) [lab]
@F 22-02-2024, ej. 1 (45%): mismo enunciado, puede ser el mismo examen [pract]
Recorrer un vector precargado de 10 elementos, determinar cuáles corresponden a números en ASCII e imprimirlos.

## Otros finales, sin la fecha exacta
@F Según lo recordado por estudiantes [lab]
- Ordenar una cadena ingresada con el método de burbuja (abril de 2024).
- Mostrar al revés una cadena ingresada (junio de 2022 y febrero de 2024). El 09-06-2022 la idea era usar la pila: PUSH al leer y POP al imprimir [pract].
- Decir si la cantidad de unos de una cadena binaria es par o impar (marzo de 2023).
- Reconocer si en una cadena aparecen los caracteres "es" seguidos (febrero de 2023).
- Dado un vector precargado (a, 1, v, t, y), pasar a otro los elementos distintos de un carácter ingresado e imprimirlo (febrero de 2023).
- Decir si dos cadenas del mismo largo son iguales (2022; la fecha figura como 04-06 y como 04-08) [pract].
- Decir si un dígito ingresado es primo.
- Poner en mayúscula solo las consonantes de una cadena, guardarlas en un vector e imprimirlo.
- Ingresar dígitos hasta ENTER y mostrar la suma de los pares y, en otra línea, la de los impares.

## Ejercicios de parcial
@P Sin la fecha exacta [lab]
- Vector de 13 elementos precargados: mostrar los mayores que 3 separados por coma (segundo parcial).
- Vector de 12 elementos precargados: mostrar la suma de los mayores que 2, con un texto descriptivo (tercer parcial).
- Ingresar base y exponente y calcular la potencia; avisar si no entra en 16 bits (2023).

## Leer dos números: el mayor y si es múltiplo del menor
@P Cuarto parcial, según la guía de la práctica [asm]
@S asm: Leer dos números
Ingresar dos números por teclado, indicar cuál es el mayor y si es múltiplo del menor.

## Contar los elementos con ceros en los bits 0, 1, 4 y 5
@P Cuarto parcial, según la guía de la práctica (ej. 11) [asm]
@S asm: Contar los elementos || Este programa cuenta los elementos que cumplen, pero no los copia a otro vector: falta agregarle esa parte.
Recorrer un vector precargado, copiar a otro vector los elementos que tienen en 0 los bits 0, 1, 4 y 5, y mostrar cuántos son. Se resuelve con la máscara `33h` y AND.

## Indicar el modo de direccionamiento de cada instrucción
@P Cuarto parcial, según la guía de la práctica
Dado un programa ya escrito, indicar el modo de direccionamiento de cada línea: inmediato (`mov cx, 8FFFh`), registro (`mov bx, ax`), directo (`mov [1FFAh], cx`), indirecto por registro (`mov ax, [bx]`), relativo a base (`mov dx, [bx+05]`), indexado (`mov [si+3], dx`) e indexado respecto a una base (`mov [bx+si+5], dx`).

## Copiar los pares de un vector ingresado
@P Tercer parcial, 09-12-2026 [asm]
@S asm: Leer un vector de 10
Leer por teclado un vector de 10 elementos numéricos, copiar solo los pares a un segundo vector (el cero es par) e imprimir el vector resultante.

# Assembler para microcontroladores PIC 16C84

> Todos los finales con fecha desde 2022 que tenemos piden Assembler 8086, no PIC. Pedido típico: diagrama de flujo, programa comentado y contenidos de W, FSR y PCL al terminar.

## Recorrer un intervalo y contar
@F Finales sin fecha, recopilación de Geradem [ger:15] [ger:16]
@P Tercer parcial 2015 y sin fecha [p3:1] [p3:12]

| Intervalo | Qué contar | Resultado | Dónde se tomó |
|---|---|---|---|
| [0x0C; 0x1F] | Posiciones cuya resta con (0x20) sea menor que 0 | 0x21 | Tercer parcial sin fecha (40%) [p3:1] |
| [0x0F; 0x22] | Contenidos mayores que (0x2D) | 0x2E | Tercer parcial 05-12-2015, tema 1 (30%) [p3:12] |
| [0x0F; 0x2E] | Contenidos menores que 5 | 0x0C | Tercer parcial 05-12-2015, tema 2 (30%) [p3:16] |
| [0x0F; 0x1F] | Múltiplos de 2 y potencias de 2 | 0x20 y 0x21 | Final sin fecha (40%), PIC 16F84 [ger:15] |
| [0x1A; 0x2E] | Contenidos con cuatro unos, en cualquier posición | | Final sin fecha (40%) [ger:16] |
| [0x0C; 0x25] | Posiciones pares que contienen 0 | | Final sin fecha (45%) [ger:17] |

## Mayor o menor valor de un intervalo
@F Sin fecha (45%), recopilación de Geradem [ger:15]
@P 06-12-2014, tema 1, ej. 1 (40%) [p3:23]
- Menor valor de [0x0C; 0x1F] en 0x2F. Final sin fecha [ger:15]
- Dirección del mayor valor de [0x1E; 0x2F] en 0x1D. Final sin fecha [ger:15]
- Mayor valor de [0x20; 0x2E] en 0x1D. Parcial 06-12-2014 [p3:23]

## Mover los que cumplen una condición
@F Sin fecha (40%) y (45%), recopilación de Geradem [ger:16]
- Mover los contenidos de [0x20; 0x2F] que no sean potencia de 2 al intervalo que empieza en 0x0C. Si se usan registros de propósito específico como generales, indicar por qué.
- Mover los contenidos de [0x0C; 0x1B] menores que el literal 0x1C al intervalo que empieza en 0x20. Indicar también cómo quedan estas posiciones, que antes valían (0x1D) = 0x0F, (0x1E) = 0x11 y (0x1F) = 0x10.

## Primera dirección con un valor de la serie 5, 10, 20, 40, 80, 120
@F Sin fecha (45%), recopilación de Geradem [ger:15]
Recorrer [0x10; 0x20] y guardar en 0x0C la primera dirección cuyo contenido sea igual a algún número de la serie. El primer valor está en 0x21; los demás no están en memoria ni pueden ser literales.

## Dispositivos con fallas graves
@F Sin fecha (40%), recopilación de Geradem [ger:16]
El intervalo V1 [0x25; 0x2F] tiene valores que representan errores de un conjunto de dispositivos. Bit 0: falla menor. Bit 1: crítica recuperada automáticamente. Bit 2: crítica recuperada por fuerza bruta. Bit 3: grave, dispositivo bloqueado. Guardar en V2 [0x15; 0x1F] las direcciones de V1 con falla grave y crítica recuperada por fuerza bruta.

## XOR entre los bits 0 y 7
@F Sin fecha (45%), recopilación de Geradem [ger:16]
Recorrer [0x10; 0x1F] y hacer el XOR entre los bits 0 y 7 de cada posición par. Guardar el resultado en el bit 0 de la posición impar siguiente y poner a cero el resto de ese registro.

## Suma BCD de dos intervalos
@F 20-12-2018, ej. 2 (45%), PIC 16F84 [pract]
@F Sin fecha (45%), recopilación de Geradem [ger:17]
[0x10; 0x1F] y [0x20; 0x2F] contienen números BCD válidos. Sumar en BCD las posiciones análogas y dejar el resultado en el segundo intervalo.

En el final del 20-12-2018 los números son de dos dígitos, el resultado corregido queda en el primer intervalo y el acarreo de la segunda etapa, en el segundo.

## Complemento a la base de un intervalo
@F Sin fecha (40%), recopilación de Geradem [ger:17]
Obtener el complemento a la base de los contenidos de [0x0E; 0x1E] y guardarlos en [0x1F; 0x2F], sin modificar el primer intervalo. Incluir etiquetas, directivas y comentarios. Si se usan registros de propósito específico, indicar cuáles y por qué.

## Mostrar un valor en un display de 7 segmentos
@F Sin fecha (40%), recopilación de Geradem [ger:17]
Cada bit de la dirección 0x05 está conectado a un segmento del display. Detectar el valor de los 2 bits de menor peso de 0x2F y poner a uno los bits de 0x05 que lo representan. Indicar los contenidos de W y PCL al terminar, y cómo quedan (0x05), que valía 0x00, y (0x2F), que valía 0xF5.
![Display de 7 segmentos con sus conexiones](display.jpg)

## Suma en base 13
@F Sin fecha (40%), recopilación de Geradem; otra versión pide base 11 [ger:17]
Las direcciones 0x2E y 0x2F contienen números en base 13. Sumarlos y guardar el resultado, en base 13, en 0x2A. Indicar cómo quedan al terminar, si antes valían (0x2E) = 0x09, (0x2F) = 0x0A y (0x2A) = 0x13.

## Temperatura y cortes de energía de una máquina
@F Sin fecha (45%), recopilación de Geradem [ger:18]
V1 [0x10; 0x17] guarda la temperatura de las últimas 8 horas, una por dirección. El bit de mayor peso indica si hubo un corte de energía en esa hora; el resto es la temperatura. Determinar en qué horas hubo un corte con temperatura inferior a ochenta y escribirlo en 0x0E: un 1 en el bit de cada hora que cumple y 0 en las demás.

## Ceros en los bits impares de direcciones pares
@P Recuperatorio del tercer parcial, sin fecha, ej. 2 (40%) [p3:4]
Recorrer [0x0F; 0x22] y poner ceros en los bits 1, 3, 5 y 7 de las direcciones pares. Programa (30%) y contenidos de W, PC, INDF y FSR (10%).

## Sumar 0x05 a las direcciones pares
@P Tercer parcial sin fecha, tema 2, ej. 2 [p3:8]
Recorrer [0x10; 0x25] y sumar 0x05 al contenido de las direcciones pares.

## Ordenar un programa desordenado
@P 29-11-2013, tema 1, ej. 3 (30%) [p3:19]
El programa recorre [0x10; 0x2F] y deja en 0x0C la suma de los contenidos de las direcciones pares, pero sus líneas están mezcladas. Ordenarlo, comentarlo e indicar los contenidos de W, PCL y FSR.
- `Org 0x00`
- `indf equ 0x00`
- `movlw 0x2F`
- `movwf suma`
- `Aux equ 0x0D`
- `clrw`
- `decf aux,1`
- `fsr equ 0x04`
- `movlw 0x20`
- `movwf fsr`
- `addwf indf,0`
- `decf fsr,1`
- `bucle btfss fsr,0`
- `btfss est,2`
- `suma equ 0x0C`
- `movwf aux`
- `end`
- `est equ 0x03`
- `goto bucle`
- `List p=16c84`

# Preguntas de teoría en los parciales

> Son las preguntas teóricas que aparecen en los exámenes escritos. Para la teoría del final, mirá en el [roadmap](roadmap) la lista de lo que le encanta tomar a Mauro.

## Códigos
@P Primer parcial
- Condiciones que deben cumplir los códigos para caracteres, con un ejemplo. 24-09-2011, tema 2 (20%) [p1:10] y 02-06-2016, tema 2 (20%) [p1:44]
- Código redundante: qué es y para qué se usa. 05-07-2013, tema 1 (15%) [p1:39] y 05-09-2015, tema 2 [comp:8]
- Códigos autocorrectores. 05-09-2015, tema 1 [p1:1]

## Biestables, registros, buses y autómatas
@P Primer parcial
- Biestable amo-esclavo y sus aplicaciones. 05-09-2015, tema 1 [p1:1]
- Registros y clasificación; biestables y RS en detalle. 12-07-2012, tema 1 (20%) [p1:34]
- Buses y clasificación; biestables y JK en detalle. 12-07-2012, tema 2 (20%) [comp:4]
- Registro: dibujarlo e indicar de qué tipo es. 05-09-2015, tema 2 [comp:8]
- Autómata finito: función del autómata, función de transición y esquema. Sin fecha, serie A, tema 2 (20%) [p1:25]

## Arquitecturas y microcontroladores
@P Primer y tercer parcial
- Arquitectura Von Neumann. Primer parcial sin fecha, serie A, tema 1 (20%) [p1:25]
- Modos de direccionamiento en Von Neumann y en Harvard. 05-12-2015, tema 1 (20%) [p3:12]
- Cuatro diferencias entre Von Neumann y Harvard. 05-12-2015, tema 2 (20%) [p3:16]
- Microprocesador y microcontrolador. 29-11-2013, tema 1 (15%) [p3:19]
- Microcontrolador, diferencias con el microprocesador, arquitectura PIC y ciclo de instrucción. Tercer parcial sin fecha (20%) [p3:1]
- Por qué el PIC 16C84 es RISC y qué relación hay entre Harvard y RISC. Tercer parcial sin fecha, tema 2 (20%) [p3:8]

## Memorias
@P Segundo parcial
- Jerarquía de memorias. 08-11-2011, tema 1 (20%) [p2:38]; esquema, 26-10-2012, tema 1 (20%) [p2:18]; por qué existe, 31-10-2015, tema 2 [p2:1]
- Memoria caché, por qué es mucho menor que la principal y dibujo de la jerarquía. 11-10-2013, tema 1 (15%) [p2:22]
- RAM y ROM: concepto y clasificación. Sin fecha legible, tema 1 (20%) [p2:6]

## Secuenciadores
@P Tercer parcial
- Secuenciadores cableados y microprogramados. Recuperatorio sin fecha (20%) [p3:4]
- Modelo de Wilkes. 06-12-2014, tema 1 (20%) [p3:23]
- Entorno del secuenciador: explicar cada parte. 2016, tema 1 [p3:26]
- Codificación de las microinstrucciones. 2016, tema 2 [p3:26]

## Arquitectura del 8086
@F Finales, según lo contado por estudiantes del cursado especial
@P Tercer parcial, 09-12-2026
- Dibujar el diagrama en bloques completo del 8086 y explicar cada una de sus partes. Finales, según estudiantes: es lo primero que pide.
- Registros de segmento: cómo funcionan y cómo arman la dirección (segmento × 10h + desplazamiento). Finales, según estudiantes.
- Cola de instrucciones y prefetch. Finales, según estudiantes.
- Registros SP, BP, SI y DI. Finales, según estudiantes.
- Instrucciones PUSH y POP: cómo funcionan, con un ejemplo. Finales, según estudiantes: "siempre las pregunta".
- Instrucción JGE: qué tipo de salto es y cómo decide si salta (SF = OF). Finales, según estudiantes.
- Registros de segmento, apuntadores y de propósito general: objetivo, operación, funcionamiento dentro de la arquitectura y tamaño de cada uno. Tercer parcial, 09-12-2026.
