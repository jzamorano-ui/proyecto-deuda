/* Asignación de cartera (fase 3, HU 4438). Pestaña de la deuda consolidada,
   entre Pagadores e Historial de descargas. Calca el Figma (💙 Diseño,
   «FASE 3 / Asignación de cartera» 2453:603764):
   1 Sin ejecutivos → 2 selector del sistema → 3 Cargando →
   4 Ejecutivos cargados → 5 Generando → 6a/6c resultado con aviso →
   6b sin aviso. F: generación en curso para quien sale y vuelve.
   Las esperas (carga 1,5 s, generación 4,5 s, exportar 1,5 s) son solo
   del prototipo: la duración real no está definida (Javi, 02-12).
   consolidado.js la crea con sus ayudantes (api) y la llama al pintar la
   pestaña (pintar) y al consultar un periodo (salir). */
window.CREAR_ASIGNACION = function(api){
  "use strict";
  var $ = api.$, A = window.ASIGNACION_DATOS, estado = api.estado, SVG = api.svg;

  /* Calendario del Figma: la nómina se carga el 02/11/2026 a las 11:40 y la
     asignación se genera a las 11:46 (consolidada generada a las 09:30). */
  var DIA = "02/11/2026", HORA_CARGA = "11:40", HORA_GEN = "11:46";
  var NOMINA_DEMO = "ejecutivos-octubre-2026.xlsx", CANTIDAD = 20;
  var FORMATO = "Formato aceptado: .xlsx · Peso máximo: 4 MB";
  var SVG_SUBIR = '<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4.26786 10.8536L9.55357 5.55357C9.72143 5.38571 9.99286 5.38571 10.1607 5.55357L15.4464 10.8536C15.6143 11.0214 15.6143 11.2929 15.4464 11.4607L14.7464 12.1607C14.575 12.3321 14.3 12.3286 14.1357 12.1536L10.7857 8.68571V17.5714C10.7857 17.8071 10.5929 18 10.3571 18H9.35714C9.12143 18 8.92857 17.8071 8.92857 17.5714V8.68571L5.58214 12.1536C5.41429 12.325 5.13929 12.3286 4.97143 12.1607L4.27143 11.4607C4.1 11.2929 4.1 11.0214 4.26786 10.8536V10.8536ZM3.42857 3.85714H16.2857C16.5214 3.85714 16.7143 3.66429 16.7143 3.42857V2.42857C16.7143 2.19286 16.5214 2 16.2857 2H3.42857C3.19286 2 3 2.19286 3 2.42857V3.42857C3 3.66429 3.19286 3.85714 3.42857 3.85714Z"/></svg>';
  /* Íconos de los indicadores, exportados del set «Deuda / Indicadores de la asignación» 2466:636079. */
  var ICONOS = {
    monto:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.47581 2 2 6.47581 2 12C2 17.5242 6.47581 22 12 22C17.5242 22 22 17.5242 22 12C22 6.47581 17.5242 2 12 2ZM12 20.7097C7.19758 20.7097 3.29032 16.8024 3.29032 12C3.29032 7.19758 7.19758 3.29032 12 3.29032C16.8024 3.29032 20.7097 7.19758 20.7097 12C20.7097 16.8024 16.8024 20.7097 12 20.7097ZM13.625 11.7863L10.7218 10.9718C10.2339 10.8347 9.89113 10.3911 9.89113 9.89516C9.89113 9.27823 10.4073 8.77419 11.0403 8.77419H12.8548C13.3065 8.77419 13.7379 8.91935 14.0887 9.18145C14.2177 9.27823 14.3952 9.2621 14.5081 9.14919L14.9637 8.68548C15.1008 8.54839 15.0847 8.32258 14.9315 8.20161C14.3427 7.73387 13.6169 7.47984 12.8508 7.47984H12.6452V5.86694C12.6452 5.68952 12.5 5.54435 12.3226 5.54435H11.6774C11.5 5.54435 11.3548 5.68952 11.3548 5.86694V7.47984H11.0403C9.69758 7.47984 8.60081 8.56048 8.60081 9.89113C8.60081 10.9637 9.33065 11.9153 10.371 12.2097L13.2742 13.0242C13.7621 13.1613 14.1048 13.6048 14.1048 14.1008C14.1048 14.7177 13.5887 15.2218 12.9556 15.2218H11.1411C10.6895 15.2218 10.2581 15.0766 9.90726 14.8145C9.77823 14.7177 9.60081 14.7339 9.4879 14.8468L9.03226 15.3105C8.89516 15.4476 8.91129 15.6734 9.06452 15.7944C9.65323 16.2621 10.379 16.5161 11.1452 16.5161H11.3548V18.129C11.3548 18.3065 11.5 18.4516 11.6774 18.4516H12.3226C12.5 18.4516 12.6452 18.3065 12.6452 18.129V16.5161H12.9597C14.3024 16.5161 15.3992 15.4355 15.3992 14.1048C15.3952 13.0323 14.6694 12.0806 13.625 11.7863V11.7863Z"/></svg>',
    deudores:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.25 13.25C14.1289 13.25 13.5898 13.875 11.75 13.875C9.91016 13.875 9.375 13.25 8.25 13.25C5.35156 13.25 3 15.6016 3 18.5V20.125C3 21.1602 3.83984 22 4.875 22H18.625C19.6602 22 20.5 21.1602 20.5 20.125V18.5C20.5 15.6016 18.1484 13.25 15.25 13.25ZM19.25 20.125C19.25 20.4688 18.9688 20.75 18.625 20.75H4.875C4.53125 20.75 4.25 20.4688 4.25 20.125V18.5C4.25 16.293 6.04297 14.5 8.25 14.5C9.01562 14.5 9.77734 15.125 11.75 15.125C13.7188 15.125 14.4844 14.5 15.25 14.5C17.457 14.5 19.25 16.293 19.25 18.5V20.125ZM11.75 12C14.5117 12 16.75 9.76172 16.75 7C16.75 4.23828 14.5117 2 11.75 2C8.98828 2 6.75 4.23828 6.75 7C6.75 9.76172 8.98828 12 11.75 12ZM11.75 3.25C13.8164 3.25 15.5 4.93359 15.5 7C15.5 9.06641 13.8164 10.75 11.75 10.75C9.68359 10.75 8 9.06641 8 7C8 4.93359 9.68359 3.25 11.75 3.25Z"/></svg>',
    ejecutivos:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 9.90625C10.4653 9.90625 9.22222 11.0949 9.22222 12.5625C9.22222 14.0301 10.4653 15.2188 12 15.2188C13.5347 15.2188 14.7778 14.0301 14.7778 12.5625C14.7778 11.0949 13.5347 9.90625 12 9.90625ZM12 14.1562C11.0799 14.1562 10.3333 13.4424 10.3333 12.5625C10.3333 11.6826 11.0799 10.9688 12 10.9688C12.9201 10.9688 13.6667 11.6826 13.6667 12.5625C13.6667 13.4424 12.9201 14.1562 12 14.1562ZM19.7778 5.125H14.2222V4.0625C14.2222 3.4748 13.7257 3 13.1111 3H10.8889C10.2743 3 9.77778 3.4748 9.77778 4.0625V5.125H4.22222C2.99653 5.125 2 6.07793 2 7.25V17.875C2 19.0471 2.99653 20 4.22222 20H19.7778C21.0035 20 22 19.0471 22 17.875V7.25C22 6.07793 21.0035 5.125 19.7778 5.125ZM10.8889 4.0625H13.1111V7.25H10.8889V4.0625ZM15.3333 18.9375H8.66667V18.2104C8.66667 17.9115 8.75695 17.626 8.93056 17.3803C9.18056 17.025 9.63542 16.8092 10.1458 16.8092C10.6979 16.8092 10.9618 17.0748 12 17.0748C13.0382 17.0748 13.3056 16.8092 13.8542 16.8092C14.3646 16.8092 14.816 17.0217 15.0694 17.3803C15.2431 17.626 15.3333 17.9115 15.3333 18.2104V18.9375ZM20.8889 17.875C20.8889 18.4594 20.3889 18.9375 19.7778 18.9375H16.4444V18.2104C16.4444 17.6824 16.2778 17.1943 15.9931 16.7893C15.5139 16.1086 14.6979 15.75 13.8576 15.75C13.0868 15.75 12.8924 16.0156 12.0035 16.0156C11.1146 16.0156 10.9201 15.75 10.1493 15.75C9.30903 15.75 8.49306 16.1086 8.01389 16.7893C7.72917 17.1943 7.5625 17.6857 7.5625 18.2104V18.9375H4.22222C3.61111 18.9375 3.11111 18.4594 3.11111 17.875V7.25C3.11111 6.66563 3.61111 6.1875 4.22222 6.1875H9.77778V8.3125H14.2222V6.1875H19.7778C20.3889 6.1875 20.8889 6.66563 20.8889 7.25V17.875Z"/></svg>'
  };
  var SVG_AYUDA = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7.4" stroke="currentColor" stroke-width="1.2"/><path d="M8 7v4.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="4.8" r=".95" fill="currentColor"/></svg>';

  /* Por opción del selector: la nómina cargada, el estado de la generación
     en el servidor (generando, curso, curso-visto o lista), cuándo se generó
     y si el aviso de éxito sigue a la vista. */
  var nomina = {}, est = {}, generada = {}, aviso = {}, fallaVista = {}, cargaArchivo = {};
  var filtro = {q:"", tipo:"todas"}, pagina = 1, porPagina = 10;
  /* Caso «Filtros sin resultados»: la primera vez que se ve el resultado,
     ya viene buscado un ejecutivo que no está en la asignación. */
  var buscarDemo = (api.CFG || {}).buscar || "";
  var relojGen = null, genOp = null, relojCarga = null, cargaOp = null, relojExp = null, cargaPend = null, relojCurso = null, cursoOp = null;
  /* Si la persona sale mientras se carga la nómina (consulta un periodo o
     va a Deuda del mes o Deuda histórica), la carga sigue en el servidor y
     termina: al volver, «Ejecutivos cargados». Con error, no se carga nada. */
  function cargaEnServidor(){
    if (!cargaPend) return;
    var c = cargaPend; window.clearTimeout(relojCarga); cargaOp = null; cargaPend = null;
    if (c.falla) return;
    var m = momento(c.op, HORA_CARGA);
    nomina[c.op] = {archivo:c.archivo, fecha:m.fecha, hora:m.hora, cantidad:CANTIDAD, por:api.D.USUARIO};
  }

  /* Septiembre y agosto ya tienen asignación. «Asignación: sales y vuelves»
     parte con la generación corriendo en el servidor. */
  function iniciar(){
    nomina = {}; est = {}; generada = {}; aviso = {}; fallaVista = {};
    api.OPCIONES.forEach(function(o){
      var c = A.CERRADOS[o.k];
      if (c && o.v === o.k) {
        est[o.v] = "lista";
        nomina[o.v] = {archivo:c.archivo, fecha:c.carga[0], hora:c.carga[1], cantidad:CANTIDAD};
        generada[o.v] = {fecha:c.generada[0], hora:c.generada[1]};
      }
      if (o.asignacion === "fallida" || o.asignacion === "lista") {
        est[o.v] = o.asignacion;
        nomina[o.v] = {archivo:NOMINA_DEMO, fecha:DIA, hora:HORA_CARGA, cantidad:CANTIDAD};
        if (o.asignacion === "lista") generada[o.v] = o.asigGenerada ? {fecha:o.asigGenerada[0], hora:o.asigGenerada[1]} : {fecha:DIA, hora:HORA_GEN};
      }
      /* «Error al generar: te quedas en la vista» abre con la nómina ya
         cargada, como su flujo en el handoff: la falla se ve al generar. */
      if (o.asigGenerar === "error" && !o.asignacion) nomina[o.v] = {archivo:NOMINA_DEMO, fecha:DIA, hora:HORA_CARGA, cantidad:CANTIDAD};
      if (o.asignacion === "carga") est[o.v] = "carga-curso";
      if (o.asignacion === "curso") {
        est[o.v] = "curso";
        nomina[o.v] = {archivo:NOMINA_DEMO, fecha:DIA, hora:HORA_CARGA, cantidad:CANTIDAD};
        generada[o.v] = {fecha:DIA, hora:HORA_GEN};
      }
    });
  }
  iniciar();

  function visible(){ return !$("asignacion-card").hidden; }
  function plural(n, uno, varios){ return api.miles(n) + " " + (n === 1 ? uno : varios); }
  /* Lo elegido en el panel de casuísticas (api.DEMO) manda sobre la opción
     del selector. La cartera pendiente se fija al terminar la generación,
     para que cambiar el panel después no cambie un resultado ya generado. */
  var pendienteFija = {};
  function conPendiente(op){
    if (op in pendienteFija) return pendienteFija[op];
    if (api.DEMO.generar) return api.DEMO.generar === "pendiente";
    var o = api.opcion(op); return !!(o && o.asigPendiente);
  }
  function fallaAlGenerar(op){
    if (api.DEMO.generar) return api.DEMO.generar === "error";
    var o = api.opcion(op); return !!(o && o.asigGenerar === "error");
  }
  function fijarResultado(op){ pendienteFija[op] = conPendiente(op); }
  /* Textos de los errores (Diseño, «FASE 3 / Casuísticas & errores», 2471:637226). */
  var ERR = {
    peso:["El archivo excede el peso", "Supera el máximo de 4 MB. Carga un archivo más liviano."],
    sistema:["Tuvimos un problema", "No fue posible cargar el archivo. Vuelve a intentarlo en unos minutos."],
    generar:["No fue posible generar la asignación", "Intenta nuevamente. Si el error continúa, comunícate con soporte TI."],
    descargar:"No pudimos descargar el archivo. Vuelve a intentarlo."
  };
  /* Campos con errores de la nómina de prueba, en el orden del Excel: fila,
     ejecutivo (nombre y Owner ID), campo y motivo. Sin carga parcial. */
  var CAMPOS_CON_ERRORES = [
    ["3", "Benjamín Soto Muñoz", "0058b00000AsG02", "Tipo de Usuario", "Formato incorrecto"],
    ["5", "Felipe Contreras Lagos", "—", "OwnerID", "Vacío"],
    ["8", "Gabriela Núñez Toro", "0058b00000AsG02", "OwnerID", "Duplicado"],
    ["11", "Cristián Vidal Ortiz", "0058b00000AsG10", "Correo", "Formato incorrecto"],
    ["13", "Lorena Cárdenas Vega", "0058b00000AsG12", "Tipo de Usuario", "Formato incorrecto"]
  ];
  /* En los casos de asignación, la hora es la del Figma; en las demás demos
     de octubre (fase 2), la del prototipo. */
  function momento(op, hora){ var o = api.opcion(op); if (o && o.generada) return {fecha:DIA, hora:hora}; var n = api.ahora(); return {fecha:n.fecha, hora:n.hora}; }

  /* ── Estado vacío: condiciones, paso de la carga y Generar ───────────── */
  function condicion(rotulo){
    return '<li><span class="asig-check">' + SVG.listo + '</span><span>' + rotulo + '</span></li>';
  }
  var CONDICIONES = ["Deuda del mes", "Deuda histórica", "Información BI", "Deuda consolidada"];
  function condiciones(conEjecutivos){
    return '<ul class="asig-condiciones" aria-label="Condiciones de la asignación">' +
      CONDICIONES.concat(conEjecutivos ? ["Ejecutivos vigentes"] : []).map(condicion).join("") + '</ul>';
  }
  /* paso: «sin» (pendiente de carga), «cargando» o «cargado». */
  function cajaPaso(op, paso){
    if (paso === "cargado") {
      var n = nomina[op];
      return '<div class="asig-paso" data-paso="cargado" id="asig-paso" tabindex="-1">' +
        '<span class="asig-paso-icono" data-tono="ok">' + SVG.listo + '</span>' +
        '<div class="asig-paso-textos"><p class="asig-paso-titulo">' + api.escapar(n.archivo) + '</p>' +
        '<p class="asig-paso-bajada">Cargado el ' + n.fecha + ' a las ' + n.hora + ' hrs. · ' + plural(n.cantidad, "ejecutivo", "ejecutivos") + '</p></div>' +
        '<button class="btn-link asig-eliminar" type="button" id="btn-eliminar-nomina" aria-label="Eliminar ' + api.escapar(n.archivo) + '">Eliminar</button>' +
        '</div>';
    }
    return '<div class="asig-paso" data-paso="' + paso + '">' +
      '<span class="asig-paso-icono" data-tono="pendiente">' + SVG.reloj + '</span>' +
      '<div class="asig-paso-textos"><p class="asig-paso-titulo">Ejecutivos vigentes</p><p class="asig-paso-bajada">' + FORMATO + '</p></div>' +
      '<button class="btn btn-sec asig-cargar" type="button" id="btn-cargar-ejecutivos"' + (paso === "cargando" ? ' data-cargando="1" aria-busy="true"' : '') + '>' +
      '<span class="btn-txt">' + SVG_SUBIR + '<span>Cargar ejecutivos</span></span>' + (paso === "cargando" ? '<span class="rueda"></span>' : '') + '</button>' +
      '</div>';
  }
  function generar(habilitado){
    return '<button class="btn btn-pri asig-generar" type="button" id="btn-asignar"' + (habilitado ? '' : ' disabled') + '><span class="btn-txt">Generar asignación</span></button>';
  }
  function avisoFalla(op){
    if (est[op] !== "fallida" || fallaVista[op]) return "";
    return '<div class="aviso-falla" role="alert"><span class="icono">' + SVG.falla + '</span>' +
      '<div class="aviso-falla-txt"><b>' + ERR.generar[0] + '</b><p>' + ERR.generar[1] + '</p></div></div>';
  }
  function vacio(op, paso){
    var cargado = paso === "cargado";
    tarjeta(avisoFalla(op) + '<div class="asig-estado"><div class="asig-caja">' +
      '<div class="arte">' + SVG.ampolleta + '</div>' +
      '<div class="asig-textos"><h3>Este periodo aún no tiene asignación de cartera.</h3>' +
      '<p>' + (cargado ? "Ya puedes generarla. Antes, revisa que sea el archivo correcto." : "Carga los ejecutivos vigentes y genera la asignación.") + '</p></div>' +
      '<div class="asig-partes">' + condiciones(false) + cajaPaso(op, paso) + '</div>' +
      generar(cargado) + '</div></div>');
  }
  /* 5 · Generando: el master «Deuda / Generando deuda», sin botones. */
  function generando(){
    tarjeta('<div class="asig-generando" aria-busy="true"><div class="asig-caja">' +
      '<div class="rueda-grande" aria-hidden="true"></div>' +
      '<div class="asig-textos"><h3 id="asig-gen-titulo" tabindex="-1">Generando asignación de cartera</h3>' +
      '<p>Puede tardar varios minutos. Si sales de esta pantalla, la generación sigue.</p></div></div></div>');
  }
  /* F · Generación en curso: quien salió y volvió, u otra persona. No cambia
     sola: el resultado aparece al consultar de nuevo el periodo. */
  function enCurso(op){
    tarjeta('<div class="asig-estado" data-curso="1"><div class="asig-caja">' +
      '<div class="arte">' + SVG.relojGrande + '</div>' +
      '<div class="asig-textos"><h3>La asignación de cartera de este periodo se está generando.</h3>' +
      '<p>Puede tardar varios minutos. Cuando termine, la asignación aparecerá en esta pantalla.</p></div>' +
      '<div class="asig-partes">' + condiciones(true) + '</div>' +
      generar(false) + '</div></div>');
    est[op] = "curso-visto";
    /* Al terminar, la vista pasa sola a la asignación generada (sin aviso de
       éxito) o, si falló, a «Generación fallida» (Figma F → 6b, 03-12). Los
       5 s son solo del prototipo. */
    if (cursoOp !== op) {
      cursoOp = op; window.clearTimeout(relojCurso);
      relojCurso = window.setTimeout(function(){
        cursoOp = null;
        if (est[op] !== "curso-visto") return;
        if (fallaAlGenerar(op)) { est[op] = "fallida"; fallaVista[op] = false; delete generada[op]; }
        else { est[op] = "lista"; aviso[op] = false; fijarResultado(op); reiniciarTabla(); }
        if (estado.op === op && visible()) { transicion(pintar); if (est[op] === "lista") entrarResultado(); }
      }, 5000);
    }
  }
  /* Carga en curso: quien salió durante «Cargando ejecutivos», u otra
     persona, mientras la nómina se sigue cargando. No cambia sola. */
  function cargaEnCurso(op){
    tarjeta('<div class="asig-estado" data-curso="1"><div class="asig-caja">' +
      '<div class="arte">' + SVG.relojGrande + '</div>' +
      '<div class="asig-textos"><h3>La nómina de ejecutivos de este periodo se está cargando.</h3>' +
      '<p>Vuelve a consultar este periodo en unos minutos.</p></div>' +
      '<div class="asig-partes"><ul class="asig-condiciones" aria-label="Condiciones de la asignación">' +
      CONDICIONES.map(condicion).join("") +
      '<li><span class="asig-check asig-reloj">' + SVG.reloj + '</span><span>Ejecutivos vigentes</span></li></ul></div>' +
      generar(false) + '</div></div>');
    est[op] = "carga-vista";
  }
  function tarjeta(html){
    esconderAyuda();
    $("asig-cuerpo").innerHTML = html; api.mostrar("asig-cuerpo", true);
    api.mostrar("asig-resultado", false);
  }

  /* ── Pestaña ─────────────────────────────────────────────────────────── */
  function pintar(conEsqueleto){
    var op = estado.op, s = est[op];
    window.clearTimeout(relojEsq);
    if (s === "lista") { resultado(op); if (conEsqueleto === true) esqueletoResultado(op); return; }
    if (s === "generando" && genOp === op) return generando();
    if (s === "generando" || s === "curso" || s === "curso-visto") return enCurso(op);
    if (s === "carga-curso" || s === "carga-vista") return cargaEnCurso(op);
    /* «fallida»: la nómina sigue cargada y se puede volver a generar. */
    vacio(op, cargaOp === op ? "cargando" : nomina[op] ? "cargado" : "sin");
  }

  /* ── Cargar ejecutivos: el selector del sistema, solo .xlsx ──────────── */
  var EXCEL = [{description:"Excel", accept:{"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":[".xlsx"]}}];
  function elegirArchivo(){
    if (window.showOpenFilePicker) {
      window.showOpenFilePicker({id:"ejecutivos-escritorio", startIn:"desktop", types:EXCEL, excludeAcceptAllOption:true})
        .then(function(hs){ return hs[0].getFile(); })
        .then(procesarArchivo, function(e){ if (e && e.name !== "AbortError") { $("archivo-ejecutivos").value = ""; $("archivo-ejecutivos").click(); } });
      return;
    }
    $("archivo-ejecutivos").value = ""; $("archivo-ejecutivos").click();
  }
  $("archivo-ejecutivos").addEventListener("change", function(){ procesarArchivo(this.files && this.files[0]); });
  /* Cancelar el selector deja la vista igual. Al elegir, «Cargar
     ejecutivos» queda en carga 1,5 s y la vista pasa a «Ejecutivos cargados». */
  function bloqueada(op){ return !!est[op] && est[op] !== "fallida"; }
  /* El caso de la demo (?caso=asignacion-…) o la marca del archivo de prueba
     deciden el error; sin ninguno, la carga sale bien. */
  function leerMarca(f){
    if (!f.arrayBuffer) return Promise.resolve(null);
    return f.arrayBuffer().then(function(buf){
      var b = new Uint8Array(buf), t = "", i;
      for (i = 0; i < b.length && i < 262144; i += 8192) t += String.fromCharCode.apply(null, b.subarray(i, Math.min(i + 8192, b.length)));
      var m = /prototipo-caso:(sistema|registros)/.exec(t);
      return m ? m[1] : null;
    }, function(){ return null; });
  }
  function procesarArchivo(f){
    if (!f) return;
    var op = estado.op, CFG = api.CFG || {}, carga = api.DEMO.carga || CFG.carga;
    if (nomina[op] || bloqueada(op) || cargaOp) return;
    if (!/\.xlsx$/i.test(f.name)) { api.abrirError(ERR.sistema[0], ERR.sistema[1], {foco:$("btn-cargar-ejecutivos")}); return; }
    /* Peso: el modal sale al elegir, sin pasar por la carga. */
    if (carga === "peso" || f.size > 4 * 1024 * 1024) { api.abrirError(ERR.peso[0], ERR.peso[1], {foco:$("btn-cargar-ejecutivos")}); return; }
    cargaOp = op; cargaArchivo[op] = f.name; cargaPend = {op:op, archivo:f.name, falla:carga === "sistema" || carga === "registros" ? carga : null}; pintar();
    leerMarca(f).then(function(marca){
      /* «Se carga bien» en el panel deja pasar también los archivos de prueba. */
      var falla = carga === "ok" ? null : carga === "sistema" || carga === "registros" ? carga : marca;
      if (!cargaPend || cargaPend.op !== op) return;
      cargaPend.falla = falla;
      window.clearTimeout(relojCarga);
      relojCarga = window.setTimeout(function(){ terminarCarga(op, f, falla); }, 1500);
    });
  }
  /* Sin carga parcial: con un error, no se carga ningún registro y la vista
     vuelve a «Sin ejecutivos» detrás del modal. */
  function terminarCarga(op, f, falla){
      cargaOp = null; cargaPend = null;
      if (falla) {
        if (estado.op === op && visible()) pintar();
        if (estado.op !== op) return;
        if (falla === "registros") abrirRegistros();
        else api.abrirError(ERR.sistema[0], ERR.sistema[1], {foco:$("btn-cargar-ejecutivos")});
        return;
      }
      var m = momento(op, HORA_CARGA);
      nomina[op] = {archivo:f.name, fecha:m.fecha, hora:m.hora, cantidad:CANTIDAD, por:api.D.USUARIO};
      if (estado.op === op && visible()) { pintar(); cambioPaso(true); $("asig-paso").focus(); }
  }

  /* Modal «Campos con errores»: consulta con la tabla (5, 10 o 25 por página), solo ✕. */
  var regPagina = 1, regPor = 5;
  function abrirRegistros(){
    regPagina = 1; regPor = 5;
    $("ar-texto").innerHTML = 'El archivo tiene <span class="destaca">' + CAMPOS_CON_ERRORES.length + ' campos vacíos, duplicados o con formato incorrecto</span>. Revísalo y vuelve a cargarlo.';
    pintarRegistros();
    api.mostrar("scrim-asig-registros", true); $("ar-x").focus();
  }
  function pintarRegistros(){
    var paginas = Math.max(1, Math.ceil(CAMPOS_CON_ERRORES.length / regPor)), desde = (regPagina - 1) * regPor;
    $("ar-detalle").innerHTML = api.tablaModal(["Fila", "Ejecutivo", "Campo", "Motivo"],
      CAMPOS_CON_ERRORES.slice(desde, desde + regPor).map(function(r){ return [r[0], [r[1], r[2]], r[3], r[4]]; }),
      regPagina, paginas, [88, 210, 240, 196])
      .replace('<select aria-label="Filas por página"><option>5</option></select>', '<select aria-label="Filas por página" id="ar-porpag">' +
        [5, 10, 25].map(function(n){ return '<option' + (n === regPor ? ' selected' : '') + '>' + n + '</option>'; }).join("") + '</select>');
  }
  function cerrarRegistros(){
    api.mostrar("scrim-asig-registros", false);
    var b = $("btn-cargar-ejecutivos"); if (b) b.focus();
  }
  $("ar-x").addEventListener("click", cerrarRegistros);
  $("ar-detalle").addEventListener("click", function(e){
    var b = e.target.closest(".pg"); if (!b || b.disabled) return;
    regPagina = parseInt(b.getAttribute("data-pagina"), 10); pintarRegistros();
  });
  $("ar-detalle").addEventListener("change", function(e){
    if (e.target.id !== "ar-porpag") return;
    regPor = Number(e.target.value); regPagina = 1; pintarRegistros(); $("ar-porpag").focus();
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && !$("scrim-asig-registros").hidden) { e.preventDefault(); cerrarRegistros(); }
  });
  /* Eliminar: vuelve a «Sin ejecutivos», sin confirmación. */
  function eliminar(){
    var op = estado.op; if (bloqueada(op)) return;
    delete nomina[op]; pintar(); cambioPaso(false);
    var b = $("btn-cargar-ejecutivos"); if (b) b.focus();
  }

  /* ── Confirmar generación (Figma 2476:645426) ────────────────────────── */
  /* Cada vez que se pulsa «Generar asignación»: quién cargó la nómina y
     cuándo, y que después las reasignaciones se hacen en Salesforce.
     «Cancelar» vuelve a «Ejecutivos cargados» sin cambios. Se cierra solo
     con los botones: sin ✕, sin Esc y sin clic fuera. */
  function abrirConfirmar(){
    var op = estado.op, n = nomina[op];
    if (!n || bloqueada(op)) return;
    $("ac-texto").innerHTML = "Nómina cargada por " + api.escapar(n.por || api.D.USUARIO) + " el " + n.fecha + " a las " + n.hora + ' hrs. <span class="destaca">Una vez generada la asignación, las reasignaciones se hacen desde Salesforce.</span>';
    api.mostrar("scrim-asig-confirmar", true); $("ac-cancelar").focus();
  }
  function cerrarConfirmar(){
    api.mostrar("scrim-asig-confirmar", false);
    var b = $("btn-asignar"); if (b) b.focus();
  }
  $("ac-cancelar").addEventListener("click", cerrarConfirmar);
  $("ac-generar").addEventListener("click", function(){ api.mostrar("scrim-asig-confirmar", false); generarAsignacion(); });
  document.addEventListener("keydown", function(e){
    if ($("scrim-asig-confirmar").hidden) return;
    if (e.key === "Tab") {
      var a = $("ac-cancelar"), g = $("ac-generar");
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); g.focus(); }
      else if (!e.shiftKey && document.activeElement === g) { e.preventDefault(); a.focus(); }
    }
  });

  /* ── Generar asignación ──────────────────────────────────────────────── */
  /* Corre en el servidor y, en el mismo proceso, arma el archivo de
     «Exportar deuda asignada». Si la persona se queda (también si cambia de
     pestaña), al terminar ve el resultado con el aviso de éxito. Si consulta
     otro periodo o el mismo, la generación sigue y al volver la ve en curso. */
  function generarAsignacion(){
    var op = estado.op;
    if (!nomina[op] || bloqueada(op)) return;
    est[op] = "generando"; genOp = op; generada[op] = momento(op, HORA_GEN); fallaVista[op] = false;
    transicion(pintar);
    entrar(document.querySelector("#asig-cuerpo .asig-caja"), 180, "scale(.97)", 420);
    $("asig-gen-titulo").focus();
    window.clearTimeout(relojGen);
    relojGen = window.setTimeout(function(){
      genOp = null;
      /* Error al generar (J): lo ve quien generó y sigue en el periodo. Al
         cerrar el modal vuelve a «Ejecutivos cargados», sin mensaje; no hay
         reintentos automáticos. */
      if (fallaAlGenerar(op)) {
        est[op] = "fallida"; fallaVista[op] = true; delete generada[op];
        if (estado.op !== op) return;
        if (visible()) { transicion(pintar); }
        api.abrirError(ERR.generar[0], ERR.generar[1], {foco:$("btn-asignar")});
        $("e-icono").innerHTML = SVG.falla;
        return;
      }
      est[op] = "lista"; aviso[op] = true; fijarResultado(op);
      reiniciarTabla();
      if (estado.op === op && visible()) { transicion(pintar); entrarResultado(); $("asig-aviso").focus({preventScroll:true}); }
    }, 4500);
  }

  /* ── Skeleton al entrar a la pestaña ─────────────────────────────────── */
  /* Como Afiliados y Pagadores: indicadores, dona, filas, totales y
     paginador entran con skeleton y cargan a los 700 ms. */
  var relojEsq = null;
  function anchoTexto(e){ var r = document.createRange(); r.selectNodeContents(e); return Math.round(r.getBoundingClientRect().width); }
  function skel(e, w, h){ e.innerHTML = '<span class="skel" style="display:inline-block; width:' + w + 'px' + (h ? '; height:' + h + 'px' : '') + '"></span>'; }
  function esqueletoResultado(op){
    var ind = $("asig-ind"), d = ind.querySelector(".asig-dona");
    ind.setAttribute("aria-busy", "true"); $("asig-scroll").setAttribute("aria-busy", "true");
    [].forEach.call(ind.querySelectorAll(".asig-ind-valor, .asig-c-monto, .asig-c-pct, .asig-c-deud, .asig-c-resp"), function(e){ skel(e, Math.max(32, anchoTexto(e))); });
    if (d) { var b = d.getBoundingClientRect(); d.outerHTML = '<span class="skel asig-dona asig-dona-skel" style="width:' + Math.round(b.width) + 'px; height:' + Math.round(b.height) + 'px"></span>'; }
    [].forEach.call(document.querySelectorAll("#asig-filas td, #asig-pie td, #asig-pie th"), function(td){ var w = anchoTexto(td); if (w) skel(td, Math.max(24, w)); });
    skel($("asig-pagina"), 40);
    relojEsq = window.setTimeout(function(){
      ind.removeAttribute("aria-busy"); $("asig-scroll").removeAttribute("aria-busy");
      if (estado.op === op && visible() && est[op] === "lista") resultado(op);
    }, 700);
  }

  /* ── Resultado ───────────────────────────────────────────────────────── */
  /* La fila «Pendiente de asignación» va al final de la tabla, antes de
     «Total», sin quedar fija (Javi, 04-12), y solo si la cartera pendiente
     es mayor que $0 (Javi, 03-12). «Total» no la suma. */
  function pendienteDe(op){ return A.pendiente(api.opcion(op).k, conPendiente(op)); }
  function filasDe(op){ var l = A.filas(api.opcion(op).k, conPendiente(op)), p = pendienteDe(op); return p ? l.concat([p]) : l; }
  function resultado(op){
    var g = generada[op];
    api.mostrar("asig-cuerpo", false); $("asig-cuerpo").innerHTML = "";
    $("asig-aviso-icono").innerHTML = SVG.ok;
    $("asig-aviso-texto").textContent = "Asignación de cartera generada con éxito el " + g.fecha + " a las " + g.hora + " hrs.";
    api.mostrar("asig-aviso", !!aviso[op]);
    /* §5 de la HU: con la asignación generada sigue visible la carga realizada
       (la nómina usada y cuántos ejecutivos traía). Javi, 02-12. */
    var nm = nomina[op];
    $("asig-meta").textContent = "Generada el " + g.fecha + " a las " + g.hora + " hrs." + (nm ? " · " + nm.archivo + " · " + nm.cantidad + " ejecutivos" : "");
    indicadores(op);
    if (buscarDemo) { filtro.q = buscarDemo; buscarDemo = ""; }
    $("asig-q").value = filtro.q; $("asig-q").setAttribute("data-lleno", filtro.q ? "1" : "0");
    /* La opción «Pendiente» va siempre (Javi, 09-12); la fila, solo si la pendiente es mayor que $0. */
    opcionPendiente(true);
    combo(filtro.tipo);
    $("asig-porpag").value = String(porPagina);
    cabecera();
    api.mostrar("asig-resultado", true);
    filas();
  }

  /* Indicadores (E9 v4): tres totales con ícono, la dona y una fila por
     cartera. Solo informan: no cambian con los filtros. */
  function pct(x){ return x === 0 ? "0 %" : x < 0.1 ? "< 0,1 %" : (Math.round(x * 10) / 10).toFixed(1).replace(".", ",") + " %"; }
  function total(icono, nombre, valor){
    return '<div class="asig-ind-total"><span class="asig-ind-icono">' + ICONOS[icono] + '</span>' +
      '<div class="asig-ind-txt"><p class="asig-ind-nombre">' + nombre + '</p><p class="asig-ind-valor">' + valor + '</p></div></div>';
  }
  function cartera(clase, nombre, c, responsables, apagada){
    return '<div class="asig-fila' + (apagada ? ' apagada' : '') + '" role="row">' +
      '<span class="asig-c-nombre" role="rowheader"><span class="asig-punto ' + clase + '" aria-hidden="true"></span>' + nombre + '</span>' +
      '<span class="asig-c-monto" role="cell">' + api.pesos(c.monto) + '</span>' +
      '<span class="asig-c-pct" role="cell">' + pct(c.pct) + '</span>' +
      '<span class="asig-c-deud" role="cell">' + plural(c.deudores, "deudor", "deudores") + '</span>' +
      '<span class="asig-c-resp" role="cell">' + (responsables || '<span aria-hidden="true">—</span><span class="sr-only">No aplica</span>') + '</span></div>';
  }
  var DIV = '<span class="asig-fila-div" aria-hidden="true"></span>';
  function indicadores(op){
    var i = A.indicadores(api.opcion(op).k, conPendiente(op));
    $("asig-ind").innerHTML =
      '<div class="asig-ind-totales">' +
        total("monto", "Monto total asignado", api.pesos(i.asignado.monto)) + '<span class="asig-ind-div" aria-hidden="true"></span>' +
        total("deudores", "Total de deudores asignados", api.miles(i.asignado.deudores)) + '<span class="asig-ind-div" aria-hidden="true"></span>' +
        total("ejecutivos", "Ejecutivos con cartera", api.miles(i.asignado.responsables)) +
      '</div>' +
      '<div class="asig-ind-carteras">' + dona(i) +
        '<div class="asig-filas" role="table" aria-label="Asignación por tipo de cartera">' +
          cartera("interna", "Cartera interna", i.interna, plural(i.interna.responsables, "ejecutivo", "ejecutivos")) + DIV +
          cartera("externa", "Cartera externa", i.externa, plural(i.externa.responsables, "supervisor", "supervisores")) + DIV +
          cartera("pendiente", "Cartera pendiente de asignación", i.pendiente, null, i.pendiente.monto === 0) +
        '</div></div>';
  }
  /* Dona de 112 con anillo de 14: interna, externa y pendiente (rayada), en
     ese orden desde arriba, con 2 px entre tramos. Un tramo en $0 no se
     dibuja. Cada tramo es un trazo sobre el círculo medio (radio 49), así
     se puede dibujar de a poco al aparecer el resultado. */
  var RADIO = 49, CIRC = 2 * Math.PI * RADIO, HUECO = 2;
  function dona(i){
    var partes = [
      {v:i.interna.monto, f:"#00a499"}, {v:i.externa.monto, f:"#5143d5"}, {v:i.pendiente.monto, f:"url(#asig-rayado)"}
    ].filter(function(p){ return p.v > 0; });
    var ini = 0, out = "";
    partes.forEach(function(p){
      var tramo = p.v / i.completa * CIRC, largo = partes.length === 1 ? CIRC : Math.max(0, tramo - HUECO);
      var desde = partes.length === 1 ? 0 : ini + HUECO / 2;
      out += '<circle class="asig-tramo" cx="56" cy="56" r="' + RADIO + '" fill="none" stroke="' + p.f + '" stroke-width="14"' +
        ' stroke-dasharray="' + largo.toFixed(2) + ' ' + CIRC.toFixed(2) + '" stroke-dashoffset="' + (-desde).toFixed(2) + '"' +
        ' data-largo="' + largo.toFixed(2) + '" data-desde="' + desde.toFixed(2) + '"/>';
      ini += tramo;
    });
    return '<svg class="asig-dona" width="112" height="112" viewBox="0 0 112 112" aria-hidden="true">' +
      '<defs><pattern id="asig-rayado" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#e9ebec"/><rect width="2" height="7" fill="#bcc2c6"/></pattern></defs>' +
      '<g transform="rotate(-90 56 56)">' + out + '</g></svg>';
  }

  /* ── Transiciones (smart animate) ────────────────────────────────────── */
  /* Lo que se mantiene no se mueve; lo que cambia se interpola: la caja
     cambia de alto, lo anterior se desvanece sobre lo nuevo y lo nuevo
     entra con un desplazamiento corto. Sin movimiento si la persona lo
     pidió en su sistema (prefers-reduced-motion). */
  var SUAVE = "cubic-bezier(.2,.8,.2,1)";
  function animable(){
    try { return !!document.body.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; }
  }
  function entrar(el, retraso, desde, duracion){
    if (!el || !animable()) return;
    el.animate([{opacity:0, transform:desde || "translateY(8px)"}, {opacity:1, transform:"none"}],
      {duration:duracion || 380, delay:retraso || 0, easing:SUAVE, fill:"backwards"});
  }
  /* La caja del panel pasa del alto anterior al nuevo mientras una copia
     de lo anterior se desvanece encima. */
  function transicion(pintarNuevo){
    var panel = $("asignacion-card");
    if (!animable() || panel.hidden) { pintarNuevo(); return; }
    var h0 = panel.offsetHeight, fantasma = panel.cloneNode(true);
    Array.prototype.forEach.call(fantasma.querySelectorAll("[id]"), function(e){ e.removeAttribute("id"); });
    ["id", "role", "aria-labelledby", "hidden"].forEach(function(a){ fantasma.removeAttribute(a); });
    fantasma.className = "asig-fantasma"; fantasma.setAttribute("aria-hidden", "true");
    pintarNuevo();
    var h1 = panel.offsetHeight;
    panel.appendChild(fantasma); panel.classList.add("asig-animando");
    fantasma.animate([{opacity:1}, {opacity:0}], {duration:170, easing:"ease-out", fill:"forwards"});
    var alto = panel.animate([{height:h0 + "px"}, {height:h1 + "px"}], {duration:520, easing:SUAVE});
    alto.onfinish = alto.oncancel = function(){
      if (fantasma.parentNode) fantasma.parentNode.removeChild(fantasma);
      panel.classList.remove("asig-animando");
    };
  }
  /* La dona se dibuja tramo a tramo, en el sentido del reloj. */
  function dibujarDona(retraso){
    if (!animable()) return;
    var total = 700;
    Array.prototype.forEach.call(document.querySelectorAll("#asig-ind .asig-tramo"), function(c){
      var largo = +c.getAttribute("data-largo"), desde = +c.getAttribute("data-desde");
      c.animate([{strokeDasharray:"0 " + CIRC}, {strokeDasharray:largo + " " + CIRC}],
        {duration:Math.max(120, total * largo / CIRC), delay:retraso + total * desde / CIRC, easing:"cubic-bezier(.4,0,.2,1)", fill:"backwards"});
    });
  }
  /* El resultado entra en cascada: aviso, indicadores (con la dona) y tabla. */
  function entrarResultado(){
    entrar($("asig-aviso"), 180, "translateY(-8px)");
    entrar($("asig-ind"), 250);
    dibujarDona(420);
    entrar(document.querySelector("#asignacion-card .asig-tarjeta"), 330);
  }
  /* Cargar y Eliminar cambian solo la caja del paso, la bajada y Generar:
     el resto queda quieto. */
  var PASO = {sin:{backgroundColor:"#ffffff", borderColor:"#d2d6d9"}, cargado:{backgroundColor:"#e6f6f5", borderColor:"rgba(210,214,217,0)"}};
  var GENERAR = {off:{backgroundColor:"#f2f5f9", color:"#79858e", boxShadow:"0 2px 2px rgba(1,164,154,0)"}, on:{backgroundColor:"#01736c", color:"#ffffff", boxShadow:"0 2px 2px rgba(1,164,154,.25)"}};
  function cambioPaso(cargado){
    if (!animable()) return;
    var paso = document.querySelector(".asig-paso"), btn = $("btn-asignar"), op = {duration:420, easing:SUAVE};
    if (paso) paso.animate([cargado ? PASO.sin : PASO.cargado, cargado ? PASO.cargado : PASO.sin], op);
    if (btn) btn.animate([cargado ? GENERAR.off : GENERAR.on, cargado ? GENERAR.on : GENERAR.off], op);
    entrar(document.querySelector(".asig-paso-icono"), 60, "scale(.6)", 320);
    entrar(document.querySelector(".asig-paso-textos"), 60, "translateY(4px)", 320);
    entrar(document.querySelector(".asig-paso > button"), 120, "translateY(4px)", 320);
    entrar(document.querySelector(".asig-textos p"), 0, "none", 320);
  }

  /* ── Tabla por ejecutivo ─────────────────────────────────────────────── */
  function cabecera(){
    $("tabla-asignacion").innerHTML =
      '<caption class="sr-only">Asignación de cartera por ejecutivo, periodo de recaudación ' + api.PERIODOS[estado.periodo].etiqueta + '</caption>' +
      '<colgroup><col class="c-ejecutivo"><col class="c-tipo"><col class="c-monto"><col class="c-deudores">' + A.SEGMENTOS.map(function(){ return '<col class="c-seg">'; }).join("") + '</colgroup>' +
      '<thead><tr><th scope="col">Ejecutivo</th><th scope="col">Cartera</th><th scope="col">Monto asignado</th><th scope="col">Deudores</th>' +
      A.SEGMENTOS.map(function(s, i){
        return '<th scope="col"><span class="asig-th-seg"><span aria-hidden="true">S' + s + '</span><span class="sr-only">Segmento ' + s + '</span>' +
          '<button class="asig-ayuda-btn" type="button" data-ayuda="' + i + '" aria-label="Ayuda de S' + s + '" aria-describedby="asig-ayuda">' + SVG_AYUDA + '</button></span></th>';
      }).join("") + '</tr></thead>' +
      '<tbody id="asig-filas"></tbody><tfoot id="asig-pie"></tfoot>';
  }
  function normal(s){ return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim(); }
  function filtradas(){
    var q = normal(filtro.q);
    /* Ejecutivo busca solo ejecutivos: con una búsqueda, la fila pendiente
       no aparece; se filtra con «Tipo de cartera» (Javi, 04-12). */
    return filasDe(estado.op).filter(function(f){
      return (filtro.tipo === "todas" || normal(f.tipo) === filtro.tipo) && (!q || !f.pendiente && normal(f.ejecutivo).indexOf(q) !== -1);
    });
  }
  function num(n){ return '<td' + (n === 0 ? ' class="cero"' : '') + '>' + api.miles(n) + '</td>'; }
  /* S4 a S8: el monto del segmento y, abajo, sus deudores (Javi, 03-12). */
  function seg(monto, n){ return '<td class="seg' + (monto === 0 ? ' cero' : '') + '">' + api.pesos(monto) + '<span class="sub">' + plural(n, "deudor", "deudores") + '</span></td>'; }
  function hayFiltros(){ return !!filtro.q || filtro.tipo !== "todas"; }
  /* Los totales suman las filas filtradas (todas las páginas). */
  function filas(){
    esconderAyuda();
    /* La fila pendiente es la última de la lista: va al final de la tabla,
       en la última página, antes de «Total» y sin quedar fija (Javi, 04-12).
       El mock de Figma la muestra en la página 1 solo para que se vea. */
    var lista = filtradas(), ejecutivos = lista.filter(function(f){ return !f.pendiente; }),
        paginas = Math.max(1, Math.ceil(lista.length / porPagina));
    pagina = Math.min(pagina, paginas);
    chips(lista.length);
    api.mostrar("asig-sin", !lista.length); api.mostrar("asig-datos", !!lista.length);
    if (!lista.length) return;
    var desde = (pagina - 1) * porPagina;
    $("asig-filas").innerHTML = lista.slice(desde, desde + porPagina).map(function(f){
      /* Pendiente (Javi, 04-12): en Ejecutivo «—» (no tiene ejecutivo) y en
         Cartera el tag «Pendiente», el mismo de Interna y Externa. */
      return (f.pendiente ?
        '<tr class="fila-pendiente"><td><span aria-hidden="true">—</span><span class="sr-only">No aplica</span></td>' :
        '<tr><td>' + api.escapar(f.ejecutivo) + '</td>') +
        '<td><span class="tag-origen">' + f.tipo + '</span></td>' +
        '<td>' + api.pesos(f.monto) + '</td>' + num(f.deudores) + f.seg.map(function(n, i){ return seg(f.segMonto[i], n); }).join("") + '</tr>';
    }).join("");
    /* Solo «Total», sin el conteo (Javi, 04-12). Suma los ejecutivos
       filtrados: la cartera pendiente se muestra, pero no se suma, porque no
       quedó asignada (HU 4438; Javi, 04-12). Así, sin filtros, cuadra con
       «Monto total asignado». Si solo queda la pendiente, no hay «Total». */
    var t = A.totales(ejecutivos);
    $("asig-pie").innerHTML = !ejecutivos.length ? "" : '<tr><th scope="row">Total</th><td></td>' +
      '<td>' + api.pesos(t.monto) + '</td><td>' + api.miles(t.deudores) + '</td>' +
      t.seg.map(function(x, i){ return '<td class="seg">' + api.pesos(t.segMonto[i]) + '<span class="sub">' + plural(x, "deudor", "deudores") + '</span></td>'; }).join("") + '</tr>';
    $("asig-pagina").textContent = pagina + " de " + api.miles(paginas);
    $("asig-prev").disabled = pagina <= 1; $("asig-next").disabled = pagina >= paginas;
    $("asig-scroll").scrollTop = 0;
    alto();
  }
  /* Alto máximo: la cabecera y 10 filas, con el pie de totales fijo debajo;
     con 10 filas o menos, la tabla se ajusta al contenido. */
  function alto(){
    var sc = $("asig-scroll"), f = sc.querySelectorAll("tbody tr");
    if (f.length <= 10 || !sc.offsetParent) { sc.style.maxHeight = ""; return; }
    var t = $("tabla-asignacion"), h = Math.ceil(f[9].getBoundingClientRect().bottom - t.getBoundingClientRect().top + t.tFoot.offsetHeight);
    sc.style.maxHeight = h + "px";
    sc.style.maxHeight = h + sc.offsetHeight - sc.clientHeight + "px";
  }
  if (window.ResizeObserver) new ResizeObserver(function(){ if (!$("asig-resultado").hidden) alto(); }).observe($("asig-scroll"));

  /* Filtros aplicados: un chip por filtro, el conteo y «Limpiar filtros». */
  function chip(texto, id){
    return '<span class="chip-filtro">' + api.escapar(texto) + '<button type="button" data-quitar="' + id + '" aria-label="Quitar filtro ' + api.escapar(texto) + '">✕</button></span>';
  }
  function chips(n){
    /* Exportar descarga siempre la asignación completa: con un filtro
       aplicado, el botón queda deshabilitado (Javi, 03-12). */
    var exp = $("btn-exportar-asig"); if (!exp.hasAttribute("data-cargando")) exp.disabled = hayFiltros();
    if (!hayFiltros()) { api.mostrar("asig-aplicados", false); $("asig-etiqueta").textContent = ""; $("asig-chips").innerHTML = ""; return; }
    var piezas = [];
    if (filtro.q) piezas.push(chip("Ejecutivo: " + filtro.q, "q"));
    if (filtro.tipo !== "todas") piezas.push(chip("Tipo de cartera: " + TIPOS[filtro.tipo], "tipo"));
    $("asig-chips").innerHTML = piezas.join("");
    $("asig-etiqueta").textContent = n === 1 ? "1 registro filtrado por:" : n > 0 ? api.miles(n) + " registros filtrados por:" : "Resultados filtrados por:";
    api.mostrar("asig-aplicados", true);
  }
  function aplicar(){ pagina = 1; filas(); }

  /* Ejecutivo: con Enter o la lupa, nunca mientras se escribe. Busca el
     nombre completo o una parte, sin distinguir mayúsculas ni tildes. Con
     el campo vacío, quita el filtro. */
  function buscar(){
    var v = $("asig-q").value.replace(/\s+/g, " ").trim();
    $("asig-q").value = v; $("asig-q").setAttribute("data-lleno", v ? "1" : "0");
    if (v === filtro.q) { if (!v) return; }
    filtro.q = v; aplicar();
  }
  $("asig-q").addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); buscar(); } });
  $("asig-q").addEventListener("input", function(){ this.setAttribute("data-lleno", this.value ? "1" : "0"); });
  $("asig-buscar").addEventListener("click", buscar);

  /* Tipo de cartera: selección única, se aplica al elegir; «Todas» no deja chip. */
  var TIPOS = {todas:"Todas", interna:"Interna", externa:"Externa", pendiente:"Pendiente"};
  /* 4.ª opción «Pendiente» (Javi, 04-12; antes «Pendiente de asignación»):
     solo si hay cartera pendiente (Javi, 03-12). Se agrega o se quita de la lista, para que el teclado
     no pase por una opción oculta. */
  function opcionPendiente(hay){
    var lista = document.querySelector('[data-combo="tipo-cartera"] .combo-panel'), o = lista.querySelector('[data-valor="pendiente"]');
    if (hay && !o) {
      o = document.createElement("li"); o.setAttribute("role", "option"); o.setAttribute("data-valor", "pendiente");
      o.setAttribute("data-mostrar", TIPOS.pendiente); o.setAttribute("aria-selected", "false"); o.textContent = TIPOS.pendiente;
      lista.appendChild(o);
    } else if (!hay && o) lista.removeChild(o);
    if (!hay && filtro.tipo === "pendiente") filtro.tipo = "todas";
  }
  function combo(v){
    var c = document.querySelector('[data-combo="tipo-cartera"]');
    c.querySelector('input[type="hidden"]').value = v;
    c.querySelector(".combo-valor").textContent = TIPOS[v];
    Array.prototype.forEach.call(c.querySelectorAll('[role="option"]'), function(o){ o.setAttribute("aria-selected", String(o.getAttribute("data-valor") === v)); });
  }
  $("asignacion-card").addEventListener("elegido", function(e){
    if (e.target.getAttribute("data-combo") !== "tipo-cartera") return;
    var v = e.target.querySelector('input[type="hidden"]').value || "todas";
    if (v === filtro.tipo) return;
    filtro.tipo = v; aplicar();
  });
  /* La ✕ del chip vacía el campo o vuelve a «Todas». El foco pasa al chip
     siguiente; si no quedan, al buscador. */
  $("asig-chips").addEventListener("click", function(e){
    var b = e.target.closest("[data-quitar]"); if (!b) return;
    if (b.getAttribute("data-quitar") === "q") { filtro.q = ""; $("asig-q").value = ""; $("asig-q").setAttribute("data-lleno", "0"); }
    else { filtro.tipo = "todas"; combo("todas"); }
    aplicar();
    var siguiente = $("asig-chips").querySelector("[data-quitar]");
    (siguiente || $("asig-q")).focus();
  });
  $("asig-limpiar").addEventListener("click", function(){
    filtro = {q:"", tipo:"todas"}; $("asig-q").value = ""; $("asig-q").setAttribute("data-lleno", "0"); combo("todas");
    aplicar(); $("asig-q").focus();
  });

  /* Paginador: 10, 25 o 50 por página. */
  $("asig-prev").addEventListener("click", function(){ if (pagina > 1) { pagina--; filas(); } });
  $("asig-next").addEventListener("click", function(){ pagina++; filas(); });
  $("asig-porpag").addEventListener("change", function(){ porPagina = parseInt(this.value, 10); pagina = 1; filas(); });

  /* Ayuda de cada segmento: tooltip bajo el ícono, punta arriba a la derecha. */
  var ayuda = document.createElement("div");
  ayuda.className = "asig-ayuda"; ayuda.id = "asig-ayuda"; ayuda.setAttribute("role", "tooltip"); ayuda.hidden = true;
  document.body.appendChild(ayuda);
  var anclaAyuda = null;
  function esconderAyuda(){ ayuda.hidden = true; anclaAyuda = null; }
  /* Al desplazar la página o la tabla, la ayuda se esconde; si su ícono
     tiene el foco (teclado), se reubica bajo él. */
  function alDesplazar(){ if (anclaAyuda && document.activeElement === anclaAyuda && anclaAyuda.isConnected) mostrarAyuda(anclaAyuda); else esconderAyuda(); }
  function mostrarAyuda(b){
    anclaAyuda = b;
    ayuda.textContent = A.AYUDAS[+b.getAttribute("data-ayuda")]; ayuda.hidden = false;
    var r = b.getBoundingClientRect(), centro = r.left + r.width / 2, ancho = ayuda.offsetWidth;
    var izq = centro + 28 - ancho;
    if (izq < 8) izq = 8;
    ayuda.style.left = izq + "px"; ayuda.style.top = (r.bottom + 10) + "px";
    ayuda.style.setProperty("--punta", (centro - izq - 6) + "px");
  }
  $("tabla-asignacion").addEventListener("mouseover", function(e){ var b = e.target.closest("[data-ayuda]"); if (b) mostrarAyuda(b); else esconderAyuda(); });
  $("tabla-asignacion").addEventListener("mouseleave", esconderAyuda);
  $("tabla-asignacion").addEventListener("focusin", function(e){ var b = e.target.closest("[data-ayuda]"); if (b) mostrarAyuda(b); });
  $("tabla-asignacion").addEventListener("focusout", esconderAyuda);
  window.addEventListener("scroll", alDesplazar, true);
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !ayuda.hidden) esconderAyuda(); });

  /* Aviso de éxito: al cerrarlo no vuelve, tampoco al entrar de nuevo. */
  $("asig-aviso-cerrar").addEventListener("click", function(){
    aviso[estado.op] = false; api.mostrar("asig-aviso", false); $("asig-h2").focus({preventScroll:true});
  });

  /* ── Exportar deuda asignada ─────────────────────────────────────────── */
  /* El archivo se armó al generar: Exportar solo lo descarga. Es la
     asignación completa, sin filtros (la consolidada con el ejecutivo cuando
     corresponde). Queda en el historial como «Deuda asignada». */
  $("btn-exportar-asig").addEventListener("click", function(){
    var btn = this, op = estado.op, t = api.D.totales(estado.periodo);
    if (btn.hasAttribute("data-cargando") || btn.disabled || hayFiltros() || est[op] !== "lista") return;
    /* Un solo aviso a la vez: el de la generación se va al exportar
       (Figma 7 y 8) y llega el de la descarga. */
    if (aviso[op]) {
      aviso[op] = false;
      var av = $("asig-aviso");
      if (animable()) av.animate([{opacity:1}, {opacity:0}], {duration:160, easing:"ease-out"}).onfinish = function(){ api.mostrar("asig-aviso", false); };
      else api.mostrar("asig-aviso", false);
    }
    api.cargando(btn, true);
    window.clearTimeout(relojExp);
    relojExp = window.setTimeout(function(){
      api.cargando(btn, false); btn.disabled = hayFiltros();
      /* La descarga fallida no queda en el historial; la tabla sigue disponible. */
      if (api.exportarFalla()) { api.aviso(ERR.descargar, "error"); return; }
      api.registrar(op, {archivo:"Deuda asignada", registros:t.registros, deuda:t.deuda});
      api.aviso(api.exito("Deuda asignada"));
    }, 1500);
  });

  /* Clics dentro del estado: cargar, eliminar y generar. */
  $("asig-cuerpo").addEventListener("click", function(e){
    var b = e.target.closest("button");
    if (!b || b.disabled || b.hasAttribute("data-cargando")) return;
    if (b.id === "btn-cargar-ejecutivos") elegirArchivo();
    else if (b.id === "btn-eliminar-nomina") eliminar();
    else if (b.id === "btn-asignar") abrirConfirmar();
  });

  function reiniciarTabla(){ filtro = {q:"", tipo:"todas"}; pagina = 1; porPagina = 10; }
  /* Al consultar un periodo (otro o el mismo) se sale de la vista: la
     generación sigue en el servidor y queda en curso; la que ya se vio en
     curso, terminó. El aviso de éxito ya no se muestra. Los filtros se quitan. */
  function salir(valor){
    window.clearTimeout(relojEsq);
    if (genOp) { window.clearTimeout(relojGen); est[genOp] = "curso"; genOp = null; }
    /* La carga sigue en el servidor: al volver, «se está cargando»; al
       consultar de nuevo, ya está cargada. */
    cargaEnServidor();
    if (est[valor] === "curso-visto") { est[valor] = fallaAlGenerar(valor) ? "fallida" : "lista"; if (est[valor] === "lista") fijarResultado(valor); }
    Object.keys(fallaVista).forEach(function(k){ fallaVista[k] = false; });
    if (cargaOp === null && !$("scrim-asig-registros").hidden) api.mostrar("scrim-asig-registros", false);
    Object.keys(aviso).forEach(function(k){ aviso[k] = false; });
    reiniciarTabla(); esconderAyuda();
    window.clearTimeout(relojExp);
    var b = $("btn-exportar-asig"); if (b.hasAttribute("data-cargando")) api.cargando(b, false);
  }
  function guardar(){
    cargaEnServidor();
    var e = {}; Object.keys(est).forEach(function(k){ e[k] = est[k] === "generando" ? "curso" : est[k]; });
    return {nomina:nomina, est:e, generada:generada, aviso:aviso, fallaVista:fallaVista, pendienteFija:pendienteFija};
  }
  function restaurar(g){
    if (!g) return;
    if (g.nomina) nomina = g.nomina;
    if (g.est) est = g.est;
    if (g.generada) generada = g.generada;
    if (g.aviso) aviso = g.aviso;
    if (g.fallaVista) fallaVista = g.fallaVista;
    if (g.pendienteFija) pendienteFija = g.pendienteFija;
  }
  /* ── Panel «Prototipo · Casuísticas» (casuisticas-demo.js) ──────────── */
  var demo = {
    /* En qué paso está la persona en la pestaña. */
    paso:function(){
      var op = estado.op, s = est[op];
      if (cargaOp === op || s === "carga-curso" || s === "carga-vista") return "cargando";
      if (s === "generando" && genOp === op) return "generando";
      if (s === "generando" || s === "curso" || s === "curso-visto") return "curso";
      if (s === "lista") return "resultado";
      return nomina[op] ? "cargado" : "sin";
    },
    /* Lo que trae el escenario cuando el panel no eligió nada. */
    generarDelEscenario:function(){ var o = api.opcion(estado.op); return o && o.asigGenerar === "error" ? "error" : o && o.asigPendiente ? "pendiente" : "ok"; },
    /* Filtros sin resultados: busca un ejecutivo que no está en la asignación. */
    buscar:function(q){
      if (est[estado.op] !== "lista" || !visible()) return;
      filtro.q = q; $("asig-q").value = q; $("asig-q").setAttribute("data-lleno", "1"); aplicar();
    },
    /* Volver a empezar: la pestaña vuelve a «Sin ejecutivos» en este periodo. */
    reiniciar:function(){
      var op = estado.op;
      if (genOp === op) { window.clearTimeout(relojGen); genOp = null; }
      if (cargaOp === op) { window.clearTimeout(relojCarga); cargaOp = null; cargaPend = null; }
      delete nomina[op]; delete est[op]; delete generada[op]; delete aviso[op]; delete fallaVista[op]; delete pendienteFija[op];
      reiniciarTabla(); esconderAyuda();
      if (visible()) { transicion(pintar); }
    }
  };
  return {pintar:pintar, salir:salir, guardar:guardar, restaurar:restaurar, demo:demo};
};
