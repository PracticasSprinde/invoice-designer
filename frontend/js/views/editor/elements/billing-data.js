// Funciones del cliente
function addClient() {

    //Función para añadir el cliente a la hoja
    addElement("btn-client", "editor-client", "", createClient);
}

// Función para obtener el cliente de la base de datos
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

// Funciones del emisor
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


function renderBillingData(element, data) {

    // Unir nombre y apellido
    const fullName = (data.name + " " + (data.last_name || "")).trim();

    // Unir codigo postal y ciudad
    const fullCity = data.postal_code + " " + data.city;

    // Mostra empresa antes que nombre
    const billingName = data.enterprise || fullName;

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

        // Obtener valor del campo
        let value = data[field];

        // Asignamos nombre completa
        value = field === "name" ? billingName : value;

        // Asignamos codigo postal + ciudad 
        value = field === "postal_code" ? fullCity : value;

        // Crear linea para cada valor
        if (value) {
            const line = document.createElement("div");
            line.textContent = value;
            element.appendChild(line);
        }

    });

}