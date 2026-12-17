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

    // Inicializar tabla
    initTable(element);
}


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

    // Inicializar tabla
    initTable(element);
}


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

    // Inicializar tabla
    initTable(element);

}





// Función para inicializar las tablas
function initTable(element) {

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