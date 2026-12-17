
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