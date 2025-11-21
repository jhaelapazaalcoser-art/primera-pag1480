const listaTecnologia = [
    {
        id: 1,
        nombre: "Anillo Solitario Oro 14k",
        precio: 129.00,
        img: "img/ima1.png"
    },
    {
        id: 2,
        nombre: "Collar Plata .925",
        precio: 59.50,
        img: "img/ima2.png"
    },
    {
        id: 3,
        nombre: "Pulsera Dorada Charm",
        precio: 45.00,
        img: "img/ima3.png"
    },
    {
        id: 4,
        nombre: "Aretes Perla Cultivada",
        precio: 85.90,
        img: "img/ima4.png"
    }
];

window.onload = function() {
    cargarProductos(listaTecnologia);
};
