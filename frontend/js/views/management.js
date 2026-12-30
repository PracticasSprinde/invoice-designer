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

    // Calcular espacio disponible
    const availableHeight = container.clientHeight - table.offsetHeight;

    // Calcular número de filas vacías
    const emptyRows = Math.max(0, Math.floor(availableHeight / 47));
    const remainingHeight = Math.max(0, availableHeight - emptyRows * 47);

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

    // Ajustar la última fila al espacio restante
    if (emptyRows > 0) {

        const lastRow = tbody.lastElementChild;

        lastRow.querySelectorAll("td").forEach(function (cell) {
            cell.style.height = (47 + remainingHeight) + "px";
        });
    }
}

// Actualizar filas vacías al redimensionar la ventana
window.addEventListener("resize", function () {
    fillEmptyRows();
});