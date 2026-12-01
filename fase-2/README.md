# Deuda de cotizaciones · prototipos HTML · Fase 2

Versión: v2.0 · Fecha: 27-10-2026 · Ajuste: 01-12-2026

Estos prototipos muestran funcionando la sección **Deuda** del Sistema de Recaudación CME con sus tres tipos de deuda: del mes (flujo), histórica (stock) y consolidada (flujo y stock), tal como está en el handoff de Figma.

## Qué es y qué no es

- **Es una referencia** de comportamiento, textos, estados y medidas. Sirve para ver cómo responde cada pantalla: qué carga, qué cambia y qué dice.
- **No es código de producción.** Usa datos de ejemplo y no se conecta a ningún servicio.
- **El diseño manda.** Si algo difiere entre un prototipo y el handoff de Figma, vale Figma.

## Prototipos de la deuda histórica

| Prototipo | Objetivo | Link |
|---|---|---|
| Principal | Recorrer la sección Deuda cuando todo sale bien: elegir Deuda histórica y el periodo, cargar el archivo, filtrar, exportar y revisar el detalle de un registro | [deuda.html](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/deuda.html) |
| Deuda histórica con carga | Cargar otro archivo en un periodo que ya tiene uno: confirmar el reemplazo, revisar el historial de carga y descargar sus archivos | [stock.html?caso=con-carga](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/stock.html?caso=con-carga#periodo=oct) |
| Error del sistema al cargar | Ver qué pasa cuando el sistema no responde al cargar el archivo | [stock.html?caso=error-sistema](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/stock.html?caso=error-sistema#periodo=oct) |
| Campos con errores | Ver el detalle de los campos vacíos o con formato incorrecto del archivo | [stock.html?caso=error-registros](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/stock.html?caso=error-registros#periodo=oct) |
| Error al consultar la deuda histórica | Ver qué pasa cuando la consulta del periodo no responde | [stock.html?caso=error-consultar](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/stock.html?caso=error-consultar) |
| Error al exportar la deuda histórica | Ver qué pasa cuando falla la descarga del archivo | [stock.html?caso=error-exportar](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/stock.html?caso=error-exportar#periodo=sep) |
| Error al descargar del historial de carga | Ver qué pasa cuando falla la descarga de un archivo del historial de carga | [stock.html?caso=error-descargar](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/stock.html?caso=error-descargar#periodo=sep) |

## Prototipos de la deuda consolidada

| Prototipo | Objetivo | Link |
|---|---|---|
| Principal | Recorrer la sección Deuda cuando todo sale bien: elegir Deuda consolidada y el periodo, generarla, revisar los totales, la deuda por segmento y la tabla, exportarla y revisar el historial de descargas | [deuda.html](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/deuda.html) |
| Generación: te quedas en la vista | Generar con la vista abierta: la carga «Consultando BI» y «Generando deuda consolidada», y luego el dashboard | [consolidado.html#periodo=oct](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html#periodo=oct) |
| Generación: sales y vuelves | Revisar la vista de quien sale mientras se genera y vuelve, o de otra persona que consulta el periodo, y consultar de nuevo para encontrarla generada | [consolidado.html?caso=generacion-en-curso](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=generacion-en-curso#periodo=oct) |
| Requisitos pendientes | Revisar la vista cuando la deuda del mes y la deuda histórica están pendientes, así que no se puede generar | [consolidado.html?caso=requisitos-pendientes](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=requisitos-pendientes#periodo=oct) |
| Requisitos parciales | Revisar la vista cuando la deuda del mes está cerrada y falta cargar la deuda histórica | [consolidado.html?caso=requisitos-parciales](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=requisitos-parciales#periodo=oct) |
| Error de BI: te quedas en la vista | Revisar qué pasa cuando falla la consulta a BI con la vista abierta: el modal y, al consultar de nuevo el periodo, el aviso | [consolidado.html?caso=error-bi](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=error-bi#periodo=oct) |
| Error de BI: sales y vuelves | Revisar el aviso de error que encuentra quien vuelve cuando BI falló mientras no estaba en la vista, y volver a generar | [consolidado.html?caso=generacion-fallida](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=generacion-fallida#periodo=oct) |
| Deuda histórica reemplazada | Generar de nuevo la deuda consolidada tras reemplazar la deuda histórica y revisar el aviso de nueva versión | [consolidado.html?caso=reemplazada](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=reemplazada#periodo=oct) |
| Consulta periodo anterior | Elegir Septiembre y revisar un periodo cerrado con deuda consolidada | [consolidado.html?caso=periodo-anterior](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=periodo-anterior) |
| Historial de descargas con versión anterior | Revisar en el historial las descargas de la versión anterior y descargarlas | [consolidado.html?caso=historial-version-anterior](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=historial-version-anterior#periodo=oct) |
| Datos faltantes | Revisar el modal, la franja sobre la tabla y los registros con datos faltantes, y descargarlos | [consolidado.html?caso=datos-faltantes](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/consolidado.html?caso=datos-faltantes#periodo=oct) |

Los dos principales abren en Deuda, sin tipo de deuda elegido. Cada caso abre directo en su estado: con el tipo de deuda elegido y, si el link trae periodo, con el periodo ya consultado. «Error al consultar la deuda histórica» y «Consulta periodo anterior» parten sin periodo, porque el caso empieza al elegirlo.

Todos los casos de la carga también se prueban en el principal, con los Excel de prueba: ver [Probar la carga](#probar-la-carga).

## Cómo recorrer cada uno

### Principal

Corresponde a la página «Happy path» del handoff: «FASE 2 / Carga & visualización deuda Stock» y «FASE 2 / Visualización deuda Consolidada».

1. Elegir **Deuda histórica** y un periodo:
   - «Octubre 2026»: periodo en curso, sin carga. Presionar **Cargar archivo** y elegir `deuda-stock-octubre-2026.xlsx` de los [Excel de prueba](#probar-la-carga).
   - «Septiembre 2026» o «Agosto 2026»: periodos anteriores, ya cargados.
2. Elegir **Deuda consolidada** y un periodo:
   - «Septiembre 2026» o «Agosto 2026»: la deuda del mes está cerrada y la histórica cargada. Abrir **Deuda por segmento** con «Ver detalle».
   - «Octubre 2026»: periodo en curso, con los dos requisitos cumplidos. Presionar **Generar deuda consolidada**. Ver [Casos de la deuda consolidada](#casos-de-la-deuda-consolidada).
   - «Julio 2026»: la deuda del mes está cerrada, pero la histórica no se cargó.
3. Abrir **Exportar** y elegir una opción.

Qué observar:

- La deuda histórica de un periodo considera las remuneraciones hasta dos meses antes: Octubre 2026 llega hasta Agosto 2026.
- Un periodo anterior de deuda histórica es solo consulta: **Cargar archivo** queda deshabilitado y el aviso de la carga parte con «Periodo cerrado.».
- Los totales de la deuda consolidada muestran su origen: la deuda del mes y la histórica que la forman.
- Cuando falta una de las dos partes, la deuda consolidada muestra el estado de cada una.
- Al cambiar de tipo de deuda, cada vista queda como estaba. **Deuda** en el menú lateral vuelve a la vista inicial.

### Deuda histórica con carga

Corresponde a «Carga de archivo» en la página «Errores / casuísticas».

1. Abre en «Octubre 2026», que ya tiene cargado `deuda-stock-octubre-2026.xlsx`.
2. Presionar **Cargar archivo** y elegir ese mismo archivo.
3. Presionar **Cargar archivo**, elegir `deuda-stock-octubre-2026-v2.xlsx` y confirmar el reemplazo.
4. Presionar **Revisar historial de cargas**.
5. Presionar **Descargar** en cualquiera de los archivos.

Qué observar:

- Mientras se valida el archivo, **Cargar archivo** queda en carga.
- Un archivo distinto se confirma antes de cargarlo y reemplaza completo al vigente.
- Un archivo idéntico al vigente no se carga y la deuda del periodo se mantiene.
- El historial aparece desde la segunda carga del periodo.
- Cada archivo del historial, vigente o reemplazado, se puede descargar. **Descargar** queda en carga y después aparece el aviso de éxito, con el historial abierto.

### Error del sistema al cargar

Corresponde a «Stock · Error del sistema».

1. Abre en «Octubre 2026». Presionar **Cargar archivo** y elegir cualquier Excel.

Qué observar:

- Aparece el modal «Tuvimos un problema» y el periodo queda como estaba.

### Campos con errores

Corresponde a «Stock · Campos con errores».

1. Abre en «Octubre 2026». Presionar **Cargar archivo** y elegir cualquier Excel.

Qué observar:

- El modal lista los campos vacíos o con formato incorrecto, con su fila y su motivo, y se cierra con ✕.
- No se carga ningún registro.

### Error al consultar

Corresponde a «Stock · Error al consultar».

1. Elegir cualquier periodo.

Qué observar:

- Aparece el modal «Tuvimos un problema» y la pantalla vuelve a quedar sin periodo seleccionado.

### Casos de la deuda consolidada

Corresponden a «Errores / casuísticas · Deuda consolidada» del handoff. Cada link abre en «Octubre 2026», el periodo en curso, salvo «Consulta periodo anterior».

«Octubre 2026» es el periodo en curso: la deuda consolidada se genera con el mes en curso, sin esperar su cierre. Si en el mes se carga otra deuda histórica, se genera de nuevo.

| Caso | Qué observar |
|---|---|
| Generación: te quedas en la vista | Al generar, la carga muestra «Consultando BI» y luego «Generando deuda consolidada». Al terminar, aparece el dashboard. |
| Generación: sales y vuelves | Abre como lo encuentra quien salió mientras se generaba, o como lo ve otra persona: el bloque dice que se está generando y **Generar deuda consolidada** queda deshabilitado. Al consultar de nuevo «Octubre 2026», la deuda consolidada ya está generada. |
| Requisitos pendientes | La deuda del mes y la deuda histórica aparecen pendientes. **Generar deuda consolidada** queda deshabilitado. |
| Requisitos parciales | La deuda del mes está cerrada y la deuda histórica, pendiente de carga. **Generar deuda consolidada** queda deshabilitado. Con las dos partes listas, la vista es la del principal. |
| Error de BI: te quedas en la vista | Al generar, falla la consulta a BI y aparece el modal «No fue posible generar la deuda consolidada». Al consultar de nuevo el periodo, un aviso recuerda la falla y se puede volver a generar. |
| Error de BI: sales y vuelves | Abre como lo encuentra quien vuelve después de que falló la consulta a BI: sin modal, con el aviso «No fue posible generar la deuda consolidada» sobre los requisitos y **Generar deuda consolidada** habilitado. Al generar de nuevo, vuelve a fallar. |
| Deuda histórica reemplazada | La deuda consolidada queda desactualizada. Al generarla de nuevo aparece el modal «Nueva versión disponible», una vez por persona. |
| Consulta periodo anterior | Elegir «Septiembre 2026»: un periodo cerrado con deuda consolidada, con totales, deuda por segmento, tabla e historial. |
| Historial de descargas con versión anterior | La deuda consolidada ya se generó de nuevo. En **Historial de descargas**, las descargas de antes llevan «Versión anterior» y se descargan tal como se bajaron. |
| Datos faltantes | Al generar, el modal «Deuda consolidada generada con datos faltantes» aparece una vez por persona. La franja sobre la tabla abre **Ver registros**; los campos sin dato muestran un guion (-) y esos registros se descargan desde el modal o desde Exportar. |

Qué observar en la generación:

- Mientras se genera, la vista muestra la carga. Si la persona sale, la generación sigue: al volver, el bloque dice que se está generando y **Generar deuda consolidada** queda deshabilitado.
- La fecha y hora de la consulta a BI aparecen bajo la bajada de la deuda consolidada.

### Error al exportar

Corresponde a «Stock · Error al exportar».

1. Abre en «Septiembre 2026».
2. Abrir **Exportar** y elegir cualquier opción.

Qué observar:

- El botón queda en carga y después aparece el aviso de error.
- El periodo sigue disponible y se puede reintentar.

## Probar la carga

Excel de ejemplo para la carga de la deuda histórica. No traen registros: cada uno indica qué resultado muestra el prototipo. Cada link descarga el archivo.

| Archivo | Resultado |
|---|---|
| [deuda-stock-octubre-2026.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/archivos-de-prueba/deuda-stock-octubre-2026.xlsx) | Archivo base. Carga correcta. Si el periodo ya tiene este archivo, avisa que ya fue cargado. |
| [deuda-stock-octubre-2026-v2.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/archivos-de-prueba/deuda-stock-octubre-2026-v2.xlsx) | Otra versión del archivo base. Con carga vigente, se confirma y la reemplaza. |
| [deuda-stock-octubre-2026-campos-con-errores.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/archivos-de-prueba/deuda-stock-octubre-2026-campos-con-errores.xlsx) | Campos vacíos o con formato incorrecto. |
| [deuda-stock-octubre-2026-sistema-sin-respuesta.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/archivos-de-prueba/deuda-stock-octubre-2026-sistema-sin-respuesta.xlsx) | El sistema no responde. |
| [deuda-stock-octubre-2026-excede-4-mb.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/archivos-de-prueba/deuda-stock-octubre-2026-excede-4-mb.xlsx) | Pesa más de 4 MB. |

Cualquier otro Excel se carga como correcto.

Para probarlos, abrir el [principal](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/deuda.html), elegir **Deuda histórica** y «Octubre 2026», y presionar **Seleccionar**. Luego presionar **Cargar archivo** y elegir el Excel:

| Para probar | Elegir | Qué aparece |
|---|---|---|
| Campos con errores | `deuda-stock-octubre-2026-campos-con-errores.xlsx` | Modal «No pudimos cargar el archivo» con los campos y su fila. No se carga ningún registro. |
| Error del sistema | `deuda-stock-octubre-2026-sistema-sin-respuesta.xlsx` | Modal «Tuvimos un problema». El periodo queda como estaba. |
| Archivo que excede el peso | `deuda-stock-octubre-2026-excede-4-mb.xlsx` | Modal «El archivo excede el peso». El periodo queda como estaba. El máximo de 4 MB es referencial: lo define el equipo de desarrollo. |
| Carga correcta | `deuda-stock-octubre-2026.xlsx` | Loader y luego la deuda del periodo, con el aviso de la carga. |
| Archivo igual al vigente | Después de la carga correcta, otra vez `deuda-stock-octubre-2026.xlsx` | Modal «Este archivo ya fue cargado». La deuda del periodo se mantiene. |
| Reemplazo | Después de la carga correcta, `deuda-stock-octubre-2026-v2.xlsx` | Modal «Reemplazar archivo». Con **Reemplazar**, loader y luego el aviso con la carga nueva. **Revisar historial de cargas** muestra la carga anterior como reemplazada y permite descargar cada archivo. |

El archivo igual y el reemplazo necesitan que el periodo ya tenga una carga: primero va la carga correcta.

## Qué cambia en flujo desde la entrega N°1

- **Deuda histórica** deja de estar como «Próximamente» y abre su vista. Se suma **Deuda consolidada**.
- **Deuda** en el menú lateral vuelve a la vista inicial de Deuda, sin tipo de deuda elegido.
- Íconos de los avisos, colores y sombras quedan alineados con los estilos del proyecto en Figma.

Los casos de la entrega N°1 siguen disponibles en `flujo.html`, con `?caso=inconsistencias`, `sin-deuda`, `error-generar` y `error-exportar`.

## Ajustes del 02-11-2026

- En la deuda histórica, el aviso de un periodo cerrado parte con «Periodo cerrado.».
- En el historial de cargas, cada archivo, vigente o reemplazado, suma **Descargar**. Al terminar, aparece el aviso «El archivo se descargó correctamente».

## Ajustes del 03-11-2026

- En la deuda histórica, «Cargar archivo» sigue como botón terciario mientras se valida el archivo.
- Cuando el periodo no tiene carga, el formato y el peso máximo van bajo «Cargar archivo».
- «Última carga realizada…» usa un gris distinto al del texto de arriba.
- Un archivo de más de 4 MB abre el modal «El archivo excede el peso».
- En la deuda consolidada, el periodo en curso muestra las dos partes pendientes: «Pendiente de cierre» y «Pendiente de carga».

## Ajustes del 10-11-2026

En la deuda histórica, la tabla toma la estructura de la HU 4146. Los nombres y datos de las columnas son de ejemplo y pueden cambiar.

- Afiliados y Pagadores suman «RUT y nombre compensado» y «Segmento»; «Tipo cotizante» pasa a «Tipo de trabajador».
- **Ver filtros** abre montos, pago y tipo de trabajador. No repite los filtros rápidos de la pestaña.
- El RUT de los filtros rápidos toma puntos y guion al escribirlo, en el campo y en el chip.
- Tipo de trabajador suma DP (Dependiente - pensionado). Cada opción filtra solo su valor.
- **Ver detalle** muestra arriba nombre · RUT, deuda y periodo; debajo, la lista con los campos que no están en la tabla.
- Si falla la descarga de un archivo del historial, aparece el aviso «No pudimos descargar el archivo. Vuelve a intentarlo.».

## Ajustes del 11-11-2026

En la deuda consolidada:

- Se genera desde la vista cuando se cumplen los tres requisitos, con los casos de [Generación de la deuda consolidada](#generación-de-la-deuda-consolidada).
- La tabla toma la estructura de la deuda histórica y suma «Origen» (flujo o stock). Los filtros y **Ver detalle** siguen a la deuda histórica.
- Se suma la pestaña **Historial de descargas**. Al generar de nuevo, las descargas anteriores quedan con la etiqueta «Versión anterior» y se descargan tal como se bajaron.
- Texto de la deuda histórica reemplazada: «Hay una nueva deuda histórica. Genera la deuda consolidada nuevamente.».

En flujo, deuda histórica y deuda consolidada:

- La tabla muestra como máximo la cabecera y 10 filas. Con 25 o 50 filas por página, las filas se recorren con scroll dentro de la tabla, con la cabecera fija. Al cambiar de página, de filas por página, de filtros o de pestaña, vuelve arriba.
- En los modales, la cabecera con la ✕ queda fija al recorrer el contenido.

## Ajustes del 12-11-2026

En la deuda consolidada:

- Octubre queda como periodo en curso, con su propia deuda del mes. El aviso «Periodo cerrado» aparece solo en los periodos cerrados.
- En **Historial de descargas**, las filas con «Versión anterior» muestran los registros y el total de esa versión. La fecha lleva la hora con «hrs».
- La lista de periodos muestra cada opción en una línea.
- Texto de la deuda histórica reemplazada: «Se actualizó la deuda histórica. Debes volver a generar la deuda consolidada.».
- Texto del modal «Registros con errores», en una línea y igual al de la franja: «Hay 10 registros con errores. Revísalos y comunícate con soporte TI para resolverlos.».
- Los avisos «Se corrigieron los registros con errores» y «La deuda consolidada se actualizó» abren 300 ms después de que se muestra la vista.
- **Historial de descargas** vacío lleva la ampolleta, como los demás estados vacíos.
- En el modal «Registros con errores», **Cerrar** y **Descargar registros con errores** quedan siempre fijos y visibles, con 24 de espacio sobre ellos; si no cabe, solo la tabla hace scroll.
- En 1280, los montos de flujo y stock de los totales caben en una línea.

En flujo, deuda histórica y deuda consolidada:

- Al pasar el cursor por una fila, las columnas fijas toman el mismo fondo que el resto de la fila.

## Ajustes del 18-11-2026

En la deuda consolidada, alineada con la HU 4605 y el handoff de Figma:

- Cada caso tiene su link y abre directo en su estado. La generación y el error de BI se separan en «te quedas en la vista» y «sales y vuelves».
- En el selector de periodo, «Octubre 2026» aparece una vez por caso, con el nombre del caso en gris, para pasar de uno a otro sin cambiar de link. Se fueron «Requisitos listos», «Error al generar», «Registros con errores» y «Registros corregidos».
- El título del aviso «No fue posible generar la deuda consolidada» va en negrita, igual que en Figma.
- Al descargar un archivo desde el **Historial de descargas**, la descarga queda registrada como una fila nueva arriba.
- En el historial, el archivo de los registros con datos faltantes se llama «Datos faltantes».
- Los requisitos son dos: la deuda del mes y la deuda histórica. BI es parte de la generación, no un requisito.
- La generación sigue aunque la persona salga de la vista. Al volver, o si otra persona abre el mismo periodo, el bloque dice que se está generando y el botón queda deshabilitado.
- Si falla la consulta a BI, aparece el modal «No fue posible generar la deuda consolidada»; al consultar de nuevo el periodo, un aviso recuerda la falla.
- «Registros con errores» pasa a «Registros con datos faltantes»: la deuda consolidada se genera igual, los campos sin dato llevan un guion (-) y no hay nada que resolver.
- Los modales del resultado (datos faltantes y nueva versión) aparecen una vez por persona.
- La fecha y hora de la consulta a BI aparecen bajo la bajada, con el estilo de «Última carga» de la deuda histórica.

En la deuda histórica y la deuda consolidada:

- La hora se escribe con «hrs.».

## Ajustes del 01-12-2026

En la deuda consolidada:

- La tarjeta **Deuda por segmento** muestra los seis segmentos de la matriz vigente (HU 3689): Interna Vigente, Externa No vigente, Interna Flujo, Soporte, Virtual y Revisión antigüedad 60+. «Sin segmento» sigue al final.
- Un segmento sin deuda se muestra en 0 y sin barra.

La versión entregada el 27-10-2026 queda en la marca `v2.0-entrega-ntt`.

## Dónde está lo demás

- **Pantallas, medidas y notas de cada estado:** handoff de Figma.
  - [Happy path · Deuda histórica](https://www.figma.com/design/WVlFKjquEjndqYyrQahokS/RC-Handoff-Gesti%C3%B3n-deuda?node-id=5094-51351)
  - [Happy path · Deuda consolidada](https://www.figma.com/design/WVlFKjquEjndqYyrQahokS/RC-Handoff-Gesti%C3%B3n-deuda?node-id=5098-93045)
  - [Errores / casuísticas · Deuda histórica](https://www.figma.com/design/WVlFKjquEjndqYyrQahokS/RC-Handoff-Gesti%C3%B3n-deuda?node-id=5094-73329)
  - [Errores / casuísticas · Deuda consolidada](https://www.figma.com/design/WVlFKjquEjndqYyrQahokS/RC-Handoff-Gesti%C3%B3n-deuda?node-id=5112-56476)
- **Racionales y reglas del módulo:** están en el Read me del handoff de Figma. Aquí no se repiten, para que exista una sola versión.
- **Entrega N°1 (deuda del mes):** [proyecto-deuda](https://jzamorano-ui.github.io/proyecto-deuda/), sin cambios.

## Sobre los datos

Los montos son de ejemplo y los totales cuadran entre sí. La deuda consolidada de un periodo es la suma de su deuda del mes y su deuda histórica.

## Archivos

```
index.html               abre deuda.html
deuda.html               principal: vista inicial de Deuda
flujo.html               deuda del mes
stock.html               deuda histórica
consolidado.html         deuda consolidada
recursos/
  estilos.css            estilos, con los tokens de color y tipografía al inicio
  estilos-fusion.css     selector de tipo de deuda
  estilos-stock.css      deuda histórica
  estilos-consolidado.css  deuda consolidada
  datos.js               datos de ejemplo de la deuda del mes
  datos-stock.js         datos de ejemplo de la deuda histórica
  datos-consolidado.js   datos de ejemplo de la deuda consolidada
  inicio.js, flujo.js, stock.js, consolidado.js   comportamiento
archivos-de-prueba/      Excel para la carga de la deuda histórica
```

Los HTML comparten los archivos de `recursos/`. Funcionan publicados y también abriéndolos directamente desde la carpeta.
