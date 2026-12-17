function addClient() {

    //Función para añadir el cliente a la hoja
    addElement("btn-client", "editor-client", "", createClient);
}

// Función para obtener el cliente de la base d edatos
function createClient(element) {

    //Texto de muestra
    const clientData = {
        client_id: "1",
        name: "Sara",
        last_name: "Pascual",
        enterprise: "",
        cif_nif: "41773798F",
        email: "sara@gmail.com",
        phone: "333555777",
        address: "C/ Soledad 32",
        city: "Ciutadella",
        postal_code: "07760",
        country: "España",
        issuer_id: "1"
    };

    // Mostrar los datos del cliente
    renderBillingData(element, clientData);
}