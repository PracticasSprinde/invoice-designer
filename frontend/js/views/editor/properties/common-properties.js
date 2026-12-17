// Función para mostrar la barra de propiedades
function showProperties(element) {

    // Barra de propiedades
    const editorBar = document.getElementById("editor-bar");

    // Muestra el panel de propiedades
    editorBar.style.visibility = "visible";

    // Panel de propiedades
    editorBar.innerHTML = "";

    // Propiedades del titulo
    if (element.classList.contains("editor-title")) {
        titleProperties(element, editorBar);
        return;
    }

    // Propiedades del logo
    if (element.classList.contains("editor-logo")) {
        logoProperties(element, editorBar);
        return;
    }

    // propiedades de cliente
    if (element.classList.contains("editor-client")) {
        clientProperties(element, editorBar);
        return;
    }

    // Propiedades de la fecha
    if (element.classList.contains("editor-date")) {
        dateProperties(element, editorBar);
        return;
    }

    // Propiedades de número
    if (element.classList.contains("editor-number")) {
        numberProperties(element, editorBar);
        return;
    }

    // Propiedades del separador
    if (element.classList.contains("editor-divider")) {
        dividerProperties(element, editorBar);
        return;
    }

    // Propiedades de la tabla de conceptos
    if (element.classList.contains("editor-concepts")) {
        conceptsProperties(element, editorBar);
        return;
    }

    // Propiedades de la tabla de IVA
    if (element.classList.contains("editor-tax")) {
        taxProperties(element, editorBar);
        return;
    }

    // Propiedades de la tabla de resumen
    if (element.classList.contains("editor-summary")) {
        summaryProperties(element, editorBar);
        return;
    }

        // Propiedades de notas
    if (element.classList.contains("editor-notes")) {
        notesProperties(element, editorBar);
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