function cargarProductos(lista) {
    const contenedor = document.getElementById("productos");

    lista.forEach(prod => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${prod.img}" alt="${prod.nombre}">
            <h3>${prod.nombre}</h3>
            <p>Precio: $${prod.precio}</p>
            <button onclick="agregarCarrito(${prod.id})">Agregar al Carrito</button>
        `;

        contenedor.appendChild(card);
    });
}
