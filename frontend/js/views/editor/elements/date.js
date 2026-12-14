function addDate() {

    //Función para añadir la fecha a la hoja
    addElement("btn-date", "editor-date", "", getDate);
}

//Función para obtener la fecha
function getDate(element) {

    // Guardar fecha
    const today = new Date();

    // Formatedo de fecha
    const formattedDate = today.toLocaleDateString("es-ES", {
        day: "2-digit", 
        month: "2-digit", 
        year: "numeric"
    });

    // Establecer fecha en elemento
    element.textContent = "Fecha: " + formattedDate;

}