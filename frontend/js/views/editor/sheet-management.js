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