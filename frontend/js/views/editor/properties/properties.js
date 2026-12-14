// Función para mostrar la barra de propiedades
function showProperties(element) {

    // Barra de propiedades
    const editorBar = document.getElementById("editor-bar");

    // Muestra el panel de propiedades
    editorBar.style.visibility = "visible";

    // Panel de propiedades
    editorBar.innerHTML = "";

    // Propiedades de la fecha
    if(element.classList.contains("editor-date")) {
        dateFormatproperty(element, editorBar);
        propertySeparator(editorBar);
    }

    // Propiedades separador
    if (element.classList.contains("editor-divider")) {
        dividerProperties(element, editorBar);
        return;
    }

    // Propiedades de texto
    if (!element.classList.contains("editor-logo")) {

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

        // Propiedades del separador
        propertySeparator(editorBar);

        // Propiedades comúnes
        colorProperty(element, editorBar, "color");

    } else {

        // Propiedades del selector de imagen
        imageProperty(element, editorBar);

        // Propiedades del separador
        propertySeparator(editorBar);
    }

    // Propiedades comúnes
    colorProperty(element, editorBar, "backgroundColor");

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de borde
    colorProperty(element, editorBar, "borderColor")
    borderStyleProperty(element, editorBar);
    borderWidthProperty(element, editorBar);
    borderRadiusProperty(element, editorBar);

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