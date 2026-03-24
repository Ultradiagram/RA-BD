// ========== IMÁGENES DE PRODUCTOS (Unsplash + Picsum) ==========
const imagenes = {
    // Celulares
    iphone: "https://images.unsplash.com/photo-1592286927505-1def25115558?w=300&h=200&fit=crop",
    samsung: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=200&fit=crop",
    pixel: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=200&fit=crop",
    xiaomi: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=300&h=200&fit=crop",
    // Laptops
    macbook: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop",
    dell: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=200&fit=crop",
    hp: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=200&fit=crop",
    asus: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=200&fit=crop",
    // Accesorios
    airpods: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=200&fit=crop",
    mouse: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&h=200&fit=crop",
    teclado: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop",
    watch: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=200&fit=crop",
    // Tablets
    ipad: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=200&fit=crop",
    samsungTab: "https://images.unsplash.com/photo-1589739900243-4b52cd9dd104?w=300&h=200&fit=crop",
    xiaomiPad: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=300&h=200&fit=crop"
};

// ========== DATOS DE PRODUCTOS ==========
const productos = [
    // Celulares
    { id: 1, nombre: "iPhone 15 Pro", categoria: "celular", precio: 21999, precioOferta: null, descripcion: "Chip A17 Pro, cámara de 48MP, pantalla 120Hz", img: imagenes.iphone, badge: "nuevo" },
    { id: 2, nombre: "Samsung Galaxy S24", categoria: "celular", precio: 18999, precioOferta: 16999, descripcion: "Pantalla AMOLED 120Hz, Snapdragon 8 Gen 3", img: imagenes.samsung, badge: "oferta" },
    { id: 3, nombre: "Google Pixel 8", categoria: "celular", precio: 14999, precioOferta: null, descripcion: "Cámara profesional, IA integrada", img: imagenes.pixel, badge: null },
    { id: 4, nombre: "Xiaomi 13 Pro", categoria: "celular", precio: 15999, precioOferta: null, descripcion: "Cámara Leica, carga rápida 120W", img: imagenes.xiaomi, badge: null },
    // Laptops
    { id: 5, nombre: "MacBook Pro M3", categoria: "laptop", precio: 32999, precioOferta: 29999, descripcion: "Chip M3, 16GB RAM, 512GB SSD", img: imagenes.macbook, badge: "oferta" },
    { id: 6, nombre: "Dell XPS 15", categoria: "laptop", precio: 27999, precioOferta: null, descripcion: "Intel Core i7, RTX 4050, 32GB RAM", img: imagenes.dell, badge: null },
    { id: 7, nombre: "HP Spectre x360", categoria: "laptop", precio: 22999, precioOferta: 19999, descripcion: "Convertible 2 en 1, pantalla OLED", img: imagenes.hp, badge: "oferta" },
    { id: 8, nombre: "ASUS ROG Zephyrus", categoria: "laptop", precio: 35999, precioOferta: null, descripcion: "RTX 4070, 240Hz, RGB", img: imagenes.asus, badge: "nuevo" },
    // Accesorios
    { id: 9, nombre: "AirPods Pro 2", categoria: "accesorio", precio: 4999, precioOferta: 4499, descripcion: "Cancelación de ruido, audio espacial", img: imagenes.airpods, badge: "oferta" },
    { id: 10, nombre: "Mouse Logitech MX Master", categoria: "accesorio", precio: 1499, precioOferta: null, descripcion: "Ergonómico, multidispositivo", img: imagenes.mouse, badge: null },
    { id: 11, nombre: "Teclado Mecánico Razer", categoria: "accesorio", precio: 2299, precioOferta: 1899, descripcion: "Switches mecánicos, RGB", img: imagenes.teclado, badge: "oferta" },
    { id: 12, nombre: "Apple Watch Series 9", categoria: "accesorio", precio: 7999, precioOferta: null, descripcion: "Siempre encendido, seguimiento deportivo", img: imagenes.watch, badge: "nuevo" },
    // Tablets
    { id: 13, nombre: "iPad Pro 12.9", categoria: "tablet", precio: 24999, precioOferta: null, descripcion: "Chip M2, pantalla XDR", img: imagenes.ipad, badge: null },
    { id: 14, nombre: "Samsung Tab S9", categoria: "tablet", precio: 18999, precioOferta: 16999, descripcion: "Pantalla AMOLED, S-Pen incluido", img: imagenes.samsungTab, badge: "oferta" },
    { id: 15, nombre: "Xiaomi Pad 6", categoria: "tablet", precio: 8999, precioOferta: null, descripcion: "144Hz, batería larga duración", img: imagenes.xiaomiPad, badge: "nuevo" }
];

// ========== ESTADO ==========
let categoriaActual = "todos";
let textoBusqueda = "";
let carrito = [];

// ========== ELEMENTOS DOM ==========
const productosGrid = document.getElementById("productosGrid");
const filtrosBtns = document.querySelectorAll(".filtro-btn");
const productosCountSpan = document.getElementById("productosCount");
const searchIcon = document.getElementById("searchIcon");
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");
const closeSearch = document.getElementById("closeSearch");
const cartIcon = document.getElementById("cartIcon");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalSpan = document.getElementById("cartTotal");
const cartCountSpan = document.getElementById("cartCount");
const notification = document.getElementById("notification");

// ========== FUNCIONES DE PRODUCTOS ==========
function renderizarProductos() {
    let filtrados = productos.filter(p => {
        if (categoriaActual !== "todos" && p.categoria !== categoriaActual) return false;
        if (textoBusqueda && !p.nombre.toLowerCase().includes(textoBusqueda.toLowerCase())) return false;
        return true;
    });
    
    productosCountSpan.textContent = filtrados.length;
    
    if (filtrados.length === 0) {
        productosGrid.innerHTML = `
            <div class="sin-resultados" style="grid-column:1/-1; text-align:center; padding:60px;">
                <i class="fas fa-search" style="font-size:48px; color:#0066ff;"></i>
                <h3>No se encontraron productos</h3>
                <p>Intenta con otra categoría o término de búsqueda</p>
            </div>
        `;
        return;
    }
    
    productosGrid.innerHTML = filtrados.map(p => {
        let badgeHtml = "";
        if (p.badge === "nuevo") badgeHtml = '<span class="badge badge-nuevo">🆕 Nuevo</span>';
        if (p.badge === "oferta") badgeHtml = '<span class="badge badge-oferta">🔥 Oferta</span>';
        
        let precioHtml = "";
        if (p.precioOferta) {
            precioHtml = `
                <span class="precio-original">$${p.precio.toLocaleString()}</span>
                <span class="precio">$${p.precioOferta.toLocaleString()}</span>
            `;
        } else {
            precioHtml = `<span class="precio">$${p.precio.toLocaleString()}</span>`;
        }
        
        let categoriaLabel = {
            "celular": "📱 Celular",
            "laptop": "💻 Laptop",
            "tablet": "📟 Tablet",
            "accesorio": "🎧 Accesorio"
        }[p.categoria];
        
        return `
            <div class="producto-card">
                ${badgeHtml}
                <div class="producto-img">
                    <img src="${p.img}" alt="${p.nombre}" loading="lazy">
                </div>
                <div class="producto-info">
                    <span class="categoria-badge">${categoriaLabel}</span>
                    <h3>${p.nombre}</h3>
                    <p class="descripcion">${p.descripcion}</p>
                    ${precioHtml}
                    <button class="btn-comprar" onclick="agregarAlCarrito(${p.id})">
                        <i class="fas fa-cart-plus"></i> Agregar al carrito
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function filtrarPorCategoria(categoria) {
    categoriaActual = categoria;
    filtrosBtns.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.categoria === categoria) {
            btn.classList.add("active");
        }
    });
    renderizarProductos();
}

function filtrarOfertas() {
    categoriaActual = "todos";
    textoBusqueda = "";
    searchInput.value = "";
    filtrosBtns.forEach(btn => {
        btn.classList.remove("active");
        if (btn.dataset.categoria === "todos") {
            btn.classList.add("active");
        }
    });
    const ofertas = productos.filter(p => p.badge === "oferta");
    productosCountSpan.textContent = ofertas.length;
    
    if (ofertas.length === 0) {
        productosGrid.innerHTML = `<div class="sin-resultados"><p>No hay ofertas disponibles</p></div>`;
        return;
    }
    
    renderizarOfertasDirecto(ofertas);
}

function renderizarOfertasDirecto(ofertas) {
    productosGrid.innerHTML = ofertas.map(p => {
        return `
            <div class="producto-card">
                <span class="badge badge-oferta">🔥 Oferta</span>
                <div class="producto-img">
                    <img src="${p.img}" alt="${p.nombre}">
                </div>
                <div class="producto-info">
                    <span class="categoria-badge">${p.categoria === "celular" ? "📱 Celular" : p.categoria === "laptop" ? "💻 Laptop" : "🎧 Accesorio"}</span>
                    <h3>${p.nombre}</h3>
                    <p class="descripcion">${p.descripcion}</p>
                    <span class="precio-original">$${p.precio.toLocaleString()}</span>
                    <span class="precio">$${p.precioOferta.toLocaleString()}</span>
                    <button class="btn-comprar" onclick="agregarAlCarrito(${p.id})">
                        <i class="fas fa-cart-plus"></i> Agregar al carrito
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

// ========== FUNCIONES DEL CARRITO ==========
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const existente = carrito.find(item => item.id === id);
    
    if (existente) {
        existente.cantidad++;
        mostrarNotificacion(`+1 ${producto.nombre} (Total: ${existente.cantidad})`);
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
        mostrarNotificacion(`✓ ${producto.nombre} agregado al carrito`);
    }
    
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    // Actualizar badge del carrito
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    cartCountSpan.textContent = totalItems;
    
    // Renderizar items del carrito
    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888;">Tu carrito está vacío</p>';
        cartTotalSpan.textContent = "$0";
        return;
    }
    
    let total = 0;
    cartItemsContainer.innerHTML = carrito.map((item, index) => {
        const subtotal = (item.precioOferta || item.precio) * item.cantidad;
        total += subtotal;
        return `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.nombre}">
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p class="cart-item-price">$${(item.precioOferta || item.precio).toLocaleString()}</p>
                    <div class="cart-item-quantity">
                        <button onclick="cambiarCantidad(${index}, -1)">-</button>
                        <span>${item.cantidad}</span>
                        <button onclick="cambiarCantidad(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="eliminarDelCarrito(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    }).join("");
    
    cartTotalSpan.textContent = "$" + total.toLocaleString();
}

function cambiarCantidad(index, cambio) {
    const nuevaCantidad = carrito[index].cantidad + cambio;
    if (nuevaCantidad < 1) {
        eliminarDelCarrito(index);
    } else {
        carrito[index].cantidad = nuevaCantidad;
        actualizarCarritoUI();
    }
}

function eliminarDelCarrito(index) {
    const producto = carrito[index];
    carrito.splice(index, 1);
    actualizarCarritoUI();
    mostrarNotificacion(`❌ ${producto.nombre} eliminado del carrito`, "error");
}

function vaciarCarrito() {
    if (carrito.length > 0 && confirm("¿Vaciar todo el carrito?")) {
        carrito = [];
        actualizarCarritoUI();
        mostrarNotificacion("Carrito vaciado", "info");
    }
}

function finalizarCompra() {
    if (carrito.length === 0) {
        mostrarNotificacion("⚠️ Tu carrito está vacío", "error");
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + ((item.precioOferta || item.precio) * item.cantidad), 0);
    const mensaje = `🎉 ¡Compra realizada con éxito!\n\nTotal: $${total.toLocaleString()}\n\nGracias por tu compra, ${carrito.length} productos serán enviados.`;
    alert(mensaje);
    carrito = [];
    actualizarCarritoUI();
    mostrarNotificacion("🎉 Compra realizada con éxito", "success");
    cartSidebar.classList.remove("active");
}

// ========== NOTIFICACIONES ==========
function mostrarNotificacion(mensaje, tipo = "success") {
    notification.textContent = mensaje;
    notification.classList.add("show");
    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}

// ========== NEWSLETTER ==========
function suscribir() {
    const email = document.getElementById("newsEmail").value;
    if (email && email.includes("@")) {
        mostrarNotificacion(`📧 ${email} suscrito a nuestro newsletter`);
        document.getElementById("newsEmail").value = "";
    } else {
        mostrarNotificacion("⚠️ Ingresa un correo válido", "error");
    }
}

// ========== EVENT LISTENERS ==========
filtrosBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filtrarPorCategoria(btn.dataset.categoria);
    });
});

searchIcon.addEventListener("click", () => {
    searchBar.classList.toggle("active");
    if (searchBar.classList.contains("active")) {
        searchInput.focus();
    }
});

closeSearch.addEventListener("click", () => {
    searchBar.classList.remove("active");
    searchInput.value = "";
    textoBusqueda = "";
    renderizarProductos();
});

searchInput.addEventListener("input", (e) => {
    textoBusqueda = e.target.value;
    renderizarProductos();
});

cartIcon.addEventListener("click", () => {
    cartSidebar.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("active");
});

// Cerrar carrito al hacer clic fuera
document.addEventListener("click", (e) => {
    if (!cartSidebar.contains(e.target) && !cartIcon.contains(e.target) && cartSidebar.classList.contains("active")) {
        cartSidebar.classList.remove("active");
    }
});

// ========== INICIALIZAR ==========
renderizarProductos();
actualizarCarritoUI();

// Funciones globales
window.agregarAlCarrito = agregarAlCarrito;
window.cambiarCantidad = cambiarCantidad;
window.eliminarDelCarrito = eliminarDelCarrito;
window.finalizarCompra = finalizarCompra;
window.suscribir = suscribir;
window.filtrarOfertas = filtrarOfertas;