// Elemento añadido a la hoja
function addElement(buttonId, elementClass, text) {

    // Botón elemento del menú
    const btnElement = document.getElementById(buttonId);

    // Hoja de plantilla, obtienene los elementos de .invoice-sheet
    const invoiceSheet = document.querySelector(".invoice-sheet");

    // Evento click del boton
    btnElement.addEventListener("click", function () {

        // Crea linea en HTML
        const element = document.createElement("div");

        // Añade estilo CSS
        element.classList.add("sheet-element", elementClass);

        // Elemento mostrado al añadirse a la hoja
        element.textContent = text;

        // Permite editar solamente los elementos de texto
        if (elementClass === "editor-title" || elementClass === "editor-notes") {
            element.contentEditable = true;
        }

        // Añade la linea dentro del HTML
        invoiceSheet.appendChild(element);

        // Mueve el elemento
        moveElement(element);

        // Evento click del elemento de la hoja
        element.addEventListener("click", function () {

            // Selecciona el elemento
            selectedElement(element);
        })
    })
}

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

    //Llamada a la función para mostrar sus propiedades
    showProperties(element);
}


// Eliminar elemento seleccionado con Suprimir
document.addEventListener("keydown", function (event) {

    // Comprueba si se ha pulsado Suprimir
    if (event.key === "Delete") {

        // Busca el elemento seleccionado
        const element = document.querySelector(".sheet-element.selected");

        // Si existe, lo elimina
        if (element) {
            element.remove();
        }
    }
});

// Mover elemento
function moveElement(element){

    //Hoja
    const invoiseSheet = element.parentElement;

    // Evento al pulsar elemento
    element.addEventListener("mousedown", function(e) {
 
        // Psoción inicial del ratón
        const startX = e.clientX;
        const startY = e.clientY;

        // Psoción inicial del elemento
        const initialLeft = element.offsetLeft;
        const initialTop = element.offsetTop;

        // Función para mover el elemento
        function move(e){

            // Distancia del ratón
            const moveX = e.clientX - startX;
            const moveY = e.clientY - startY;

            //Nueva posición del elemento
            let newLeft = initialLeft + moveX;
            let newTop = initialTop + moveY;

            // Límites de la hoja
            const maxLeft = invoiseSheet.clientWidth - element.offsetWidth;
            const maxTop = invoiseSheet.clientHeight - element.offsetHeight;
 
            // Impide que el elemento salga de la hoja
            newLeft = Math.max(0, Math.min(newLeft, maxLeft));
            newTop = Math.max(0, Math.min(newTop, maxTop));

            // Nueva posición
            element.style.left = newLeft + "px";
            element.style.top = newTop + "px";
        }

        // Función para soltar el elemento
        function stopMove() {
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", stopMove);
        }

        // Eventos del ratón
        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", stopMove);
    });

}
