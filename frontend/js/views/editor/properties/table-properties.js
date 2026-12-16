// Función para aplicar bordes a la tabla
function tableBordersProperty(element, editorBar) {

    // Obtiene valor del elemento seleccionado
    const currentBorders = element.dataset.tableBorders || "outer";

    // Crear grupo de botones
    const bordersGroup = document.createElement("div");

    // Añadir clase
    bordersGroup.classList.add("table-borders-group");

    // Crear botones
    const bordersButton = document.createElement("button");
    bordersButton.type = "button";
    bordersButton.classList.add("table-borders-button");
    bordersButton.innerHTML = createBorderIcon(currentBorders);
    bordersButton.title = "Bordes de tabla";

    // Crear panel
    const bordersPanel = document.createElement("div");
    bordersPanel.classList.add("table-borders-panel");

    // Array de opciones
    const borders = [
        {
            value: "all",
            title: "Todos los bordes"
        }, {
            value: "outer",
            title: "Bordes exteriores"
        }, {
            value: "inner",
            title: "Bordes interiores"
        }, {
            value: "horizontal",
            title: "Bordes horizontales"
        }, {
            value: "vertical",
            title: "Bordes verticales"
        }, {
            value: "none",
            title: "Sin borde"
        }
    ];

    // Crear botones para cada borde
    borders.forEach(function (item) {

        // Crear botón
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("table-borders-option");
        button.title = item.title;
        button.innerHTML = createBorderIcon(item.value);

        // Aplicar botón activo si el valor y el boton actual son iguales
        if (item.value === currentBorders) {
            button.classList.add("active");
        }

        // Evento del botón
        button.addEventListener("click", function () {

            // Actualizar icono
            bordersButton.innerHTML = createBorderIcon(item.value);

            // Aplicar borde a tabla
            applyTableBorders(element, item.value);

            // Cerrar panel al seleccionar opcion
            bordersPanel.classList.remove("show");

            // obtener todos los botones
            const options = bordersPanel.querySelectorAll(".table-borders-option");

            // Eliminar estado activo de los botones
            options.forEach(function (option) {
                option.classList.remove("active");

            });

            // Aplicar estado activo al boton pulsado
            button.classList.add("active");

            // Guardao de distribución de cada tabla
            element.dataset.tableBorders = item.value;

        });

        // Añadir botones al panel
        bordersPanel.appendChild(button);

    });

    // Añadir botones a grupo y grupo a barra de propiedades
    bordersGroup.appendChild(bordersButton);
    bordersGroup.appendChild(bordersPanel);
    editorBar.appendChild(bordersGroup);

    // Abrir y cerrar panel
    bordersButton.addEventListener("click", function () {
        togglePropertyPanel(bordersPanel, editorBar);
    });


}

// función para crear los iconos de tipo de borde
function createBorderIcon(value) {

    // Líneas activas según la distribución
    const borderLines = {
        all: ["top", "bottom", "left", "right", "horizontal", "vertical"],
        outer: ["top", "bottom", "left", "right"],
        inner: ["horizontal", "vertical"],
        horizontal: ["top", "bottom", "horizontal"],
        vertical: ["left", "right", "vertical"],
        none: []
    };

    // Coordenadas de las líneas del icono
    const lines = {
        top: { x1: 2, y1: 2, x2: 22, y2: 2 },
        bottom: { x1: 2, y1: 22, x2: 22, y2: 22 },
        left: { x1: 2, y1: 2, x2: 2, y2: 22 },
        right: { x1: 22, y1: 2, x2: 22, y2: 22 },
        horizontal: { x1: 2, y1: 12, x2: 22, y2: 12 },
        vertical: { x1: 12, y1: 2, x2: 12, y2: 22 },
    };

    // Obtener array correspondiente
    const activeLines = borderLines[value];

    // Contiene inici de SVG
    let svg = `<svg viewBox="0 0 24 24" fill="none">`;

    // Recorrer objeto lines
    Object.keys(lines).forEach(function (name) {

        // Obtener coordenadas
        const line = lines[name];

        //Comprobar name dentro de array activeline
        const isActive = activeLines.includes(name);

        // Grosor linea activa
        let strokeWidth;

        if (isActive) {
            strokeWidth = 2;
        } else {
            strokeWidth = 0.8;
        }

        // Opacidad linea inctiva
        let strokeOpacity;

        if (isActive) {
            strokeOpacity = 1;
        } else {
            strokeOpacity = 0.3;
        }

        // Linea discontinua
        let strokeDasharray;

        if (isActive) {
            strokeDasharray = "none";
        } else {
            strokeDasharray = "2 2";
        }

        // Añadir línea al SVG
        svg += `<line x1="${line.x1}" 
            y1="${line.y1}" 
            x2="${line.x2}" 
            y2="${line.y2}" 
            stroke="currentColor" 
            stroke-width="${strokeWidth}" 
            stroke-opacity="${strokeOpacity}" 
            stroke-dasharray="${strokeDasharray}"
        />`;
    });

    // Cerrar etiqueta SVG
    svg += "</svg>";

    // Devolver el icono generado
    return svg;



}

// Función para aplicar los bordes
function applyTableBorders(element, value) {

    // Obtener las celdas a las que aplicar los bordes
    const targets = getPropertyTargets(element);

    // Obtener los índices de las filas
    const rowIndexes = Array.from(targets).map(function (cell) {
        return cell.parentElement.rowIndex;
    });

    // Obtener los índices de las columnas
    const columnIndexes = Array.from(targets).map(function (cell) {
        return cell.cellIndex;
    });

    // Obtener los límites de la selección
    const minRow = Math.min(...rowIndexes);
    const maxRow = Math.max(...rowIndexes);
    const minColumn = Math.min(...columnIndexes);
    const maxColumn = Math.max(...columnIndexes);

    // Estilo de los bordes definido en CSS
    const border = "var(--table-border-width) var(--table-border-style) var(--table-border-color)";

    // Borde invisible para mantener las dimensiones
    const hiddenBorder = "var(--table-border-width) solid transparent";

    // Recorrer las celdas correspondientes
    targets.forEach(function (cell) {

        // Obtener posición de la celda
        const rowIndex = cell.parentElement.rowIndex;
        const cellIndex = cell.cellIndex;

        // Obtener posiciones respecto a la selección
        const isFirstRow = rowIndex === minRow;
        const isLastRow = rowIndex === maxRow;
        const isFirstCell = cellIndex === minColumn;
        const isLastCell = cellIndex === maxColumn;

        // Configuración de cada distribución
        const distributions = {
            all: {
                top: true,
                bottom: true,
                left: true,
                right: true
            },
            outer: {
                top: isFirstRow,
                bottom: isLastRow,
                left: isFirstCell,
                right: isLastCell
            },
            inner: {
                top: !isFirstRow,
                bottom: !isLastRow,
                left: !isFirstCell,
                right: !isLastCell
            },
            horizontal: {
                top: true,
                bottom: true,
                left: false,
                right: false
            },
            vertical: {
                top: false,
                bottom: false,
                left: true,
                right: true
            },
            none: {
                top: false,
                bottom: false,
                left: false,
                right: false
            }
        };

        // Obtener distribución seleccionada
        const distribution = distributions[value];

        // Aplicar bordes correspondientes
        cell.style.borderTop = distribution.top ? border : hiddenBorder;
        cell.style.borderBottom = distribution.bottom ? border : hiddenBorder;
        cell.style.borderLeft = distribution.left ? border : hiddenBorder;
        cell.style.borderRight = distribution.right ? border : hiddenBorder;

        // Obtener las celdas contiguas
        const adjacentCells = getAdjacentCells(cell);

        // Actualizar borde de la celda superior
        if (adjacentCells.top) {
            adjacentCells.top.style.borderBottom = cell.style.borderTop;
        }

        // Actualizar borde de la celda inferior
        if (adjacentCells.bottom) {
            adjacentCells.bottom.style.borderTop = cell.style.borderBottom;
        }

        // Actualizar borde de la celda izquierda
        if (adjacentCells.left) {
            adjacentCells.left.style.borderRight = cell.style.borderLeft;
        }

        // Actualizar borde de la celda derecha
        if (adjacentCells.right) {
            adjacentCells.right.style.borderLeft = cell.style.borderRight;
        }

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

// Función para aplicar el color a los bordes de las celdas
function applyTableBorderColor(element, color) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener celdas seleccionadas
    const selectedCells = table.querySelectorAll(".cell-selected");

    // Actualizar el color general si no hay celdas seleccionadas
    if (selectedCells.length === 0) {
        table.style.setProperty("--table-border-color", color);
    }

    // Obtener las celdas correspondientes
    const targets = getPropertyTargets(element);

    // Recorrer las celdas correspondientes
    targets.forEach(function (cell) {

        // Obtener las celdas contiguas
        const adjacentCells = getAdjacentCells(cell);

        // Actualizar los cuatro bordes
        updateBorderColor(cell, adjacentCells.top, "Top", "Bottom", color);
        updateBorderColor(cell, adjacentCells.bottom, "Bottom", "Top", color);
        updateBorderColor(cell, adjacentCells.left, "Left", "Right", color);
        updateBorderColor(cell, adjacentCells.right, "Right", "Left", color);

    });
}

// Función para cambiar el color de un borde
function updateBorderColor(cell, adjacentCell, side, oppositeSide, color) {

    // Obtener los estilos actuales
    const styles = window.getComputedStyle(cell);

    // Comprobar si el borde está oculto
    if (
        styles["border" + side + "Color"] === "rgba(0, 0, 0, 0)" ||
        styles["border" + side + "Style"] === "none"
    ) {
        return;
    }

    // Cambiar el color del borde
    cell.style["border" + side + "Color"] = color;

    // Actualizar el borde compartido
    if (adjacentCell) {
        adjacentCell.style["border" + oppositeSide + "Color"] = color;
    }
}

// Función para obtener el color actual del borde de una celda
function getTableBorderColor(cell) {

    // Obtener los estilos actuales
    const styles = window.getComputedStyle(cell);

    // Obtener los colores de los cuatro bordes
    const colors = [
        styles.borderTopColor,
        styles.borderBottomColor,
        styles.borderLeftColor,
        styles.borderRightColor
    ];

    // Buscar el primer color no transparente
    const color = colors.find(function (color) {
        return color !== "rgba(0, 0, 0, 0)" && color !== "transparent";
    });

    // Devolver el color encontrado o transparente
    return color || "transparent";
}