function addIssuer() {

    //Función para añadir el emisor a la hoja
    addElement("btn-issuer", "editor-issuer", "", createIssuer);

}

// Función para obtener el cliente de la base d edatos
function createIssuer(element) {

    //Texto de muestra
    const issuerData = {
        issuer_id: "1",
        name: "Sara",
        last_name: "",
        enterprise: "OtakuShop",
        cif_nif: "41773798F",
        email: "sara@gmail.com",
        phone: "333555777",
        address: "C/ Soledad 32",
        city: "Ciutadella",
        postal_code: "07760",
        country: "España",
    };

    // Mostrar los datos del emisor
    renderBillingData(element, issuerData);
}