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
            all: { top: true, bottom: true, left: true, right: true },
            outer: { top: isFirstRow, bottom: isLastRow, left: isFirstCell, right: isLastCell },
            inner: { top: !isFirstRow, bottom: !isLastRow, left: !isFirstCell, right: !isLastCell },
            horizontal: { top: true, bottom: true, left: false, right: false },
            vertical: { top: false, bottom: false, left: true, right: true },
            none: { top: false, bottom: false, left: false, right: false }
        };

        // Obtener distribución seleccionada
        const distribution = distributions[value];

        // Obtener las celdas contiguas
        const adjacentCells = getAdjacentCells(cell);

        // Aplicar distribución y sincronizar bordes compartidos
        setBorderVisibility(cell, adjacentCells.top, "Top", "Bottom", distribution.top);
        setBorderVisibility(cell, adjacentCells.bottom, "Bottom", "Top", distribution.bottom);
        setBorderVisibility(cell, adjacentCells.left, "Left", "Right", distribution.left);
        setBorderVisibility(cell, adjacentCells.right, "Right", "Left", distribution.right);
    });

}

// Función para mostrar u ocultar un borde
function setBorderVisibility(cell, adjacentCell, side, oppositeSide, visible) {

    // Obtener estilos actuales
    const styles = window.getComputedStyle(cell);

    // Obtener propiedades del borde
    let color = styles["border" + side + "Color"];
    let style = styles["border" + side + "Style"];
    let width = styles["border" + side + "Width"];

    // Identificador de las propiedades guardadas
    const key = "savedBorder" + side;

    // Comprobar si el borde está oculto
    const isHidden = color === "rgba(0, 0, 0, 0)" ||
        style === "none";

    // Recuperar propiedades del borde oculto
    if (isHidden) {

        if (cell.dataset[key]) {

            const savedBorder = JSON.parse(cell.dataset[key]);

            color = savedBorder.color;
            style = savedBorder.style;
            width = savedBorder.width;

        } else {

            // Obtener propiedades generales de la tabla
            color = styles.getPropertyValue("--table-border-color").trim();
            style = styles.getPropertyValue("--table-border-style").trim();
            width = styles.getPropertyValue("--table-border-width").trim();
        }
    }

    // Guardar las propiedades originales
    const savedBorder = JSON.stringify({
        color: color,
        style: style,
        width: width
    });

    cell.dataset[key] = savedBorder;

    // Construir borde visible u oculto
    const border = visible
        ? width + " " + style + " " + color
        : "0px none transparent";

    // Aplicar borde
    cell.style["border" + side] = border;

    // Compensar espacio del borde
    compensateBorderSpace(cell, side, width, visible);

    // Sincronizar borde compartido
    if (adjacentCell) {

        adjacentCell.dataset["savedBorder" + oppositeSide] = savedBorder;
        adjacentCell.style["border" + oppositeSide] = border;

        // Compensar espacio en la celda contigua
        compensateBorderSpace(adjacentCell, oppositeSide, width, visible);
    }
}

// Función para obtener el elemento de referencia del borde
function getTableBorderTarget(element) {

    // Obtener las celdas seleccionadas
    const selectedCells = element.querySelectorAll(".cell-selected");

    // Devolver la primera celda seleccionada
    if (selectedCells.length > 0) {
        return selectedCells[0];
    }

    // Devolver la tabla completa
    return element.querySelector("table");
}

// Función para obtener una propiedad del borde
function getTableBorderValue(element, property) {

    // Obtener elemento de referencia
    const target = getTableBorderTarget(element);

    // Obtener estilos actuales
    const styles = window.getComputedStyle(target);

    // Obtener propiedad general de la tabla
    if (target.matches("table")) {
        return styles.getPropertyValue(property).trim();
    }

    // Obtener los lados de la celda
    const sides = ["Top", "Bottom", "Left", "Right"];

    // Buscar el primer borde visible
    const side = sides.find(function (side) {

        return styles["border" + side + "Color"] !== "rgba(0, 0, 0, 0)" &&
            styles["border" + side + "Style"] !== "none";
    });

    // Relacionar variables CSS con propiedades del borde
    const properties = {
        "--table-border-color": "Color",
        "--table-border-style": "Style",
        "--table-border-width": "Width"
    };

    // Obtener propiedad del borde visible
    if (side) {
        return styles["border" + side + properties[property]];
    }

    // Devolver transparente si no hay bordes visibles
    if (property === "--table-border-color") {
        return "transparent";
    }

    // Obtener valor general si no hay bordes visibles
    return styles.getPropertyValue(property).trim();
}

// Función para aplicar una propiedad a los bordes
function applyTableBorderProperty(element, property, value) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener celdas seleccionadas
    const selectedCells = table.querySelectorAll(".cell-selected");

    // Obtener celdas correspondientes
    const targets = getPropertyTargets(element);

    // Actualizar propiedad general de la tabla
    if (selectedCells.length === 0) {

        table.style.setProperty(property, value);

        // Grosor mínimo del borde doble
        if (property === "--table-border-style" && value === "double") {

            const width = parseFloat(
                window.getComputedStyle(table)
                    .getPropertyValue("--table-border-width")
            );

            if (width < 3) {
                table.style.setProperty("--table-border-width", "3px");
            }
        }
    }

    // Recorrer las celdas correspondientes
    targets.forEach(function (cell) {

        // Actualizar propiedades guardadas si se modifica toda la tabla
        if (selectedCells.length === 0) {
            updateSavedBorders(cell, property, value);
        }

        // Obtener celdas contiguas
        const adjacentCells = getAdjacentCells(cell);

        // Actualizar los cuatro bordes
        updateBorderProperty(cell, adjacentCells.top, "Top", "Bottom", property, value);
        updateBorderProperty(cell, adjacentCells.bottom, "Bottom", "Top", property, value);
        updateBorderProperty(cell, adjacentCells.left, "Left", "Right", property, value);
        updateBorderProperty(cell, adjacentCells.right, "Right", "Left", property, value);

    });
}

// Función para actualizar una propiedad de un borde
function updateBorderProperty(cell, adjacentCell, side, oppositeSide, property, value) {

    // Obtener estilos actuales
    const styles = window.getComputedStyle(cell);

    // Obtener propiedades del borde
    let color = styles["border" + side + "Color"];
    let style = styles["border" + side + "Style"];
    let width = parseFloat(styles["border" + side + "Width"]);

    // No modificar bordes ocultos
    if (color === "rgba(0, 0, 0, 0)" || style === "none") {
        return;
    }

    // Modificar propiedad correspondiente
    if (property === "--table-border-color") {
        color = value;
    } else if (property === "--table-border-style") {
        style = value;
    } else if (property === "--table-border-width") {
        width = parseFloat(value);
    }

    // Mantener grosor mínimo del borde doble
    if (style === "double" && width < 3) {
        width = 3;
    }

    // Construir borde actualizado
    const border = width + "px " + style + " " + color;

    // Actualizar borde de la celda
    cell.style["border" + side] = border;

    // Sincronizar borde compartido
    if (adjacentCell) {
        adjacentCell.style["border" + oppositeSide] = border;
    }
}

// Función para actualizar las propiedades de los bordes ocultos
function updateSavedBorders(cell, property, value) {

    // Obtener los cuatro lados de la celda
    const sides = ["Top", "Bottom", "Left", "Right"];

    // Relacionar variables CSS con propiedades guardadas
    const properties = {
        "--table-border-color": "color",
        "--table-border-style": "style",
        "--table-border-width": "width"
    };

    // Recorrer los cuatro bordes
    sides.forEach(function (side) {

        const key = "savedBorder" + side;

        // Comprobar si existen propiedades guardadas
        if (!cell.dataset[key]) {
            return;
        }

        // Recuperar propiedades
        const savedBorder = JSON.parse(cell.dataset[key]);

        // Actualizar propiedad correspondiente
        savedBorder[properties[property]] = value;

        // Mantener grosor mínimo del borde doble
        if (savedBorder.style === "double" &&
            parseFloat(savedBorder.width) < 3) {

            savedBorder.width = "3px";
        }

        // Guardar propiedades actualizadas
        cell.dataset[key] = JSON.stringify(savedBorder);
    });
}

// Función para compensar el espacio de los bordes ocultos
function compensateBorderSpace(cell, side, width, visible) {

    // Comprobar si el borde es horizontal
    const isHorizontal = side === "Top" || side === "Bottom";

    // Obtener el padding original
    const padding = isHorizontal
        ? "var(--cell-padding-vertical)"
        : "var(--cell-padding-horizontal)";

    // Obtener las celdas contiguas
    const adjacentCells = getAdjacentCells(cell);

    // Comprobar si el borde es compartido
    const isShared = Boolean(adjacentCells[side.toLowerCase()]);

    // Calcular compensación según la posición del borde
    const compensation = visible
        ? 0
        : parseFloat(width) / (isShared ? 2 : 1);

    // Aplicar padding compensado
    cell.style["padding" + side] =
        "calc(" + padding + " + " + compensation + "px)";
}