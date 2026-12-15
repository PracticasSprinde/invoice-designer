// Función para cambiar el tipo de borde
function borderStyleProperty(element, editorBar, property = "borderStyle") {

    // Comprobar si es una variable CSS personalizada
    const isCustomProperty = property.startsWith("--");

    // Obtiene tabla si es una variable css
    const targetElement = isCustomProperty ? element.querySelector("table") : element;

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
    const borderStyles = isCustomProperty
        ? ["solid", "dashed", "dotted", "double"]
        : ["none", "solid", "dashed", "dotted", "double"];

    // Obtener los estilos actuales del elemento
    const styles = window.getComputedStyle(targetElement);

    // Obtener el tipo de borde actual
    let currentStyle = isCustomProperty
        ? styles.getPropertyValue(property).trim()
        : styles[property];

    // Comprobar si el borde es transparente
    if (!isCustomProperty && styles.borderTopColor === "rgba(0, 0, 0, 0)") {
        currentStyle = "none";
    }

    // Crear opciones
    borderStyles.forEach(function (style) {

        // Botón del tipo de borde
        const borderOption = document.createElement("button");
        borderOption.type = "button";
        borderOption.classList.add("border-style-option");
        borderOption.title = style;

        // Marcar como activo el tipo de borde actual
        if (style === currentStyle) {
            borderOption.classList.add("active");
        }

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
            if (isCustomProperty) {

                targetElement.style.setProperty(property, style);

            } else if (style === "none") {

                targetElement.style[property] = "solid";
                targetElement.style.borderColor = "transparent";

            } else {
                targetElement.style[property] = style;

                // Recuperar el color si el borde es transparente
                if (window.getComputedStyle(targetElement).borderTopColor === "rgba(0, 0, 0, 0)") {
                    targetElement.style.borderColor = "#000000";
                }
            }

            // Grosor mínimo para el borde doble
            if (style === "double") {

                // Obtener la propiedad del grosor
                const widthProperty = isCustomProperty 
                    ? "--table-border-width"
                    : property === "borderTopStyle"
                    ? "borderTopWidth"
                    : "borderWidth";

                // Obtener el grosor actual
                const currentWidth = isCustomProperty 
                ? parseFloat(window.getComputedStyle(targetElement).getPropertyValue(widthProperty).trim()) 
                : parseFloat(window.getComputedStyle(targetElement)[widthProperty]);

                // Ajustar el grosor únicamente si es inferior a 3px
                if (currentWidth < 3) {
                    if(isCustomProperty) {
                        targetElement.style.setProperty(widthProperty, "3px");
                    } else {
                        targetElement.style[widthProperty] = "3px";
                }}   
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

    // Comprobar si es una variable CSS personalizada
    const isCustomProperty = property.startsWith("--");

    // Obtiene tabla si es una variable css
    const targetElement = isCustomProperty ? element.querySelector("table") : element;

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

    // Obtener el grosor actual del borde
    const currentWidth = isCustomProperty
        ? parseFloat(window.getComputedStyle(targetElement).getPropertyValue(property).trim())
        : parseFloat(window.getComputedStyle(targetElement)[property]);

    // Crear opciones
    borderWidths.forEach(function (width) {

        // Botón del grosor
        const widthOption = document.createElement("button");
        widthOption.type = "button";
        widthOption.classList.add("border-width-option");
        widthOption.title = width + "px";

        // Marcar como activo el grosor actual
        if (width === currentWidth) {
            widthOption.classList.add("active");
        }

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


            // Obtener el estilo actual del borde
            const borderStyle = isCustomProperty
                ? window.getComputedStyle(targetElement).getPropertyValue("--table-border-style").trim()
                : window.getComputedStyle(targetElement)[styleProperty];

            // Evitar grosores inferiores a 3px en bordes dobles
            if (borderStyle === "double" && width < 3) {
                return;
            }

            // Aplicar el grosor seleccionado
            if (isCustomProperty) {
                // Cambiar variable css del grosor
                targetElement.style.setProperty(property, width + "px");
            } else {
                // Cambiar el grosor del borde
                targetElement.style[property] = width + "px";
            }


            // Obtener todas las opciones de grosor
            const options = widthPanel.querySelectorAll(".border-width-option");

            // Eliminar el estado activo de todas las opciones
            options.forEach(function (option) {
                option.classList.remove("active");
            });

            // Marcar como activa la opción seleccionada
            widthOption.classList.add("active");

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

    // Obtener el redondeado actual del borde
    const currentRadius = window.getComputedStyle(element).borderRadius;

    // Opciones
    borderRadius.forEach(function (radius) {

        // Botón 
        const radiusOption = document.createElement("button");
        radiusOption.type = "button";
        radiusOption.classList.add("border-radius-option");
        radiusOption.title = radius;

        // Marcar como activo el redondeado actual
        if (radius === currentRadius) {
            radiusOption.classList.add("active");
        }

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

            // Obtener todas las opciones de redondeado
            const options = radiusPanel.querySelectorAll(".border-radius-option");

            // Eliminar el estado activo de todas las opciones
            options.forEach(function (option) {
                option.classList.remove("active");
            });

            // Marcar como activa la opción seleccionada
            radiusOption.classList.add("active");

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