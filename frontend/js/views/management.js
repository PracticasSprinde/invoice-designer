// Función para completar las filas vacías de la tabla
function fillEmptyRows() {

    // Obtener contenedor y tabla
    const container = document.querySelector(".management-table");

    if (!container) return;

    const table = container.querySelector("table");
    const tbody = table.querySelector("tbody");
    const thead = table.querySelector("thead");

    // Eliminar las filas vacías anteriores
    tbody.querySelectorAll(".empty-row").forEach(function (row) {
        row.remove();
    });

    // Obtener número de columnas
    const columns = thead.rows[0].cells.length;

    // Altura de las filas
    const rowHeight = 44;

    // Calcular espacio disponible
    const availableHeight = container.clientHeight - table.offsetHeight - 1;

    // Calcular número de filas vacías
    const emptyRows = Math.max(0, Math.floor(availableHeight / rowHeight));
    const remainingHeight = Math.max(0, availableHeight - emptyRows * rowHeight);

    // Crear filas vacías
    for (let i = 0; i < emptyRows; i++) {

        const row = document.createElement("tr");
        row.classList.add("empty-row");
        row.setAttribute("aria-hidden", "true");

        // Crear celdas vacías
        for (let j = 0; j < columns; j++) {
            const cell = document.createElement("td");
            row.appendChild(cell);
        }

        tbody.appendChild(row);
    }

    // Repartir el espacio restante entre las filas vacías
    if (emptyRows > 0) {

        const extraHeight = remainingHeight / emptyRows;

        tbody.querySelectorAll(".empty-row td").forEach(function (cell) {
            cell.style.height = (rowHeight + extraHeight) + "px";
        });
    }
}

// Actualizar filas vacías al redimensionar la ventana
window.addEventListener("resize", function () {
    fillEmptyRows();
});

// Función para inicializar el buscador de la tabla
function initSearch() {

    // Obtener buscador y tabla
    const searchInput = document.querySelector(".search-input");
    const table = document.querySelector(".management-table");

    if (!searchInput || !table) return;

    // Evento al escribir en el buscador
    searchInput.addEventListener("input", function () {

        // Obtener texto de búsqueda
        const searchText = searchInput.value.toLowerCase().trim();

        // Obtener filas de la tabla, excepto las vacías
        const rows = table.querySelectorAll("tbody tr:not(.empty-row)");

        // Recorrer las filas
        rows.forEach(function (row) {

            // Obtener texto de la fila
            const rowText = row.textContent.toLowerCase();

            // Mostrar u ocultar la fila
            if (rowText.includes(searchText)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });

        // Actualizar filas vacías
        fillEmptyRows();
    });
}