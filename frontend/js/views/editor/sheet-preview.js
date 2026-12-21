// Mostrar preview en la miniatura
function createSheetPreview(sheet, previewWidth) {

    // Clonar hoja con todo el contenido (true)
    const sheetClone = sheet.cloneNode(true);

    // Limpiar hoja
    cleanSheetPreview(sheetClone);

    // Aplicar estilos
    applySheetPreviewStyles(sheet, sheetClone);

    // Aplicar escalado
    scaleSheetPreview(sheetClone, previewWidth);

    return sheetClone;
}

// Eliminar clases, cuadrícula y controldes de edición de la preview de la miniatura
function cleanSheetPreview(sheet) {

    // Eliminar clases
    sheet.classList.remove("active-sheet");
    sheet.classList.remove("invoice-sheet");

    // Añadir clase
    sheet.classList.add("sheet-preview");

    // Obtener elementos con la clase .selected
    const selectedElements = sheet.querySelectorAll(".selected, .overlapping, .cell-selected");

    // Eliminar clase selected de los elementos
    selectedElements.forEach(function (element) {

        // Eliminar clases de los elementos
        element.classList.remove("selected", "overlapping", "cell-selected");
    });

    // Eliminar clase de la hoja clonada
    sheet.classList.remove("show-grid");

    // Eliminar controles de los elementos
    const editingControls = sheet.querySelectorAll(
        ".alignment-guide, .divider-handle, .divider-rotate-handle, .resize-handle, .table-handle, .column-resize-line, .row-resize-line"
    );

    // Eliminar elementos 
    editingControls.forEach(function (element) {
        element.remove();
    });

}

// Conservar estilos de la hoja original en al preview
function applySheetPreviewStyles(sheet, sheetClone) {

    // Obtener estilos
    const sheetStyle = window.getComputedStyle(sheet);

    // Aplicar propiedades a hoja clonada
    sheetClone.style.width = sheetStyle.width;
    sheetClone.style.height = sheetStyle.height;
    sheetClone.style.backgroundColor = sheetStyle.backgroundColor;
    sheetClone.style.padding = sheetStyle.padding;
    sheetClone.style.boxSizing = sheetStyle.boxSizing;
}

// Reescalar hoja
function scaleSheetPreview(sheetClone, previewWidth) {

    // Obtener ancho original en número sin "px"
    const originalWidth = parseFloat(sheetClone.style.width);

    // Reducir tamaño
    const scale = previewWidth / originalWidth;

    // Aplicar escala a la hoja clonada
    sheetClone.style.transform = `scale(${scale})`;

    // Establecer origen de la escala
    sheetClone.style.transformOrigin = "top left";
}