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

// Obtener datos del elemento
function getElementData(element) {

    // Obtener estilos del elemento
    const styles = window.getComputedStyle(element);

    // Obtener tipo de elemento
    const type = Array.from(element.classList).find(function (className) {
        return className.startsWith("editor-");
    });

    // Obtener propiedades comunes
    const elementData = {
        type: type.replace("editor-", ""),
        left: element.offsetLeft,
        top: element.offsetTop,
        width: element.style.width,
        height: element.style.height,
        fontFamily: styles.fontFamily,
        fontSize: styles.fontSize,
        fontWeight: styles.fontWeight,
        fontStyle: styles.fontStyle,
        textDecoration: styles.textDecoration,
        textAlign: styles.textAlign,
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        borderColor: styles.borderColor,
        borderWidth: styles.borderWidth,
        borderStyle: styles.borderStyle,
        borderRadius: styles.borderRadius
    };

    // Obtener propiedades específicas según el tipo
    switch (elementData.type) {

        case "title":
        case "notes":
            elementData.content = element.querySelector(".editable-text").textContent;
            break;

        case "number":
            elementData.content = element.textContent;
            break;

        case "date":
            elementData.dateValue = element.dataset.dateValue;
            elementData.dateFormat = element.dataset.dateFormat;
            break;

        case "logo":
            elementData.image = getLogoData(element);
            break;

        case "divider":
            elementData.rotation = Number(element.dataset.rotation || 0);
            break;

        case "issuer":
        case "client":
            elementData.content = getBillingData(element);
            break;

        case "concepts":
        case "tax":
        case "summary":
            elementData.table = getTableData(element);
            break;
    }

    // Devolver datos del elemento
    return elementData;
}

// Obtener imagen del logotipo
function getLogoData(element) {

    // Obtener imagen
    const image = element.querySelector("img");

    // Comprobar si existe una imagen
    if (image === null) {
        return null;
    }

    // Devolver imagen
    return image.src;
}

// Obtener datos de facturación
function getBillingData(element) {

    // Crear array de datos
    const data = [];

    // Obtener líneas de facturación
    const lines = element.querySelectorAll("div");

    // Recorrer líneas
    lines.forEach(function (line) {
        data.push(line.textContent);
    });

    // Devolver datos
    return data;
}

// Obtener datos de la tabla
function getTableData(element) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener estilos
    const styles = window.getComputedStyle(table);

    // Crear objeto de la tabla
    const tableData = {
        borders: element.dataset.tableBorders,
        borderColor: styles.getPropertyValue("--table-border-color").trim(),
        borderWidth: styles.getPropertyValue("--table-border-width").trim(),
        borderStyle: styles.getPropertyValue("--table-border-style").trim(),
        columns: [],
        rows: []
    };

    // Obtener columnas
    const columns = table.querySelectorAll("col");

    // Guardar ancho de las columnas
    columns.forEach(function (column) {
        tableData.columns.push(column.style.width);
    });

    // Recorrer filas
    Array.from(table.rows).forEach(function (row) {

        // Obtener datos de la fila
        const rowData = {
            height: row.style.height,
            cells: []
        };

        // Recorrer celdas
        Array.from(row.cells).forEach(function (cell) {

            // Guardar datos de la celda
            rowData.cells.push(getCellData(cell));
        });

        // Guardar fila
        tableData.rows.push(rowData);
    });

    // Devolver datos de la tabla
    return tableData;
}

// Obtener datos de una celda
function getCellData(cell) {

    // Obtener estilos de la celda
    const styles = window.getComputedStyle(cell);

    // Crear objeto de la celda
    const cellData = {
        type: cell.tagName.toLowerCase(),
        content: cell.textContent,

        // Propiedades de texto
        fontFamily: styles.fontFamily,
        fontSize: styles.fontSize,
        fontWeight: styles.fontWeight,
        fontStyle: styles.fontStyle,
        textDecoration: styles.textDecoration,
        textAlign: styles.textAlign,

        // Colores
        color: styles.color,
        backgroundColor: styles.backgroundColor,

        // Bordes visibles
        borderTop: styles.borderTop,
        borderRight: styles.borderRight,
        borderBottom: styles.borderBottom,
        borderLeft: styles.borderLeft,

        // Espaciado de la celda
        paddingTop: styles.paddingTop,
        paddingRight: styles.paddingRight,
        paddingBottom: styles.paddingBottom,
        paddingLeft: styles.paddingLeft,

        // Bordes almacenados
        savedBorderTop: cell.dataset.savedBorderTop || null,
        savedBorderRight: cell.dataset.savedBorderRight || null,
        savedBorderBottom: cell.dataset.savedBorderBottom || null,
        savedBorderLeft: cell.dataset.savedBorderLeft || null
    };

    // Devolver datos de la celda
    return cellData;
}

// Restaurar plantilla
function restoreTemplate(layout) {

    // Contenedor de hoja
    const invoicePages = document.querySelector(".invoice-pages");

    // Deseleccionar elementos
    deselectElement();

    // Eliminar hojas actuales
    invoicePages.innerHTML = "";

    // Recorrer hojas guardadas
    layout.sheets.forEach(function(sheetData){

        // Crear hoja
        const sheet = document.createElement("div");
        sheet.classList.add("invoice-sheet");

        // Restaurar color de fondo
        sheet.style.backgroundColor = sheetData.backgroundColor;

        // Añadir hoja al contenedor
        invoicePages.appendChild(sheet);

        // Recorrer elementos guardados
        sheetData.elements.forEach(function(elementData){
            
        });


    });

    // Obtener primera hoja
    const firstSheet = invoicePages.firstElementChild;

    // Seleccionar primera hoja
    if(firstSheet !== null) {
        selectSheet(firstSheet);
    }
}

// Restaurar elementos
function restoreElement(sheet, elementData) {

    

}

