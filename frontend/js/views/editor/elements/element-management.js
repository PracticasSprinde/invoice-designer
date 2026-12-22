// Elemento añadido a la hoja
function addElement(buttonId, elementClass, text, callback = null) {

    // Botón elemento del menú
    const btnElement = document.getElementById(buttonId);

    // Evento click del boton
    btnElement.addEventListener("click", function () {

        // Hoja de plantilla, obtienene los elementos de .invoice-sheet
        const invoiceSheet = document.querySelector(".invoice-pages .invoice-sheet.active-sheet");

        // Obtenemos el elemento
        const element = createElement(invoiceSheet, elementClass, text, callback);

        // Selecciona automáticamente el elemento añadido
        selectedElement(element);

        // Guardar cambio en el historial
        saveHistory();

    });
}

// Crear elemento
function createElement(invoiceSheet, elementClass, text, callback = null) {

    // Crea linea en HTML
    const element = document.createElement("div");

    // Añade estilo CSS
    element.classList.add("sheet-element", elementClass);

    // Elemento mostrado al añadirse a la hoja
    element.textContent = text;

    // Añade la linea dentro del HTML
    invoiceSheet.appendChild(element);

    // Mueve el elemento
    moveElement(element);

    // Ejecuta la funcionalidad específica del elemento
    if (callback !== null) {
        callback(element);
    }

    // Evento click del elemento de la hoja
    element.addEventListener("click", function () {

        // Selecciona el elemento
        selectedElement(element);
    });

    return element;
}

// Elemento seleccionado de la hoja
function selectedElement(element) {

    // Obtener padre de elemento
    const invoiceSheet = element.parentElement;

    // Activar hoja al seleccionar un elemento
    selectSheet(invoiceSheet);

    // Obtiene todos los elementos de .invoice-sheet
    const elements = document.querySelectorAll(".invoice-pages .sheet-element");

    // Recorre todos los elementos
    elements.forEach(function (item) {

        // Elimina la selección de cada uno
        item.classList.remove("selected");

        // Recortar separadores no seleccionados
        if (item.classList.contains("editor-divider")) {
            clipDivider(item);
        }

    });

    // Deja la selección en el elemento
    element.classList.add("selected");

    // Eliminar el recorte del elemento seleccionado
    element.style.clipPath = "none";

    //Llamada a la función para mostrar sus propiedades
    showProperties(element);
}

// Función para deseleccionar los elementos
function deselectElement() {

    // Obtener los elementos seleccionados
    const elements = document.querySelectorAll(".invoice-pages .sheet-element.selected");

    // Eliminar la selección
    elements.forEach(function (element) {
        element.classList.remove("selected");

        // Recortar el separador
        if (element.classList.contains("editor-divider")) {
            clipDivider(element);
        }
    });

    // Obtener las celdas seleccionadas
    const cells = document.querySelectorAll(".invoice-pages .cell-selected");

    // Eliminar la selección de las celdas
    cells.forEach(function (cell) {
        cell.classList.remove("cell-selected");
    });

    // Ocultar la barra de propiedades
    const editorBar = document.getElementById("editor-bar");
    editorBar.style.visibility = "hidden";
}

// Eliminar elemento seleccionado con Suprimir
document.addEventListener("keydown", function (event) {

    // Evitar eliminar elementos mientras se utiliza un campo
    if (event.target.matches("input, textarea, select") ||
        event.target.isContentEditable) {
        return;
    }

    // Comprueba si se ha pulsado Suprimir
    if (event.key === "Delete") {

        // Busca el elemento seleccionado
        const element = document.querySelector(".invoice-pages .sheet-element.selected");

        // Si existe, lo elimina
        if (element) {

            // Evitar eliminar el elemento mientras se edita
            if (element.isContentEditable) {
                return;
            }

            // Eliemina elemento
            element.remove();

            // Ocultar barra de propiedades
            deselectElement();

            // Guardar cambio en el historial
            saveHistory();
        }
    }
});

// Función para gestionar los eventos de redimensionamiento
function resizeEvents(resize, onStop = null) {

    // Finalizar redimensionamiento
    function stopResize() {

        // Eliminar eventos
        document.removeEventListener("mousemove", resize);
        document.removeEventListener("mouseup", stopResize);

        // Ejecutar acción de finalización si existe
        if (onStop !== null) {
            onStop();
        }

        // Guardar cambio en el historial
        saveHistory();
    }

    // Eventos del ratón
    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);
}