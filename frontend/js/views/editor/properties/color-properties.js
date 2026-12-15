// Función para cambiar el color en la barra de propiedades
function colorProperty(element, editorBar, property, existingButton = null) {

    // Comprobar si es una variable CSS personalizada
    const isCustomProperty = property.startsWith("--");

    // Obtiene tabla si es una variable css
    const targetElement = isCustomProperty ? element.querySelector("table") : element;

    // Contenedor del color
    const colorGroup = document.createElement("div");
    colorGroup.classList.add("font-color-group");

    // Botón de color
    const colorButton = existingButton || document.createElement("button");

    // Configurar el botón si no existe previamente
    if (!existingButton) {

        colorButton.type = "button";
        colorButton.classList.add("font-color-button");

        // Botón según la propiedad de color
        if (property === "color") {
            colorButton.innerHTML = '<span>A</span><span class="font-color-line"></span>';
            colorButton.title = "Color de fuente";

        } else if (property === "backgroundColor") {
            colorButton.innerHTML = '<i class="bi bi-paint-bucket"></i><span class="font-color-line"></span>';
            colorButton.title = "Color de fondo";

        } else if (property === "borderColor" || property === "--table-border-color") {
            colorButton.innerHTML = '<i class="bi bi-pencil"></i><span class="font-color-line"></span>';
            colorButton.title = "Color del borde";
        }
    }

    // Color actual de la propiedad
    const computedColor = isCustomProperty
        ? window.getComputedStyle(targetElement).getPropertyValue(property).trim()
        : window.getComputedStyle(targetElement)[property];

    // Comprobar si el color es transparente
    const isTransparent = computedColor === "rgba(0, 0, 0, 0)" || computedColor === "transparent";

    // Obtener el color actual
    const currentColor = isTransparent ? "transparent" : rgbToHex(computedColor);

    // Obtener el indicador de color
    const colorLine = colorButton.querySelector(".font-color-line, .sheet-color-circle");

    // Comprobar si existe el indicador de color
    if (colorLine) {

        // Mostrar el color actual
        colorLine.style.backgroundColor = currentColor;

        // Comprobar si el color actual es transparente
        if (currentColor === "transparent") {
            colorLine.classList.add("is-transparent");
        }
    }

    // Panel de colores
    const colorPanel = document.createElement("div");
    colorPanel.classList.add("font-color-panel");

    // Colores disponibles
    const colors = availableColors;

    // Título
    const themeTitle = document.createElement("p");
    colorPanel.appendChild(themeTitle);

    // Cuadrícula
    const colorGrid = document.createElement("div");
    colorGrid.classList.add("font-color-grid");

    // Función para marcar el color seleccionado
    function updateSelectedColor(color) {

        // Obtener todos los botones de colores
        const colorOptions = colorPanel.querySelectorAll("[data-color]");

        // Recorrer los botones de colores
        colorOptions.forEach(function (option) {

            // Eliminar la selección anterior
            option.classList.remove("selected-color");

            // Comprobar si coincide con el color actual
            if (option.dataset.color.toLowerCase() === color.toLowerCase()) {
                option.classList.add("selected-color");
            }
        });
    }

    // Función para aplicar un color
    function applyColor(color) {

        // Aplicar color seleccionado
        if (isCustomProperty) {
            targetElement.style.setProperty(property, color);
        } else {
            targetElement.style[property] = color;
        }

        // Activar el borde al seleccionar un color
        if (property === "borderColor" && color !== "transparent") {

            // Comprobar si el elemento no tiene borde
            if (window.getComputedStyle(element).borderStyle === "none") {
                element.style.borderStyle = "solid";
            }
        }

        // Comprobar si existe el indicador de color
        if (colorLine) {

            // Actualizar el indicador de color
            colorLine.style.backgroundColor = color;

            // Comprobar si el color es transparente
            if (color === "transparent") {
                colorLine.classList.add("is-transparent");
            } else {
                colorLine.classList.remove("is-transparent");
            }
        }

        // Actualizar el color seleccionado
        updateSelectedColor(color);

        // Cerrar el panel
        colorPanel.classList.remove("show");
    }

    // Mostrar la opción transparente excepto para la hoja
    if (!element.classList.contains("invoice-sheet")) {

        // Botón de color transparente
        const transparentButton = document.createElement("button");
        transparentButton.type = "button";
        transparentButton.classList.add("transparent-color-button");
        transparentButton.dataset.color = "transparent";
        transparentButton.innerHTML = `<span class="transparent-color-icon"></span><span>Transparente</span>`;

        // Aplicar color transparente
        transparentButton.addEventListener("click", function () {
            applyColor("transparent");
        });

        // Añadir botón al panel
        colorPanel.appendChild(transparentButton);

        // Línea separadora de colores
        const colorSeparator = document.createElement("div");
        colorSeparator.classList.add("color-separator");
        colorPanel.appendChild(colorSeparator);
    }

    // Crear botones de colores
    colors.forEach(function (color) {

        const colorOption = document.createElement("button");
        colorOption.type = "button";
        colorOption.classList.add("font-color-option");
        colorOption.style.backgroundColor = color;
        colorOption.dataset.color = color;
        colorOption.title = color;

        colorOption.addEventListener("click", function () {
            applyColor(color);
        });

        colorGrid.appendChild(colorOption);
    });

    colorPanel.appendChild(colorGrid);

    // Colores personalizados guardados
    const customColors = JSON.parse(
        localStorage.getItem("invoiceDesignerCustomColors") || "[]"
    );

    // Cuadrícula de colores personalizados
    const customGrid = document.createElement("div");
    customGrid.classList.add("font-color-grid");

    // Función para crear un botón de color personalizado
    function createCustomColor(color) {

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

        customGrid.appendChild(colorOption);
    }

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
        createCustomColor(color);
    }

    // Recuperar colores guardados
    customColors.forEach(function (color) {
        createCustomColor(color);
    });

    // Botón de color personalizado
    const customButton = document.createElement("button");
    customButton.type = "button";
    customButton.classList.add("font-color-custom");
    customButton.innerHTML = `<span class="custom-color-icon"><i class="bi bi-plus"></i></span><span>Color personalizado</span>`;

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

        // Obtener el color actual de la propiedad
        const computedColor = isCustomProperty
            ? window.getComputedStyle(targetElement).getPropertyValue(property).trim()
            : window.getComputedStyle(targetElement)[property];

        // Comprobar si el color es transparente
        const color = computedColor === "rgba(0, 0, 0, 0)" || computedColor === "transparent"
            ? "transparent"
            : rgbToHex(computedColor);

        // Marcar el color seleccionado
        updateSelectedColor(color);

        // Abrir o cerrar el panel
        togglePropertyPanel(colorPanel, editorBar);
    });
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