function addConcepts() {

    //Función para añadir el logo a la hoja
    addElement("btn-concepts", "editor-concepts", "", createConcepts);

}

function createConcepts(element) {

    //Crear elemento tabla de conceptos
    const table = document.createElement("table");
    table.classList.add("concepts-table");

    // Añadir tabla a elemento
    element.appendChild(table);

    // Cabeceras de tabla
    const headers = ["Art.", "Desc.", "Cant.", "€/Ud", "Dto.", "IVA", "Total"];

    // Datos de ejemplo
    const conceptsData = [
        {
            product: "GameBoy",
            description: "Nuevo",
            quantity: "1",
            price: "299.95€",
            discount: "0%",
            tax: "21%",
            amount: "299.95€"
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

        // Añadir celda a fila
        headerRow.appendChild(cell);
    });

    // Añadir fila a tabla
    table.appendChild(headerRow);

    // Recorrer celdas
    conceptsData.forEach(function (item) {

        // Crear fila
        const row = document.createElement("tr");

        // Crear celdas
        const productCell = document.createElement("td");
        const descriptionCell = document.createElement("td");
        const quantityCell = document.createElement("td");
        const priceCell = document.createElement("td");
        const discountCell = document.createElement("td");
        const taxCell = document.createElement("td");
        const amountCell = document.createElement("td");

        // Asignar valores a las celdas
        productCell.textContent = item.product;
        descriptionCell.textContent = item.description;
        quantityCell.textContent = item.quantity;
        priceCell.textContent = item.price;
        discountCell.textContent = item.discount;
        taxCell.textContent = item.tax;
        amountCell.textContent = item.amount;

        // Añadir celdas a filas
        row.appendChild(productCell);
        row.appendChild(descriptionCell);
        row.appendChild(quantityCell);
        row.appendChild(priceCell);
        row.appendChild(discountCell);
        row.appendChild(taxCell);
        row.appendChild(amountCell);

        // Añadir fila a tabla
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
function conceptsProperties(element, editorBar) {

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