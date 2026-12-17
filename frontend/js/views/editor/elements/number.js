function addNumber() {
 
    //Función para añadir el numero a la hoja
    addElement("btn-number", "editor-number", "", getNumber);

}

function getNumber(element) {

    const newNumber = "001/26"

    element.textContent = "Nº: " + newNumber;

}
