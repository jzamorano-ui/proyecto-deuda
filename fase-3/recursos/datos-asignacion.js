/* Asignación de cartera (fase 3, HU 4438): resultado por ejecutivo.
   Cada fila: ejecutivo, tipo de cartera, monto asignado, total de deudores
   (RUT únicos) y deudores de los segmentos 4, 5, 6, 7 y 8 (RUT).
   Matriz 3689 (vigente desde el 30-11): los N.º 4 a 8 son condiciones.
   4 = Interna Flujo; 5 y 7 = Interna Vigente (hasta 12 meses y más de 12);
   6 y 8 = Externa No vigente. Interna solo en 4, 5 y 7; Externa solo en 6 y 8.
   Soporte, Virtual y Revisión antigüedad 60+ van sin gestor: no están en la
   tabla (salen en el exportable con Owner ID vacío, HU 3663).
   Nómina de 20: 18 ejecutivos (cartera interna) y 2 supervisores (cartera
   externa). Los supervisores son internos: derivan la cobranza a las
   empresas externas fuera del aplicativo.
   Octubre: los mismos datos del Figma (6a y 6b).
   Octubre con cartera pendiente: los de 6c.
   Septiembre y agosto: los mismos 20 nombres, con los totales de su deuda
   consolidada repartidos en la misma proporción que octubre.
   Cuadra con la tarjeta Deuda por segmento (lo comprueba auditar-asignacion.js):
   - Monto interno = Interna Vigente + Interna Flujo; monto externo = Externa
     No vigente. Total = deuda consolidada − segmentos sin gestor.
   - Total de deudores = deudores de los 3 segmentos con gestor.
   - Un RUT puede estar en 5 y 7 (o en 6 y 8): por eso los segmentos suman
     más que el total de deudores. */
window.ASIGNACION_DATOS = (function(){
  var FILAS = {
    oct:[
      ["Andrea Fuentes Rojas", "Interna", 64936400, 518, 313, 131, 0, 94, 0],
      ["Matías Riquelme Sáez", "Interna", 64780200, 500, 287, 136, 0, 98, 0],
      ["Sofía Castillo Reyes", "Interna", 64757150, 484, 272, 136, 0, 98, 0],
      ["Diego Araya Campos", "Interna", 63101950, 510, 302, 133, 0, 96, 0],
      ["Valentina Orellana Cruz", "Interna", 63080900, 495, 278, 139, 0, 100, 0],
      ["Hernán Salinas Bravo", "Interna", 62177550, 494, 292, 129, 0, 93, 0],
      ["Carolina Méndez Silva", "Interna", 61721650, 462, 259, 130, 0, 93, 0],
      ["Tomás Vergara Lillo", "Interna", 61510000, 485, 278, 132, 0, 95, 0],
      ["Natalia Espinoza Rivas", "Interna", 61369700, 489, 274, 138, 0, 99, 0],
      ["Felipe Contreras Lagos", "Interna", 61163050, 499, 302, 126, 0, 91, 0],
      ["Josefa Morales Díaz", "Interna", 60460600, 478, 283, 125, 0, 90, 0],
      ["Rodrigo Tapia León", "Interna", 59334750, 466, 268, 127, 0, 91, 0],
      ["Gabriela Núñez Toro", "Interna", 58846100, 453, 260, 124, 0, 89, 0],
      ["Benjamín Soto Muñoz", "Interna", 58696900, 463, 259, 130, 0, 94, 0],
      ["Lorena Cárdenas Vega", "Interna", 57600150, 470, 284, 119, 0, 85, 0],
      ["Ignacio Herrera Pino", "Interna", 57354350, 457, 277, 115, 0, 83, 0],
      ["Daniela Paredes Vera", "Interna", 56636050, 459, 271, 120, 0, 86, 0],
      ["Patricio Valdés Mora", "Interna", 56422400, 448, 251, 126, 0, 91, 0],
      ["Cristián Vidal Ortiz", "Externa", 274288650, 1191, 0, 0, 714, 0, 595],
      ["Alejandra Pizarro Soto", "Externa", 270371450, 1219, 0, 0, 731, 0, 610]
    ],
    sep:[
      ["Andrea Fuentes Rojas", "Interna", 63703000, 518, 313, 131, 0, 94, 0],
      ["Matías Riquelme Sáez", "Interna", 63549750, 500, 287, 136, 0, 98, 0],
      ["Sofía Castillo Reyes", "Interna", 63527150, 484, 272, 136, 0, 98, 0],
      ["Diego Araya Campos", "Interna", 61903350, 510, 302, 133, 0, 96, 0],
      ["Valentina Orellana Cruz", "Interna", 61882700, 495, 278, 139, 0, 99, 0],
      ["Hernán Salinas Bravo", "Interna", 60996550, 494, 292, 129, 0, 93, 0],
      ["Carolina Méndez Silva", "Interna", 60549300, 462, 259, 130, 0, 93, 0],
      ["Tomás Vergara Lillo", "Interna", 60341650, 485, 278, 132, 0, 95, 0],
      ["Natalia Espinoza Rivas", "Interna", 60204000, 489, 274, 138, 0, 99, 0],
      ["Felipe Contreras Lagos", "Interna", 60001300, 499, 302, 126, 0, 91, 0],
      ["Josefa Morales Díaz", "Interna", 59312200, 478, 283, 125, 0, 90, 0],
      ["Rodrigo Tapia León", "Interna", 58207700, 466, 268, 127, 0, 91, 0],
      ["Gabriela Núñez Toro", "Interna", 57728350, 453, 260, 124, 0, 89, 0],
      ["Benjamín Soto Muñoz", "Interna", 57582000, 463, 259, 130, 0, 94, 0],
      ["Lorena Cárdenas Vega", "Interna", 56506050, 470, 284, 119, 0, 85, 0],
      ["Ignacio Herrera Pino", "Interna", 56264950, 457, 277, 115, 0, 83, 0],
      ["Daniela Paredes Vera", "Interna", 55560300, 459, 271, 120, 0, 86, 0],
      ["Patricio Valdés Mora", "Interna", 55350700, 448, 251, 126, 0, 91, 0],
      ["Cristián Vidal Ortiz", "Externa", 269078700, 1191, 0, 0, 714, 0, 595],
      ["Alejandra Pizarro Soto", "Externa", 265235950, 1219, 0, 0, 731, 0, 610]
    ],
    ago:[
      ["Andrea Fuentes Rojas", "Interna", 57889900, 423, 256, 107, 0, 77, 0],
      ["Matías Riquelme Sáez", "Interna", 57750650, 408, 234, 111, 0, 80, 0],
      ["Sofía Castillo Reyes", "Interna", 57730100, 395, 222, 111, 0, 80, 0],
      ["Diego Araya Campos", "Interna", 56254550, 416, 247, 109, 0, 78, 0],
      ["Valentina Orellana Cruz", "Interna", 56235750, 404, 227, 113, 0, 82, 0],
      ["Hernán Salinas Bravo", "Interna", 55430450, 403, 238, 105, 0, 76, 0],
      ["Carolina Méndez Silva", "Interna", 55024000, 377, 211, 106, 0, 76, 0],
      ["Tomás Vergara Lillo", "Interna", 54835350, 396, 227, 108, 0, 78, 0],
      ["Natalia Espinoza Rivas", "Interna", 54710250, 399, 224, 113, 0, 81, 0],
      ["Felipe Contreras Lagos", "Interna", 54526000, 407, 247, 103, 0, 74, 0],
      ["Josefa Morales Díaz", "Interna", 53899800, 390, 231, 102, 0, 73, 0],
      ["Rodrigo Tapia León", "Interna", 52896100, 381, 219, 104, 0, 74, 0],
      ["Gabriela Núñez Toro", "Interna", 52460500, 370, 212, 101, 0, 73, 0],
      ["Benjamín Soto Muñoz", "Interna", 52327500, 378, 211, 106, 0, 77, 0],
      ["Lorena Cárdenas Vega", "Interna", 51349750, 384, 232, 97, 0, 69, 0],
      ["Ignacio Herrera Pino", "Interna", 51130600, 373, 226, 94, 0, 68, 0],
      ["Daniela Paredes Vera", "Interna", 50490250, 375, 221, 98, 0, 70, 0],
      ["Patricio Valdés Mora", "Interna", 50299800, 366, 205, 103, 0, 74, 0],
      ["Cristián Vidal Ortiz", "Externa", 244524550, 972, 0, 0, 583, 0, 486],
      ["Alejandra Pizarro Soto", "Externa", 241032450, 995, 0, 0, 597, 0, 498]
    ]
  };
  /* Octubre con cartera pendiente de asignación (6c): los 18 internos no
     cambian; cada supervisor queda en $235.422.250 y lo que no se asigna
     es la cartera pendiente. */
  var PENDIENTE_OCT = {
    filas:[
      ["Andrea Fuentes Rojas", "Interna", 64936400, 518, 313, 131, 0, 94, 0],
      ["Matías Riquelme Sáez", "Interna", 64780200, 500, 287, 136, 0, 98, 0],
      ["Sofía Castillo Reyes", "Interna", 64757150, 484, 272, 136, 0, 98, 0],
      ["Diego Araya Campos", "Interna", 63101950, 510, 302, 133, 0, 96, 0],
      ["Valentina Orellana Cruz", "Interna", 63080900, 495, 278, 139, 0, 100, 0],
      ["Hernán Salinas Bravo", "Interna", 62177550, 494, 292, 129, 0, 93, 0],
      ["Carolina Méndez Silva", "Interna", 61721650, 462, 259, 130, 0, 93, 0],
      ["Tomás Vergara Lillo", "Interna", 61510000, 485, 278, 132, 0, 95, 0],
      ["Natalia Espinoza Rivas", "Interna", 61369700, 489, 274, 138, 0, 99, 0],
      ["Felipe Contreras Lagos", "Interna", 61163050, 499, 302, 126, 0, 91, 0],
      ["Josefa Morales Díaz", "Interna", 60460600, 478, 283, 125, 0, 90, 0],
      ["Rodrigo Tapia León", "Interna", 59334750, 466, 268, 127, 0, 91, 0],
      ["Gabriela Núñez Toro", "Interna", 58846100, 453, 260, 124, 0, 89, 0],
      ["Benjamín Soto Muñoz", "Interna", 58696900, 463, 259, 130, 0, 94, 0],
      ["Lorena Cárdenas Vega", "Interna", 57600150, 470, 284, 119, 0, 85, 0],
      ["Ignacio Herrera Pino", "Interna", 57354350, 457, 277, 115, 0, 83, 0],
      ["Daniela Paredes Vera", "Interna", 56636050, 459, 271, 120, 0, 86, 0],
      ["Patricio Valdés Mora", "Interna", 56422400, 448, 251, 126, 0, 91, 0],
      ["Alejandra Pizarro Soto", "Externa", 235422250, 1084, 0, 0, 650, 0, 542],
      ["Cristián Vidal Ortiz", "Externa", 235422250, 1040, 0, 0, 623, 0, 520]
    ],
    monto:73815600, deudores:286
  };
  /* Periodos cerrados: cuándo se cargó la nómina y cuándo se generó. */
  var CERRADOS = {
    sep:{carga:["29/09/2026", "11:05"], generada:["30/09/2026", "16:20"], archivo:"ejecutivos-septiembre-2026.xlsx"},
    ago:{carga:["29/08/2026", "10:12"], generada:["31/08/2026", "15:50"], archivo:"ejecutivos-agosto-2026.xlsx"}
  };
  function convertir(f){ return {ejecutivo:f[0], tipo:f[1], monto:f[2], deudores:f[3], seg:f.slice(4, 9)}; }
  /* Monto por segmento (Javi, 03-12): cada celda de S4 a S8 lleva el monto
     del segmento y, abajo, sus deudores. Cuadra con la tarjeta Deuda por
     segmento de la consolidada:
     - S4: la deuda de Interna Flujo del periodo, repartida entre la cartera
       interna según los deudores de S4 de cada ejecutivo;
     - S5 y S7: lo que queda del monto asignado de cada ejecutivo, según sus
       deudores de S5 y S7 (en total, la deuda de Interna Vigente);
     - S6 y S8: el monto asignado de cada supervisor, según sus deudores de
       S6 y S8 (en total, la deuda de Externa No vigente).
     Múltiplos de $50; el resto va al de más peso para que sume exacto. */
  function repartir(total, pesos){
    var suma = pesos.reduce(function(a, b){ return a + b; }, 0), r, mayor = 0;
    if (!suma) return pesos.map(function(){ return 0; });
    r = pesos.map(function(p){ return Math.round(total * p / suma / 50) * 50; });
    pesos.forEach(function(p, i){ if (p > pesos[mayor]) mayor = i; });
    r[mayor] += total - r.reduce(function(a, b){ return a + b; }, 0);
    return r;
  }
  function flujoInterno(k){
    var C = window.CONSOLIDADO_DATOS, s = C && C.segmentos(k).filter(function(x){ return x.k === "Interna Flujo"; })[0];
    return s ? s.deuda : 0;
  }
  function conMontos(k, lista){
    var int = lista.filter(function(f){ return f.tipo === "Interna"; });
    var s4 = repartir(flujoInterno(k), int.map(function(f){ return f.seg[0]; }));
    int.forEach(function(f, i){ f.segMonto = [s4[i], 0, 0, 0, 0]; var v = repartir(f.monto - s4[i], [f.seg[1], f.seg[3]]); f.segMonto[1] = v[0]; f.segMonto[3] = v[1]; });
    lista.filter(function(f){ return f.tipo === "Externa"; }).forEach(function(f){ var e = repartir(f.monto, [f.seg[2], f.seg[4]]); f.segMonto = [0, 0, e[0], 0, e[1]]; });
    return lista;
  }
  /* Orden de la tabla: primero la cartera interna y después la externa; en
     cada una, de mayor a menor monto asignado; a igual monto, de la A a la Z. */
  function ordenar(lista){
    return lista.slice().sort(function(a, b){
      if (a.tipo !== b.tipo) return a.tipo === "Interna" ? -1 : 1;
      if (a.monto !== b.monto) return b.monto - a.monto;
      return a.ejecutivo.localeCompare(b.ejecutivo, "es");
    });
  }
  function filas(k, conPendiente){
    var base = conPendiente && k === "oct" ? PENDIENTE_OCT.filas : (FILAS[k] || []);
    return ordenar(conMontos(k, base.map(convertir)));
  }
  /* Fila «Pendiente de asignación» (Javi, 03-12): solo si la cartera
     pendiente es mayor que $0; va al final de la tabla, después de la
     externa. Es lo que los supervisores no recibieron por el tope: la
     externa de octubre sin tope menos la externa con tope, segmento por
     segmento (S6 y S8). No entra en los indicadores (ya tienen su fila). */
  function pendiente(k, conPendiente){
    if (!conPendiente || k !== "oct" || !PENDIENTE_OCT.monto) return null;
    function externa(base){ return totales(conMontos(k, base.map(convertir)).filter(function(f){ return f.tipo === "Externa"; })); }
    var sin = externa(FILAS.oct), con = externa(PENDIENTE_OCT.filas);
    return {ejecutivo:"Pendiente de asignación", tipo:"Pendiente", pendiente:true,
      monto:PENDIENTE_OCT.monto, deudores:PENDIENTE_OCT.deudores,
      seg:sin.seg.map(function(n, i){ return n - con.seg[i]; }),
      segMonto:sin.segMonto.map(function(n, i){ return n - con.segMonto[i]; })};
  }
  function totales(lista){
    return lista.reduce(function(t, f){
      t.monto += f.monto; t.deudores += f.deudores;
      f.seg.forEach(function(n, i){ t.seg[i] += n; });
      (f.segMonto || []).forEach(function(n, i){ t.segMonto[i] += n; });
      return t;
    }, {monto:0, deudores:0, seg:[0, 0, 0, 0, 0], segMonto:[0, 0, 0, 0, 0]});
  }
  /* Indicadores (E9 v4): no siguen los filtros. El % de cada cartera es
     sobre la cartera completa: interna + externa + pendiente. */
  function indicadores(k, conPendiente){
    var l = filas(k, conPendiente);
    var int = l.filter(function(f){ return f.tipo === "Interna"; }), ext = l.filter(function(f){ return f.tipo === "Externa"; });
    var ti = totales(int), te = totales(ext), t = totales(l);
    var p = conPendiente && k === "oct" ? {monto:PENDIENTE_OCT.monto, deudores:PENDIENTE_OCT.deudores} : {monto:0, deudores:0};
    var completa = t.monto + p.monto;
    function pct(m){ return completa ? m * 100 / completa : 0; }
    return {
      asignado:{monto:t.monto, deudores:t.deudores, responsables:l.filter(function(f){ return f.monto > 0; }).length},
      interna:{monto:ti.monto, deudores:ti.deudores, responsables:int.length, pct:pct(ti.monto)},
      externa:{monto:te.monto, deudores:te.deudores, responsables:ext.length, pct:pct(te.monto)},
      pendiente:{monto:p.monto, deudores:p.deudores, pct:pct(p.monto)},
      completa:completa
    };
  }
  return {filas:filas, pendiente:pendiente, totales:totales, indicadores:indicadores, CERRADOS:CERRADOS, SEGMENTOS:[4, 5, 6, 7, 8], TOPE_INTERNA:200000000,
    AYUDAS:[
      "Segmento 4: Interna Flujo",
      "Segmento 5: Interna Vigente, deuda de hasta 12 meses",
      "Segmento 6: Externa No vigente, deuda de hasta 12 meses",
      "Segmento 7: Interna Vigente, deuda superior a 12 meses",
      "Segmento 8: Externa No vigente, deuda superior a 12 meses"
    ]};
})();
