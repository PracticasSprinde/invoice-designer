// Abrir y cerrar panel de páginas
function togglePagesPanel() {

    const panel = document.querySelector(".editor-pages-panel");
    const button = document.querySelector(".btn-toggle-pages");
    const icon = button.querySelector("i");

    button.addEventListener("click", function () {

        // Abrir o cerrar panel
        const isOpen = panel.classList.toggle("open");

        // Cambiar icono
        icon.classList.toggle("bi-chevron-left", !isOpen);
        icon.classList.toggle("bi-chevron-right", isOpen);

        // Actualizar tooltip
        button.title = isOpen ? "Ocultar páginas" : "Mostrar páginas";

        // Estado de apertura accesible
        button.setAttribute("aria-expanded", isOpen);
    });
}

// Funcion par añadir hoja en el panel lateral
function addSheet() {

    // Obtener botón para añadir hoja
    const addButton = document.querySelector(".btn-add-page");

    // Obtener contenedor para añadir hoja
    const container = document.querySelector(".invoice-pages");

    addButton.addEventListener("click", function () {

        // crear nueva hoja
        const sheet = document.createElement("div")

        // Añadir clase de la hoja
        sheet.classList.add("invoice-sheet");

        // Añadir hoja contenedor
        container.appendChild(sheet);
    })


}