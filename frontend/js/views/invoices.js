// Función para inicializar la vista de facturas
function initInvoices() {

    // Botón para crear una factura
    const btnNewInvoice = document.querySelector(".new-invoice");

    // Abre la vista del formulario
    btnNewInvoice.addEventListener("click", function () {
        loadView("invoice-form");
    });

}


// Función para inicializar el formulario de facturas
function initInvoiceForm() {

    // Botón cancelar
    const btnCancel = document.querySelector(".invoice-form-actions .btn-cancel");

    // Volver al listado de facturas
    btnCancel.addEventListener("click", function () {
        loadView("invoices");
    });

}