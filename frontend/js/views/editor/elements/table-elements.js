//Función para añadir la tabla de conceptos a la hoja
function addConcepts() {

    addElement("btn-concepts", "editor-concepts", "", function (element) {

        // Cabeceras de tabla
        const headers = [
            i18next.t("editor.articleShort"),
            i18next.t("editor.descriptionShort"),
            i18next.t("editor.quantityShort"),
            i18next.t("common.unitPrice"),
            i18next.t("editor.discountShort"),
            i18next.t("common.tax"),
            i18next.t("common.total")
        ];

        // Campos de la tabla
        const fields = [
            "product",
            "description",
            "quantity",
            "price",
            "discount",
            "tax",
            "amount"
        ];

        // Datos de ejemplo
        const conceptsData = [
            {
                product: "GameBoy",
                description: "Nuevo",
                quantity: "1",
                price: "100.00€",
                discount: "0%",
                tax: "21%",
                amount: "100.00€"
            }
        ];

        // Mostrar tabla
        renderTable(element, "concepts-table", headers, conceptsData, fields);

    });

}

//Función para añadir la tabla de IVA a la hoja
function addTax() {

    addElement("btn-tax", "editor-tax", "", function (element) {

        // Cabeceras de la tabla
        const headers = [
            i18next.t("common.tax"),
            i18next.t("common.taxableBase"),
            i18next.t("editor.taxAmount")
        ];

        // Campos de la tabla
        const fields = ["taxRate", "base", "amount"];

        // Datos de ejemplo
        const taxData = [
            {
                taxRate: "21%",
                base: "90.00€",
                amount: "18.90€"
            }
        ];

        // Mostrar tabla
        renderTable(element, "tax-table", headers, taxData, fields);
    });
}

//Función para añadir la tabla de totales a la hoja
function addSummary() {

    addElement("btn-summary", "editor-summary", "", function (element) {

        // Cabeceras de la tabla
        const headers = [];

        // Campos de la tabla
        const fields = ["label", "amount"];

        // Array de filas
        const summaryData = [
            {
                label: i18next.t("common.subtotal"),
                amount: "100.00€"
            }, {
                label: i18next.t("common.discount") + " (10%)",
                amount: "-10.00€"
            }, {
                label: i18next.t("common.taxableBase"),
                amount: "90.00€"
            }, {
                label: i18next.t("common.tax"),
                amount: "18.90 €"
            }, {
                label: i18next.t("common.total"),
                amount: "108.90€"
            }
        ];

        // Mostrar tabla
        renderTable(element, "summary-table", headers, summaryData, fields);



    });

}

// Función para mostrar una tabla
function renderTable(element, tableClass, headers, data, fields) {

    // Crear tabla
    const table = document.createElement("table");
    table.classList.add(tableClass);

    // Añadir tabla al elemento
    element.appendChild(table);

    // Crear cabeceras si existen
    if (headers.length > 0) {
        createTableHeaders(table, headers);
    }

    // Crear filas de la tabla
    createTableRows(table, data, fields);

    // Inicializar tabla
    initTable(element);
}

// Función para crear las cabeceras de una tabla
function createTableHeaders(table, headers) {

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
}

// Función para crear las filas de una tabla
function createTableRows(table, data, fields) {

    // Recorrer los datos
    data.forEach(function (item) {

        // Crear fila
        const row = document.createElement("tr");

        // Recorrer los campos
        fields.forEach(function (field) {

            // Crear celda
            const cell = document.createElement("td");

            // Asignar contenido
            cell.textContent = item[field] ?? "";

            // Añadir celda a la fila
            row.appendChild(cell);
        });

        // Añadir fila a la tabla
        table.appendChild(row);
    });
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