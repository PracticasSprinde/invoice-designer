function addLogo() {
 
    // Botón logo del menú elementos
    const btnLogo = document.getElementById("btn-logo");

    // Hoja de plantilla, obtienene los elementos de .invoice-sheet
    const invoiceSheet = document.querySelector(".invoice-sheet");

     // Evento click del boton logo
    btnLogo.addEventListener("click", function(){

        // Crea linea en HTML
        const logoElement = document.createElement("div");
 
        // Añade estilo CSS
        logoElement.classList.add("sheet-element", "editor-logo");

        // Logo mostrado al añadirse a la hoja
        logoElement.textContent = "Nuevo logo";

        // Añade elemento HTML dentro del HTML
        invoiceSheet.appendChild(logoElement);

        // Evento click del elemento logo de la hoja
        logoElement.addEventListener("click", function() {

            // Selecciona el elemento logo
            selectedElement(logoElement);

        })

    });

}