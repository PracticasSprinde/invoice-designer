// Funcion para inicializar la vista del editor
function initEditor() {

    // Inicializar elementos del editor
    addTitle();
    addLogo();
    addIssuer();
    addClient();
    addDate();
    addNumber();
    addDivider();
    addConcepts();
    addTax();
    addSummary();
    addNotes();
    togglePagesPanel();
    addSheet();
    updatePagesList();

    // Activar hoja con scroll
    selectSheetScroll();

    // Botón mostrar cuadrícula
    document.querySelector(".btn-grid").addEventListener("click", toggleGrid);

    // Inicializar selector de color de hoja
    sheetColorProperty();

    // Contenedor de hojas
    const invoicePages = document.querySelector(".invoice-pages");

    // Deseleccionar elemento al pulsar hoja
    invoicePages.addEventListener("click", function (e) {

        // Comprueba si se ha pulsado directamente sobre la hoja
        if (e.target.classList.contains("invoice-sheet")) {
            // Hoja seleccionado
            selectSheet(e.target);
            deselectElement();
        }
    });

    // Observador para actualizar miniatura
    observeSheetChanges();

    // Inicializar historial
    initHistory();
}

// Mostrar u ocultar cuadrícula
function toggleGrid() {

    // obtener todas las hojas
    const allSheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    // Botón de cuadrícula
    const btnGrid = document.querySelector(".btn-grid");

    // Obtener el nuevo estado de la cuadrícula
    const gridActive = !btnGrid.classList.contains("active");

    allSheets.forEach(function (sheet) {

        // Mostrar u ocultar la cuadrícula de cada hoja
        sheet.classList.toggle("show-grid", gridActive);

    });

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
    const invoiceSheet = document.querySelector(".invoice-pages .invoice-sheet");

    // Botón de color de hoja
    const colorButton = document.querySelector(".btn-color-sheet");

    // Contenedor del botón
    const editorHistory = document.querySelector(".editor-history");

    // Mostrar selector de colores
    colorProperty(invoiceSheet, editorHistory, "backgroundColor", colorButton);
}

