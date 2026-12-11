// Funcion para inicializar la vista del editor
function initEditor() {

    // LLamada a la función de añadir logo
    addTitle();

    // LLamada a la función de añadir logo
    addLogo();

    // LLamada a la función de añadir emisor
    addIssuer();

    // LLamada a la función de añadir cliente
    addClient();

    // LLamada a la función de añadir fecha
    addDate();

    // LLamada a la función de añadir numero
    addNumber();

    // LLamada a la función de añadir el separador
    addDivider();

    // LLamada a la función de añadir los conceptos
    addConcepts();

    // LLamada a la función de añadir el IVA
    addTax();

    // LLamada a la función de añadir los totales
    addSummary();

    // LLamada a la función de añadir una nota
    addNotes();

    // Botón mostrar cuadrícula
    document.querySelector(".btn-grid").addEventListener("click", toggleGrid);
    
    // Inicializar selector de color de hoja
    sheetColorProperty();

    // Hoja factura
    const invoiceSheet = document.querySelector(".invoice-sheet");

    // Deseleccionar elemento al pulsar hoja
    invoiceSheet.addEventListener("click", function(e) {

        // Comprueba si se ha pulsado directamente sobre la hoja
        if(e.target === invoiceSheet){
            deselectElement();
        }
    });


}

// Mostrar u ocultar cuadrícula
function toggleGrid() {

    // Hoja de factura
    const invoiceSheet = document.querySelector(".invoice-sheet");

    // Botón de cuadrícula
    const btnGrid = document.querySelector(".btn-grid");

    // Cambia el estado de la cuadrícula
    const gridActive = invoiceSheet.classList.toggle("show-grid");

    // Cambia el estado visual del botón
    btnGrid.classList.toggle("active", gridActive);

    // Actualiza el tooltip
    btnGrid.title = gridActive ? "Ocultar cuadrícula" : "Mostrar cuadrícula";

    // Actualiza el estado de accesibilidad
    btnGrid.setAttribute("aria-pressed", gridActive);
}

// Función para cambiar el color de la hoja
function sheetColorProperty() {

    // Hoja de factura
    const invoiceSheet = document.querySelector(".invoice-sheet");

    // Botón de color de hoja
    const colorButton = document.querySelector(".btn-color-sheet");

    // Contenedor del botón
    const editorHistory = document.querySelector(".editor-history");

    // Mostrar selector de colores
    colorProperty(invoiceSheet, editorHistory, "backgroundColor", colorButton);
}

