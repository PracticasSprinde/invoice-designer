// Funcion para inicializar la vista del editor
function initEditor() {

    // Traducir el nombre inicial de la plantilla
    const templateName = document.querySelector(".editor-controls .form-control");
    templateName.value = i18next.t("templates.basic");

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
            // Hoja seleccionada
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

    // Obtener todas las hojas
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

    // Actualiza la clave de traducción del tooltip
    btnGrid.dataset.i18nTitle = gridActive
        ? "editor.hideGrid"
        : "editor.showGrid";

    // Actualiza el tooltip traducido
    btnGrid.title = i18next.t(btnGrid.dataset.i18nTitle);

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
