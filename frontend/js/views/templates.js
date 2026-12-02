// Funcion para inicializar la vista de plantillas
function initTemplates() {

    // Boton editar
    const btnEdit= document.querySelector(".btn-edit-template");

    // Evento, vuelve al editor
    btnEdit.addEventListener("click", function() {
        loadView("editor");
    })
}