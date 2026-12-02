// Funcion para inicializar la vista del editor
function initEditor() {

    // Boton volver
    const btnBack= document.querySelector(".btn-back-editor");

    // Evento, vuelve a facturas
    btnBack.addEventListener("click", function() {
        loadView("invoices");
    })
}