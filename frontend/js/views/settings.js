// Método que inicia la configuración
function initSettings() {

    // LLamada a la función para inciar el tema
    selectTheme();

}

// Función seleccionar y guardar el tema seleccionado
function selectTheme() {

    // Selector de tema
    const themeSelect = document.getElementById("themes");

    // Selector de color
    const colorSelect = document.getElementById("theme-color");

    // Mostrar el tema aplicado
    themeSelect.value = document.documentElement.getAttribute("data-theme") || "light";

    // Mostrar el color aplicado
    colorSelect.value = document.documentElement.getAttribute("data-color") || "default";

    // Cambiar el tema
    themeSelect.addEventListener("change", function () {
        document.documentElement.setAttribute("data-theme", themeSelect.value);

        // Eliminar color personalizado
        document.documentElement.removeAttribute("data-color");

        // Restablecer el selector de color
        colorSelect.value = "default";

        // Guardar el tema seleccionado
        localStorage.setItem("theme", themeSelect.value);

        // Eliminar color guardado
        localStorage.removeItem("color");
    });

    // Cambiar el color
    colorSelect.addEventListener("change", function () {
        document.documentElement.setAttribute("data-color", colorSelect.value);

        // Guardar el color seleccionado
        localStorage.setItem("color", colorSelect.value);
    });
}

// Función cargar el tema seleccionado
function loadTheme() {

    // Recuperar el tema aplicado
    const saveTheme = localStorage.getItem("theme");

    //Recuperar el color seleccionado
    const saveColor = localStorage.getItem("color");

    // Aplicar el tema seleccionado
    if(saveTheme) {
        document.documentElement.setAttribute("data-theme", saveTheme);
    }

    // Aplicar el color seleccionado
    if(saveColor) {
        document.documentElement.setAttribute("data-color", saveColor);
    }
}