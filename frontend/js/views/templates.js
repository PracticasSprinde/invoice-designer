// Función para inicializar la vista de plantillas
function initTemplates() {
    editTemplate();
    createTemplate();
}

//Función para editra platilla creada
function editTemplate() {

    // Boton editar
    const btnEdit = document.querySelector(".btn-edit-template");

    // Evento, vuelve al editor
    btnEdit.addEventListener("click", function () {
        loadView("editor");
    })

}

//Función para crear nueva plantilla
function createTemplate() {

    // Botón crear nueva plantilla
    const btnNew = document.querySelector(".new-template");

    // Evento para crear nueva plantilla
    btnNew.addEventListener("click", function () {
        loadView("editor");
    });

}