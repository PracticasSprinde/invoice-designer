function addTax() {

    //Función para añadir la tabla de IVA a la hoja
    addElement("btn-tax", "editor-tax", "", createTax);

}

// Crear tabla IVA
function createTax(element) {

    // Crear elemento tabla de IVA
    const table = document.createElement("table");
    table.classList.add("tax-table");

    // Añadir tabla a elemento
    element.appendChild(table);

    // Cabeceras de la tabla
    const headers = ["IVA", "Base imponible", "Cuota"];

    // Datos de ejemplo
    const taxData = [
        {
            taxRate: "21%",
            base: "90.00€",
            amount: "18.90€"
        }
    ];

    // Crear fila de cabeceras
    const headerRow = document.createElement("tr");

    // Recorrer cabeceras
    headers.forEach(function (header) {

        // Crear celda de cabecera
        const cell = document.createElement("th");

        // Asignar texto
        cell.textContent = header;

        // Añadir celda a la fila
        headerRow.appendChild(cell);
    });

    // Añadir fila a la tabla
    table.appendChild(headerRow);


    // Recorrer celdas
    taxData.forEach(function (item) {

        // Crear fila
        const row = document.createElement("tr");

        // Crear celdas
        const taxRateCell = document.createElement("td");
        const baseCell = document.createElement("td");
        const amountCell = document.createElement("td");

        // Asignar valores a las celdas
        taxRateCell.textContent = item.taxRate;
        baseCell.textContent = item.base;
        amountCell.textContent = item.amount;

        // Añadir celdas a la fila
        row.appendChild(taxRateCell);
        row.appendChild(baseCell);
        row.appendChild(amountCell);

        // Añadir fila a la tabla
        table.appendChild(row);
    });

    // Distribución inicial
    element.dataset.tableBorders = "horizontal";

    // Aplicar bordes iniciales
    applyTableBorders(element, element.dataset.tableBorders);

    // Selector de celdas
    selectTableCells(element);

    // Cambiar tamaño tabla
    resizeTable(element);

    // Ajustar columnas
    resizeTableColumns(element);

    // Ajustar filas
    detectRowResize(element);
}

// Opciones de la barra de propiedades
function taxProperties(element, editorBar) {

    // Propiedades del texto
    fontFamilyProperty(element, editorBar);
    fontSizeProperty(element, editorBar);

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de fuente
    fontBoldProperty(element, editorBar);
    fontItalicProperty(element, editorBar);
    fontUnderlineProperty(element, editorBar);
    textAlignProperty(element, editorBar);

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de colors
    colorProperty(element, editorBar, "color");
    colorProperty(element, editorBar, "backgroundColor");
    colorProperty(element, editorBar, "--table-border-color");

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de borde
    tableBordersProperty(element, editorBar);
    borderWidthProperty(element, editorBar, "--table-border-width");
    borderStyleProperty(element, editorBar, "--table-border-style");

}