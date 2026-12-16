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

    // Obtener etiqueta table de element
    const table = element.querySelector("table");

    // Obtener filas de tabla
    const rows = table.querySelectorAll("tr");

    // Estilo de los bordes definido en CSS
    const border = "var(--table-border-width) var(--table-border-style) var(--table-border-color)";

    // Borde invisible para mantener las dimensiones
    const hiddenBorder = "var(--table-border-width) solid transparent";

    // Recorrer filas
    rows.forEach(function (row, rowIndex) {

        // obtener celdas de la fila
        const cells = row.querySelectorAll("td, th");

        // Recorrer celdas
        cells.forEach(function (cell, cellIndex) {

            // obtener posiciones de celdas
            const isFirstRow = rowIndex === 0;
            const isLastRow = rowIndex === rows.length - 1;
            const isFirstCell = cellIndex === 0;
            const isLastCell = cellIndex === cells.length - 1;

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
                    top: false,
                    bottom: !isLastRow,
                    left: false,
                    right: !isLastCell
                },
                horizontal: {
                    top: isFirstRow,
                    bottom: true,
                    left: false,
                    right: false
                },
                vertical: {
                    top: false,
                    bottom: false,
                    left: isFirstCell,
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

        });

    });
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