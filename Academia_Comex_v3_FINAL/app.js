/* ===== PARTICLES ===== */
(function () {
  const container = document.getElementById('particles');
  if (!container) return;
  const N = 18;
  for (let i = 0; i < N; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 3;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 14 + 8}s;
      animation-delay:${Math.random() * 10}s;
      opacity:${Math.random() * .5 + .1};
    `;
    container.appendChild(p);
  }
})();

/* ===== PARALLAX HERO ===== */
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.3}px) scale(1.05)`;
  }, { passive: true });
}

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1600;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else {
      el.textContent = target;
      if (el.dataset.suffix) el.textContent += el.dataset.suffix;
    }
  }
  requestAnimationFrame(step);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: .5 });

document.querySelectorAll('.counter').forEach(el => counterObs.observe(el));

/* ===== ACTIVE NAV ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link-item');

const navObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-link-item[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: .3 });

sections.forEach(s => navObs.observe(s));

/* ===== INCOTERMS ===== */
function mostrarIncoterm(tipo) {
  const datos = {
    EXW: {
      titulo: 'EXW — Ex Works',
      desc: 'El vendedor entrega la mercancía en su fábrica. El comprador asume <strong>prácticamente todos los costos y riesgos</strong> desde ese punto.',
      modo: '✈️ 🚚 🚢 Multimodal',
      puntos: [0],
      barra: 'Vendedor cubre: <strong>Solo la fábrica de origen</strong>'
    },
    FOB: {
      titulo: 'FOB — Free On Board',
      desc: 'Muy utilizado en importaciones marítimas. El vendedor entrega la mercancía <strong>a bordo del buque</strong> en el puerto de origen.',
      modo: '🚢 Exclusivo marítimo',
      puntos: [0, 1, 2],
      barra: 'Vendedor cubre: <strong>Hasta que la carga queda a bordo del buque</strong>'
    },
    CIF: {
      titulo: 'CIF — Cost Insurance Freight',
      desc: 'El vendedor paga el <strong>flete y el seguro</strong> hasta el puerto de destino, pero el riesgo se transfiere al comprador al embarcar.',
      modo: '🚢 Exclusivo marítimo',
      puntos: [0, 1, 2, 3],
      barra: 'Vendedor cubre: <strong>Costo + Seguro + Flete hasta puerto destino</strong>'
    },
    DDP: {
      titulo: 'DDP — Delivered Duty Paid',
      desc: 'El vendedor asume <strong>prácticamente toda la operación logística</strong>, incluyendo aranceles e impuestos en destino.',
      modo: '✈️ 🚚 🚢 Multimodal',
      puntos: [0, 1, 2, 3, 4, 5],
      barra: 'Vendedor cubre: <strong>Toda la cadena hasta la entrega final</strong>'
    }
  };

  const d = datos[tipo];
  document.getElementById('detalle-incoterm').innerHTML =
    `<h2>${d.titulo}</h2><p>${d.desc}</p><p style="margin-top:12px; opacity:.7;">${d.modo}</p>`;

  const puntos = [1, 2, 3, 4, 5, 6].map(i => document.getElementById('p' + i));
  puntos.forEach(p => p && p.classList.remove('activo'));
  d.puntos.forEach(i => puntos[i] && puntos[i].classList.add('activo'));

  document.getElementById('barraResponsabilidad').innerHTML = d.barra;

  document.querySelectorAll('.incoterm-card').forEach(c => c.classList.remove('selected'));
  const idx = { EXW: 0, FOB: 1, CIF: 2, DDP: 3 };
  document.querySelectorAll('.incoterm-card')[idx[tipo]]?.classList.add('selected');
}

/* ===== CONCEPTO ===== */
function mostrarConcepto(tipo) {
  const conceptos = {
    fcl: '<h2>FCL — Full Container Load</h2><p>Un único importador utiliza <strong>todo el contenedor</strong>. Menor manipulación y menor riesgo de mezcla con otras cargas.</p>',
    lcl: '<h2>LCL — Less Container Load</h2><p>Varios importadores <strong>comparten un mismo contenedor</strong>. Ideal para cargas pequeñas que no llenan un FCL.</p>',
    bl: '<h2>Bill of Lading (BL)</h2><p>Documento emitido por la naviera que <strong>acredita el transporte marítimo</strong> y permite reclamar la mercancía en destino.</p>',
    naviera: '<h2>Naviera</h2><p>Empresa responsable del transporte marítimo internacional. Ejemplos: <strong>Maersk, MSC, CMA-CGM</strong>.</p>',
    itr: '<h2>ITR — Itinerario de Transporte</h2><p>Proceso logístico que <strong>mueve la carga desde el puerto hacia el interior del país</strong> hasta el centro de distribución.</p>'
  };
  document.getElementById('detalleConcepto').innerHTML = conceptos[tipo];
}

/* ===== DOCUMENTOS ===== */
function mostrarDocumento(tipo) {
  const docs = {
    invoice: '<h2>Commercial Invoice</h2><p>Factura comercial emitida por el proveedor. Contiene <strong>precios, cantidades, Incoterm</strong> y datos de la negociación.</p>',
    packing: '<h2>Packing List</h2><p>Lista detallada del contenido de la carga. Indica <strong>cajas, pesos, dimensiones</strong> y referencias de cada producto.</p>',
    bl: '<h2>Bill of Lading (BL)</h2><p>Documento emitido por la naviera. Permite <strong>reclamar la mercancía</strong> en el puerto de destino.</p>',
    awb: '<h2>Air Waybill (AWB)</h2><p>Documento equivalente al BL para <strong>transporte aéreo</strong>. No es negociable y acompaña la carga.</p>',
    origin: '<h2>Certificado de Origen</h2><p>Acredita el país donde fue fabricada la mercancía. Puede otorgar <strong>beneficios arancelarios</strong> en destino.</p>'
  };
  document.getElementById('detalleDocumento').innerHTML = docs[tipo];
}

/* ===== CONTENEDORES ===== */
function mostrarContenedor(tipo) {
  const datos = {
    20: '<h2>Contenedor 20 FT</h2><p>Ideal para <strong>carga pesada</strong>. Capacidad aproximada: 33 m³ · 22 toneladas.</p><p style="margin-top:10px;opacity:.8;">Uso típico: Cerámica, acero, herramientas, materias primas.</p>',
    40: '<h2>Contenedor 40 FT</h2><p>Mayor <strong>capacidad de volumen</strong>. Capacidad aproximada: 67 m³ · 28 toneladas.</p><p style="margin-top:10px;opacity:.8;">Uso típico: Muebles, electrodomésticos, productos de retail.</p>',
    hc: '<h2>40 HC — High Cube</h2><p>Más alto que un 40 FT estándar (30 cm extra). Capacidad aproximada: <strong>76 m³</strong>.</p><p style="margin-top:10px;opacity:.8;">Ideal para cargas voluminosas y livianas.</p>',
    reefer: '<h2>Reefer — Contenedor Refrigerado</h2><p>Mantiene temperatura controlada durante todo el viaje. Utilizado para <strong>alimentos y productos sensibles</strong> a temperatura.</p>'
  };
  document.getElementById('detalleContenedor').innerHTML = datos[tipo];
}

/* ===== ITR ===== */
function mostrarITR(tipo) {
  const datos = {
    puerto: '<h2>Terminal Portuaria</h2><p>El contenedor es descargado del buque y queda disponible para los procesos aduaneros. Comienza el <strong>conteo de Free Time</strong>.</p>',
    aduana: '<h2>Nacionalización — DIAN</h2><p>La DIAN valida documentos, liquida tributos y <strong>libera la mercancía</strong> para su retiro del puerto.</p>',
    deposito: '<h2>Depósito Aduanero</h2><p>Lugar autorizado donde se <strong>almacena o desconsolida</strong> la carga antes de su distribución.</p>',
    retiro: '<h2>Retiro del Contenedor</h2><p>Se programa el <strong>transporte terrestre</strong> para movilizar la mercancía hacia el centro de distribución.</p>',
    vacio: '<h2>Devolución de Vacío</h2><p>El contenedor debe devolverse dentro del <strong>Free Time</strong> otorgado por la naviera. ⚠️ Si no se devuelve a tiempo se generan cargos de Detention.</p>',
    cd: '<h2>Centro de Distribución</h2><p>La mercancía queda disponible para <strong>abastecimiento de tiendas</strong>. Finaliza el proceso ITR.</p>'
  };
  document.getElementById('detalleITR').innerHTML = datos[tipo];
}

/* ===== COSTOS ===== */
function mostrarCosto(tipo) {
  const datos = {
    demurrage: '<h2>Demurrage</h2><p>Se cobra cuando el contenedor permanece dentro del <strong>puerto más tiempo del permitido</strong>.</p><p style="margin-top:12px;background:rgba(255,255,255,.08);padding:12px;border-radius:10px;">📊 Ejemplo: 5 días libres → Sale en día 8 → Se cobran <strong>3 días</strong> de Demurrage.</p>',
    detention: '<h2>Detention</h2><p>Se cobra cuando el contenedor ya salió del puerto pero <strong>no se devuelve a la naviera</strong> dentro del plazo acordado.</p><p style="margin-top:10px;opacity:.8;">Es uno de los costos más comunes y evitables en importaciones.</p>',
    storage: '<h2>Storage</h2><p>Costo por <strong>almacenamiento de mercancía</strong> dentro de terminales o depósitos aduaneros después del vencimiento del free time.</p>',
    free: '<h2>Free Time</h2><p>Días otorgados por la naviera <strong>sin generar cobros</strong>. Una buena gestión logística busca mantenerse siempre dentro de este período.</p>'
  };
  document.getElementById('detalleCosto').innerHTML = datos[tipo];
}

/* ===== OEA ===== */
function mostrarOEA(tipo) {
  const datos = {
    seguridad: '<h2>Seguridad Logística</h2><p>El OEA garantiza controles estrictos sobre <strong>accesos, procesos, personal y mercancías</strong> en toda la cadena de suministro.</p>',
    agilidad: '<h2>Agilidad Operativa</h2><p>Las empresas OEA se benefician de <strong>menores controles aduaneros</strong> y procesos más ágiles en puertos y fronteras.</p>',
    costos: '<h2>Reducción de Costos</h2><p>Menos inspecciones y menos tiempos de espera generan <strong>ahorros operativos significativos</strong> en la cadena logística.</p>',
    competitividad: '<h2>Competitividad Internacional</h2><p>Muchas multinacionales y grandes importadores <strong>prefieren trabajar con empresas certificadas OEA</strong> por su confiabilidad.</p>'
  };
  document.getElementById('detalleOEA').innerHTML = datos[tipo];
}

/* ===== MODO PRESENTACIÓN ===== */
function togglePresentacion() {
  document.body.classList.toggle('modo-presentacion');
  const btn = document.querySelector('.btn-presentacion');
  if (document.body.classList.contains('modo-presentacion')) {
    btn.textContent = '✕ Salir de Presentación';
  } else {
    btn.textContent = '🎥 Modo Presentación';
  }
}
