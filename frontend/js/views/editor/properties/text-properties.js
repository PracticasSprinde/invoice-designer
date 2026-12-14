// // Función para cambiar el tipo de fuente
// function fontFamilyProperty(element, editorBar) {

//     //Tipo de fuente
//     const fontFamily = document.createElement("select");

//     // Opciones de fuentes
//     const fonts = availableFonts;

//     fonts.forEach(function (font) {

//         const option = document.createElement("option");
//         option.value = font;
//         option.textContent = font;

//         fontFamily.appendChild(option);

//     });

//     // Fuente actual
//     fontFamily.value = window.getComputedStyle(element).fontFamily.split(",")[0].replace(/['"]/g, "");

//     fontFamily.title = "Fuente"; // ToolTip

//     // Añade input a bar
//     editorBar.appendChild(fontFamily);

//     // Cambia tamaño de fuente
//     fontFamily.addEventListener("change", function () {
//         element.style.fontFamily = fontFamily.value;
//     });
// }

// Función para cambiar el tipo de fuente
function fontFamilyProperty(element, editorBar) {

    // Contenedor del selector de fuente
    const fontGroup = document.createElement("div");
    fontGroup.classList.add("font-family-group");

    // Botón del selector de fuente
    const fontButton = document.createElement("button");
    fontButton.type = "button";
    fontButton.classList.add("font-family-button");
    fontButton.title = "Fuente";

    // Obtener la fuente actual
    const currentFont = window.getComputedStyle(element).fontFamily.split(",")[0].replace(/['"]/g, "");

    // Mostrar la fuente actual y el icono
    fontButton.innerHTML = '<span class="font-family-name">' + currentFont + '</span><i class="bi bi-chevron-down"></i>';

    // Panel de fuentes
    const fontPanel = document.createElement("div");
    fontPanel.classList.add("font-family-panel");

    // Buscador de fuentes
    const fontSearch = document.createElement("input");
    fontSearch.type = "text";
    fontSearch.classList.add("font-family-search");
    fontSearch.placeholder = "Buscar fuente...";
    fontSearch.autocomplete = "off";

    // Añadir buscador al panel
    fontPanel.appendChild(fontSearch);

    // Crear opciones de fuentes
    availableFonts.forEach(function (font) {

        // Botón de la fuente
        const fontOption = document.createElement("button");
        fontOption.type = "button";
        fontOption.classList.add("font-family-option");
        fontOption.textContent = font;

        // Mostrar cada fuente con su propia tipografía
        fontOption.style.fontFamily = font;

        // Marcar como activa la fuente actual
        if (font === currentFont) {
            fontOption.classList.add("active");
        }

        // Cambiar la fuente seleccionada
        fontOption.addEventListener("click", function () {

            // Aplicar la fuente al elemento
            element.style.fontFamily = font;

            // Actualizar el botón principal
            fontButton.querySelector(".font-family-name").textContent = font;

            // Obtener todas las opciones de fuentes
            const options = fontPanel.querySelectorAll(".font-family-option");

            // Eliminar el estado activo de todas las opciones
            options.forEach(function (option) {
                option.classList.remove("active");
            });

            // Marcar como activa la fuente seleccionada
            fontOption.classList.add("active");

            // Cerrar el panel
            fontPanel.classList.remove("show");
        });

        // Añadir la opción al panel
        fontPanel.appendChild(fontOption);
    });

    // Filtrar las fuentes mientras se escribe
    fontSearch.addEventListener("input", function () {

        // Obtener el texto de búsqueda
        const search = fontSearch.value.toLowerCase().trim();

        // Obtener todas las opciones de fuentes
        const options = fontPanel.querySelectorAll(".font-family-option");

        // Filtrar las opciones
        options.forEach(function (option) {

            const fontName = option.textContent.toLowerCase();

            if (fontName.includes(search)) {
                option.style.display = "";
            } else {
                option.style.display = "none";
            }
        });
    });

    // Añadir elementos a la barra de propiedades
    fontGroup.appendChild(fontButton);
    fontGroup.appendChild(fontPanel);
    editorBar.appendChild(fontGroup);

    // Abrir y cerrar el panel de fuentes
    fontButton.addEventListener("click", function () {
        togglePropertyPanel(fontPanel, editorBar);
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
    alignButton.classList.add("text-align-button");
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

    // Ajustar la alineación inicial
    if (currentAlign === "start") {
        currentAlign = "left";
    }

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

        // Marcar como activa la alineación actual
        if (alignment.value === currentAlign) {
            button.classList.add("active");
        }

        // Cambia la alineación
        button.addEventListener("click", function () {

            currentAlign = alignment.value;
            element.style.textAlign = currentAlign;

            // Actualizar el botón principal
            updateAlignButton();

            // Obtener todas las opciones de alineación
            const options = alignPanel.querySelectorAll("button");

            // Eliminar el estado activo de todas las opciones
            options.forEach(function (option) {
                option.classList.remove("active");
            });

            // Marcar como activa la opción seleccionada
            button.classList.add("active");

            // Cerrar el panel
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