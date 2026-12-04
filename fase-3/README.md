# Deuda de cotizaciones · prototipos HTML · Fase 3

Versión: v3.0 · Fecha: 04-12-2026

Estos prototipos muestran funcionando la **Asignación de cartera** de la sección Deuda del Sistema de Recaudación CME, tal como está en el handoff de Figma. La asignación se genera desde la deuda consolidada del periodo, en la pestaña «Asignación de cartera».

## Qué es y qué no es

- **Es una referencia** de comportamiento, textos, estados y medidas. Sirve para ver cómo responde cada pantalla: qué carga, qué cambia y qué dice.
- **No es código de producción.** Usa datos de ejemplo y no se conecta a ningún servicio.
- **El diseño manda.** Si algo difiere entre un prototipo y el handoff de Figma, vale Figma.

## Los doce prototipos de asignación de cartera

| Prototipo | Objetivo | Link |
|---|---|---|
| Principal | Recorrer la asignación cuando todo sale bien: cargar la nómina de ejecutivos, generar la asignación, revisar los indicadores y la tabla por ejecutivo, filtrar, exportar la deuda asignada y revisar el historial de descargas | [consolidado.html?caso=asignacion](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion#periodo=oct) |
| Asignación: sales y vuelves | Revisar la vista de quien sale mientras se genera la asignación y vuelve, o de otra persona que consulta el periodo | [consolidado.html?caso=asignacion-en-curso](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-en-curso#periodo=oct) |
| Asignación con cartera pendiente | Revisar la asignación cuando queda cartera sin asignar: los indicadores, la fila de la cartera pendiente al final de la tabla (sin ejecutivo, con el tag «Pendiente»), que se ve pero no se suma, y la opción «Pendiente» en Tipo de cartera | [consolidado.html?caso=asignacion-pendiente](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-pendiente#periodo=oct) |
| Campos con errores | Ver el detalle de los campos vacíos, duplicados o con formato incorrecto de la nómina | [consolidado.html?caso=asignacion-campos-con-errores](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-campos-con-errores#periodo=oct) |
| Error del sistema | Ver qué pasa cuando el sistema no responde al cargar la nómina | [consolidado.html?caso=asignacion-error-sistema](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-error-sistema#periodo=oct) |
| Archivo excede el peso | Ver qué pasa cuando la nómina pesa más de lo permitido | [consolidado.html?caso=asignacion-excede-peso](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-excede-peso#periodo=oct) |
| Error al generar: te quedas en la vista | Ver qué pasa cuando la generación falla con la vista abierta | [consolidado.html?caso=asignacion-error-generar](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-error-generar#periodo=oct) |
| Error al generar: sales y vuelves | Revisar el aviso que encuentra quien vuelve cuando la generación falló mientras no estaba en la vista, y volver a generar | [consolidado.html?caso=asignacion-generacion-fallida](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-generacion-fallida#periodo=oct) |
| Filtros sin resultados | Revisar la tabla cuando la búsqueda no encuentra al ejecutivo y limpiar los filtros | [consolidado.html?caso=asignacion-sin-resultados](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-sin-resultados#periodo=oct) |
| Error al exportar | Ver qué pasa cuando falla la descarga de la deuda asignada | [consolidado.html?caso=asignacion-error-exportar](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-error-exportar#periodo=oct) |
| Error al descargar | Ver qué pasa cuando falla la descarga de un archivo del historial de descargas | [consolidado.html?caso=asignacion-error-descargar](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-error-descargar#periodo=oct) |
| Historial con versión anterior | Revisar en el historial las descargas hechas antes de generar de nuevo la consolidada y la asignación | [consolidado.html?caso=asignacion-version-anterior](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion-version-anterior#periodo=oct) |

Todos abren en la deuda consolidada de «Octubre 2026», ya generada, directo en la vista del caso: «Asignación de cartera» o, en Error al descargar e Historial con versión anterior, «Historial de descargas».

## Cómo recorrer cada uno

### Principal

Corresponde a la página «Happy path» del handoff: «FASE 3 / Asignación de cartera».

1. Presionar **Cargar ejecutivos** y elegir `ejecutivos-octubre-2026.xlsx` de los [Excel de prueba](#probar-la-carga).
2. Presionar **Generar asignación** y confirmar.
3. Al terminar aparecen el aviso de éxito, los indicadores y la tabla por ejecutivo.
4. Buscar un ejecutivo, elegir un **Tipo de cartera** y cambiar de página.
5. Sin filtros, presionar **Exportar deuda asignada**.
6. Abrir **Historial de descargas**.

Qué observar:

- Los indicadores no cambian con los filtros.
- Exportar descarga siempre la asignación completa: con un filtro aplicado, el botón queda deshabilitado.
- Los tiempos de carga y de generación son del prototipo. La duración real no está definida.

### Casos

| Caso | Qué observar |
|---|---|
| Asignación: sales y vuelves | Abre como lo encuentra quien salió mientras se generaba, o como lo ve otra persona: la asignación se está generando y, al terminar, la vista muestra sola la asignación generada. |
| Asignación con cartera pendiente | Al generar, queda cartera pendiente de asignación. Los indicadores muestran su tramo en la dona y su fila; «Monto total asignado» no la incluye, porque no quedó asignada. La fila de la cartera pendiente va al final de la tabla, antes de «Total», con «—» en Ejecutivo y el tag «Pendiente» en Cartera, y se ve pero no se suma: «Total» suma solo a los ejecutivos. **Tipo de cartera** agrega la opción «Pendiente». |
| Campos con errores | Presionar **Cargar ejecutivos** y elegir cualquier Excel: no se carga ningún registro y un modal lista cada campo con su fila y su ejecutivo. |
| Error del sistema | Presionar **Cargar ejecutivos** y elegir cualquier Excel: modal con **Entendido** y la vista vuelve a «Sin ejecutivos». |
| Archivo excede el peso | Presionar **Cargar ejecutivos** y elegir cualquier Excel: el modal aparece al elegirlo, sin pasar por la carga. El máximo de 4 MB es referencial: lo define el equipo de desarrollo. |
| Error al generar: te quedas en la vista | Con la nómina cargada, presionar **Generar asignación** y confirmar: la generación falla, un modal lo avisa y al cerrarlo la vista vuelve a la nómina cargada, para intentar de nuevo. |
| Error al generar: sales y vuelves | Abre como lo encuentra quien vuelve después de la falla: un aviso de error sobre la nómina cargada, que se va al presionar **Generar asignación**. |
| Filtros sin resultados | La búsqueda de un ejecutivo que no está en la asignación: la tabla muestra «Sin resultados» con el chip de la búsqueda. **Limpiar filtros** vuelve a la tabla completa. |
| Error al exportar | Presionar **Exportar deuda asignada**: aparece un aviso de error, la tabla sigue disponible y la descarga fallida no queda en el historial. |
| Error al descargar | En **Historial de descargas**, presionar **Descargar**: aparece un aviso de error y la descarga fallida no queda en el historial. |
| Historial con versión anterior | Se reemplazó la deuda histórica y se generaron de nuevo la consolidada y la asignación: en **Historial de descargas**, las descargas anteriores llevan la etiqueta «Versión anterior». |

## Probar la carga

Excel de ejemplo para la nómina de ejecutivos. No traen registros: cada uno indica qué resultado muestra el prototipo. Cada link descarga el archivo.

| Archivo | Resultado |
|---|---|
| [ejecutivos-octubre-2026.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/archivos-de-prueba/ejecutivos-octubre-2026.xlsx) | Nómina base. Carga correcta. |
| [ejecutivos-octubre-2026-campos-con-errores.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/archivos-de-prueba/ejecutivos-octubre-2026-campos-con-errores.xlsx) | Campos vacíos, duplicados o con formato incorrecto. |
| [ejecutivos-octubre-2026-sistema-sin-respuesta.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/archivos-de-prueba/ejecutivos-octubre-2026-sistema-sin-respuesta.xlsx) | El sistema no responde. |
| [ejecutivos-octubre-2026-excede-4-mb.xlsx](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/archivos-de-prueba/ejecutivos-octubre-2026-excede-4-mb.xlsx) | Pesa más de 4 MB. |

Cualquier otro Excel se carga como correcto. En el [principal](https://jzamorano-ui.github.io/proyecto-deuda/fase-3/consolidado.html?caso=asignacion#periodo=oct), presionar **Cargar ejecutivos** y elegir el Excel.

## Qué cambia en la deuda consolidada desde la entrega N°2

- Se suma la pestaña **Asignación de cartera**, entre Pagadores e Historial de descargas.
- El historial de descargas suma el archivo «Deuda asignada».
- El selector de periodo suma una opción de «Octubre 2026» por cada caso de la asignación, con su nombre en gris.

La deuda del mes y la deuda histórica no cambian.

## Dónde está lo demás

- **Pantallas, medidas y notas de cada estado:** handoff de Figma.
  - [Happy path · Asignación de cartera](https://www.figma.com/design/WVlFKjquEjndqYyrQahokS/RC-Handoff-Gesti%C3%B3n-deuda?node-id=5388-73993)
  - [Errores / casuísticas · Asignación de cartera](https://www.figma.com/design/WVlFKjquEjndqYyrQahokS/RC-Handoff-Gesti%C3%B3n-deuda?node-id=5391-129767)
- **Racionales y reglas del módulo:** están en el Read me del handoff de Figma. Aquí no se repiten, para que exista una sola versión.
- **Entregas anteriores:** [N°1, deuda del mes](https://jzamorano-ui.github.io/proyecto-deuda/) y [N°2, deuda histórica y consolidada](https://jzamorano-ui.github.io/proyecto-deuda/fase-2/), sin cambios.

## Sobre los datos

Los montos son de ejemplo y los totales cuadran entre sí. La asignación reparte la deuda consolidada del periodo: sin filtros, «Total» es igual a «Monto total asignado» y «Total de deudores asignados», porque suma solo a los ejecutivos; la cartera pendiente se ve en su fila, pero no se suma. «Total» más la fila pendiente cuadra, segmento por segmento, con la tarjeta «Deuda por segmento».

## Archivos

```
index.html               abre el principal (consolidado.html?caso=asignacion)
deuda.html               vista inicial de Deuda
flujo.html               deuda del mes
stock.html               deuda histórica
consolidado.html         deuda consolidada, con la asignación de cartera
recursos/
  estilos.css            estilos, con los tokens de color y tipografía al inicio
  estilos-fusion.css     selector de tipo de deuda
  estilos-stock.css      deuda histórica
  estilos-consolidado.css  deuda consolidada
  estilos-asignacion.css asignación de cartera
  datos.js               datos de ejemplo de la deuda del mes
  datos-stock.js         datos de ejemplo de la deuda histórica
  datos-consolidado.js   datos de ejemplo de la deuda consolidada
  datos-asignacion.js    datos de ejemplo de la asignación
  inicio.js, flujo.js, stock.js, consolidado.js, asignacion.js   comportamiento
archivos-de-prueba/      Excel para la carga de la deuda histórica y de la nómina de ejecutivos
```

Los HTML comparten los archivos de `recursos/`. Funcionan publicados y también abriéndolos directamente desde la carpeta.
