// Elemento añadido a la hoja
function addElement(buttonId, elementClass, text) {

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
            element.contentEditable = true;
        }

        // Añade la linea dentro del HTML
        invoiceSheet.appendChild(element);

        // Mueve el elemento
        moveElement(element);

        // Evento click del elemento de la hoja
        element.addEventListener("click", function () {

            // Selecciona el elemento
            selectedElement(element);
        })
    })
}

// Elemento seleccionado de la hoja
function selectedElement(element) {

    // Obtiene todos los elementos de .invoice-sheet
    const elements = document.querySelectorAll(".sheet-element");

    // Recorre todos los elementos
    elements.forEach(function (item) {

        // Elimina la selección de cada uno
        item.classList.remove("selected");

    });

    // Deja la selección en el elemento
    element.classList.add("selected");

    //Llamada a la función para mostrar sus propiedades
    showProperties(element);
}

// Eliminar elemento seleccionado con Suprimir
document.addEventListener("keydown", function (event) {

    // Comprueba si se ha pulsado Suprimir
    if (event.key === "Delete") {

        // Busca el elemento seleccionado
        const element = document.querySelector(".sheet-element.selected");

        // Si existe, lo elimina
        if (element) {
            element.remove();
        }
    }
});

// Mover elemento
function moveElement(element) {

    //Hoja
    const invoiceSheet = element.parentElement;

    // Evento al pulsar elemento
    element.addEventListener("mousedown", function (e) {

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
            newLeft = Math.max(0, Math.min(newLeft, maxLeft));
            newTop = Math.max(0, Math.min(newTop, maxTop));

            // Nueva posición
            element.style.left = newLeft + "px";
            element.style.top = newTop + "px";

            // Elimina las guías
            removeGuide(invoiceSheet);

            // Muestra las guias laterales
            marginGuide(invoiceSheet, element, newLeft, newTop);

            // Muestra las guias centrales
            centerGuide(invoiceSheet, element, newLeft, newTop);
        }

        // Función para soltar el elemento
        function stopMove() {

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

// Función para detectar proximidad en guia lateral
function marginGuide(invoceSheet, element, newLeft, newTop) {

    // Margen hoja
    const margin = 30;

    // Distancia
    const tolerance = 5;

    // Margen derecho e inferior
    const rightMargin = invoceSheet.clientWidth - margin;
    const bottomMargin = invoceSheet.clientHeight - margin;

    // Margen izquierdo
    if(Math.abs(newLeft - margin) <= tolerance) {
        element.style.left = margin + "px";
        guideSheet(invoceSheet, "vertical", margin);
    }

    // Margen derecho
    if(Math.abs(newLeft + element.offsetWidth - rightMargin) <= tolerance) {
        element.style.left = rightMargin - element.offsetWidth + "px";
        guideSheet(invoceSheet, "vertical", rightMargin);
    }

    // Margen superior
    if(Math.abs(newTop - margin) <= tolerance) {
        element.style.top = margin + "px";
        guideSheet(invoceSheet, "horizontal", margin);
    }

    // Margen inferior
    if(Math.abs(newTop + element.offsetHeight - bottomMargin) <= tolerance) {
        element.style.top = bottomMargin - element.offsetHeight + "px";
        guideSheet(invoceSheet, "horizontal", bottomMargin);
    }
}

// Función para detectar proximidad en guia central
function centerGuide(invoiceSheet, element, newLeft, newTop) {

    //Mitades hoja
    const centerX = invoiceSheet.clientWidth / 2;
    const centerY = invoiceSheet.clientHeight / 2;

    //mitades elemento
    const elementCenterX = newLeft + element.offsetWidth / 2;
    const elementCenterY = newTop + element.offsetHeight / 2;

    // Distancia
    const tolerance = 5;

    //Guia vertical
    if(Math.abs(elementCenterX - centerX) <= tolerance) {
        element.style.left = centerX - (element.offsetWidth / 2 ) + "px";
        guideSheet(invoiceSheet, "vertical", centerX);
    }

    // Guia horizontal
    if(Math.abs(elementCenterY - centerY) <= tolerance ) {
        element.style.top = centerY - (element.offsetHeight / 2) + "px";
        guideSheet(invoiceSheet, "horizontal", centerY);
    }

}



