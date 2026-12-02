// Elemento seleccionado de la hoja
function selectedElement(element) {

    // Obtiene todos los elementos de .invoice-sheet
    const elements = document.querySelectorAll(".sheet-element");

    // Recorre todos los elementos
    elements.forEach(function (item) {

        // Elimina la selección de cada uno
        item.classList.remove("selected");

    });

    // Deja la selección en el elemento
    element.classList.add("selected");

}