/* =========================================================
   EL BRASAL – JavaScript
   Todo el código se ejecuta cuando el HTML ya está cargado,
   porque el <script> está al final del <body>.
   ========================================================= */

'use strict';

const TELEFONO_WSP = '51901809843'; // 51 = código de Perú
const URL_INSTAGRAM = 'https://www.instagram.com/elbrasalperu';
const URL_TIKTOK = 'https://www.tiktok.com/@el.brasal';

/* Todos los enlaces de contacto en un solo lugar.
   Cada <a data-red="..."> del HTML toma su dirección de aquí.
   Si cambias una red o tu número, solo lo modificas en estas líneas. */
const REDES = {
  whatsapp: `https://wa.me/${TELEFONO_WSP}`,
  instagram: URL_INSTAGRAM,
  tiktok: URL_TIKTOK
};

document.querySelectorAll('[data-red]').forEach((enlace) => {
  enlace.href = REDES[enlace.dataset.red];
});

/* ---------------------------------------------------------
   1. DATOS DE LA CARTA
   Un arreglo de objetos: cada categoría tiene su foto,
   una nota opcional y su lista de platos.
   Para cambiar un precio o agregar un plato solo editas aquí.
   --------------------------------------------------------- */
const carta = [
  {
    id: 'pollos', nombre: 'Nuestros pollos', foto: 'imagenes/pollo-brasa.jpg',
    platos: [
      { nombre: 'Pollo & Papas', desc: '1 pollo + papas fritas + cremas.', precio: 58.90 },
      { nombre: 'Pollo Brasal', desc: '1 pollo + papas fritas + ensalada mixta + cremas.', precio: 64.90 },
      { nombre: '1/2 Pollo', desc: 'Papas fritas + ensalada mixta + cremas.', precio: 39.90 },
      { nombre: '1/4 Pollo', desc: 'Papas fritas + ensalada mixta + cremas.', precio: 20.90 },
      { nombre: 'Chaufabrasa', desc: '1/4 pollo + arroz chaufa + papas fritas + ensalada mixta + cremas.', precio: 25.90 },
      { nombre: '1/4 Parrillero', desc: '1/4 pollo + 1 palo de anticucho + 1 chorizo + papas fritas + ensalada mixta + cremas.', precio: 29.90 },
      { nombre: 'Mostrito', desc: '1/8 pollo + arroz chaufa + papas fritas + ensalada clásica + cremas.', precio: 16.90 }
    ]
  },
  {
    id: 'parrillas', nombre: 'Parrillas', foto: 'imagenes/parrilla.jpg',
    platos: [
      { nombre: 'Parrilla para dos', desc: '1/4 pollo + 250 gr mollejita + 2 palos anticucho + 2 hot dog + 2 chorizo + papas fritas + ensalada parrillera.', precio: 68.90 },
      { nombre: 'Parrilla Brasal', desc: '1/2 pollo + 250 gr churrasco + 250 gr chuleta + 250 gr mollejita + 2 palos de anticucho + 2 chorizos + 2 hot dog + papas fritas + ensalada parrillera.', precio: 102.90 }
    ]
  },
  {
    id: 'parrilleros', nombre: 'Los parrilleros', foto: 'imagenes/parrilleros.jpg',
    nota: 'Acompañados de papa amarilla y ensalada parrillera. A lo pobre: agrega plátano + huevo (+ S/ 3.50).',
    platos: [
      { nombre: 'Anticucho a la parrilla', desc: '3 palitos de anticucho + papas sancochadas + 2 rodajas de choclo.', precio: 27.90 },
      { nombre: 'Mollejita a la parrilla 250 gr', desc: '', precio: 24.90 },
      { nombre: 'Churrasco a la parrilla 250 gr', desc: '', precio: 27.90 },
      { nombre: 'Chuleta a la parrilla 250 gr', desc: '', precio: 25.90 },
      { nombre: 'Pechuga a la parrilla 250 gr', desc: '', precio: 25.90 },
      { nombre: 'Pechuga BBQ 250 gr', desc: '', precio: 25.90 }
    ]
  },
  {
    id: 'empezar', nombre: 'Para empezar', foto: 'imagenes/tequenos.jpg',
    platos: [
      { nombre: 'Tequeños', desc: '10 tequeños de pollo a la brasa + huacamole.', precio: 19.90 },
      { nombre: 'Alitas a la BBQ', desc: '6 alitas BBQ + papas fritas.', precio: 19.90 },
      { nombre: 'Alitas acevichadas', desc: '6 alitas acevichadas + papas fritas.', precio: 20.90 },
      { nombre: 'Salchipapa', desc: 'Generosa porción de hot dog + huevo frito + papas fritas.', precio: 17.90 }
    ]
  },
  {
    id: 'ensaladas', nombre: 'Ensaladas', foto: 'imagenes/ensalada.jpg',
    platos: [
      { nombre: 'Ensalada Mixta', desc: 'Lechuga americana, tomate, pepino, espinaca, choclo y queso.', precio: 16.00 },
      { nombre: 'Ensalada Brasal', desc: 'Pechuga a la parrilla + lechuga, tomate, pepino, zanahoria rayada, rabanito, palta y papa sancochada.', precio: 28.90 },
      { nombre: 'Ensalada Popeye', desc: 'Pechuga a la parrilla en trozos, lechuga, tomate, espinaca y pepino.', precio: 18.00 }
    ]
  },
  {
    id: 'criollos', nombre: 'Criollos & Fusión', foto: 'imagenes/criollos.jpg',
    platos: [
      { nombre: 'Lomo saltado', desc: 'Trozos de lomo salteado, con papas amarillas fritas y porción de arroz blanco.', precio: 25.90 },
      { nombre: 'Pollo saltado', desc: 'Trozos de pollo salteado, con papas amarillas fritas y porción de arroz blanco.', precio: 24.90 },
      { nombre: 'Tallarín saltado de carne', desc: 'Súper porción de tallarín salteado con trozos de carne, cebolla y tomate.', precio: 24.90 },
      { nombre: 'Tallarín saltado de pollo', desc: 'Súper porción de tallarín salteado con trozos de pollo, cebolla y tomate.', precio: 23.90 },
      { nombre: 'Arroz chaufa de carne', desc: '', precio: 16.90 },
      { nombre: 'Arroz chaufa de pollo', desc: '', precio: 14.90 },
      { nombre: 'Fetuccini a la huancaína con lomo saltado', desc: '', precio: 27.90 },
      { nombre: 'Tallarín verde con 1/4 pollo', desc: '', precio: 22.90 },
      { nombre: 'Tallarín verde con milanesa', desc: '', precio: 21.00 },
      { nombre: 'Tallarín verde con chuleta', desc: '', precio: 23.90 },
      { nombre: 'Tallarín verde con churrasco', desc: '', precio: 25.90 }
    ]
  },
  {
    id: 'broasters', nombre: 'Broasters', foto: 'imagenes/broaster.jpg',
    nota: 'Broaster clásico: con papas fritas, ensalada y cremas. Chaufa broaster: con papas fritas, porción de chaufa, ensalada y cremas.',
    platos: [
      { nombre: 'Broaster clásico – Pecho', desc: '', precio: 16.00 },
      { nombre: 'Broaster clásico – Pierna', desc: '', precio: 15.00 },
      { nombre: 'Broaster clásico – Ala', desc: '', precio: 15.00 },
      { nombre: 'Broaster clásico – Encuentro', desc: '', precio: 15.00 },
      { nombre: 'Chaufa broaster – Pecho', desc: '', precio: 20.00 },
      { nombre: 'Chaufa broaster – Pierna', desc: '', precio: 18.90 },
      { nombre: 'Chaufa broaster – Ala', desc: '', precio: 18.90 },
      { nombre: 'Chaufa broaster – Encuentro', desc: '', precio: 18.90 }
    ]
  },
  {
    id: 'sopas', nombre: 'Caldos y sopas', foto: 'imagenes/sopa.jpg',
    platos: [
      { nombre: 'Caldo de gallina', desc: '', precio: 14.00 },
      { nombre: 'Sopa criolla', desc: 'Aderezado con cebolla, tomate y ajo + carne o pollo picado + cabello de ángel + leche + huevo.', precio: 17.00 },
      { nombre: 'Sopa dieta de pollo', desc: 'Filete de pollo en trozos, papa amarilla, cabello de ángel, zanahoria y apio.', precio: 15.00 }
    ]
  },
  {
    id: 'apobre', nombre: 'A lo pobre', foto: 'imagenes/a-lo-pobre.jpg',
    platos: [
      { nombre: 'Chaufa brasa a lo pobre', desc: '1/4 pollo + arroz chaufa + papas fritas + ensalada mixta + cremas.', precio: 30.90 },
      { nombre: 'Lomo saltado a lo pobre', desc: 'Trozos de lomo salteado con papas amarillas fritas y arroz blanco.', precio: 29.90 },
      { nombre: 'Churrasco a lo pobre', desc: '250 gr de churrasco + papas amarillas fritas + arroz blanco + plátano + huevo.', precio: 30.90 }
    ]
  },
  {
    id: 'adicionales', nombre: 'Adicionales', foto: 'imagenes/pollo-brasa.jpg',
    platos: [
      { nombre: '1 porción papas fritas', desc: '', precio: 12.90 },
      { nombre: '1/2 porción papas fritas', desc: '', precio: 8.00 },
      { nombre: 'Porción arroz blanco', desc: '', precio: 5.00 },
      { nombre: 'Porción arroz chaufa', desc: '', precio: 6.00 },
      { nombre: '1 chorizo', desc: '', precio: 4.00 },
      { nombre: '1 palo anticucho', desc: '', precio: 7.00 },
      { nombre: '1 huevo frito', desc: '', precio: 3.00 },
      { nombre: '1 plátano frito', desc: '', precio: 3.00 },
      { nombre: '1 porción de ensalada', desc: '', precio: 4.90 },
      { nombre: '1 huevo sancochado', desc: '', precio: 2.00 }
    ]
  },
  {
    id: 'bebidas', nombre: 'Bebidas', foto: 'imagenes/bebidas.jpg',
    platos: [
      { nombre: 'Maracumango – 1/2 Lt', desc: '', precio: 9.00 },
      { nombre: 'Maracumango – 1 Lt', desc: '', precio: 16.90 },
      { nombre: 'Maracumango – Frozen', desc: '', precio: 17.90 },
      { nombre: 'Chicha morada maracuyá – 1/2 Lt', desc: '', precio: 7.00 },
      { nombre: 'Chicha morada maracuyá – 1 Lt', desc: '', precio: 12.00 },
      { nombre: 'Chicha morada maracuyá – Frozen', desc: '', precio: 13.90 },
      { nombre: 'Limonada – 1/2 Lt', desc: 'Clásica / Rosa / Menta Hierba Luisa.', precio: 8.00 },
      { nombre: 'Limonada – 1 Lt', desc: 'Clásica / Rosa / Menta Hierba Luisa.', precio: 14.00 },
      { nombre: 'Limonada – Frozen', desc: 'Clásica / Rosa / Menta Hierba Luisa.', precio: 14.90 },
      { nombre: 'Gaseosa 500 ml', desc: 'Coca Cola / Inca Kola.', precio: 4.50 },
      { nombre: 'Gaseosa 1.5 Lt', desc: 'Coca Cola / Inca Kola.', precio: 11.00 },
      { nombre: 'Agua San Luis', desc: '', precio: 3.50 },
      { nombre: 'Infusión', desc: '', precio: 4.00 }
    ]
  }
];

/* Función auxiliar: da formato de precio, ej. 5 -> "S/ 5.00" */
const formatoSoles = (n) => 'S/ ' + n.toFixed(2);

/* ---------------------------------------------------------
   2. MENÚ MÓVIL (hamburguesa) y cabecera con sombra
   --------------------------------------------------------- */
const header = document.getElementById('header');
const btnMenu = document.getElementById('btnMenu');
const nav = document.getElementById('nav');

btnMenu.addEventListener('click', () => {
  const abierto = nav.classList.toggle('abierto');  // alterna la clase
  btnMenu.classList.toggle('abierto', abierto);
  btnMenu.setAttribute('aria-expanded', abierto);
});

// Al tocar un enlace del menú en móvil, se cierra
nav.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    nav.classList.remove('abierto');
    btnMenu.classList.remove('abierto');
    btnMenu.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scroll', window.scrollY > 40);
});

/* ---------------------------------------------------------
   3. CARRUSEL
   La "pista" es una fila con todas las diapositivas.
   Para mostrar la n-ésima la movemos a la izquierda n * 100%.
   --------------------------------------------------------- */
const pista = document.getElementById('pista');
const slides = pista.children;
const contPuntos = document.getElementById('puntos');
const total = slides.length;
const TIEMPO = 5000;           // 5 segundos entre diapositivas
let actual = 0;
let temporizador;

// Crear un punto por cada diapositiva
for (let i = 0; i < total; i++) {
  const punto = document.createElement('button');
  punto.className = 'punto';
  punto.setAttribute('aria-label', 'Ir a la diapositiva ' + (i + 1));
  punto.addEventListener('click', () => { irA(i); reiniciar(); });
  contPuntos.appendChild(punto);
}
const puntos = contPuntos.children;

function irA(indice) {
  // El operador % evita salirnos del rango y permite dar la vuelta
  actual = (indice + total) % total;
  pista.style.transform = `translateX(-${actual * 100}%)`;
  for (let i = 0; i < total; i++) {
    puntos[i].classList.toggle('activo', i === actual);
  }
}

const siguiente = () => irA(actual + 1);
const anterior = () => irA(actual - 1);

function iniciar() { temporizador = setInterval(siguiente, TIEMPO); }
function detener() { clearInterval(temporizador); }
function reiniciar() { detener(); iniciar(); }

document.getElementById('btnNext').addEventListener('click', () => { siguiente(); reiniciar(); });
document.getElementById('btnPrev').addEventListener('click', () => { anterior(); reiniciar(); });

// Pausar cuando el mouse está encima
const carrusel = document.querySelector('.carrusel');
carrusel.addEventListener('mouseenter', detener);
carrusel.addEventListener('mouseleave', iniciar);

// Deslizar con el dedo en celulares
let inicioX = 0;
carrusel.addEventListener('touchstart', (e) => { inicioX = e.touches[0].clientX; detener(); }, { passive: true });
carrusel.addEventListener('touchend', (e) => {
  const diferencia = e.changedTouches[0].clientX - inicioX;
  if (Math.abs(diferencia) > 50) { diferencia < 0 ? siguiente() : anterior(); }
  iniciar();
});

// Flechas del teclado
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { siguiente(); reiniciar(); }
  if (e.key === 'ArrowLeft') { anterior(); reiniciar(); }
});

irA(0);
iniciar();

/* ---------------------------------------------------------
   4. CARTA CON PESTAÑAS (se construye desde el arreglo "carta")
   --------------------------------------------------------- */
const contPestanas = document.getElementById('pestanas');
const panel = document.getElementById('panelCarta');

function mostrarCategoria(id) {
  const cat = carta.find((c) => c.id === id);   // busca la categoría

  // Marcar la pestaña activa
  contPestanas.querySelectorAll('.pestana').forEach((b) => {
    b.classList.toggle('activa', b.dataset.id === id);
  });

  // Armar el HTML de los platos con map() + join()
  const filas = cat.platos.map((p) => `
    <div class="plato">
      <div class="plato-info">
        <strong>${p.nombre}</strong>
        ${p.desc ? `<span>${p.desc}</span>` : ''}
      </div>
      <span class="plato-precio">${formatoSoles(p.precio)}</span>
    </div>`).join('');

  panel.innerHTML = `
    <img src="${cat.foto}" alt="${cat.nombre}">
    <div>
      <h3>${cat.nombre}</h3>
      ${cat.nota ? `<p class="nota">${cat.nota}</p>` : ''}
      ${filas}
    </div>`;
}

carta.forEach((cat) => {
  const boton = document.createElement('button');
  boton.className = 'pestana';
  boton.textContent = cat.nombre;
  boton.dataset.id = cat.id;
  boton.setAttribute('role', 'tab');
  boton.addEventListener('click', () => mostrarCategoria(cat.id));
  contPestanas.appendChild(boton);
});

mostrarCategoria(carta[0].id);

/* ---------------------------------------------------------
   5. PEDIDO POR WHATSAPP
   --------------------------------------------------------- */
const selPlato = document.getElementById('plato');
const inpCantidad = document.getElementById('cantidad');
const inpNombre = document.getElementById('nombre');
const txtTotal = document.getElementById('total');
const txtError = document.getElementById('error');

// Llenar el <select> con <optgroup> por categoría
carta.forEach((cat) => {
  const grupo = document.createElement('optgroup');
  grupo.label = cat.nombre;
  cat.platos.forEach((p) => {
    const op = document.createElement('option');
    op.value = p.nombre;
    op.textContent = `${p.nombre} – ${formatoSoles(p.precio)}`;
    grupo.appendChild(op);
  });
  selPlato.appendChild(grupo);
});

function buscarPlato(nombre) {
  for (const cat of carta) {
    const p = cat.platos.find((x) => x.nombre === nombre);
    if (p) return p;
  }
}

function calcularTotal() {
  const plato = buscarPlato(selPlato.value);
  const cant = parseInt(inpCantidad.value, 10) || 0;
  txtTotal.textContent = plato && cant > 0 ? 'Total: ' + formatoSoles(plato.precio * cant) : '';
}
selPlato.addEventListener('change', calcularTotal);
inpCantidad.addEventListener('input', calcularTotal);
calcularTotal();

document.getElementById('formPedido').addEventListener('submit', (e) => {
  e.preventDefault();                                   // evita recargar la página
  const nombre = inpNombre.value.trim();
  const cant = parseInt(inpCantidad.value, 10);

  if (nombre.length < 2) { txtError.textContent = 'Escribe tu nombre.'; inpNombre.focus(); return; }
  if (!cant || cant < 1 || cant > 20) { txtError.textContent = 'La cantidad debe estar entre 1 y 20.'; return; }
  txtError.textContent = '';

  const plato = buscarPlato(selPlato.value);
  const mensaje =
    `Hola El Brasal, soy ${nombre}. Quiero pedir:\n` +
    `${cant} x ${plato.nombre}\n` +
    `Total: ${formatoSoles(plato.precio * cant)}`;

  // encodeURIComponent convierte espacios y saltos de línea a formato de URL
  window.open(`https://wa.me/${TELEFONO_WSP}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener');
});

// Botones "Pedir" de las promociones: preseleccionan el plato
document.querySelectorAll('[data-plato]').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    selPlato.value = enlace.dataset.plato;
    calcularTotal();
  });
});

/* ---------------------------------------------------------
   6. ANIMACIÓN AL HACER SCROLL (IntersectionObserver)
   --------------------------------------------------------- */
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target);   // solo la primera vez
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observador.observe(el));

/* ---------------------------------------------------------
   7. CONTADORES ANIMADOS (sección Nosotros)
   Los dos primeros se calculan con los datos reales de la carta.
   --------------------------------------------------------- */
const numeros = document.querySelectorAll('[data-meta]');
numeros[0].dataset.meta = carta.length;
numeros[1].dataset.meta = carta.reduce((suma, c) => suma + c.platos.length, 0);

function animarNumero(el) {
  const meta = Number(el.dataset.meta);
  const pasos = 50;
  let paso = 0;
  const reloj = setInterval(() => {
    paso++;
    el.textContent = Math.round((meta * paso) / pasos);
    if (paso >= pasos) clearInterval(reloj);
  }, 30);
}

const obsNumeros = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { animarNumero(en.target); obsNumeros.unobserve(en.target); }
  });
}, { threshold: 0.6 });
numeros.forEach((n) => obsNumeros.observe(n));

/* ---------------------------------------------------------
   8. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
   --------------------------------------------------------- */
document.getElementById('anio').textContent = new Date().getFullYear();
