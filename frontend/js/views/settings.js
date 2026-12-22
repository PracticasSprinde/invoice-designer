// Método que inicia la configuración
function initSettings() {

    createThemeOptions("light");
    createThemeOptions("dark");

    updateThemeSelection();

    initLanguageSelection();
}

// Función cargar el tema seleccionado
function loadTheme() {

    // Recuperar el tema aplicado
    const saveTheme = localStorage.getItem("theme");

    //Recuperar el color seleccionado
    const saveColor = localStorage.getItem("color");

    // Aplicar el tema seleccionado
    if (saveTheme) {
        document.documentElement.setAttribute("data-theme", saveTheme);
    }

    // Aplicar el color seleccionado
    if (saveColor) {
        document.documentElement.setAttribute("data-color", saveColor);
    }
}

// Miniaturas de los temas
function createThemeOptions(theme) {

    // Obtener el contenedor del tema
    const container = document.getElementById("theme-" + theme);

    // Opciones de colores
    const colors = [
        "default",
        "blue",
        "turquoise",
        "green",
        "olive",
        "pink",
        "purple",
        "red",
        "orange",
        "gold",
        "brown"
    ];

    // Nombres de los colores
    const colorNames = {
        default: "Por defecto",
        blue: "Azul",
        turquoise: "Turquesa",
        green: "Verde",
        olive: "Oliva",
        pink: "Rosa",
        purple: "Morado",
        red: "Rojo",
        orange: "Naranja",
        gold: "Dorado",
        brown: "Marrón"
    };

    // Crear botón para cada opción de color
    colors.forEach(function (color) {

        const buttonColor = document.createElement("button");
        buttonColor.type = "button";
        buttonColor.classList.add("theme-option");

        // Asignar los valores de tema y color
        buttonColor.dataset.theme = theme;
        buttonColor.dataset.color = color;

        // Tooltip
        buttonColor.title = colorNames[color];

        // Aplicar el tema al pulsar la miniatura
        buttonColor.addEventListener("click", function () {
            selectTheme(theme, color);
        });

        // Añadir botones al contenedor
        container.appendChild(buttonColor);

    });
}

// Función seleccionar y guardar el tema
function selectTheme(theme, color) {

    // Aplicar atributos de tema y color
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-color", color);

    // Guardar tema y color
    localStorage.setItem("theme", theme);
    localStorage.setItem("color", color);

    // Actualizar miniatura seleccionada
    updateThemeSelection();
}

// Actualizar miniatura seleccionada
function updateThemeSelection() {

    // Obtener el tema y el color activos
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    const color = document.documentElement.getAttribute("data-color") || "default";

    // Obtener miniaturas
    const miniViews = document.querySelectorAll(".theme-option");

    miniViews.forEach(function (mini) {

        // Comprobar si coincide el tema y el color
        const isTheme = mini.dataset.theme === theme &&
            mini.dataset.color === color;

        // Actualizar estado de selección
        mini.classList.toggle("selected", isTheme);

    });

}

// Función para inicializar el selector de idioma
function initLanguageSelection() {

    // Obtener el selector de idioma
    const languageSelect = document.getElementById("language");

    // Mostrar el idioma seleccionado
    languageSelect.value = i18next.language;

    // Detectar el cambio de idioma
    languageSelect.addEventListener("change", function () {

        // Aplicar el idioma seleccionado
        changeLanguage(languageSelect.value);

    });
}

