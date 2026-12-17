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
        last_name: "Pascual",
        enterprise: "",
        cif_nif: "41773798F",
        email: "sara@gmail.com",
        phone: "333555777",
        address: "C/ Soledad 32",
        city: "Ciutadella",
        postal_code: "07760",
        country: "España",
    };

    // Unir nombre y apellido
    const fullName = (issuerData.name + " " + (issuerData.last_name || "")).trim();

    // Unir codigo postal y ciudad
    const fullCity = issuerData.postal_code + " " + issuerData.city;

    // Mostra empresa antes que nombre
    const issuerName = issuerData.enterprise || fullName;

    // Datos que se van a mostrar
    const allowedFields = [
        "name",
        "cif_nif",
        "email",
        "phone",
        "address",
        "postal_code",
        "country"
    ];

    // Recorrer valores permitidos
    allowedFields.forEach(function (field) {

        // Obtener valor de cliente
        let value = issuerData[field];

        // Asignamos nombre completa
        value = field === "name" ? issuerName : value;

        // Asignamos codigo postal + ciudad 
        value = field === "postal_code" ? fullCity : value;

        // Crear linea para cada valor
        if (value) {
            const issuer = document.createElement("div");
            issuer.textContent = value;
            element.appendChild(issuer);
        }

    });
}