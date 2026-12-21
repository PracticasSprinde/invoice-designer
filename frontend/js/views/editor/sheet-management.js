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
        const sheet = document.createElement("div");

        // Añadir clase de la hoja
        sheet.classList.add("invoice-sheet");

        // Añadir hoja contenedor
        container.appendChild(sheet);

        // Hoja activa
        selectSheet(sheet);

        // Desplazar hoja
        sheet.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

    })
}

// Actualizar miniaturas de las páginas
function updatePagesList() {

    // Obtener contenedor
    const container = document.querySelector(".pages-list");

    // Obtener hojas
    const sheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    // Limpiar contenedor
    container.innerHTML = "";

    sheets.forEach(function (sheet, index) {

        // Crear contenedor de hoja
        const containerSheet = document.createElement("div");
        containerSheet.classList.add("page-item");

        // Resaltar miniatura de la hoja activa
        if (sheet.classList.contains("active-sheet")) {
            containerSheet.classList.add("selected");
        }

        // Crear miniatura de hoja
        const smallView = document.createElement("div");
        smallView.classList.add("small-sheet");

        // Crear numero de pagina de hoja
        const pageNumber = document.createElement("span");
        pageNumber.classList.add("page-number");

        // Añadir miniatura al contenedor
        container.appendChild(containerSheet);
        containerSheet.appendChild(smallView);
        containerSheet.appendChild(pageNumber);

        // Mostrar número página
        pageNumber.textContent = "Página " + (index + 1);

        // Desplazarse hasta la hoja seleccionada
        containerSheet.addEventListener("click", function () {

            selectSheet(sheet);

            sheet.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}

// Seleccionar hoja activa
function selectSheet(sheet) {

    // Obtener todas las hojas
    const sheets = document.querySelectorAll(".invoice-pages .invoice-sheet");

    sheets.forEach(function (item) {

        // Quitar resalte selector
        item.classList.remove("active-sheet");

    });

    // Añadir resalte selector
    sheet.classList.add("active-sheet");

    // Actualizar selección de miniaturas
    updatePagesList();
}