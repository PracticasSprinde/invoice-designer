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

    // Unir nombre y apellido
    const fullName = (clientData.name + " " + (clientData.last_name || "")).trim();

    // Unir codigo postal y ciudad
    const fullCity = clientData.postal_code + " " + clientData.city;

    // Mostra empresa antes que nombre
    const clientName = clientData.enterprise || fullName;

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
        let value = clientData[field];

        // Asignamos nombre completa
        value = field === "name" ? clientName : value;

        // Asignamos codigo postal + ciudad 
        value = field === "postal_code" ? fullCity : value;

        // Crear linea para cada valor
        if (value) {
            const client = document.createElement("div");
            client.textContent = value;
            element.appendChild(client);
        }

    });
}

// Funciión para las proiedades de cliente
function clientProperties(element, editorBar) {

    // Propiedades del texto
    fontFamilyProperty(element, editorBar);
    fontSizeProperty(element, editorBar);

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de fuente
    fontBoldProperty(element, editorBar);
    fontItalicProperty(element, editorBar);
    fontUnderlineProperty(element, editorBar);
    textAlignProperty(element, editorBar);

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de colors
    colorProperty(element, editorBar, "color");
    colorProperty(element, editorBar, "backgroundColor");

    // Propiedades del separador
    propertySeparator(editorBar);

    // Propiedades de borde
    colorProperty(element, editorBar, "borderColor")
    borderStyleProperty(element, editorBar);
    borderWidthProperty(element, editorBar);
    borderRadiusProperty(element, editorBar);

}