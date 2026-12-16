// Función para seleccionar celdas de una tabla
function selectTableCells(element) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener celdas de la tabla
    const cells = table.querySelectorAll("td, th");

    // Variables de selección
    let isSelecting = false;
    let startCell = null;

    // Recorrer todas las celdas
    cells.forEach(function (cell) {

        // Iniciar selección
        cell.addEventListener("mousedown", function (e) {

            // Comprobar que se utiliza el botón izquierdo
            if (e.button !== 0) {
                return;
            }

            // Evitar mover la tabla completa
            e.stopPropagation();

            // Evitar seleccionar el texto
            e.preventDefault();

            isSelecting = true;

            // Guardar celda inicial
            startCell = cell;

            // Eliminar selección anterior
            cells.forEach(function (item) {
                item.classList.remove("cell-selected");
            });

        });

        // Seleccionar una única celda mediante doble clic
        cell.addEventListener("dblclick", function (e) {

            // Evitar la propagación del evento
            e.stopPropagation();

            // Evitar seleccionar el texto
            e.preventDefault();

            // Eliminar selección anterior
            cells.forEach(function (item) {
                item.classList.remove("cell-selected");
            });

            // Seleccionar únicamente la celda
            cell.classList.add("cell-selected");

            // Actualizar barra de propiedades
            showProperties(element);
        });

        // Detectar movimiento entre celdas
        cell.addEventListener("mouseover", function () {

            // Evitar iniciar la selección sin cambiar de celda
            if (!isSelecting || cell === startCell) {
                return;
            }

            // Obtener posición de la celda inicial
            const startRow = startCell.parentElement.rowIndex;
            const startColumn = startCell.cellIndex;

            // Obtener posición de la celda actual
            const currentRow = cell.parentElement.rowIndex;
            const currentColumn = cell.cellIndex;

            // Calcular límites de la selección
            const minRow = Math.min(startRow, currentRow);
            const maxRow = Math.max(startRow, currentRow);
            const minColumn = Math.min(startColumn, currentColumn);
            const maxColumn = Math.max(startColumn, currentColumn);

            // Recorrer todas las celdas
            cells.forEach(function (item) {

                // Obtener posición de cada celda
                const row = item.parentElement.rowIndex;
                const column = item.cellIndex;

                // Comprobar si pertenece al rango seleccionado
                if (
                    row >= minRow &&
                    row <= maxRow &&
                    column >= minColumn &&
                    column <= maxColumn
                ) {
                    item.classList.add("cell-selected");
                } else {
                    item.classList.remove("cell-selected");
                }
            });
        });
    });

    // Finalizar selección al soltar el ratón
    document.addEventListener("mouseup", function () {

        // Comprobar si estamos seleccionando
        if (!isSelecting) {
            return;
        }

        // Finalizar selección
        isSelecting = false;
        startCell = null;

        // Actualizar barra de propiedades
        showProperties(element);

    });
}

// Función para obtener las celdas contiguas
function getAdjacentCells(cell) {

    // Obtener fila de la celda
    const row = cell.parentElement;

    // Obtener tabla
    const table = cell.closest("table");

    // Obtener posición de la celda
    const rowIndex = row.rowIndex;
    const columnIndex = cell.cellIndex;

    // Obtener las celdas contiguas
    const adjacentCells = {
        top: table.rows[rowIndex - 1]?.cells[columnIndex],
        bottom: table.rows[rowIndex + 1]?.cells[columnIndex],
        left: row.cells[columnIndex - 1],
        right: row.cells[columnIndex + 1]
    };

    // Devolver las celdas contiguas
    return adjacentCells;

}
