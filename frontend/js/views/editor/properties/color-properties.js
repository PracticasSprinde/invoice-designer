// Función para cambiar el color en la barra de propiedades
function colorProperty(element, editorBar, property, existingButton = null) {

    // Obtener los elementos a los que aplicar el color
    const targets = getColorTargets(element, property);

    // Obtener el primer elemento como referencia
    const targetElement = targets[0];

    // Contenedor del color
    const colorGroup = document.createElement("div");
    colorGroup.classList.add("font-color-group");

    // Crear el botón de color
    const colorButton = createColorButton(property, existingButton);

    // Obtener el color actual
    const currentColor = getCurrentColor(targetElement, property);
    const isTransparent = currentColor === "transparent";

    // Obtener el indicador de color
    const colorLine = colorButton.querySelector(".font-color-line, .sheet-color-circle");

    // Actualizar el indicador de color
    updateColorIndicator(colorLine, currentColor);

    // Panel de colores
    const colorPanel = document.createElement("div");
    colorPanel.classList.add("font-color-panel");

    // Colores disponibles
    const colors = availableColors;

    // Cuadrícula
    const colorGrid = document.createElement("div");
    colorGrid.classList.add("font-color-grid");

    // Función para aplicar un color
    function applyColor(color) {

        // Obtener elemento activo
        const activeElement = getActiveColorElement(element);

        // Aplicar el color al elemento
        applyElementColor(activeElement, property, color);

        // Actualizar el indicador de color
        updateColorIndicator(colorLine, color);

        // Actualizar el color seleccionado
        updateSelectedColor(colorPanel, color);

        // Cerrar el panel
        colorPanel.classList.remove("show");

        // Guardar cambio en el historial
        saveHistory();
    }

    // Mostrar la opción transparente excepto para la hoja
    if (!element.classList.contains("invoice-sheet")) {

        // Añadir botón transparente
        colorPanel.appendChild(createTransparentOption(applyColor));

        // Línea separadora de colores
        const colorSeparator = document.createElement("div");
        colorSeparator.classList.add("color-separator");
        colorPanel.appendChild(colorSeparator);
    }

    // Crear botones de colores
    colors.forEach(function (color) {

        colorGrid.appendChild(createColorOption(color, applyColor));
    });

    colorPanel.appendChild(colorGrid);

    // Crear panel de colores
    createCustomColorPanel(colorPanel, currentColor, isTransparent, applyColor);

    // Añadir elementos
    if (existingButton) {

        // Colocar el panel junto al botón existente
        existingButton.after(colorGroup);
        colorGroup.appendChild(colorButton);
        colorGroup.appendChild(colorPanel);

    } else {

        // Añadir el selector a la barra de propiedades
        colorGroup.appendChild(colorButton);
        colorGroup.appendChild(colorPanel);
        editorBar.appendChild(colorGroup);
    }

    // Abrir y cerrar panel
    colorButton.addEventListener("click", function () {

        // Obtener elemento activo
        const activeElement = getActiveColorElement(element);

        // Guardar resultado
        const activeTargets = getColorTargets(activeElement, property);

        // Obtener el color actual
        const color = getCurrentColor(activeTargets[0], property);

        // Marcar el color seleccionado
        updateSelectedColor(colorPanel, color);

        // Abrir o cerrar el panel
        togglePropertyPanel(colorPanel, editorBar);
    });
}

// Obtener elemento para aplicar color de fondo
function getActiveColorElement(element) {

    // Comprobar si el elemento es la hoja
    if (element.classList.contains("invoice-sheet")) {
        return document.querySelector(".invoice-pages .invoice-sheet.active-sheet");
    }

    return element;
}

// Obtener color acutual
function getCurrentColor(targetElement, property) {

    // Obtener el color actual del borde de una celda
    if (property === "--table-border-color" && targetElement.matches("td, th")) {
        return rgbToHex(
            getTableBorderValue(targetElement.closest(".sheet-element"), property)
        );
    }

    // Variable personalizada
    const isCustomProperty = property.startsWith("--");

    // Obtener color actual de la propiedad
    const computedColor = isCustomProperty
        ? window.getComputedStyle(targetElement).getPropertyValue(property).trim()
        : window.getComputedStyle(targetElement)[property];

    // Comprobar si es transparente
    const isTransparent = computedColor === "rgba(0, 0, 0, 0)" || computedColor === "transparent";

    // Devolver color o transparencia
    return isTransparent ? "transparent" : rgbToHex(computedColor);

}

// Función para actualizar el indicador (barra) de color
function updateColorIndicator(colorLine, color) {

    // Comprobar si existe el indicador de color
    if (colorLine) {

        // Actualizar el indicador de color
        colorLine.style.backgroundColor = color;

        // Añadir o quitar transparencia
        colorLine.classList.toggle("is-transparent", color === "transparent");
    }


}

// Función para crear los botones de colores del panel
function createColorOption(color, applyColor) {

    // Crea el botón del color
    const colorOption = document.createElement("button");
    colorOption.type = "button";
    colorOption.classList.add("font-color-option");
    colorOption.style.backgroundColor = color;
    colorOption.dataset.color = color;
    colorOption.title = color;

    colorOption.addEventListener("click", function () {
        applyColor(color);
    });

    return colorOption;
}

// Función para marcar el color seleccionado en el panel
function updateSelectedColor(colorPanel, color) {

    // Obtener todos los botones de colores
    const colorOptions = colorPanel.querySelectorAll("[data-color]");

    // Recorrer los botones de colores
    colorOptions.forEach(function (option) {

        // Comprobar si coincide con el color actual
        const isSelected = option.dataset.color.toLowerCase() === color.toLowerCase();

        // Añadir o quitar la clase de selección
        option.classList.toggle("selected-color", isSelected);
    });

}

// Función para crear el botón de color de la barra de propiedades
function createColorButton(property, existingButton = null) {

    // Botón de color
    const colorButton = existingButton || document.createElement("button");

    // Configurar el botón si no existe previamente
    if (!existingButton) {

        colorButton.type = "button";
        colorButton.classList.add("font-color-button");

        // Botón según la propiedad de color
        if (property === "color") {
            colorButton.innerHTML = '<span>A</span><span class="font-color-line"></span>';
            colorButton.dataset.i18nTitle = "editor.fontColor";
            colorButton.title = i18next.t("editor.fontColor");

        } else if (property === "backgroundColor") {
            colorButton.innerHTML = '<i class="bi bi-paint-bucket"></i><span class="font-color-line"></span>';
            colorButton.dataset.i18nTitle = "editor.backgroundColor";
            colorButton.title = i18next.t("editor.backgroundColor");

        } else if (property === "borderColor" || property === "--table-border-color") {
            colorButton.innerHTML = '<i class="bi bi-pencil"></i><span class="font-color-line"></span>';
            colorButton.dataset.i18nTitle = "editor.borderColor";
            colorButton.title = i18next.t("editor.borderColor");
        }
    }

    // Devolver el botón de color
    return colorButton;

}

// Función para el color transparente
function createTransparentOption(applyColor) {

    // Botón de color transparente
    const transparentButton = document.createElement("button");
    transparentButton.type = "button";
    transparentButton.classList.add("transparent-color-button");
    transparentButton.dataset.color = "transparent";
    transparentButton.innerHTML = `
        <span class="transparent-color-icon"></span>
        <span data-i18n="editor.transparent">${i18next.t("editor.transparent")}</span>
    `;

    // Aplicar color transparente
    transparentButton.addEventListener("click", function () {
        applyColor("transparent");
    });

    // Devolver el botón transparente
    return transparentButton;

}

// Función para crear el panel de colores
function createCustomColorPanel(colorPanel, currentColor, isTransparent, applyColor) {

    // Colores personalizados guardados
    const customColors = JSON.parse(
        localStorage.getItem("invoiceDesignerCustomColors") || "[]"
    );

    // Cuadrícula de colores personalizados
    const customGrid = document.createElement("div");
    customGrid.classList.add("font-color-grid");

    // Función para añadir un color personalizado
    function addCustomColor(color) {

        // Evita colores duplicados
        if (customColors.includes(color)) {
            return;
        }

        customColors.push(color);

        // Guarda los colores
        localStorage.setItem(
            "invoiceDesignerCustomColors",
            JSON.stringify(customColors)
        );

        // Crear el botón del nuevo color
        customGrid.appendChild(createColorOption(color, applyColor));
    }

    // Recuperar colores guardados
    customColors.forEach(function (color) {
        customGrid.appendChild(createColorOption(color, applyColor));
    });

    // Botón de color personalizado
    const customButton = document.createElement("button");
    customButton.type = "button";
    customButton.classList.add("font-color-custom");
    customButton.innerHTML = `
        <span class="custom-color-icon"><i class="bi bi-plus"></i></span>
        <span data-i18n="editor.customColor">${i18next.t("editor.customColor")}</span>
    `;

    // Selector personalizado
    const customColor = document.createElement("input");
    customColor.type = "color";
    customColor.value = isTransparent ? "#000000" : currentColor;
    customColor.classList.add("font-color-custom-input");

    // Abrir selector de color personalizado
    customButton.addEventListener("click", function () {
        customColor.click();
    });

    // Guardar y aplicar el nuevo color
    customColor.addEventListener("change", function () {
        addCustomColor(customColor.value);
        applyColor(customColor.value);
    });

    // Línea separadora de colores personalizados
    const customSeparator = document.createElement("div");
    customSeparator.classList.add("color-separator");
    colorPanel.appendChild(customSeparator);

    // Añadir elementos al panel
    colorPanel.appendChild(customButton);
    colorPanel.appendChild(customGrid);
    colorPanel.appendChild(customColor);

}

// Función para obtener los elementos a los que aplicar el color
function getColorTargets(element, property) {

    // Comprobar si es una variable CSS personalizada
    const isCustomProperty = property.startsWith("--");

    // Obtener el destino del color del borde
    if (property === "--table-border-color") {

        // Obtener las celdas seleccionadas
        const selectedCells = element.querySelectorAll(".cell-selected");

        // Devolver las celdas si existe una selección
        if (selectedCells.length > 0) {
            return selectedCells;
        }

        // Devolver la tabla completa
        return [element.querySelector("table")];
    }

    // Devolver la tabla para otras variables CSS personalizadas
    if (isCustomProperty) {
        return [element.querySelector("table")];
    }

    // Devolver el elemento si es la hoja o el color del borde
    if (element.classList.contains("invoice-sheet") || property === "borderColor") {
        return [element];
    }

    // Obtener los elementos seleccionados
    return getPropertyTargets(element);
}

// Función para aplicar el color al elemento
function applyElementColor(element, property, color) {

    // Aplicar el color a los bordes de la tabla
    if (property === "--table-border-color") {
        applyTableBorderProperty(element, property, color);
        return;
    }

    // Obtener los elementos a los que aplicar el color
    const targets = getColorTargets(element, property);

    // Comprobar si es una variable CSS personalizada
    const isCustomProperty = property.startsWith("--");

    // Recorrer los elementos
    targets.forEach(function (target) {

        // Aplicar color seleccionado
        if (isCustomProperty) {
            target.style.setProperty(property, color);
        } else {
            target.style[property] = color;
        }
    });

    // Activar el borde al seleccionar un color
    if (property === "borderColor" && color !== "transparent") {

        if (window.getComputedStyle(element).borderStyle === "none") {
            element.style.borderStyle = "solid";
        }
    }
}

// Convierte RGB a hexadecimal
function rgbToHex(rgb) {

    // Si empieza por # devuelve color rgb
    if (rgb.startsWith("#")) {
        return rgb;
    }

    // Si es aigual a trasnparent devuelve trasnparent
    if (rgb === "transparent") {
        return "transparent";
    }

    const values = rgb.match(/\d+/g);

    return "#" + values.slice(0, 3).map(function (value) {
        return Number(value).toString(16).padStart(2, "0");
    }).join("");
}