// Función para cambiar el tipo de fuente
function fontFamilyProperty(element, editorBar) {

    // Contenedor del selector de fuente
    const fontGroup = document.createElement("div");
    fontGroup.classList.add("font-family-group");

    // Botón del selector de fuente
    const fontButton = document.createElement("button");
    fontButton.type = "button";
    fontButton.classList.add("font-family-button");
    fontButton.dataset.i18nTitle = "editor.fontFamily";
    fontButton.title = i18next.t("editor.fontFamily");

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
    fontSearch.dataset.i18nPlaceholder = "editor.searchFont";
    fontSearch.placeholder = i18next.t("editor.searchFont");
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

            // Guardar cambio en el historial
            saveHistory();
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
    decrease.innerHTML = '<i class="bi bi-dash"></i>';
    decrease.dataset.i18nTitle = "editor.decreaseSize";
    decrease.title = i18next.t("editor.decreaseSize");

    // Tamaño de fuente
    const fontSize = document.createElement("input");
    fontSize.type = "number";
    fontSize.min = "1";
    fontSize.value = parseInt(window.getComputedStyle(element).fontSize);
    fontSize.dataset.i18nTitle = "editor.fontSize";
    fontSize.title = i18next.t("editor.fontSize");

    // Boton aumentar tamaño
    const increase = document.createElement("button");
    increase.innerHTML = '<i class="bi bi-plus"></i>';
    increase.dataset.i18nTitle = "editor.increaseSize";
    increase.title = i18next.t("editor.increaseSize");

    // Añade los elementos al grupo
    fontSizeGroup.appendChild(decrease);
    fontSizeGroup.appendChild(fontSize);
    fontSizeGroup.appendChild(increase);

    // Añade el grupo a la barra
    editorBar.appendChild(fontSizeGroup);

    // Cambia tamaño de fuente
    fontSize.addEventListener("input", function () {

        // Comprobar que el tamaño sea válido
        if (fontSize.value.trim() !== "" && Number(fontSize.value) >= 1) {
            element.style.fontSize = fontSize.value + "px";
        }
    });

    // Guardar cambio al confirmar el tamaño
    fontSize.addEventListener("change", function () {
        saveHistory();
    });

    // Reduce tamaño de fuente
    decrease.addEventListener("click", function () {
        fontSize.value = Math.max(1, Number(fontSize.value) - 1);
        element.style.fontSize = fontSize.value + "px";

        // Guardar cambio en el historial
        saveHistory();
    });

    // Aumenta tamaño de fuente
    increase.addEventListener("click", function () {
        fontSize.value = Number(fontSize.value) + 1;
        element.style.fontSize = fontSize.value + "px";

        // Guardar cambio en el historial
        saveHistory();
    });
}

// Función para aplicar bold
function fontBoldProperty(element, editorBar) {

    // Boton Bold
    const bold = document.createElement("button");
    bold.innerHTML = '<i class="bi bi-type-bold"></i>';
    bold.dataset.i18nTitle = "editor.bold";
    bold.title = i18next.t("editor.bold");

    // Obtener los elementos seleccionados
    const targets = getPropertyTargets(element);

    // Comprobar si todos tienen negrita
    const isBold = Array.from(targets).every(function (target) {
        return Number(window.getComputedStyle(target).fontWeight) >= 700;
    });

    // Marcar el botón como activo
    if (isBold) {
        bold.classList.add("active");
    }

    // Aplica negrita
    bold.addEventListener("click", function () {

        // Obtener elemento a modiicar
        const targets = getPropertyTargets(element);

        // Comprobar si cumple condición
        const isBold = Array.from(targets).every(function (target) {
            return Number(window.getComputedStyle(target).fontWeight) >= 700;
        });

        // Recorrer elementos
        targets.forEach(function (target) {

            target.style.fontWeight = isBold ? "normal" : "bold";
        });

        bold.classList.toggle("active", !isBold);

        // Guardar cambio en el historial
        saveHistory();
    });

    // Añade boton a bar
    editorBar.appendChild(bold);
}

// Función para aplicar italic
function fontItalicProperty(element, editorBar) {

    //Estilo de fuente
    const italic = document.createElement("button");
    italic.innerHTML = '<i class="bi bi-type-italic"></i>';
    italic.dataset.i18nTitle = "editor.italic";
    italic.title = i18next.t("editor.italic");

    // Obtener los elementos seleccionados
    const targets = getPropertyTargets(element);

    // Comprobar si todos tienen cursiva
    const isItalic = Array.from(targets).every(function (target) {
        return window.getComputedStyle(target).fontStyle === "italic";
    });

    // Marcar el botón como activo
    if (isItalic) {
        italic.classList.add("active");
    }

    // Aplicar o quitar cursiva
    italic.addEventListener("click", function () {

        // Obtener los elementos a modificar
        const targets = getPropertyTargets(element);

        // Comprobar si todos tienen cursiva
        const isItalic = Array.from(targets).every(function (target) {
            return window.getComputedStyle(target).fontStyle === "italic";
        });

        // Aplicar o quitar cursiva
        targets.forEach(function (target) {
            target.style.fontStyle = isItalic ? "normal" : "italic";
        });

        // Actualizar estado del botón
        italic.classList.toggle("active", !isItalic);

        // Guardar cambio en el historial
        saveHistory();
    });

    // Añade boton a bar
    editorBar.appendChild(italic);
}

// Función para aplicar underline
function fontUnderlineProperty(element, editorBar) {

    //Estilo de fuente
    const underline = document.createElement("button");
    underline.innerHTML = '<i class="bi bi-type-underline"></i>';
    underline.dataset.i18nTitle = "editor.underline";
    underline.title = i18next.t("editor.underline");

    // Obtener los elementos seleccionados
    const targets = getPropertyTargets(element);

    // Comprobar si todos tienen lineado
    const isUnderline = Array.from(targets).every(function (target) {
        return window.getComputedStyle(target).textDecorationLine.includes("underline");
    });

    // Marcar el botón como activo
    if (isUnderline) {
        underline.classList.add("active");
    }

    // Cambia tamaño de fuente
    underline.addEventListener("click", function () {

        // Obtener los elementos a modificar
        const targets = getPropertyTargets(element);

        // Comprobar si todos tienen lineado
        const isUnderline = Array.from(targets).every(function (target) {
            return window.getComputedStyle(target).textDecorationLine.includes("underline");
        });

        // Aplicar o quitar lineado
        targets.forEach(function (target) {
            target.style.textDecorationLine = isUnderline ? "none" : "underline";
        })

        // Actualizar estado del botón
        underline.classList.toggle("active", !isUnderline);

        // Guardar cambio en el historial
        saveHistory();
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
    alignButton.dataset.i18nTitle = "editor.alignment";
    alignButton.title = i18next.t("editor.alignment");

    // Panel de alineación
    const alignPanel = document.createElement("div");
    alignPanel.classList.add("text-align-panel");

    // Opciones de alineación
    const alignments = [
        { value: "left", icon: "bi-text-left", title: "editor.alignLeft" },
        { value: "center", icon: "bi-text-center", title: "editor.alignCenter" },
        { value: "right", icon: "bi-text-right", title: "editor.alignRight" },
        { value: "justify", icon: "bi-justify", title: "editor.alignJustify" }
    ];

    // Obtener los elementos seleccionados
    const targets = getPropertyTargets(element);

    // Obtener la alineación del primer elemento
    let currentAlign = window.getComputedStyle(targets[0]).textAlign;

    // Ajustar la alineación inicial
    if (currentAlign === "start") {
        currentAlign = "left";
    } else if (currentAlign === "end") {
        currentAlign = "right";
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
        button.dataset.i18nTitle = alignment.title;
        button.title = i18next.t(alignment.title);
        button.innerHTML = `<i class="bi ${alignment.icon}"></i>`;

        // Marcar como activa la alineación actual
        if (alignment.value === currentAlign) {
            button.classList.add("active");
        }

        // Cambia la alineación
        button.addEventListener("click", function () {

            currentAlign = alignment.value;

            // Obtener los elementos seleccionados
            const targets = getPropertyTargets(element);

            // Aplicar la alineación a los elementos
            targets.forEach(function (target) {
                target.style.textAlign = currentAlign;
            });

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

            // Guardar cambio en el historial
            saveHistory();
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