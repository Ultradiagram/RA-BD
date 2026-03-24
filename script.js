function filtrar(categoria) {
    const productos = document.querySelectorAll('.producto');
    const botones = document.querySelectorAll('.filtros button');

    // Cambiar botón activo
    botones.forEach(btn => btn.classList.remove('activo'));
    event.target.classList.add('activo');

    productos.forEach(producto => {
        if (categoria === 'todos') {
            producto.style.display = 'block';
        } else {
            if (producto.classList.contains(categoria)) {
                producto.style.display = 'block';
            } else {
                producto.style.display = 'none';
            }
        }
    });
}