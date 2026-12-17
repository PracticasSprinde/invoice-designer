function addDate() {

    //Función para añadir la fecha a la hoja
    addElement("btn-date", "editor-date", "", getDate);
}

//Función para obtener la fecha
function getDate(element) {

    // Guardar fecha actual
    const today = new Date();

    // Comprobar si hay formato guardado
    if (!element.dataset.dateFormat) {

        // Opción por defecto
        element.dataset.dateFormat = "long";
    }

    // Formatedo de fecha
    const formattedDate = today.toLocaleDateString("es-ES", {
        day: "2-digit",
        month: element.dataset.dateFormat,
        year: "numeric"
    });

    // Establecer fecha en elemento
    element.textContent = "Fecha: " + formattedDate.replaceAll(" de ", " ");

}

// Función para cambiar el formato de fecha
function dateFormatproperty(element, editorBar) {

    // Contenedor del selector de fecha
    const dateGroup = document.createElement("div");
    dateGroup.classList.add("date-format-group");

    // Botón de formato de fecha
    const dateButton = document.createElement("button");
    dateButton.type = "button";
    dateButton.classList.add("date-format-button");
    dateButton.title = "Formato de fecha";

    // icon
    dateButton.innerHTML = `
        <i class="bi bi-calendar3"></i>
        <i class="bi bi-chevron-down"></i>
    `;

    // Panle de formato
    const datePanel = document.createElement("div");
    datePanel.classList.add("date-format-panel");

    // Formatos disponibles
    const availableDates = [
        "2-digit",
        "short",
        "long"
    ];

    // Guardar fecha actual
    const today = new Date();

    // Recorrer opciones
    availableDates.forEach(function (date) {

        // Elemento opción
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("date-format-option");
        button.value = date;
        button.textContent = today.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: date,
            year: "numeric"
        }).replaceAll(" de ", " ");

        // Marcar como activo el formato de fecha seleccionado
        if (date === element.dataset.dateFormat) {
            button.classList.add("active");
        }

        // Cambia formato al hacer click
        button.addEventListener("click", function () {

            // Cambiar formato
            element.dataset.dateFormat = date;

            // Obtener fecha
            getDate(element);

            // Obtener todos los botones del panel
            const buttons = datePanel.querySelectorAll(".date-format-option");

            // Recorrer los botones para quitar activo
            buttons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Marcar como activo el formato seleccionado
            button.classList.add("active");

            // Cerrar panel
            datePanel.classList.remove("show");
        });

        // Añade boton al panel
        datePanel.appendChild(button);
    });

    // Añadir elementos
    dateGroup.appendChild(dateButton);
    dateGroup.appendChild(datePanel);
    editorBar.appendChild(dateGroup);

    // Abrir y cerrar panel
    dateButton.addEventListener("click", function () {
        togglePropertyPanel(datePanel, editorBar);
    });
}

// Opciones de la barra de propiedades
function dateProperties(element, editorBar) {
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

    // Propiedades de colors
    colorProperty(element, editorBar, "color");
    colorProperty(element, editorBar, "backgroundColor");

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de borde
    colorProperty(element, editorBar, "borderColor")
    borderStyleProperty(element, editorBar);
    borderWidthProperty(element, editorBar);
    borderRadiusProperty(element, editorBar);

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de formato
    dateFormatproperty(element, editorBar);
}