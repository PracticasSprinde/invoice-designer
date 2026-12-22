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
function restoreTemplate(layout, keepPosition = false) {

    // Contenedor de hoja
    const invoicePages = document.querySelector(".invoice-pages");

    // Contenedor del desplazamiento
    const scrollContainer = document.querySelector(".editor-scroll");

    // Obtener hojas actuales
    const currentSheets = Array.from(invoicePages.children);

    // Obtener índice de la hoja activa
    const activeIndex = currentSheets.findIndex(function (sheet) {
        return sheet.classList.contains("active-sheet");
    });

    // Guardar posición del desplazamiento
    const scrollPosition = scrollContainer.scrollTop;

    // Deseleccionar elementos
    deselectElement();

    // Eliminar hojas actuales
    invoicePages.innerHTML = "";

    // Recorrer hojas guardadas
    layout.sheets.forEach(function (sheetData) {

        // Crear hoja
        const sheet = document.createElement("div");
        sheet.classList.add("invoice-sheet");

        // Mantener estado de la cuadrícula
        const btnGrid = document.querySelector(".btn-grid");

        if (btnGrid.classList.contains("active")) {
            sheet.classList.add("show-grid");
        }

        // Restaurar color de fondo
        sheet.style.backgroundColor = sheetData.backgroundColor;

        // Añadir hoja al contenedor
        invoicePages.appendChild(sheet);

        // Recorrer elementos guardados
        sheetData.elements.forEach(function (elementData) {

            // Restaurar elemento en la hoja
            restoreElement(sheet, elementData);
        });
    });

    // Obtener hojas restauradas
    const restoredSheets = invoicePages.children;

    // Comprobar que existen hojas
    if (restoredSheets.length === 0) {
        return;
    }

    // Mantener posición si se restaura desde el historial
    if (keepPosition === true) {

        // Limitar índice a las hojas disponibles
        const newIndex = Math.max(
            0,
            Math.min(activeIndex, restoredSheets.length - 1)
        );

        // Seleccionar hoja correspondiente
        selectSheet(restoredSheets[newIndex]);

        // Recuperar desplazamiento anterior
        scrollContainer.scrollTop = scrollPosition;

    } else {

        // Seleccionar primera hoja
        selectSheet(restoredSheets[0]);

        // Restablecer desplazamiento
        scrollContainer.scrollTop = 0;
    }
}

// Restaurar elementos
function restoreElement(sheet, elementData) {

    // obtener la clase del elemento
    const elementClass = "editor-" + elementData.type;

    // Crear elemento
    const element = createElement(sheet, elementClass, "");

    // Recuperar posicion y dimensiones
    element.style.left = elementData.left + "px";
    element.style.top = elementData.top + "px";
    element.style.width = elementData.width;
    element.style.height = elementData.height;

    // Restaurar propiedades de texto
    element.style.fontFamily = elementData.fontFamily;
    element.style.fontSize = elementData.fontSize;
    element.style.fontWeight = elementData.fontWeight;
    element.style.fontStyle = elementData.fontStyle;
    element.style.textDecoration = elementData.textDecoration;
    element.style.textAlign = elementData.textAlign;

    // Restaurar propiedades de color
    element.style.color = elementData.color;
    element.style.backgroundColor = elementData.backgroundColor;

    // Restaurar propiedades de borde
    element.style.borderColor = elementData.borderColor;
    element.style.borderWidth = elementData.borderWidth;
    element.style.borderStyle = elementData.borderStyle;
    element.style.borderRadius = elementData.borderRadius;

    // Restaurar propiedades específicas según el tipo
    switch (elementData.type) {

        case "title":
        case "notes":
            renderText(element, elementData.content);
            break;

        case "number":
            element.textContent = elementData.content;
            break;

        case "date":
            element.dataset.dateFormat = elementData.dateFormat;
            const date = new Date(elementData.dateValue);
            renderDate(element, date);
            break;

        case "logo":
            initLogo(element);
            if (elementData.image !== null) {
                renderLogo(element, elementData.image, false);
            }
            break;

        case "divider":
            element.dataset.rotation = elementData.rotation;
            element.style.transform = "rotate(" + elementData.rotation + "deg)";
            resizeDivider(element);
            rotateDivider(element);
            updateDividerCursor(element);
            clipDivider(element);
            break;

        case "issuer":
        case "client":
            restoreBillingData(element, elementData.content);
            break;

        case "concepts":
        case "tax":
        case "summary":
            restoreTable(element, elementData);
            break;
    }
}

// Restaurar datos de facturación
function restoreBillingData(element, content) {

    // Recorrer los textos guardados
    content.forEach(function (value) {

        // Crear línea de texto
        const line = document.createElement("div");

        // Recuperar contenido de la línea
        line.textContent = value;

        // Añadir línea al elemento
        element.appendChild(line);
    });
}

// Restaurar tabla
function restoreTable(element, elementData) {

    // Obtener datos guardados de la tabla
    const tableData = elementData.table;

    // Crear tabla
    const table = document.createElement("table");

    // Asignar clase según el tipo de tabla
    table.classList.add(elementData.type + "-table");

    // Añadir tabla al elemento
    element.appendChild(table);

    // Crear grupo de columnas
    const colgroup = document.createElement("colgroup");

    // Recorrer anchos guardados
    tableData.columns.forEach(function (width) {

        // Crear columna
        const column = document.createElement("col");

        // Restaurar ancho de columna
        column.style.width = width;

        // Añadir columna al grupo
        colgroup.appendChild(column);
    });

    // Añadir grupo de columnas a la tabla
    table.appendChild(colgroup);

    // Mantener distribución de columnas
    table.style.tableLayout = "fixed";

    // Recorrer filas guardadas
    tableData.rows.forEach(function (rowData) {

        // Crear fila
        const row = document.createElement("tr");

        // Restaurar altura de la fila
        row.style.height = rowData.height;

        // Recorrer celdas guardadas
        rowData.cells.forEach(function (cellData) {

            // Crear celda según su tipo (th o td)
            const cell = document.createElement(cellData.type);

            // Restaurar contenido
            cell.textContent = cellData.content;

            // Restaurar propiedades de la celda
            restoreCellData(cell, cellData);

            // Añadir celda a la fila
            row.appendChild(cell);
        });

        // Añadir fila a la tabla
        table.appendChild(row);
    });

    // Restaurar distribución de bordes
    element.dataset.tableBorders = tableData.borders;

    // Restaurar propiedades generales de los bordes
    table.style.setProperty("--table-border-color", tableData.borderColor);
    table.style.setProperty("--table-border-width", tableData.borderWidth);
    table.style.setProperty("--table-border-style", tableData.borderStyle);

    // Recuperar selección de celdas
    selectTableCells(element);

    // Recuperar redimensionamiento de tabla
    resizeTable(element);

    // Recuperar redimensionamiento de columnas
    detectColumnResize(element);

    // Recuperar redimensionamiento de filas
    detectRowResize(element);
}

// Restaurar propiedades de una celda
function restoreCellData(cell, cellData) {

    // Restaurar propiedades de texto
    cell.style.fontWeight = cellData.fontWeight;
    cell.style.fontStyle = cellData.fontStyle;
    cell.style.textDecoration = cellData.textDecoration;
    cell.style.textAlign = cellData.textAlign;

    // Restaurar propiedades de color
    cell.style.color = cellData.color;
    cell.style.backgroundColor = cellData.backgroundColor;

    // Restaurar bordes
    cell.style.borderTop = cellData.borderTop;
    cell.style.borderRight = cellData.borderRight;
    cell.style.borderBottom = cellData.borderBottom;
    cell.style.borderLeft = cellData.borderLeft;

    // Restaurar espacios interiores
    cell.style.paddingTop = cellData.paddingTop;
    cell.style.paddingRight = cellData.paddingRight;
    cell.style.paddingBottom = cellData.paddingBottom;
    cell.style.paddingLeft = cellData.paddingLeft;

    // Restaurar información de bordes ocultos
    if (cellData.savedBorderTop !== null) {
        cell.dataset.savedBorderTop = cellData.savedBorderTop;
    }

    if (cellData.savedBorderRight !== null) {
        cell.dataset.savedBorderRight = cellData.savedBorderRight;
    }

    if (cellData.savedBorderBottom !== null) {
        cell.dataset.savedBorderBottom = cellData.savedBorderBottom;
    }

    if (cellData.savedBorderLeft !== null) {
        cell.dataset.savedBorderLeft = cellData.savedBorderLeft;
    }
}

