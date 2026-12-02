function addText() {
 
    // Botón texto del menú elementos
    const btnText = document.getElementById("btn-text");

    // Hoja de plantilla, obtienene los elementos de .invoice-sheet
    const invoiceSheet = document.querySelector(".invoice-sheet");

     // Evento click del boton texto
    btnText.addEventListener("click", function(){
        const textElement = document.createElement("div");
 
        // Añade estilo CSS
        textElement.classList.add("sheet-element", "editor-text");

        // Texto mostrado al añadirse a la hoja
        textElement.textContent = "Nuevo texto";

        // Añade elemento HTML dentro del HTML
        invoiceSheet.appendChild(textElement);

        // Evento click del elemento texto de la hoja
        textElement.addEventListener("click", function() {

            // Selecciona el elemento texto
            selectedElement(textElement);

        })

    });

}