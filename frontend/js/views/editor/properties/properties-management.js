// Función para mostrar la barra de propiedades
function showProperties(element) {

    // Barra de propiedades
    const editorBar = document.getElementById("editor-bar");

    // Muestra el panel de propiedades
    editorBar.style.visibility = "visible";

    // Panel de propiedades
    editorBar.innerHTML = "";

    // Elementos con propiedades comunes
    const standardElements = [
        "editor-title",
        "editor-issuer",
        "editor-client",
        "editor-number",
        "editor-notes"
    ];

    // Propiedades comunes de titulo, emisor, cliente, numero, notas
    if (standardElements.some(function (className) {
        return element.classList.contains(className);
    })) {
        standardProperties(element, editorBar);
        return;
    }

    // Elementos con propiedades comunes
    const tableElements = [
        "editor-concepts",
        "editor-tax",
        "editor-summary"
    ];

    // Propiedades comunes de conceptos, IVA y totales
    if (tableElements.some(function (className) {
        return element.classList.contains(className);
    })) {
        tableProperties(element, editorBar);
        return;
    }

    // Propiedades de fecha
    if (element.classList.contains("editor-date")) {
        dateProperties(element, editorBar);
        return;
    }

    // Propiedades del logo
    if (element.classList.contains("editor-logo")) {
        logoProperties(element, editorBar);
        return;
    }


    // Propiedades del separador
    if (element.classList.contains("editor-divider")) {
        dividerProperties(element, editorBar);
        return;
    }
}

// Añadir separador de propiedades
function propertySeparator(editorBar) {

    const separator = document.createElement("div");

    separator.classList.add("property-separator");

    editorBar.appendChild(separator);
}

// Función para abrir y cerrar paneles de propiedades
function togglePropertyPanel(panel, editorBar) {

    // Comprobar si el panel está abierto
    const isOpen = panel.classList.contains("show");

    // Obtener todos los paneles abiertos
    const openPanels = editorBar.querySelectorAll(".show");

    // Cerrar todos los paneles
    openPanels.forEach(function (openPanel) {
        openPanel.classList.remove("show");
    });

    // Abrir el panel seleccionado si estaba cerrado
    if (!isOpen) {
        panel.classList.add("show");

        // Restablecer posición
        panel.style.left = "0px";
        panel.style.right = "auto";

        // Obtener dimensiones y coordenadas
        const panelRect = panel.getBoundingClientRect();

        // Obtener ancho disponible de la ventana
        const windowWidth = document.documentElement.clientWidth;

        // Margen de seguridad
        const margin = 15;

        // Calcular cuánto sobresale el panel
        const overflow = panelRect.right - windowWidth + margin;

        // Desplazar el panel si sobresale por la derecha
        if (overflow > 0) {
            panel.style.left = -overflow + "px";
        }
    }
}

// Cerrar los paneles al pulsar fuera de su grupo
document.addEventListener("click", function (event) {

    // Obtener la barra de propiedades
    const editorBar = document.getElementById("editor-bar");

    // Comprobar si existe la barra
    if (!editorBar) {
        return;
    }

    // Obtener los paneles abiertos
    const openPanels = editorBar.querySelectorAll(".show");

    // Recorrer los paneles abiertos
    openPanels.forEach(function (panel) {

        // Obtener el grupo al que pertenece el panel
        const group = panel.parentElement;

        // Cerrar el panel si se pulsa fuera de su grupo
        if (!group.contains(event.target)) {
            panel.classList.remove("show");
        }
    });
});

// obtener elementos para aplicar propiedades
function getPropertyTargets(element) {

    // Obtener las celdas seleccionadas
    const selectedCells = element.querySelectorAll(".cell-selected");

    // Obtener la tabla
    const table = element.querySelector("table");

    // Si existen celdas seleccionadas
    if (selectedCells.length > 0) {
        return selectedCells;

        // Si está seleccionada la tabla completa
    } else if (table) {
        return table.querySelectorAll("td, th");

        // Si es un elemento normal
    } else {
        return [element];
    }
}

// Función para unificar las llamadas de las propiedades de texto
function textProperties(element, editorBar) {

    // Propiedades del texto
    fontFamilyProperty(element, editorBar);
    fontSizeProperty(element, editorBar);

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de fuente
    fontBoldProperty(element, editorBar);
    fontItalicProperty(element, editorBar);
    fontUnderlineProperty(element, editorBar);
    textAlignProperty(element, editorBar);
}

// Función para unificar las llamadas de las propiedades de color
function colorProperties(element, editorBar) {
    colorProperty(element, editorBar, "color");
    colorProperty(element, editorBar, "backgroundColor");
}

// Función para unificar las llamadas de las propiedades de borde
function borderProperties(element, editorBar) {
    colorProperty(element, editorBar, "borderColor");
    borderStyleProperty(element, editorBar);
    borderWidthProperty(element, editorBar);
    borderRadiusProperty(element, editorBar);
}

// Función para unificar las llamadas de las propiedades comunes
function standardProperties(element, editorBar) {
    textProperties(element, editorBar);
    propertySeparator(editorBar);
    colorProperties(element, editorBar);
    propertySeparator(editorBar);
    borderProperties(element, editorBar);
}

// Función para unificar las llamadas de las propiedades de date
function dateProperties(element, editorBar) {
    standardProperties(element, editorBar);
    propertySeparator(editorBar);
    dateFormatproperty(element, editorBar);
}

// Función para unificar las llamadas de las propiedades de tablas
function tableProperties(element, editorBar) {
    textProperties(element, editorBar);
    propertySeparator(editorBar);
    colorProperties(element, editorBar);
    colorProperty(element, editorBar, "--table-border-color");
    propertySeparator(editorBar);
    tableBordersProperty(element, editorBar);
    borderWidthProperty(element, editorBar, "--table-border-width");
    borderStyleProperty(element, editorBar, "--table-border-style");
}

// Función para unificar las llamadas de las propiedades del logo
function logoProperties(element, editorBar) {
    imageProperty(element, editorBar);
    propertySeparator(editorBar);
    colorProperty(element, editorBar, "backgroundColor");
    propertySeparator(editorBar);
    borderProperties(element, editorBar);
}

// Función para unificar las llamadas de las propiedades del separador
function dividerProperties(element, editorBar) {
    colorProperty(element, editorBar, "borderColor");
    borderStyleProperty(element, editorBar, "borderTopStyle");
    borderWidthProperty(element, editorBar, "borderTopWidth");
}