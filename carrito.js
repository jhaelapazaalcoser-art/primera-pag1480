function mostrarCarrito() {
    const cuerpo = document.getElementById("carrito-body");
    const carrito = obtenerCarrito();
    let total = 0;

    cuerpo.innerHTML = "";

    carrito.forEach(item => {
        total += item.precio * item.cantidad;

        cuerpo.innerHTML += `
            <tr>
                <td>${item.nombre}</td>
                <td>$${item.precio}</td>
                <td>${item.cantidad}</td>
                <td>$${item.precio * item.cantidad}</td>
                <td>
                    <button onclick="sumar(${item.id})">+</button>
                    <button onclick="restar(${item.id})">-</button>
                    <button onclick="eliminar(${item.id})">🗑</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalFinal").innerText = `Total Final: $${total}`;
}

function sumar(id) {
    let carrito = obtenerCarrito();
    carrito.find(p => p.id === id).cantidad++;
    guardarCarrito(carrito);
    mostrarCarrito();
}

function restar(id) {
    let carrito = obtenerCarrito();
    const item = carrito.find(p => p.id === id);

    if (item.cantidad > 1) item.cantidad--;
    else carrito = carrito.filter(p => p.id !== id);

    guardarCarrito(carrito);
    mostrarCarrito();
}

function eliminar(id) {
    let carrito = obtenerCarrito().filter(p => p.id !== id);
    guardarCarrito(carrito);
    mostrarCarrito();
}

window.onload = mostrarCarrito;
