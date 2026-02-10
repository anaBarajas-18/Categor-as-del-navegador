//objeto hash
//let:variables locales, contadores en bucles o cualquier valor que necesite ser reasignado dentro de un bloque 
let productos = {
    electronica: [
        { nombre: "Laptop", precio: 15000, stock: 5 },
        { nombre: "Celular", precio: 8000, stock: 10 },
        { nombre: "Audífonos", precio: 1200, stock: 15 }
    ],
    ropa: [
        { nombre: "Playera", precio: 250, stock: 20 },
        { nombre: "Pantalón", precio: 500, stock: 12 },
        { nombre: "Sudadera", precio: 650, stock: 8 }
    ],
    alimentos: [
        { nombre: "Manzanas", precio: 40, stock: 30 },
        { nombre: "Pan", precio: 25, stock: 50 },
        { nombre: "Leche", precio: 30, stock: 25 }
    ]
};


//Iteracion y consola
for (let categoria in productos) {
    console.log("Categoría:", categoria);
    for (let producto of productos[categoria]) {
        console.log("  Producto:", producto);
    }
}

//referencias DOM
const selectCategorias = document.getElementById("categorias");
const listaProductos = document.getElementById("listaProductos");
const btnExportar = document.getElementById("exportar");
const inputImportar = document.getElementById("importarJSON");

//Menu
function cargarCategorias() {
    /*limpia el contenido del menú <select> y agrega una opción inicial para que el usuario seleccione
     una categoría antes de mostrar los productos.*/
      selectCategorias.innerHTML = '<option value="">-- Selecciona una categoría --</option>';

    for (let categoria in productos) {
        const option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        // añadir un nuevo nodo (elemento, texto, etc.) al final de la lista de hijos de un elemento padre específico 
       selectCategorias.appendChild(option);
    }
}
function mostrarProductos(categoria) {
    listaProductos.innerHTML = "";

    for (let producto of productos[categoria]) {
        const li = document.createElement("li");
        li.textContent = `${producto.nombre} - $${producto.precio} (Stock: ${producto.stock})`;
        listaProductos.appendChild(li);
    }
}

selectCategorias.addEventListener("change", function () {
    if (this.value !== "") {
        mostrarProductos(this.value);
    } else {
        listaProductos.innerHTML = "";
    }
});

btnExportar.addEventListener("click", function () {
    //Convierte objetos o valores de JavaScript en una cadena de texto (string) en formato JSON
    const datosJSON = JSON.stringify(productos, null, 2);
    //convierte datos JSON estructurados en un archivo descargable o utilizable en el navegador
    const blob = new Blob([datosJSON], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "productos.json";
    enlace.click();

    URL.revokeObjectURL(url);
});

inputImportar.addEventListener("change", function (event) {
    const archivo = event.target.files[0];

    if (!archivo) return;
    // crea un objeto FileReader para leer archivos del cliente (como imágenes o textos) 

    const lector = new FileReader();
    lector.onload = function (e) {
        productos = JSON.parse(e.target.result);
        cargarCategorias();
        listaProductos.innerHTML = "";
        console.log("JSON importado correctamente:", productos);
    };
    lector.readAsText(archivo);
});

// Inicializar
cargarCategorias();
