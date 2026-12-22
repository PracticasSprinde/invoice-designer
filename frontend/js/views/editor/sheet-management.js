// Abrir y cerrar panel de páginas
function togglePagesPanel() {

    const panel = document.querySelector(".editor-pages-panel");
    const button = document.querySelector(".btn-toggle-pages");
    const icon = button.querySelector("i");

    button.addEventListener("click", function () {

        // Abrir o cerrar panel
        const isOpen = panel.classList.toggle("open");

        // Cambiar icono
        icon.classList.toggle("bi-chevron-left", !isOpen);
        icon.classList.toggle("bi-chevron-right", isOpen);

        // Actualizar clave de traducción
        button.dataset.i18nTitle = isOpen
            ? "editor.hidePages"
            : "editor.showPages";

        // Actualizar tooltip
        button.title = i18next.t(button.dataset.i18nTitle);

        // Estado de apertura accesible
        button.setAttribute("aria-expanded", isOpen);
    });
}

// Funcion par añadir hoja en el panel lateral
function addSheet() {

    // Obtener botón para añadir hoja
    const addButton = document.querySelector(".btn-add-page");

    // Obtener contenedor para añadir hoja
    const container = document.querySelector(".invoice-pages");

    addButton.addEventListener("click", function () {

        // crear nueva hoja
        const sheet = document.createElement("div");

        // Añadir clase de la hoja
        sheet.classList.add("invoice-sheet");

        // Obtener boton cuadrícula
        const btnGrid = document.querySelector(".btn-grid");

        // Si el botón está activo, apliica cuadrícula a nueva hoja
        if (btnGrid.classList.contains("active")) {
            sheet.classList.add("show-grid");
        }

        // Añadir hoja contenedor
        container.appendChild(sheet);

        // Hoja activa
        selectSheet(sheet);

        // Desplazar hoja
        sheet.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Guardar cambio en el historial
        saveHistory();

    })
}

// Actualizar miniaturas de las páginas
function updatePagesList() {

    // Obtener contenedor
    const container = document.querySelector(".pages-list");

    // Obtener hojas
    const allSheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    // Limpiar contenedor
    container.innerHTML = "";

    allSheets.forEach(function (sheet, index) {

        // Crear contenedor de hoja
        const containerSheet = document.createElement("div");
        containerSheet.classList.add("page-item");

        // Resaltar miniatura de la hoja activa
        if (sheet.classList.contains("active-sheet")) {
            containerSheet.classList.add("selected");
        }

        // Crear miniatura de hoja
        const smallView = document.createElement("div");
        smallView.classList.add("small-sheet");

        // Vista de la miniatura del panel
        const preview = createSheetPreview(sheet, 110);
        smallView.appendChild(preview);


        // Crear numero de pagina de hoja
        const pageNumber = document.createElement("span");
        pageNumber.classList.add("page-number");

        // Añadir miniatura al contenedor
        container.appendChild(containerSheet);
        containerSheet.appendChild(smallView);
        containerSheet.appendChild(pageNumber);

        if (allSheets.length > 1) {
            // obtener botón y añadirlo al contenedor de la miniatura
            const deleButton = createDeletePageButton(sheet);
            containerSheet.appendChild(deleButton);
        }

        // Mostrar número de página traducido
        pageNumber.textContent = i18next.t("editor.page", {
            number: index + 1
        });

        // Desplazarse hasta la hoja seleccionada
        containerSheet.addEventListener("click", function () {

            selectSheet(sheet);

            sheet.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}

// Botón para eliminar hoja y miniatura
function createDeletePageButton(sheet) {

    // Crear botón
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("btn-delete-page");

    // Traducir tooltip
    deleteButton.dataset.i18nTitle = "editor.deletePage";
    deleteButton.title = i18next.t("editor.deletePage");

    // Añadir icono
    deleteButton.innerHTML = `<i class="bi bi-trash"></i>`;

    // Traducir etiqueta de accesibilidad
    deleteButton.dataset.i18nAriaLabel = "editor.deletePage";
    deleteButton.setAttribute("aria-label", i18next.t("editor.deletePage"));

    // Evento para eliminar hoja
    deleteButton.addEventListener("click", function (event) {
        event.stopPropagation();

        deleteSheet(sheet);
    });

    return deleteButton;
}

// Eliminar hoja
function deleteSheet(sheet) {

    // obtener hojas
    const allSheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    if (allSheets.length <= 1) {
        return;
    }

    // obtener elementos de la hoja
    const elements = sheet.querySelectorAll(".sheet-element");

    // Mensaje de confirmación
    if (elements.length > 0) {
        const confirmed = confirm(i18next.t("editor.confirmDeletePage"));

        if (confirmed === false) {
            return;
        }
    }

    // Obtener página activa
    const isActive = sheet.classList.contains("active-sheet");

    // Siguiente página
    const nextSheet = sheet.nextElementSibling || sheet.previousElementSibling;

    // Si esta activa, deseleccionamos elementos
    if (isActive === true) {
        deselectElement();
    }

    // Eliminar hoja
    sheet.remove();

    // Siguiente página activada
    if (isActive === true) {
        selectSheet(nextSheet);
    }

    // Guardar cambio en el historial
    saveHistory();
}

// Seleccionar hoja activa
function selectSheet(sheet) {

    // Salir de la función si la hoja ya está activa
    if (sheet.classList.contains("active-sheet")) {
        return;
    }

    // Deseleccioanr elemento
    deselectElement();

    // Obtener todas las hojas
    const allSheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    allSheets.forEach(function (item) {

        // Quitar resalte selector
        item.classList.remove("active-sheet");

    });

    // Añadir resalte selector
    sheet.classList.add("active-sheet");

    // actualizar botón color hoja
    updateSheetColorButton(sheet)

    // Actualizar selección de miniaturas
    updatePagesList();
}

// Seleccionar hoja activa con scroll
function selectSheetScroll() {

    // obtener contenedor scroll
    const scrollContainer = document.querySelector(".editor-scroll");

    // Evento de scroll
    scrollContainer.addEventListener("scroll", function () {

        // Obtener todas las hojas
        const allSheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

        // Obtener limites visible contenedor
        const containerRect = scrollContainer.getBoundingClientRect();

        // Almacena hoja con mayor parte visible
        let visibleSheet = null;

        // Almacena mayor altura visible
        let maxVisibleHeight = 0;

        allSheets.forEach(function (sheet) {

            // Obtener limites visible hoja
            const sheetRect = sheet.getBoundingClientRect();

            // Comparar limites superior e inferior
            const visibleTop = Math.max(sheetRect.top, containerRect.top);
            const visibleBottom = Math.min(sheetRect.bottom, containerRect.bottom);

            // Altura visible de cada hoja
            const visibleHeight = Math.max((visibleBottom - visibleTop), 0);

            // Encontrar hoja con mayor altura
            if (visibleHeight > maxVisibleHeight) {
                maxVisibleHeight = visibleHeight;
                visibleSheet = sheet;
            }

        });

        // Activar hoja mas visible si no esta activada
        if (visibleSheet != null && !visibleSheet.classList.contains("active-sheet")) {
            selectSheet(visibleSheet);
        }
    });


}

// Actualizar color del botón de color de hoja
function updateSheetColorButton(sheet) {

    // Obtener elemento 
    const colorLine = document.querySelector(".sheet-color-circle");

    // Obtener color actual
    const currentColor = getCurrentColor(sheet, "backgroundColor");

    // Aplicar color al indicador
    updateColorIndicator(colorLine, currentColor);

}

// Acualización automática de la preview
function observeSheetChanges() {

    // Obtener contenedor
    const invoicePages = document.querySelector(".invoice-pages");

    // Tiempo de actualización
    let previewTimeout = null;

    // Observador
    const observer = new MutationObserver(function () {

        // Cancelar temporizador
        clearTimeout(previewTimeout);

        // Actualizar miniaturas después de 150 ms
        previewTimeout = setTimeout(function () {

            updatePagesList();

        }, 150);
    });

    // Observar cambios en las hojas
    observer.observe(invoicePages, {
        childList: true,
        attributes: true,
        subtree: true,
        characterData: true
    });
}