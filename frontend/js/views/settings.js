// Método que inicia la configuración
function initSettings() {
    // Selector de tema
    const themeSelect = document.getElementById("themes");

    // Selector de color
    const colorSelect = document.getElementById("theme-color");

    // Cambiar el tema
    themeSelect.addEventListener("change", function () {
        document.documentElement.setAttribute("data-theme", themeSelect.value);
    });

    // Cambiar el color
    colorSelect.addEventListener("change", function () {
        document.documentElement.setAttribute("data-color", colorSelect.value);
    });
}