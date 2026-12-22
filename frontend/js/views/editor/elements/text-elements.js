// Función para añadir el titulo a la hoja
function addTitle() {

    addElement("btn-title", "editor-title", "", function (element) {
        renderText(element, i18next.t("editor.defaultTitle"));
    });
}

// Función para añadir una nota a la hoja
function addNotes() {

    addElement("btn-notes", "editor-notes", "", function (element) {
        renderText(element, i18next.t("editor.defaultNotes"));
    });
}

// Función para mostrar contenido de texto editable
function renderText(element, text) {

    // Crear contenedor de texto
    const textContent = document.createElement("div");
    textContent.classList.add("editable-text");

    // Permitir edición
    textContent.contentEditable = true;

    // Establecer contenido
    textContent.textContent = text || "";

    // Añadir texto al elemento
    element.appendChild(textContent);

    // Guardar cambios al finalizar la edición del texto
    textContent.addEventListener("blur", function () {
        saveHistory();
    });
}

// Función para añadir el número a la hoja
function addNumber() {

    addElement("btn-number", "editor-number", "", function (element) {
        renderNumber(element, "001/26");
    });
}

// Función para mostrar el número de factura
function renderNumber(element, number) {
    element.textContent = i18next.t("editor.numberPrefix") + ": " + number;
}

// Función para añadir la fecha a la hoja
function addDate() {

    addElement("btn-date", "editor-date", "", function (element) {
        // Fecha de ejemplo
        const exampleDate = new Date(2026, 11, 15);
        renderDate(element, exampleDate);
    });
}

//Función para obtener la fecha
function renderDate(element, date) {

    // Guardar fecha original
    element.dataset.dateValue = date.toISOString();

    // Comprobar si hay formato guardado
    if (!element.dataset.dateFormat) {

        // Opción por defecto
        element.dataset.dateFormat = "long";
    }

    // Formateo de fecha
    const formattedDate = date.toLocaleDateString(i18next.language, {
        day: "2-digit",
        month: element.dataset.dateFormat,
        year: "numeric"
    });

    // Establecer fecha en elemento
    element.textContent = i18next.t("common.date") + ": " + formattedDate.replaceAll(" de ", " ");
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
    dateButton.dataset.i18nTitle = "editor.dateFormat";
    dateButton.title = i18next.t("editor.dateFormat");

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

    // Recuperar fecha original
    const today = new Date(element.dataset.dateValue);

    // Recorrer opciones
    availableDates.forEach(function (date) {

        // Elemento opción
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("date-format-option");
        button.value = date;
        button.textContent = today.toLocaleDateString(i18next.language, {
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

            // Mostrar fecha con el nuevo formato
            renderDate(element, today);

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

            // Guardar cambio en el historial
            saveHistory();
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