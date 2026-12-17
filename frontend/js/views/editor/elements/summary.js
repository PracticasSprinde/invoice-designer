function addSummary() {

    //Función para añadir los totales a la hoja
    addElement("btn-summary", "editor-summary", "", createSummary);

}

// Crear tabla resumen
function createSummary(element) {

    // crear tabla
    const table = document.createElement("table");
    table.classList.add("summary-table");

    // Añadir tabla a elemento
    element.appendChild(table);

    // Array de filas
    const summaryData = [
        {
            label: "Subtotal",
            amount: "100.00€"
        }, {
            label: "Descuento (10%)",
            amount: "-10.00€"
        }, {
            label: "Base imponible",
            amount: "90.00€"
        }, {
            label: "IVA",
            amount: "18.90 €"
        }, {
            label: "Total",
            amount: "108.90€"
        }
    ];

    // Recorrer array para crear las filas
    summaryData.forEach(function (item) {

        // Crear fila
        const row = document.createElement("tr");

        // Crear label
        const labelCell = document.createElement("td");

        // Crear valor label
        const amountCell = document.createElement("td");

        // Asignar contenido celdas
        labelCell.textContent = item.label;
        amountCell.textContent = item.amount;

        // añadir elementos
        row.appendChild(labelCell);
        row.appendChild(amountCell);
        table.appendChild(row);
    });

    // Establecer distribución inicial de bordes
    element.dataset.tableBorders = "horizontal";

    // Aplicar bordes iniciales
    applyTableBorders(element, element.dataset.tableBorders);

    // Selector de celdas
    selectTableCells(element);

    // Cambiar tamaño tabla
    resizeTable(element);

    // Ajustar columnas
    resizeTableColumns(element);

    // Permitir ajustar las filas
    detectRowResize(element);

}

// Opciones de la barra de propiedades
function summaryProperties(element, editorBar) {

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