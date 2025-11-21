function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarCarrito(id) {
    let carrito = obtenerCarrito();
    let item = carrito.find(p => p.id === id);

    if (item) {
        item.cantidad++;
    } else {
        const producto = listaTecnologia.find(p => p.id === id);
        carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito(carrito);
    alert("Producto agregado al carrito");
}
