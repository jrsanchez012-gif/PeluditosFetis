//======Nombre: Josué Sánchez===//
//======Asignatura: Programación======//
//Este archivo contiene el código de Javascript del
//proyecto PeluditosFetis, que es un desarrollo web
//para una venta de peluches famosos.

// ==========================================
// 1. MOVIMIENTO DEL CARRUSEL
// ==========================================
const carouselTrack = document.getElementById("carouselTrack");
const slides = document.querySelectorAll(".carousel-slide");
const prevButton = document.getElementById("carouselPrev");
const nextButton = document.getElementById("carouselNext");
const dotsContainer = document.getElementById("carouselDots");

let currentSlide = 0;
let autoPlay;

if (carouselTrack && dotsContainer && slides.length > 0) {
  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.classList.add("carousel-dot");
    dot.setAttribute("aria-label", `Ir a diapositiva ${index + 1}`);

    if (index === 0) {
      dot.classList.add("active", "is-active");
    }

    dot.addEventListener("click", () => {
      currentSlide = index;
      updateCarousel();
      restartAutoPlay();
    });

    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".carousel-dot");

  function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentSlide);
      dot.classList.toggle("is-active", index === currentSlide);
    });
  }

  function nextSlide() {
    currentSlide++;
    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }
    updateCarousel();
  }

  function previousSlide() {
    currentSlide--;
    if (currentSlide < 0) {
      currentSlide = slides.length - 1;
    }
    updateCarousel();
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      nextSlide();
      restartAutoPlay();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      previousSlide();
      restartAutoPlay();
    });
  }

  function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4500);
  }

  function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
  }

  startAutoPlay();
}

// ==========================================
// 2. CATÁLOGO DE PRODUCTOS (18 Peluches)
// ==========================================
const productosPeluditos = [
  // CATEGORÍA: PELUCHES BRAINROT (IDs 1 al 6)
  {
    id: 1,
    nombre: "Chimpancini Bananini",
    categoria: "Peluches Brainrot",
    image: "IMG/Bananagorila.jpg",
    etiqueta: "Brainrot Italiano",
    descripcion: "Peluche ultra suave del icónico Chimpancini Bananini (30 cm), relleno de algodón hipoalergénico de alta densidad y costuras reforzadas.",
    precio: 249
  },
  {
    id: 2,
    nombre: "Ballerina Cappuccina",
    categoria: "Peluches Brainrot",
    image: "IMG/Cappuchina.jpg",
    etiqueta: "Brainrot Italiano",
    descripcion: "Peluche coleccionable de Ballerina Cappuccina (28 cm) con acabados bordados de alta precisión y textura aterciopelada premium.",
    precio: 259
  },
  {
    id: 3,
    nombre: "Cappuccino Assassino",
    categoria: "Peluches Brainrot",
    image: "IMG/cappuchino asasino.jpg",
    etiqueta: "Brainrot Italiano",
    descripcion: "Peluche edición viral de Cappuccino Assassino (30 cm), tela felpa suave al tacto con detalles fieles al meme original.",
    precio: 269
  },
  {
    id: 4,
    nombre: "Brr Brr Patapim",
    categoria: "Peluches Brainrot",
    image: "IMG/patas.jpg",
    etiqueta: "Brainrot Italiano",
    descripcion: "Peluche de colección Brr Brr Patapim (32 cm), ideal para regalo o decoración, confeccionado con felpa antialérgica resistente.",
    precio: 249
  },
  {
    id: 5,
    nombre: "Tralalero Tralala / Pack Brainrot",
    categoria: "Peluches Brainrot",
    image: "IMG/brainroot.jpg",
    etiqueta: "Edición Especial",
    descripcion: "Peluche viral de la colección Italian Brainrot (30 cm), relleno esponjoso indeformable y detalles bordados de alta calidad.",
    precio: 279
  },
  {
    id: 6,
    nombre: "Tung Tung Tung Sahur",
    categoria: "Peluches Brainrot",
    image: "IMG/Tungtungsahur.png",
    etiqueta: "Brainrot Viral",
    descripcion: "Peluche edición especial de Tung Tung Tung Sahur (30 cm), confeccionado en felpa suave de alta calidad con detalles bordados y relleno esponjoso.",
    precio: 269
  },

  // CATEGORÍA: PELUCHES DE PELÍCULAS (IDs 7 al 12)
  {
    id: 7,
    nombre: "Bibble (Barbie Fairytopia)",
    categoria: "PeluchesP",
    image: "IMG/bibble.png",
    etiqueta: "Clásicos Animados",
    descripcion: "Peluche esponjoso de Bibble (26 cm) con detalles bordados en ojos y pelaje extra suave en tonos pastel.",
    precio: 239
  },
  {
    id: 8,
    nombre: "Rayo McQueen (Cars)",
    categoria: "PeluchesP",
    image: "IMG/Cars.png",
    etiqueta: "Disney Pixar",
    descripcion: "Peluche acolchado del Rayo McQueen (30 cm) con estampados de alta definición y estructura firme ideal para niños y coleccionistas.",
    precio: 259
  },
  {
    id: 9,
    nombre: "Chimuelo (Cómo Entrenar a tu Dragón)",
    categoria: "PeluchesP",
    image: "IMG/chimuelo.png",
    etiqueta: "DreamWorks",
    descripcion: "Peluche de Chimuelo Furia Nocturna (32 cm) con alas desplegables, ojos bordados expresivos y felpa negra aterciopelada.",
    precio: 279
  },
  {
    id: 10,
    nombre: "CJ7 (Mascota Espacial)",
    categoria: "PeluchesP",
    image: "IMG/cj7.png",
    etiqueta: "Cine de Culto",
    descripcion: "Peluche tierno del alienígena CJ7 (28 cm) con antena flexible y relleno ultrasuave abrazable.",
    precio: 229
  },
  {
    id: 11,
    nombre: "Perry el Ornitorrinco",
    categoria: "PeluchesP",
    image: "IMG/perry.png",
    etiqueta: "Series Animadas",
    descripcion: "Peluche de Perry el Ornitorrinco (30 cm) confeccionado en felpa hipoalergénica con acabados precisos en pico y cola.",
    precio: 249
  },
  {
    id: 12,
    nombre: "Remy (Ratatouille)",
    categoria: "PeluchesP",
    image: "IMG/ratatuille.png",
    etiqueta: "Disney Pixar",
    descripcion: "Peluche coleccionable del chef Remy (25 cm) con gorro de cocinero incluido y textura suave de primera calidad.",
    precio: 239
  },

  // CATEGORÍA: PELUCHES DE VIDEOJUEGOS (IDs 13 al 18)
  {
    id: 13,
    nombre: "Freddy Fazbear (FNAF)",
    categoria: "PeluchesJ",
    image: "IMG/freddy.png",
    etiqueta: "Terror & Indie",
    descripcion: "Peluche oficial estilo clásico de Freddy Fazbear (28 cm) con sombrero de copa, corbatín y costuras reforzadas.",
    precio: 269
  },
  {
    id: 14,
    nombre: "El Caballero (Hollow Knight)",
    categoria: "PeluchesJ",
    image: "IMG/hollownight.png",
    etiqueta: "Metroidvania",
    descripcion: "Peluche coleccionable de Hollow Knight (28 cm) con capa desmontable y acabados bordados de alta calidad.",
    precio: 289
  },
  {
    id: 15,
    nombre: "Snorlax (Pokémon)",
    categoria: "PeluchesJ",
    image: "IMG/snorlax.png",
    etiqueta: "Nintendo / Pokémon",
    descripcion: "Peluche extra suave de Snorlax (35 cm), relleno de algodón siliconado de alta densidad para máxima comodidad.",
    precio: 299
  },
  {
    id: 16,
    nombre: "Sonic the Hedgehog",
    categoria: "PeluchesJ",
    image: "IMG/sonic.png",
    etiqueta: "SEGA",
    descripcion: "Peluche clásico de Sonic (30 cm) con púas acolchadas, tenis detallados y tela felpa resistente al uso diario.",
    precio: 259
  },
  {
    id: 17,
    nombre: "Gegagedigedagedago (Roblox Nugget)",
    categoria: "PeluchesJ",
    image: "IMG/robloxnugget.png",
    etiqueta: "Roblox & Memes",
    descripcion: "Peluche del famoso Nugget de Roblox con rostro meme (25 cm), suave, ligero y perfecto para fanáticos del juego.",
    precio: 229
  },
  {
    id: 18,
    nombre: "Mascota Oficial Peluditos Fetis",
    categoria: "PeluchesJ",
    image: "IMG/Peluchelogo.png",
    etiqueta: "Edición Limitada",
    descripcion: "Peluche oficial del gatito gamer de Peluditos Fetis (28 cm) con audífonos neón, textura ultrasuave y etiqueta coleccionable.",
    precio: 299
  }
];

// ==========================================
// 3. REFERENCIAS AL DOM Y ESTADO
// ==========================================
const gridProductos = document.getElementById("peluditos-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("menu-principal");
const anioSpan = document.getElementById("anio");

let carrito = JSON.parse(localStorage.getItem("carritoPeluditosFetis")) || [];
let categoriaActual = "todos";

// ==========================================
// 4. MENÚ MÓVIL Y AÑO FOOTER
// ==========================================
if (anioSpan) {
  anioSpan.textContent = new Date().getFullYear();
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const abierto = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!abierto));
    mobileNav.hidden = abierto;
  });

  mobileNav.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}

// ==========================================
// 5. RENDERIZAR CATÁLOGO DE PELUCHES
// ==========================================
function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? productosPeluditos
      : productosPeluditos.filter((item) => item.categoria === categoria);

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay peluches disponibles en esta categoría.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      const rutaImagen = producto.image || "IMG/Logo.png";

      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==========================================
// 6. FILTROS DE CATEGORÍA
// ==========================================
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });

    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");

    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});

// ==========================================
// 7. CARRITO DE COMPRAS
// ==========================================
function guardarCarrito() {
  localStorage.setItem("carritoPeluditosFetis", JSON.stringify(carrito));
}

function abrirCarrito() {
  if (!cartDrawer) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  if (cartBackdrop) cartBackdrop.hidden = false;
}

function cerrarCarrito() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (cartBackdrop) cartBackdrop.hidden = true;
}

function agregarAlCarrito(idProducto) {
  const producto = productosPeluditos.find((item) => item.id === idProducto);
  if (!producto) return;

  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "IMG/Logo.png",
      cantidad: 1
    });
  }

  guardarCarrito();
  actualizarCarritoUI();
  abrirCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  guardarCarrito();
  actualizarCarritoUI();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  guardarCarrito();
  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  if (cartCount) cartCount.textContent = totalUnidades;
  if (cartTotal) cartTotal.textContent = `$${totalPrecio} MXN`;

  if (!cartItemsContainer) return;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega tus peluches favoritos del catálogo.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar peluche"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

// ==========================================
// 8. EVENTOS DEL CARRITO Y TECLA ESCAPE
// ==========================================
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cartDrawer && cartDrawer.classList.contains("is-open")) {
    cerrarCarrito();
  }
});

if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
  });
}

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un peluche.");
      return;
    }
    alert(`¡Gracias por tu pedido en Peluditos Fetis! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
    cerrarCarrito();
  });
}

// ==========================================
// 9. INICIALIZACIÓN AL CARGAR LA PÁGINA
// ==========================================
renderizarProductos(categoriaActual);
actualizarCarritoUI();