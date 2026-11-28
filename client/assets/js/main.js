/* ============================================================
   main.js · Comportamiento definitivo de SisasStore
   Cada bloque hace UNA cosa. Si la página no tiene los elementos
   que el bloque busca, simplemente no hace nada.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  activarMenu();
  activarCarrito();
  validarLogin();
  validarContacto();
  validarRegistro();
  validarRecuperar();
  cargarDetalleProducto();
});

/* ---------- 1. Menú hamburguesa (móvil) ---------- */
function activarMenu() {
  const boton = document.getElementById('menuToggle');
  const menu = document.getElementById('menuPrincipal');

  if (boton && menu) {
    boton.addEventListener('click', function () {
      menu.classList.toggle('abierto');
    });
  }
}

/* ---------- 2. Carrito de compras completo (con memoria y resumen) ---------- */
function activarCarrito() {
  const contador = document.getElementById('contadorCarrito');
  const botones = document.querySelectorAll('[data-agregar]');

  // Recupera la lista de productos guardada o crea una lista vacía
  let carrito = JSON.parse(localStorage.getItem('carritoItemsSisas')) || [];

  // Función interna para actualizar el numerito del header
  function actualizarContador() {
    if (!contador) return;
    const totalUnidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    contador.textContent = totalUnidades;
  }

  actualizarContador();

  // Escucha los clics en "Agregar al carrito" (sirve en productos.html y en detalle.html)
  botones.forEach(function (boton) {
    boton.addEventListener('click', function () {
      let nombre = '';
      let precioTexto = '';
      let imagen = '';

      const tarjeta = boton.closest('article');
      const detalle = boton.closest('#detalleProducto');

      if (tarjeta) {
        // Si el clic viene de productos.html o index.html
        nombre = tarjeta.querySelector('h3').textContent.trim();
        precioTexto = tarjeta.querySelector('strong').textContent;
        imagen = tarjeta.querySelector('img').getAttribute('src');
      } else if (detalle) {
        // Si el clic viene de detalle.html
        nombre = document.getElementById('detalleNombre').textContent.trim();
        precioTexto = document.getElementById('detallePrecio').textContent;
        imagen = document.getElementById('detalleImg').getAttribute('src');
      }

      if (!nombre) return;

      // Convierte "$ 260.000" en el número 260000 para poder sumar
      const precioNumero = Number(precioTexto.replace(/[^0-9]/g, ''));

      // Busca si el producto ya estaba en el carrito para sumarle 1
      const existente = carrito.find(item => item.nombre === nombre);
      if (existente) {
        existente.cantidad++;
      } else {
        carrito.push({
          nombre: nombre,
          precio: precioNumero,
          imagen: imagen,
          cantidad: 1
        });
      }

      localStorage.setItem('carritoItemsSisas', JSON.stringify(carrito));
      actualizarContador();
      alert('¡Agregaste "' + nombre + '" al carrito!');
    });
  });

  // --- Lógica exclusiva para dibujar la página carrito.html ---
  const listaCarrito = document.getElementById('listaCarrito');
  if (!listaCarrito) return;

  const totalElemento = document.getElementById('totalCarrito');
  const resumenElemento = document.getElementById('resumenCarrito');

  function dibujarCarrito() {
    listaCarrito.innerHTML = '';

    if (carrito.length === 0) {
      listaCarrito.innerHTML = `
        <div class="carrito-vacio">
          <h3>Tu carrito está vacío</h3>
          <p>Aún no has agregado artículos deportivos a tu pedido.</p>
          <a href="productos.html" class="btn-ir-productos">Explorar catálogo</a>
        </div>
      `;
      if (resumenElemento) resumenElemento.style.display = 'none';
      return;
    }

    if (resumenElemento) resumenElemento.style.display = 'block';
    let totalPagar = 0;

    carrito.forEach(function (item, index) {
      const subtotal = item.precio * item.cantidad;
      totalPagar += subtotal;

      const fila = document.createElement('article');
      fila.className = 'carrito-item';
      fila.innerHTML = `
        <img src="${item.imagen}" alt="${item.nombre}" width="80">
        <div class="carrito-item-info">
          <h3>${item.nombre}</h3>
          <p>Precio unitario: $ ${item.precio.toLocaleString('es-CO')}</p>
          <p>Cantidad: <strong>${item.cantidad}</strong></p>
          <p>Subtotal: <strong>$ ${subtotal.toLocaleString('es-CO')}</strong></p>
        </div>
        <button type="button" class="boton-secundario" data-eliminar="${index}">Eliminar</button>
      `;
      listaCarrito.appendChild(fila);
    });

    if (totalElemento) {
      totalElemento.textContent = '$ ' + totalPagar.toLocaleString('es-CO');
    }

    // Botones individuales para eliminar un producto
    document.querySelectorAll('[data-eliminar]').forEach(function (btnEliminar) {
      btnEliminar.addEventListener('click', function () {
        const indice = Number(btnEliminar.getAttribute('data-eliminar'));
        carrito.splice(indice, 1);
        localStorage.setItem('carritoItemsSisas', JSON.stringify(carrito));
        actualizarContador();
        dibujarCarrito();
      });
    });
  }

  dibujarCarrito();

  // Botón para vaciar todo el carrito
  const btnVaciar = document.getElementById('btnVaciarCarrito');
  if (btnVaciar) {
    btnVaciar.addEventListener('click', function () {
      carrito = [];
      localStorage.removeItem('carritoItemsSisas');
      actualizarContador();
      dibujarCarrito();
    });
  }

  // Botón para simular la compra final
  const btnFinalizar = document.getElementById('btnFinalizarCompra');
  if (btnFinalizar) {
    btnFinalizar.addEventListener('click', function () {
      alert('¡Gracias por tu compra en SisasStore! Tu pedido ha sido procesado.');
      carrito = [];
      localStorage.removeItem('carritoItemsSisas');
      actualizarContador();
      dibujarCarrito();
    });
  }
}


/* ---------- 3. Ayudas reutilizables para formularios ---------- */
const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mostrarError(idCampo, mensaje) {
  const elemento = document.getElementById(idCampo);
  if (elemento) {
    elemento.textContent = mensaje;
  }
}

function mostrarMensaje(texto, tipo) {
  const caja = document.getElementById('mensajeFormulario');
  if (caja) {
    caja.textContent = texto;
    caja.className = 'mensaje-formulario ' + tipo;
  }
}

/* ---------- 4. Validación del formulario de Login ---------- */
function validarLogin() {
  const formulario = document.getElementById('formLogin');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    let valido = true;

    if (!patronCorreo.test(formulario.correo.value.trim())) {
      mostrarError('errorCorreo', 'Escribe un correo válido, por ejemplo nombre@correo.com');
      valido = false;
    } else {
      mostrarError('errorCorreo', '');
    }

    if (formulario.clave.value.length < 6) {
      mostrarError('errorClave', 'La contraseña debe tener mínimo 6 caracteres.');
      valido = false;
    } else {
      mostrarError('errorClave', '');
    }

    if (valido) {
      mostrarMensaje('Datos correctos. Bienvenido de nuevo a SisasStore.', 'ok');
    } else {
      mostrarMensaje('Revisa los campos marcados.', 'error');
    }
  });
}

/* ---------- 5. Validación del formulario de Contacto ---------- */
function validarContacto() {
  const formulario = document.getElementById('formContacto');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    let valido = true;

    if (formulario.nombre.value.trim().length < 3) {
      mostrarError('errorNombre', 'Escribe tu nombre (mínimo 3 letras).');
      valido = false;
    } else {
      mostrarError('errorNombre', '');
    }

    if (!patronCorreo.test(formulario.correo.value.trim())) {
      mostrarError('errorCorreo', 'Escribe un correo válido, por ejemplo nombre@correo.com');
      valido = false;
    } else {
      mostrarError('errorCorreo', '');
    }

    if (formulario.mensaje.value.trim().length < 10) {
      mostrarError('errorMensaje', 'El mensaje debe tener mínimo 10 caracteres.');
      valido = false;
    } else {
      mostrarError('errorMensaje', '');
    }

    if (valido) {
      mostrarMensaje('Gracias por escribirnos. Te responderemos pronto.', 'ok');
      formulario.reset();
    } else {
      mostrarMensaje('Revisa los campos marcados.', 'error');
    }
  });
}

/* ---------- 6. Validación de Crear Cuenta (Registro) ---------- */
function validarRegistro() {
  const formulario = document.getElementById('formRegistro');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    let valido = true;

    if (formulario.nombre.value.trim().length < 2) {
      mostrarError('errorNombre', 'Escribe tu nombre (mínimo 2 letras).');
      valido = false;
    } else {
      mostrarError('errorNombre', '');
    }

    if (formulario.apellido.value.trim().length < 2) {
      mostrarError('errorApellido', 'Escribe tu apellido (mínimo 2 letras).');
      valido = false;
    } else {
      mostrarError('errorApellido', '');
    }

    if (!patronCorreo.test(formulario.correo.value.trim())) {
      mostrarError('errorCorreo', 'Escribe un correo válido, por ejemplo nombre@correo.com');
      valido = false;
    } else {
      mostrarError('errorCorreo', '');
    }

    if (formulario.clave.value.length < 6) {
      mostrarError('errorClave', 'La contraseña debe tener mínimo 6 caracteres.');
      valido = false;
    } else {
      mostrarError('errorClave', '');
    }

    if (valido) {
      mostrarMensaje('¡Cuenta creada con éxito! Ya puedes iniciar sesión.', 'ok');
      formulario.reset();
    } else {
      mostrarMensaje('Revisa los campos marcados.', 'error');
    }
  });
}

/* ---------- 7. Validación de Recuperar Contraseña ---------- */
function validarRecuperar() {
  const formulario = document.getElementById('formRecuperar');
  if (!formulario) return;

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();
    let valido = true;

    if (!patronCorreo.test(formulario.correo.value.trim())) {
      mostrarError('errorCorreo', 'Escribe un correo válido, por ejemplo nombre@correo.com');
      valido = false;
    } else {
      mostrarError('errorCorreo', '');
    }

    if (valido) {
      mostrarMensaje('Te enviamos un enlace a tu correo para restablecer tu contraseña.', 'ok');
      formulario.reset();
    } else {
      mostrarMensaje('Revisa el correo ingresado.', 'error');
    }
  });
}

/* ---------- 8. Carga dinámica de detalle.html ---------- */
function cargarDetalleProducto() {
  const contenedor = document.getElementById('detalleProducto');
  if (!contenedor) return;

  const catalogo = {
    'golty-tributo': {
      categoria: 'Deportes',
      nombre: 'Golty Tributo',
      precio: '$ 399.900',
      imagen: '../assets/img/productos/deportes/balonTributoLigaBetPlay2026.webp',
      descripcion: 'Balón oficial de fútbol #5 con tecnología de termosellado y alto rendimiento profesional.',
      caracteristicas: ['Tamaño oficial #5', 'Edición Liga BetPlay 2026', 'Alta resistencia y aerodinámica']
    },
    'puma-cumbre': {
      categoria: 'Deportes',
      nombre: 'Puma Cumbre',
      precio: '$ 180.000',
      imagen: '../assets/img/productos/deportes/balonPumaCumbreLibertadores26.jpeg',
      descripcion: 'Balón de fútbol #5 inspirado en la Copa Libertadores con excelente toque y control.',
      caracteristicas: ['Tamaño oficial #5', 'Diseño Libertadores 2026', 'Cámara de goma de alta retención']
    },
    'adidas-champions': {
      categoria: 'Deportes',
      nombre: 'Adidas Champions League',
      precio: '$ 199.900',
      imagen: '../assets/img/productos/deportes/balonAdidadChampionLeague26-27.jpeg',
      descripcion: 'Balón de fútbol #5 con diseño icónico de estrellas para partidos y entrenamientos exigentes.',
      caracteristicas: ['Tamaño oficial #5', 'Edición UEFA Champions 26/27', 'Superficie texturizada']
    },
    'trionda-worldcup': {
      categoria: 'Deportes',
      nombre: 'Trionda WorldCup',
      precio: '$ 120.000',
      imagen: '../assets/img/productos/deportes/balonAdidasTrionda.avif',
      descripcion: 'Balón Adidas Trionda #5 ligero y resistente con gráficos tricolores de colección.',
      caracteristicas: ['Tamaño oficial #5', 'Cubierta cosida a máquina', 'Ideal para césped natural y sintético']
    },
    'colombia-visitante': {
      categoria: 'Ropa',
      nombre: 'Camisa Selección Colombia Visitante',
      precio: '$ 250.000',
      imagen: '../assets/img/productos/ropa/camisaColombiaVisitante.jpeg',
      descripcion: 'Camiseta visitante azul edición oficial Mundial 2026 con tejido transpirable.',
      caracteristicas: ['Tecnología de absorción de humedad', 'Escudo bordado', 'Tallas disponibles: S, M, L, XL']
    },
    'colombia-local': {
      categoria: 'Ropa',
      nombre: 'Camisa Selección Colombia Local',
      precio: '$ 300.000',
      imagen: '../assets/img/productos/ropa/camisaSeleccionColombiaLocal26.webp',
      descripcion: 'Camiseta local oficial de la Selección Colombia para el Mundial 2026.',
      caracteristicas: ['Edición oficial Mundial 2026', 'Tejido ligero de alto confort', 'Tallas disponibles: S, M, L, XL']
    },
    'cucuta-local': {
      categoria: 'Ropa',
      nombre: 'Camisa Cúcuta Deportivo Local',
      precio: '$ 220.000',
      imagen: '../assets/img/productos/ropa/camisaCucutaDeportivoLocal2026.jpeg',
      descripcion: 'Camiseta oficial rojinegra del Cúcuta Deportivo para la Liga BetPlay 2026.',
      caracteristicas: ['Edición oficial Liga BetPlay 2026', 'Tela fresca microperforada', 'Tallas disponibles: S, M, L, XL']
    },
    'cucuta-visitante': {
      categoria: 'Ropa',
      nombre: 'Camisa Cúcuta Deportivo Visitante',
      precio: '$ 210.000',
      imagen: '../assets/img/productos/ropa/camisaCucutaDeportivoVisitante2026.jpeg',
      descripcion: 'Camiseta visitante blanca del Cúcuta Deportivo edición oficial 2026.',
      caracteristicas: ['Edición oficial Liga BetPlay 2026', 'Corte atlético cómodo', 'Tallas disponibles: S, M, L, XL']
    },
    'cucuta-alternativa': {
      categoria: 'Ropa',
      nombre: 'Camisa Cúcuta Deportivo Tercera Equipación',
      precio: '$ 220.000',
      imagen: '../assets/img/productos/ropa/camisaCucutaDeportivoAlternativa2026.jpeg',
      descripcion: 'Tercera equipación alternativa en color negro del Cúcuta Deportivo 2026.',
      caracteristicas: ['Edición especial 2026', 'Acabados de alta calidad', 'Tallas disponibles: S, M, L, XL']
    },
    'adidas-duramo': {
      categoria: 'Calzado',
      nombre: 'Adidas Duramo',
      precio: '$ 260.000',
      imagen: '../assets/img/productos/calzado/AdidasDuramo.webp',
      descripcion: 'Tenis ligeros con amortiguación suave diseñados para running diario y entrenamientos de resistencia.',
      caracteristicas: ['Suela de alta tracción', 'Malla transpirable', 'Tallas disponibles: 37 a 43']
    },
    'adidas-predator': {
      categoria: 'Calzado',
      nombre: 'Guayos Adidas Predator Negras',
      precio: '$ 320.000',
      imagen: '../assets/img/productos/calzado/adidasPredatorNegras2026.jpeg',
      descripcion: 'Guayos de fútbol con empeine texturizado para máximo control del balón y precisión en cada disparo.',
      caracteristicas: ['Empeine con agarre texturizado', 'Suela para terreno firme', 'Tallas disponibles: 38 a 43']
    },
    'air-jordan-retro': {
      categoria: 'Calzado',
      nombre: 'Tenis Nike Air Jordan Retro Rojos',
      precio: '$ 950.000',
      imagen: '../assets/img/productos/calzado/AirJordanRetroNike.jpeg',
      descripcion: 'Tenis de bota Nike Air Jordan 1 Retro High OG en cuero rojo con detalles negros, ícono del baloncesto y la cultura urbana.',
      caracteristicas: ['Cuero genuino de alta durabilidad', 'Amortiguación Air encapsulada', 'Tallas disponibles: 38 a 44']
    },
    'mancuernas-10k': {
      categoria: 'Gimnasio',
      nombre: 'Mancuernas 10 kg',
      precio: '$ 70.000',
      imagen: '../assets/img/productos/gimnasio/mancuernas10K.webp',
      descripcion: 'Mancuernas hexagonales recubiertas para evitar deslizamientos y proteger el piso durante tus rutinas.',
      caracteristicas: ['Peso exacto de 10 kg', 'Agarre ergonómico antideslizante', 'Ideal para casa o gimnasio']
    },
    'barra-dominadas': {
      categoria: 'Gimnasio',
      nombre: 'Barra para Dominadas de Pared',
      precio: '$ 350.000',
      imagen: '../assets/img/productos/gimnasio/BarraDominadasDePared.jpg',
      descripcion: 'Barra multifunción de acero reforzado para entrenar espalda, bíceps, hombros y abdomen desde casa.',
      caracteristicas: ['Estructura en acero de alto calibre', 'Agarres ergonómicos acolchados', 'Incluye chazos de fijación a pared']
    },
    'bicicleta-estatica': {
      categoria: 'Gimnasio',
      nombre: 'Bicicleta Estática Vertical',
      precio: '$ 730.000',
      imagen: '../assets/img/productos/gimnasio/bicicletaEstaticaVertical.jpg',
      descripcion: 'Bicicleta fija vertical con resistencia ajustable y pantalla LCD para entrenamientos cardiovasculares en casa.',
      caracteristicas: ['Monitor digital (tiempo, velocidad, calorías)', 'Sensores de pulso en el manillar', 'Asiento acolchado regulable en altura']
    },
    'creatine-force': {
      categoria: 'Suplementos',
      nombre: 'Creatine Force Monohidratada',
      precio: '$ 180.000',
      imagen: '../assets/img/productos/suplementos/creatina.webp',
      descripcion: 'Creatina micronizada de rápida absorción para aumentar la fuerza explosiva y acelerar la recuperación.',
      caracteristicas: ['100% pura micronizada', 'Sin azúcares añadidos', 'Rinde 60 porciones']
    },
    'quemador-grasa': {
      categoria: 'Suplementos',
      nombre: 'Quemador de Grasa Líquido',
      precio: '$ 150.000',
      imagen: '../assets/img/productos/suplementos/quemadorDeGrasaLiquido.jpeg',
      descripcion: 'Fórmula termogénica líquida de rápida absorción diseñada para aumentar la energía y apoyar el metabolismo.',
      caracteristicas: ['Absorción líquida ultrarrápida', 'Incluye tapa dosificadora', 'Aporta energía antes de entrenar']
    },
    'proteina-recuperacion': {
      categoria: 'Suplementos',
      nombre: 'Proteína para Recuperación Muscular',
      precio: '$ 160.000',
      imagen: '../assets/img/productos/suplementos/proteinaRecuperacionMuscular.jpeg',
      descripcion: 'Suplemento proteico de alta pureza formulado para acelerar la reparación de fibras y construir masa muscular magra.',
      caracteristicas: ['Alto aporte de proteína por servicio', 'Fácil disolución y digestión', 'Ideal para consumo post-entrenamiento']
    }
    // Puedes agregar aquí el resto de tus productos siguiendo el mismo formato
  };

  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get('id');
  const producto = catalogo[id] || catalogo['adidas-duramo'];

  document.getElementById('detalleImg').src = producto.imagen;
  document.getElementById('detalleImg').alt = producto.nombre;
  document.getElementById('detalleCategoria').textContent = producto.categoria;
  document.getElementById('detalleNombre').textContent = producto.nombre;
  document.getElementById('detallePrecio').textContent = producto.precio;
  document.getElementById('detalleDescripcion').textContent = producto.descripcion;

  const lista = document.getElementById('detalleLista');
  lista.innerHTML = '';
  producto.caracteristicas.forEach(function (dato) {
    const li = document.createElement('li');
    li.textContent = dato;
    lista.appendChild(li);
  });
}
