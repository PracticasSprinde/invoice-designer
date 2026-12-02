// Funcion para inicializar la vista del editor
function initEditor() {

    // LLamada a la función de volver
    returnInvoices();

    // LLamada a la función de añadir texto
    addText();

    // LLamada a la función de añadir logo
    addLogo();
}


// Funcion del boton volver a facturas 
function returnInvoices(){

    // Boton volver
    const btnBack= document.querySelector(".btn-back-editor");

    // Evento, vuelve a facturas
    btnBack.addEventListener("click", function() {
        loadView("invoices");
    })

}