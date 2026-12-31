// Función para inicializar la vista de facturas
function initInvoices() {

    // Inicializar buscador
    initSearch();

    // Botón para crear una factura
    const btnNewInvoice = document.querySelector(".new-invoice");

    // Abre la vista del formulario
    btnNewInvoice.addEventListener("click", function () {
        loadView("invoice-form");
    });

}


// Función para inicializar el formulario de facturas
function initInvoiceForm() {

    // Inicializar modal de selección de productos
    initProductModal();

    // Inicializar calendario
    initCalendar();

    // Botón cancelar
    const btnCancel = document.querySelector(".invoice-form-actions .btn-cancel");

    // Volver al listado de facturas
    btnCancel.addEventListener("click", function () {
        loadView("invoices");
    });

    //Iniciar campos numéricos
    initNumberSteppers();

}

// Función para controlar los campos numéricos
function initNumberSteppers() {

    const form = document.querySelector(".view-invoice-form");

    if (!form) return;

    form.addEventListener("click", function (event) {

        // Obtener el botón pulsado
        const button = event.target.closest(".btn-minus, .btn-plus");

        if (!button) return;

        // Obtener el contenedor del campo numérico
        const stepper = button.closest(".number-stepper");

        if (!stepper) return;

        // Obtener el campo numérico
        const input = stepper.querySelector("input");

        // Obtener el valor actual
        let value = parseFloat(input.value) || 0;

        // Aumentar o disminuir el valor
        if (button.classList.contains("btn-plus")) {
            value++;
        } else {
            value--;
        }

        // Respetar el valor mínimo
        if (input.min !== "") {
            value = Math.max(value, Number(input.min));
        }

        // Respetar el valor máximo
        if (input.max !== "") {
            value = Math.min(value, Number(input.max));
        }

        // Actualizar el valor evitando errores de precisión decimal
        input.value = Number(value.toFixed(2));

        // Notificar el cambio del valor
        input.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

// Función para inicializar el modal de selección de productos
function initProductModal() {

    // Inicializar buscador
    initSearch();

    // Botón añadir producto
    const btnAddProduct = document.querySelector(".btn-add-product");

    // Modal de selección de productos
    const modal = document.querySelector(".modal-select-products");

    // Botón cerrar modal
    const btnCloseModal = modal.querySelector(".btn-close-modal");

    // Botón cerrar del pie del modal
    const btnCancelModal = modal.querySelector(".btn-cancel");

    // Abrir modal
    btnAddProduct.addEventListener("click", function () {
        modal.style.display = "flex";
    });

    // Cerrar modal
    btnCloseModal.addEventListener("click", function () {
        modal.style.display = "none";
    });

    // Cerrar modal desde el pie
    btnCancelModal.addEventListener("click", function () {
        modal.style.display = "none";
    });
}