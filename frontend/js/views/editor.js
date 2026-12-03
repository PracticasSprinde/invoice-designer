// Funcion para inicializar la vista del editor
function initEditor() {

    // LLamada a la función de volver
    returnInvoices();

    // LLamada a la función de añadir logo
    addLogo();

    // LLamada a la función de añadir emisor
    addIssuer();

    // LLamada a la función de añadir cliente
    addClient();

    // LLamada a la función de añadir fecha
    addDate();

    // LLamada a la función de añadir numero
    addNumber();

    // LLamada a la función de añadir el separador
    addDivider();

    // LLamada a la función de añadir los conceptos
    addConcepts();

    // LLamada a la función de añadir el IVA
    addTax();

    // LLamada a la función de añadir los totales
    addSummary();

    // LLamada a la función de añadir una nota
    addNotes();
    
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