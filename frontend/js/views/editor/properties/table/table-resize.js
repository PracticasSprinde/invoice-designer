// Función para crear los puntos de ajuste de la tabla
function resizeTable(element) {

    // Lados de ajuste
    const sides = ["left", "right"];

    // Crear puntos de ajuste
    sides.forEach(function (side) {

        // Crear punto
        const handle = document.createElement("div");

        // Añadir clases
        handle.classList.add("table-handle", side);

        // Añadir punto al elemento
        element.appendChild(handle);

        // Iniciar redimensionamiento
        handle.addEventListener("mousedown", function (e) {

            // Evitar mover la tabla
            e.stopPropagation();

            // Evitar seleccionar texto
            e.preventDefault();

            // Iniciar cambio de tamaño
            startResizeTable(e, element, side);
        });
    });
}

// Función para cambiar el ancho de la tabla
function startResizeTable(e, element, side) {

    // Obtener hoja
    const invoiceSheet = element.closest(".invoice-sheet");

    // Obtener posición inicial del ratón
    const startX = e.clientX;

    // Obtener ancho y posición inicial de la tabla
    const startWidth = element.offsetWidth;
    const startLeft = element.offsetLeft;

    // Obtener tabla
    const table = element.querySelector("table");

    // Guardar ancho actual
    const currentWidth = table.style.width;

    // Reducir tabla al mínimo permitido por su contenido
    table.style.width = "0px";

    // Obtener estilos del contenedor
    const styles = window.getComputedStyle(element);

    // Calcular espacio adicional del contenedor
    const extraWidth = parseFloat(styles.paddingLeft)
        + parseFloat(styles.paddingRight)
        + parseFloat(styles.borderLeftWidth)
        + parseFloat(styles.borderRightWidth);

    // Obtener ancho mínimo total
    const minWidth = Math.ceil(table.getBoundingClientRect().width + extraWidth);

    // Restaurar ancho
    table.style.width = currentWidth;

    // Función para redimensionar la tabla
    function resize(e) {

        // Eliminar guías anteriores
        removeGuide(invoiceSheet);

        // Calcular desplazamiento del ratón
        const deltaX = e.clientX - startX;

        // Obtener extremo fijo
        const fixedEdge = side === "right"
            ? startLeft
            : startLeft + startWidth;

        // Obtener posición del extremo que se arrastra
        let edge = side === "right"
            ? startLeft + startWidth + deltaX
            : startLeft + deltaX;

        // Buscar guía cercana
        const guide = resizeTableGuide(invoiceSheet, element, edge);

        // Ajustar extremo a la guía
        if (guide !== null) {
            edge = guide;
        }

        // Calcular nuevo ancho
        const newWidth = side === "right"
            ? edge - fixedEdge
            : fixedEdge - edge;

        // Calcular ancho máximo según el extremo fijo
        const maxWidth = side === "right"
            ? invoiceSheet.clientWidth - fixedEdge
            : fixedEdge;

        // Limitar ancho mínimo y máximo
        const width = Math.min(maxWidth, Math.max(minWidth, newWidth));

        // Aplicar nuevo ancho
        element.style.width = width + "px";

        // Ajustar posición desde la izquierda
        if (side === "left") {
            element.style.left = fixedEdge - width + "px";
        }

        // Mostrar guía si se ha realizado el ajuste
        if (guide !== null && newWidth === width) {
            guideSheet(invoiceSheet, "vertical", guide);
        }
    }

    // Finalizar redimensionamiento
    function stopResize() {

        document.removeEventListener("mousemove", resize);
        document.removeEventListener("mouseup", stopResize);

        // Eliminar guías
        removeGuide(invoiceSheet);
    }

    // Eventos del ratón
    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);
}

// Función para detectar guías al redimensionar una tabla
function resizeTableGuide(invoiceSheet, element, edge) {

    // Margen y tolerancia
    const margin = 30;
    const tolerance = 5;

    // Posiciones de las guías de la hoja
    const positions = [
        margin,
        invoiceSheet.clientWidth / 2,
        invoiceSheet.clientWidth - margin
    ];

    // Obtener los demás elementos
    const elements = invoiceSheet.querySelectorAll(".sheet-element");

    elements.forEach(function (otherElement) {

        if (otherElement !== element) {

            // Dimensiones visuales
            const rect = otherElement.getBoundingClientRect();

            // Posición visual izquierda
            const offsetX = (otherElement.offsetWidth - rect.width) / 2;
            const left = otherElement.offsetLeft + offsetX;

            // Añadir izquierda, centro y derecha
            positions.push(left);
            positions.push(left + rect.width / 2);
            positions.push(left + rect.width);
        }
    });

    // Buscar la guía más cercana
    let closestPosition = null;
    let minDistance = tolerance;

    positions.forEach(function (position) {

        const distance = Math.abs(edge - position);

        if (distance <= minDistance) {
            minDistance = distance;
            closestPosition = position;
        }
    });

    // Devolver posición ajustada
    return closestPosition;
}

// Función para preparar el ajuste de columnas
function resizeTableColumns(element) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener celdas de la primera fila
    const cells = table.rows[0].cells;

    // Obtener ancho actual de la tabla
    const tableWidth = table.getBoundingClientRect().width;

    // Crear grupo de columnas
    const colgroup = document.createElement("colgroup");

    // Crear una columna por cada celda
    Array.from(cells).forEach(function (cell) {

        // Crear columna
        const col = document.createElement("col");

        // Obtener ancho actual de la celda
        const width = cell.getBoundingClientRect().width;

        // Calcular ancho proporcional
        col.style.width = (width / tableWidth) * 100 + "%";

        // Añadir columna al grupo
        colgroup.appendChild(col);
    });

    // Fijar ancho actual del contenedor
    element.style.width = element.offsetWidth + "px";

    // Añadir grupo a la tabla
    table.prepend(colgroup);

    // Activar distribución fija
    table.style.tableLayout = "fixed";

    // Detectar ajuste columnas
    detectColumnResize(element);
}

// Función para detectar la separación entre columnas
function detectColumnResize(element) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener celdas
    const cells = table.querySelectorAll("td, th");

    // Distancia de detección
    const tolerance = 5;

    // Estado redimensionamiento
    let isResizing = false;

    // Crear línea de ajuste
    const resizeLine = document.createElement("div");
    resizeLine.classList.add("column-resize-line");
    element.appendChild(resizeLine);

    // Recorrer celdas
    cells.forEach(function (cell) {

        cell.addEventListener("mousemove", function (e) {

            // Evitar que la linea desaparezca
            if (isResizing) {
                return;
            }

            // Comprobar si la tabla está seleccionada
            if (!element.classList.contains("selected")) {
                cell.style.cursor = "default";
                resizeLine.style.display = "none";
                return;
            }

            // Obtener dimensiones de la celda
            const rect = cell.getBoundingClientRect();

            // Comprobar si es la última columna
            const isLastColumn = cell.cellIndex === cell.parentElement.cells.length - 1;

            // Detectar proximidad al borde derecho
            const isNearBorder = Math.abs(e.clientX - rect.right) <= tolerance;

            // Cambiar cursor
            cell.style.cursor = isNearBorder && !isLastColumn
                ? "ew-resize"
                : "default";

            // Mostrar línea de ajuste
            if (isNearBorder && !isLastColumn) {

                // Obtener dimensiones del elemento y tabla
                const elementRect = element.getBoundingClientRect();
                const tableRect = table.getBoundingClientRect();

                // Posicionar línea
                resizeLine.style.left = rect.right - elementRect.left
                    - element.clientLeft + "px";

                resizeLine.style.top = tableRect.top - elementRect.top
                    - element.clientTop + "px";

                // Ajustar altura de la línea
                resizeLine.style.height = tableRect.height + "px";

                // Mostrar línea
                resizeLine.style.display = "block";

            } else {

                // Ocultar línea
                resizeLine.style.display = "none";
            }
        });

        // Restaurar cursor al salir de la celda
        cell.addEventListener("mouseleave", function () {

            // Evitar que la línea desaparezca durante el arrastre
            if (isResizing) {
                return;
            }

            cell.style.cursor = "default";
            resizeLine.style.display = "none";
        });

        // Iniciar ajuste de columna
        cell.addEventListener("mousedown", function (e) {

            // Comprobar si estamos sobre la separación
            if (e.button !== 0 || cell.style.cursor !== "ew-resize") {
                return;
            }

            // Evitar selección de celdas
            e.preventDefault();
            e.stopImmediatePropagation();

            // Iniciar redimensionamiento
            isResizing = true;

            startResizeColumn(e, table, cell.cellIndex, resizeLine, function () {
                isResizing = false;
                resizeLine.style.display = "none";
                cell.style.cursor = "default";
            });

        }, true);
    });
}

// Función para cambiar el ancho de las columnas
function startResizeColumn(e, table, columnIndex, resizeLine, onStop) {

    // Obtener contenedor
    const element = table.closest(".sheet-element");

    // Obtener columnas
    const columns = table.querySelectorAll("col");

    // Obtener columnas que se van a modificar
    const leftColumn = columns[columnIndex];
    const rightColumn = columns[columnIndex + 1];

    // Posición inicial del ratón
    const startX = e.clientX;

    // Ancho total de la tabla
    const tableWidth = table.getBoundingClientRect().width;

    // Porcentajes iniciales
    const leftWidth = parseFloat(leftColumn.style.width);
    const rightWidth = parseFloat(rightColumn.style.width);

    // Ancho mínimo de cada columna
    const minWidth = (40 / tableWidth) * 100;

    // Redimensionar columnas
    function resize(e) {

        // Desplazamiento en porcentaje
        const delta = ((e.clientX - startX) / tableWidth) * 100;

        // Limitar desplazamiento
        const movement = Math.max(
            minWidth - leftWidth,
            Math.min(rightWidth - minWidth, delta)
        );

        // Aplicar nuevos anchos
        leftColumn.style.width = leftWidth + movement + "%";
        rightColumn.style.width = rightWidth - movement + "%";

        // Obtener celda de referencia
        const cell = table.rows[0].cells[columnIndex];

        // Obtener dimensiones
        const rect = cell.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();
        const tableRect = table.getBoundingClientRect();

        // Actualizar posición de la línea
        resizeLine.style.left = rect.right - elementRect.left
            - element.clientLeft + "px";

        resizeLine.style.height = tableRect.height + "px";

        // Mantener línea visible
        resizeLine.style.display = "block";
    }

    // Finalizar redimensionamiento
    function stopResize() {

        document.removeEventListener("mousemove", resize);
        document.removeEventListener("mouseup", stopResize);

        // Finalizar estado de redimensionamiento
        onStop();
    }

    // Eventos del ratón
    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);
}

// Función para detectar la separación entre filas
function detectRowResize(element) {

    // Obtener tabla
    const table = element.querySelector("table");

    // Obtener celdas
    const cells = table.querySelectorAll("td, th");

    // Distancia de detección
    const tolerance = 5;

    // Estado redimensionamiento
    let isResizing = false;

    // Estado redimensionamiento borde superior
    let resizeFromTop = false;

    // Crear línea de ajuste horizontal
    const resizeLine = document.createElement("div");
    resizeLine.classList.add("row-resize-line");
    element.appendChild(resizeLine);

    // Recorrer celdas
    cells.forEach(function (cell) {

        cell.addEventListener("mousemove", function (e) {

            // Evitar que la linea desaparezca
            if (isResizing) {
                return;
            }

            // Comprobar si la tabla está seleccionada
            if (!element.classList.contains("selected")) {
                resizeLine.style.display = "none";
                return;
            }

            // Obtener dimensiones de la celda
            const rect = cell.getBoundingClientRect();

            // Detectar borde superior de la primera fila
            resizeFromTop = cell.parentElement.rowIndex === 0
                && Math.abs(e.clientY - rect.top) <= tolerance;

            // Detectar borde superior o inferior
            const isNearBorder = resizeFromTop
                || Math.abs(e.clientY - rect.bottom) <= tolerance;

            // Mostrar línea sin interferir con las columnas
            if (isNearBorder && cell.style.cursor !== "ew-resize") {

                cell.style.cursor = "ns-resize";

                // Obtener dimensiones del elemento y tabla
                const elementRect = element.getBoundingClientRect();
                const tableRect = table.getBoundingClientRect();

                // Posicionar línea horizontal
                const edge = resizeFromTop ? rect.top : rect.bottom;

                resizeLine.style.top = edge - elementRect.top
                    - element.clientTop + "px";;

                // Ajustar ancho de la línea
                resizeLine.style.width = tableRect.width + "px";

                // Mostrar línea
                resizeLine.style.display = "block";

            } else {

                // Ocultar línea
                resizeLine.style.display = "none";
            }
        });

        // Ocultar línea al salir de la celda
        cell.addEventListener("mouseleave", function () {

            // Evitar que la linea desaparezca
            if (isResizing) {
                return;
            }
            resizeLine.style.display = "none";
        });

        // Iniciar ajuste de fila
        cell.addEventListener("mousedown", function (e) {

            // Comprobar si estamos sobre la separación
            if (e.button !== 0 || cell.style.cursor !== "ns-resize") {
                return;
            }

            // Evitar selección de celdas
            e.preventDefault();
            e.stopImmediatePropagation();

            // Iniciar redimensionamiento
            isResizing = true;

            startResizeRow(e, cell.parentElement, resizeLine, function () {
                isResizing = false;
                resizeLine.style.display = "none";
                cell.style.cursor = "default";
            }, resizeFromTop);

        }, true);
    });
}

// Función para cambiar la altura de una fila
function startResizeRow(e, row, resizeLine, onStop, resizeFromTop = false) {

    // Obtener tabla y contenedor
    const table = row.closest("table");
    const element = table.closest(".sheet-element");

    // Obtener hoja
    const invoiceSheet = element.closest(".invoice-sheet");

    // Posición inicial del ratón
    const startY = e.clientY;

    // Altura inicial de la fila
    const startHeight = row.getBoundingClientRect().height;

    // Posición inicial del elemento
    const startTop = element.offsetTop;

    // Altura mínima
    const minHeight = 0;

    // Espacio disponible debajo de la tabla
    const availableHeight = invoiceSheet.clientHeight
        - element.offsetTop
        - element.offsetHeight;

    // Altura máxima según el borde seleccionado
    const maxHeight = startHeight + (resizeFromTop
        ? startTop
        : availableHeight);

    // Redimensionar fila
    function resize(e) {

        // Calcular desplazamiento según el borde
        const deltaY = resizeFromTop
            ? startY - e.clientY
            : e.clientY - startY;

        // Limitar altura mínima y máxima
        const height = Math.min(maxHeight, Math.max(minHeight, startHeight + deltaY));

        // Aplicar nueva altura
        row.style.height = height + "px";

        // Ajustar posición si se redimensiona desde arriba
        if (resizeFromTop) {

            const realHeight = row.getBoundingClientRect().height;

            element.style.top = startTop + startHeight - realHeight + "px";
        }

        // Obtener dimensiones actuales
        const rect = row.getBoundingClientRect();
        const elementRect = element.getBoundingClientRect();
        const tableRect = table.getBoundingClientRect();

        // Actualizar posición de la línea
        const edge = resizeFromTop ? rect.top : rect.bottom;

        resizeLine.style.top = edge - elementRect.top
            - element.clientTop + "px";

        // Mantener línea visible
        resizeLine.style.display = "block";
    }

    // Finalizar redimensionamiento
    function stopResize() {

        document.removeEventListener("mousemove", resize);
        document.removeEventListener("mouseup", stopResize);

        // Finalizar estado de redimensionamiento
        onStop();
    }

    // Eventos del ratón
    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);
}