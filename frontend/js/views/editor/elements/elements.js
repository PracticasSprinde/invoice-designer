// Elemento añadido a la hoja
function addElement(buttonId, elementClass, text, callback = null) {

    // Botón elemento del menú
    const btnElement = document.getElementById(buttonId);

    // Hoja de plantilla, obtienene los elementos de .invoice-sheet
    const invoiceSheet = document.querySelector(".invoice-sheet");

    // Evento click del boton
    btnElement.addEventListener("click", function () {

        // Crea linea en HTML
        const element = document.createElement("div");

        // Añade estilo CSS
        element.classList.add("sheet-element", elementClass);

        // Elemento mostrado al añadirse a la hoja
        element.textContent = text;

        // Permite editar solamente los elementos de texto
        if (elementClass === "editor-title" || elementClass === "editor-notes") {

            // Permitir edición con doble clic
            element.addEventListener("dblclick", function () {
                element.contentEditable = true;
                element.focus();
            });

            // Desactivar la edición al perder el foco
            element.addEventListener("blur", function () {
                element.contentEditable = false;
            });
        }

        // Añade la linea dentro del HTML
        invoiceSheet.appendChild(element);

        // Mueve el elemento
        moveElement(element);

        // Ejecuta la funcionalidad específica del elemento
        if (callback !== null) {
            callback(element);
        }

        // Selecciona automáticamente el elemento añadido
        selectedElement(element);

        // Evento click del elemento de la hoja
        element.addEventListener("click", function () {

            // Selecciona el elemento
            selectedElement(element);
        });

    });
}

// Elemento seleccionado de la hoja
function selectedElement(element) {

    // Obtiene todos los elementos de .invoice-sheet
    const elements = document.querySelectorAll(".sheet-element");

    // Recorre todos los elementos
    elements.forEach(function (item) {

        // Elimina la selección de cada uno
        item.classList.remove("selected");

        // Recortar separadores no seleccionados
        if (item.classList.contains("editor-divider")) {
            clipDivider(item);
        }

    });

    // Deja la selección en el elemento
    element.classList.add("selected");

    // Eliminar el recorte del elemento seleccionado
    element.style.clipPath = "none";

    //Llamada a la función para mostrar sus propiedades
    showProperties(element);
}

// Función para deseleccionar los elementos
function deselectElement() {

    // Obtener los elementos seleccionados
    const elements = document.querySelectorAll(".sheet-element.selected");

    // Eliminar la selección
    elements.forEach(function (element) {
        element.classList.remove("selected");

        // Recortar el separador
        if (element.classList.contains("editor-divider")) {
            clipDivider(element);
        }
    });

    // Ocultar la barra de propiedades
    const editorBar = document.getElementById("editor-bar");
    editorBar.style.visibility = "hidden";
}

// Recortar separador según los límites de la hoja
function clipDivider(element) {

    // Hoja de factura
    const invoiceSheet = element.parentElement;

    // Rotación del separador en radianes
    const rotation = Number(element.dataset.rotation || 0);
    const angle = rotation * Math.PI / 180;

    // Centro del separador
    const centerX = element.offsetWidth / 2;
    const centerY = element.offsetHeight / 2;

    // Esquinas de la hoja
    const corners = [
        [0, 0],
        [invoiceSheet.clientWidth, 0],
        [invoiceSheet.clientWidth, invoiceSheet.clientHeight],
        [0, invoiceSheet.clientHeight]
    ];

    // Calcular los puntos de recorte
    const points = corners.map(function (corner) {

        // Distancia respecto al centro del separador
        const x = corner[0] - element.offsetLeft - centerX;
        const y = corner[1] - element.offsetTop - centerY;

        // Compensar la rotación
        const clipX = x * Math.cos(angle) +
            y * Math.sin(angle) + centerX;

        const clipY = -x * Math.sin(angle) +
            y * Math.cos(angle) + centerY;

        return clipX + "px " + clipY + "px";
    });

    // Aplicar recorte visual
    element.style.clipPath = "polygon(" + points.join(", ") + ")";
}

// Eliminar elemento seleccionado con Suprimir
document.addEventListener("keydown", function (event) {

    // Evitar eliminar elementos mientras se utiliza un campo
    if (event.target.matches("input, textarea, select") ||
        event.target.isContentEditable) {
        return;
    }

    // Comprueba si se ha pulsado Suprimir
    if (event.key === "Delete") {

        // Busca el elemento seleccionado
        const element = document.querySelector(".sheet-element.selected");

        // Si existe, lo elimina
        if (element) {

            // Evitar eliminar el elemento mientras se edita
            if (element.isContentEditable) {
                return;
            }

            // Eliemina elemento
            element.remove();

            // Ocultar barra de propiedades
            deselectElement();
        }
    }
});

// Mover elemento
function moveElement(element) {

    //Hoja
    const invoiceSheet = element.parentElement;

    // Evento al pulsar elemento
    element.addEventListener("mousedown", function (e) {

        // Evitar mover el elemento mientras se edita
        if (element.isContentEditable) {
            return;
        }

        // Psoción inicial del ratón
        const startX = e.clientX;
        const startY = e.clientY;

        // Psoción inicial del elemento
        const initialLeft = element.offsetLeft;
        const initialTop = element.offsetTop;

        // Función para mover el elemento
        function move(e) {

            // Distancia del ratón
            const moveX = e.clientX - startX;
            const moveY = e.clientY - startY;

            //Nueva posición del elemento
            let newLeft = initialLeft + moveX;
            let newTop = initialTop + moveY;

            // Límites de la hoja
            const maxLeft = invoiceSheet.clientWidth - element.offsetWidth;
            const maxTop = invoiceSheet.clientHeight - element.offsetHeight;

            // Impide que el elemento salga de la hoja
            if (!element.classList.contains("editor-divider")) {

                newLeft = Math.max(0, Math.min(newLeft, maxLeft));
                newTop = Math.max(0, Math.min(newTop, maxTop));
            }

            // Nueva posición
            element.style.left = newLeft + "px";
            element.style.top = newTop + "px";

            // Elimina las guías
            removeGuide(invoiceSheet);

            // Muestra las guias laterales
            marginGuide(invoiceSheet, element, newLeft, newTop);

            // Muestra las guias centrales
            centerGuide(invoiceSheet, element, newLeft, newTop);

            // Muestra las guias del elemento
            elementGuide(invoiceSheet, element, newLeft, newTop)
        }

        // Función para soltar el elemento
        function stopMove() {

            // Eventos del ratón
            document.removeEventListener("mousemove", move);
            document.removeEventListener("mouseup", stopMove);

            removeGuide(invoiceSheet);
        }

        // Eventos del ratón
        document.addEventListener("mousemove", move);
        document.addEventListener("mouseup", stopMove);

    });

}

// Función para crear las guías
function guideSheet(invoiceSheet, orientation, position) {

    // Línea
    const guide = document.createElement("div");

    // Añade estilo css
    guide.classList.add("alignment-guide", orientation);

    // Posición
    if (orientation === "vertical") {
        guide.style.left = position + "px";
    } else {
        guide.style.top = position + "px";
    }

    // AÑade guia  a la hoja
    invoiceSheet.appendChild(guide);
}

// Función para eliminar las guías
function removeGuide(invoiceSheet) {

    // Obtiene las guías
    const guides = invoiceSheet.querySelectorAll(".alignment-guide");

    // Recorre las guías y elimina
    guides.forEach(function (guide) {
        guide.remove();
    })
}

// Función para detectar proximidad en guia lateral de hoja
function marginGuide(invoceSheet, element, newLeft, newTop) {

    // Margen hoja
    const margin = 30;

    // Distancia
    const tolerance = 5;

    // Dimensiones visuales elemento
    const rect = element.getBoundingClientRect();

    //Dimensiones del elemento
    const offsetX = (element.offsetWidth - rect.width) / 2;
    const offsetY = (element.offsetHeight - rect.height) / 2;

    // Bordes visueles elemento
    const elementLeft = newLeft + offsetX;
    const elementTop = newTop + offsetY;
    const elementRight = elementLeft + rect.width;
    const elementBottom = elementTop + rect.height;

    // Margen derecho e inferior
    const rightMargin = invoceSheet.clientWidth - margin;
    const bottomMargin = invoceSheet.clientHeight - margin;

    // Margen izquierdo
    if (Math.abs(elementLeft - margin) <= tolerance) {
        element.style.left = margin - offsetX + "px";
        guideSheet(invoceSheet, "vertical", margin);
    }

    // Margen derecho
    if (Math.abs(elementRight - rightMargin) <= tolerance) {
        element.style.left = rightMargin - rect.width - offsetX + "px";
        guideSheet(invoceSheet, "vertical", rightMargin);
    }

    // Margen superior
    if (Math.abs(elementTop - margin) <= tolerance) {
        element.style.top = margin - offsetY + "px";
        guideSheet(invoceSheet, "horizontal", margin);
    }

    // Margen inferior
    if (Math.abs(elementBottom - bottomMargin) <= tolerance) {
        element.style.top = bottomMargin - rect.height - offsetY + "px";
        guideSheet(invoceSheet, "horizontal", bottomMargin);
    }
}

// Función para detectar proximidad en guia central de hoja
function centerGuide(invoiceSheet, element, newLeft, newTop) {

    // Distancia
    const tolerance = 5;

    // Dimensiones del elemento
    const width = element.offsetWidth;
    const height = element.offsetHeight;

    //Centro de la hoja
    const centerX = invoiceSheet.clientWidth / 2;
    const centerY = invoiceSheet.clientHeight / 2;

    // Centro del elemento seleccionado
    const elementCenterX = newLeft + (width / 2);
    const elementCenterY = newTop + (height / 2);


    //Guia vertical
    if (Math.abs(elementCenterX - centerX) <= tolerance) {
        element.style.left = centerX - (width / 2) + "px";
        guideSheet(invoiceSheet, "vertical", centerX);
    }

    // Guia horizontal
    if (Math.abs(elementCenterY - centerY) <= tolerance) {
        element.style.top = centerY - (height / 2) + "px";
        guideSheet(invoiceSheet, "horizontal", centerY);
    }

}

// Función para alinear elementos 
function elementGuide(invoiceSheet, element, newLeft, newTop) {

    //Distancia
    const tolerance = 4;

    // Obtener elementos de la hoja
    const elements = invoiceSheet.querySelectorAll(".sheet-element");

    // Dimensiones visuales elemento
    const rect = element.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    // Diferencia entre dimensiones originales y visuales
    const offsetX = (element.offsetWidth - width) / 2;
    const offsetY = (element.offsetHeight - height) / 2;

    // Bordes visuales  elemento seleccionado
    const elementLeft = newLeft + offsetX;
    const elementTop = newTop + offsetY;
    const elementRight = elementLeft + width;
    const elementBottom = elementTop + height;

    // Centros del elemento seleccionado
    const elementCenterX = elementLeft + width / 2;
    const elementCenterY = elementTop + height / 2;

    // Recorrer los elementos
    elements.forEach(function (otherElement) {

        // Diferenciar elemento seleccionado del no seleccionado
        if (otherElement !== element) {

            // Dimensiones visuales del otro elemento
            const otherRect = otherElement.getBoundingClientRect();

            const otherWidth = otherRect.width;
            const otherHeight = otherRect.height;

            // Diferencia entre dimensiones originales y visuales
            const otherOffsetX = (otherElement.offsetWidth - otherWidth) / 2;
            const otherOffsetY = (otherElement.offsetHeight - otherHeight) / 2;

            // Posición visual del otro elemento
            const otherLeft = otherElement.offsetLeft + otherOffsetX;
            const otherTop = otherElement.offsetTop + otherOffsetY;

            // Bordes del otro elemento
            const otherRight = otherLeft + otherWidth;
            const otherBottom = otherTop + otherHeight;

            // Centros del otro elemento
            const otherCenterX = otherLeft + otherWidth / 2;
            const otherCenterY = otherTop + otherHeight / 2;

            // Guía izquierda del elemento
            if (Math.abs(elementLeft - otherLeft) <= tolerance) {
                element.style.left = otherLeft - offsetX + "px";
                guideSheet(invoiceSheet, "vertical", otherLeft);
            }

            // Guía superior del elemento
            if (Math.abs(elementTop - otherTop) <= tolerance) {
                element.style.top = otherTop - offsetY + "px";
                guideSheet(invoiceSheet, "horizontal", otherTop);
            }

            // Guía derecha del elemento
            if (Math.abs(elementRight - otherRight) <= tolerance) {
                element.style.left = otherRight - width - offsetX + "px";
                guideSheet(invoiceSheet, "vertical", otherRight);
            }

            // Guía inferior del elemento
            if (Math.abs(elementBottom - otherBottom) <= tolerance) {
                element.style.top = otherBottom - height - offsetY + "px";
                guideSheet(invoiceSheet, "horizontal", otherBottom);
            }

            // Guía central vertical del elemento
            if (Math.abs(elementCenterX - otherCenterX) <= tolerance) {
                element.style.left = otherCenterX - width / 2 - offsetX + "px";
                guideSheet(invoiceSheet, "vertical", otherCenterX);
            }

            // Guía central horizontal del elemento
            if (Math.abs(elementCenterY - otherCenterY) <= tolerance) {
                element.style.top = otherCenterY - height / 2 - offsetY + "px";
                guideSheet(invoiceSheet, "horizontal", otherCenterY);
            }
        }
    });
}