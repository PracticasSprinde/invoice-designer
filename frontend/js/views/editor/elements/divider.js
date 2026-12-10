function addDivider() {
 
    //Función para añadir la línea de separación a la hoja
    addElement("btn-divider", "editor-divider","", resizeDivider);

}

// Puntos de ajuste
function resizeDivider(element) {

    // Extremos del separador
    const sides = ["left", "right"];

    // Crear puntos de ajuste
    sides.forEach(function (side) {

        const handle = document.createElement("div");

        handle.classList.add("divider-handle", side);

        element.appendChild(handle);

        // Evento para modificar la longitud
        handle.addEventListener("mousedown", function (e) {

            startResizeDivider(e, element, side);

        });
    });
}

// Iniciar cambio de longitud del separador
function startResizeDivider(e, element, side) {

    // Evitar que se arrastre el separador completo
    e.stopPropagation();
    e.preventDefault();

    // Comprobar qué extremo se está pulsando
    console.log(side);
}