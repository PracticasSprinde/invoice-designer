// Función para mostrar la barra de propiedades
function showProperties(element) {

    // Barra de propiedades
    const editorBar = document.getElementById("editor-bar");

    // Muestra el panel de propiedades
    editorBar.style.visibility = "visible";

    // Panel de propiedades
    editorBar.innerHTML = "";

    //propiedades separador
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

// ==================================================
// FUNCIONES DE TEXTO
// ==================================================

// Función para cambiar el tipo de fuente
function fontFamilyProperty(element, editorBar) {

    //Tipo de fuente
    const fontFamily = document.createElement("select");

    // Opciones de fuentes
    const fonts = availableFonts;

    fonts.forEach(function (font) {

        const option = document.createElement("option");
        option.value = font;
        option.textContent = font;

        fontFamily.appendChild(option);

    });

    // Fuente actual
    fontFamily.value = window.getComputedStyle(element).fontFamily.split(",")[0].replace(/['"]/g, "");

    fontFamily.title = "Fuente"; // ToolTip

    // Añade input a bar
    editorBar.appendChild(fontFamily);

    // Cambia tamaño de fuente
    fontFamily.addEventListener("change", function () {
        element.style.fontFamily = fontFamily.value;
    });
}

// Función para cambiar el tamaño de fuente
function fontSizeProperty(element, editorBar) {

    // Contenedor del tamaño de fuente
    const fontSizeGroup = document.createElement("div");
    fontSizeGroup.classList.add("font-size-group");

    // Boton reducir tamaño
    const decrease = document.createElement("button");
    decrease.textContent = "−";
    decrease.title = "Reducir tamaño";

    // Tamaño de fuente
    const fontSize = document.createElement("input");
    fontSize.type = "number";
    fontSize.min = "1";
    fontSize.value = parseInt(window.getComputedStyle(element).fontSize);
    fontSize.title = "Tamaño de fuente";

    // Boton aumentar tamaño
    const increase = document.createElement("button");
    increase.textContent = "+";
    increase.title = "Aumentar tamaño";

    // Añade los elementos al grupo
    fontSizeGroup.appendChild(decrease);
    fontSizeGroup.appendChild(fontSize);
    fontSizeGroup.appendChild(increase);

    // Añade el grupo a la barra
    editorBar.appendChild(fontSizeGroup);

    // Cambia tamaño de fuente
    fontSize.addEventListener("input", function () {
        element.style.fontSize = fontSize.value + "px";
    });

    // Reduce tamaño de fuente
    decrease.addEventListener("click", function () {
        fontSize.value = Math.max(1, Number(fontSize.value) - 1);
        element.style.fontSize = fontSize.value + "px";
    });

    // Aumenta tamaño de fuente
    increase.addEventListener("click", function () {
        fontSize.value = Number(fontSize.value) + 1;
        element.style.fontSize = fontSize.value + "px";
    });
}

// Función para aplicar bold
function fontBoldProperty(element, editorBar) {

    // Boton Bold
    const bold = document.createElement("button");
    bold.textContent = "B";
    bold.title = "Negrita";

    //Comprobar si esta activo
    if (window.getComputedStyle(element).fontWeight >= "700") {
        bold.classList.add("active");
    }

    // Aplica negrita
    bold.addEventListener("click", function () {
        const isBold = window.getComputedStyle(element).fontWeight === "700";
        element.style.fontWeight = isBold ? "normal" : "bold";

        bold.classList.toggle("active");
    });

    // Añade boton a bar
    editorBar.appendChild(bold);
}

// Función para aplicar italic
function fontItalicProperty(element, editorBar) {

    //Estilo de fuente
    const italic = document.createElement("button");
    italic.textContent = "I";
    italic.title = "Cursiva"; // ToolTip

    //Comprobar si esta activo
    if (window.getComputedStyle(element).fontStyle === "italic") {
        italic.classList.add("active");
    }

    // Cambia tamaño de fuente
    italic.addEventListener("click", function () {
        const isItalic = window.getComputedStyle(element).fontStyle === "italic";
        element.style.fontStyle = isItalic ? "normal" : "italic";

        italic.classList.toggle("active");
    });

    // Añade boton a bar
    editorBar.appendChild(italic);
}

// Función para aplicar underline
function fontUnderlineProperty(element, editorBar) {

    //Estilo de fuente
    const underline = document.createElement("button");
    underline.textContent = "U";
    underline.title = "Subrayado"; // ToolTip

    //Comprobar si esta activo
    if (window.getComputedStyle(element).textDecorationLine.includes("underline")) {
        underline.classList.add("active");
    }

    // Cambia tamaño de fuente
    underline.addEventListener("click", function () {
        const isUnderline = window.getComputedStyle(element).textDecorationLine.includes("underline");
        element.style.textDecoration = isUnderline ? "none" : "underline";

        underline.classList.toggle("active");
    });

    // Añade boton a bar
    editorBar.appendChild(underline);
}

// Función para cambiar la alineación del texto
function textAlignProperty(element, editorBar) {

    // Contenedor de alineación
    const alignGroup = document.createElement("div");
    alignGroup.classList.add("text-align-group");

    // Botón principal
    const alignButton = document.createElement("button");
    alignButton.type = "button";
    alignButton.title = "Alineación";

    // Panel de alineación
    const alignPanel = document.createElement("div");
    alignPanel.classList.add("text-align-panel");

    // Opciones de alineación
    const alignments = [
        { value: "left", icon: "bi-text-left", title: "Izquierda" },
        { value: "center", icon: "bi-text-center", title: "Centrado" },
        { value: "right", icon: "bi-text-right", title: "Derecha" },
        { value: "justify", icon: "bi-justify", title: "Justificado" }
    ];

    // Alineación actual
    let currentAlign = window.getComputedStyle(element).textAlign;

    // Función para actualizar el botón principal
    function updateAlignButton() {

        const alignment = alignments.find(function (item) {
            return item.value === currentAlign;
        }) || alignments[0];

        alignButton.innerHTML = `<i class="bi ${alignment.icon}"></i>`;
    }

    updateAlignButton();

    // Crear botones de alineación
    alignments.forEach(function (alignment) {

        const button = document.createElement("button");
        button.type = "button";
        button.title = alignment.title;
        button.innerHTML = `<i class="bi ${alignment.icon}"></i>`;

        // Cambia la alineación
        button.addEventListener("click", function () {

            currentAlign = alignment.value;
            element.style.textAlign = currentAlign;

            updateAlignButton();

            alignPanel.classList.remove("show");
        });

        alignPanel.appendChild(button);
    });

    // Añadir elementos
    alignGroup.appendChild(alignButton);
    alignGroup.appendChild(alignPanel);
    editorBar.appendChild(alignGroup);

    // Abrir y cerrar panel
    alignButton.addEventListener("click", function () {
        togglePropertyPanel(alignPanel, editorBar);
    });
}


// ==================================================
// FUNCIONES DE COMUNES
// ==================================================

// Función para cambiar las propiedades de color
function colorProperty(element, editorBar, property, existingButton = null) {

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

        } else if (property === "borderColor") {
            colorButton.innerHTML = '<i class="bi bi-border-outer"></i><span class="font-color-line"></span>';
            colorButton.title = "Color del borde";
        }
    }

    // Color actual de la propiedad
    const computedColor = window.getComputedStyle(element)[property];

    // Comprobar si el color es transparente
    const isTransparent = computedColor === "rgba(0, 0, 0, 0)";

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

        element.style[property] = color;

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
        const computedColor = window.getComputedStyle(element)[property];

        // Comprobar si el color es transparente
        const color = computedColor === "rgba(0, 0, 0, 0)"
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

    const values = rgb.match(/\d+/g);

    return "#" + values.slice(0, 3).map(function (value) {
        return Number(value).toString(16).padStart(2, "0");
    }).join("");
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


// ==================================================
// FUNCIONES DE LOGO
// ==================================================

// Función para cambiar la imagen del logo
function imageProperty(element, editorBar) {

    // Botón selector de imagen
    const imageButton = document.createElement("button");

    imageButton.type = "button";
    imageButton.classList.add("image-property-button");
    imageButton.title = "Seleccionar imagen";

    // Icono y texto del botón
    imageButton.innerHTML = `<i class="bi bi-image"></i><span>Seleccionar imagen</span>`;

    // Añadir botón a la barra
    editorBar.appendChild(imageButton);

    // Abrir selector de imagen
    imageButton.addEventListener("click", function () {

        openLogoImage(element);
    });

}

// Función para cambiar el tipo de borde
function borderStyleProperty(element, editorBar, property = "borderStyle") {

    // Contenedor del tipo de borde
    const borderGroup = document.createElement("div");
    borderGroup.classList.add("border-style-group");

    // Botón del tipo de borde
    const borderButton = document.createElement("button");
    borderButton.type = "button";
    borderButton.classList.add("border-style-button");
    borderButton.title = "Tipo de borde";

    //Icono del botón
    borderButton.innerHTML = '<i class="bi bi-border-style"></i>';

    // Panel de tipos de borde
    const borderPanel = document.createElement("div");
    borderPanel.classList.add("border-style-panel");

    // Tipos de borde disponibles
    const borderStyles = ["none", "solid", "dashed", "dotted", "double"];

    // Crear opciones
    borderStyles.forEach(function (style) {

        // Botón del tipo de borde
        const borderOption = document.createElement("button");
        borderOption.type = "button";
        borderOption.classList.add("border-style-option");
        borderOption.title = style;

        // Línea borde
        const borderLine = document.createElement("span");
        borderLine.classList.add("border-style-line");
        borderLine.style.borderTopStyle = style;

        // Mostrar texto cuando no hay borde
        if (style === "none") {
            borderLine.textContent = "Sin borde";
        }

        // Añadir la línea al botón
        borderOption.appendChild(borderLine);

        // Aplicar el tipo de borde seleccionado
        borderOption.addEventListener("click", function () {

            // Cambiar el tipo de borde del elemento
            if (style === "none") {
                element.style[property] = "solid";
                element.style.borderColor = "transparent";
            } else {
                element.style[property] = style;

                // Grosor mínimo para el borde doble
                if (style === "double") {

                    // Obtener la propiedad del grosor
                    const widthProperty = property === "borderTopStyle"
                        ? "borderTopWidth"
                        : "borderWidth";

                    // Obtener el grosor actual
                    const currentWidth = parseFloat(window.getComputedStyle(element)[widthProperty]);

                    // Ajustar el grosor únicamente si es inferior a 3px
                    if (currentWidth < 3) {
                        element.style[widthProperty] = "3px";
                    }
                }
            }

            // Cerrar el panel
            borderPanel.classList.remove("show");

            // Actualizar la barra de propiedades
            showProperties(element);
        });

        // Añadir el botón al panel
        borderPanel.appendChild(borderOption);

    });

    // Añadir elementos a la barra de propiedades
    borderGroup.appendChild(borderButton);
    borderGroup.appendChild(borderPanel);
    editorBar.appendChild(borderGroup);

    // Abrir y cerrar el panel de tipos de borde
    borderButton.addEventListener("click", function () {
        togglePropertyPanel(borderPanel, editorBar);
    });
}

// Función para cambiar el grosor del borde
function borderWidthProperty(element, editorBar, property = "borderWidth") {

    // Contenedor del grosor del borde
    const widthGroup = document.createElement("div");
    widthGroup.classList.add("border-width-group");

    // Botón del grosor del borde
    const widthButton = document.createElement("button");
    widthButton.type = "button";
    widthButton.classList.add("border-width-button");
    widthButton.title = "Grosor del borde";

    // Icono del botón
    widthButton.innerHTML = '<i class="bi bi-border-width"></i>';

    // Panel de grosores
    const widthPanel = document.createElement("div");
    widthPanel.classList.add("border-width-panel");

    // Grosores disponibles
    const borderWidths = [1, 2, 3, 4, 5, 6, 8, 10, 12];

    // Crear opciones
    borderWidths.forEach(function (width) {

        // Botón del grosor
        const widthOption = document.createElement("button");
        widthOption.type = "button";
        widthOption.classList.add("border-width-option");
        widthOption.title = width + "px";

        // Línea del grosor
        const widthLine = document.createElement("span");
        widthLine.classList.add("border-width-line");
        widthLine.style.borderTopWidth = width + "px";

        // Texto del grosor
        const widthText = document.createElement("span");
        widthText.textContent = width + " px";

        // Añadir elementos al botón
        widthOption.appendChild(widthLine);
        widthOption.appendChild(widthText);

        // Aplicar el grosor seleccionado
        widthOption.addEventListener("click", function () {

            // Obtener el tipo de borde correspondiente
            const styleProperty = property === "borderTopWidth"
                ? "borderTopStyle"
                : "borderStyle";

            const borderStyle = window.getComputedStyle(element)[styleProperty];

            // Evitar grosores inferiores a 3px en bordes dobles
            if (borderStyle === "double" && width < 3) {
                return;
            }

            // Cambiar el grosor del borde
            element.style[property] = width + "px";

            // Cerrar el panel
            widthPanel.classList.remove("show");
        });

        // Añadir opción al panel
        widthPanel.appendChild(widthOption);
    });

    // Añadir elementos a la barra de propiedades
    widthGroup.appendChild(widthButton);
    widthGroup.appendChild(widthPanel);
    editorBar.appendChild(widthGroup);

    // Abrir y cerrar el panel
    widthButton.addEventListener("click", function () {
        togglePropertyPanel(widthPanel, editorBar);
    });
}

// Función para cambiar redonde de esquinas del borde
function borderRadiusProperty(element, editorBar) {

    // Contenedor del redondeo del borde
    const radiusGroup = document.createElement("div");
    radiusGroup.classList.add("border-radius-group");

    // Botón del redondeo
    const radiusButton = document.createElement("button");
    radiusButton.type = "button";
    radiusButton.classList.add("border-radius-button");
    radiusButton.title = "Redondeado del borde";

    //Icono del botón
    radiusButton.innerHTML = '<i class="bi bi-app"></i>';

    // panel del redondeo
    const radiusPanel = document.createElement("div");
    radiusPanel.classList.add("border-radius-panel");

    // Radius
    const borderRadius = ["0px", "2px", "4px", "6px", "8px", "10px", "15px", "20px", "30px", "50%"];

    // Opciones
    borderRadius.forEach(function (radius) {

        // Botón 
        const radiusOption = document.createElement("button");
        radiusOption.type = "button";
        radiusOption.classList.add("border-radius-option");
        radiusOption.title = radius;

        // Figura
        const radiusShape = document.createElement("span");
        radiusShape.classList.add("border-radius-shape");
        radiusShape.style.borderRadius = radius;

        // Texto
        const radiusText = document.createElement("span");
        radiusText.textContent = radius;

        //Añadir elementos
        radiusOption.appendChild(radiusShape);
        radiusOption.appendChild(radiusText);

        // Aplicar redondeo seleccionado
        radiusOption.addEventListener("click", function () {

            // Cambiar redondeo
            element.style.borderRadius = radius;

            //Cerrar el panel
            radiusPanel.classList.remove("show");
        });

        // Añadir opción a panel
        radiusPanel.appendChild(radiusOption);
    });

    // Añadir elementos a properties-bar
    radiusGroup.appendChild(radiusButton);
    radiusGroup.appendChild(radiusPanel);
    editorBar.appendChild(radiusGroup);

    // Abrir y cerrar panel
    radiusButton.addEventListener("click", function () {
        togglePropertyPanel(radiusPanel, editorBar);

    });
}


// ==================================================
// FUNCIONES DE DIVIDER
// ==================================================

function dividerProperties(element, editorBar) {

    // Color del separador
    colorProperty(element, editorBar, "borderColor");

    // Tipo de línea
    borderStyleProperty(element, editorBar, "borderTopStyle");

    // Grosor de la línea
    borderWidthProperty(element, editorBar, "borderTopWidth");
}


