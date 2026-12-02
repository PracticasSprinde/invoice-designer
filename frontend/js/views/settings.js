// Método que inicia la configuración
function initSettings() {
    const themeSelect = document.getElementById("themes");
    const colorSelect = document.getElementById("theme-color");

    // Cambiar el modo
    themeSelect.addEventListener("change", function () {
        document.documentElement.setAttribute("data-theme", themeSelect.value);
    });

    // Cambiar el color
    colorSelect.addEventListener("change", function () {
        document.documentElement.setAttribute("data-color", colorSelect.value);
    });
}