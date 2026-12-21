// Obtener diseño de plantilla
function getTemplateLayout() {

    // Obtener todas las hojas
    const allSheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    // Crear objeto de la plantilla
    const layout = {
        sheets: []
    };

    // Recorrer todas las hojas
    allSheets.forEach(function (sheet) {

        // Obtener estilos de la hoja
        const styles = window.getComputedStyle(sheet);

        // Obtener datos de la hoja
        const sheetData = {
            width: sheet.offsetWidth,
            height: sheet.offsetHeight,
            backgroundColor: styles.backgroundColor,
            elements: []
        };

        // Obtener elementos de la hoja
        const elements = sheet.querySelectorAll(".sheet-element");

        // Recorrer elementos
        elements.forEach(function (element) {

            // Obtener datos del elemento
            const elementData = getElementData(element);

            // Guardar elemento
            sheetData.elements.push(elementData);
        });

        // Guardar hoja
        layout.sheets.push(sheetData);
    });

    // Devolver diseño completo
    return layout;
}