function addTitle(){

    //Función para añadir el cliente a la hoja
    addElement("btn-title", "editor-title", "TÍTULO");
}

// Funciión para las proiedades de titulo
function titleProperties(element, editorBar){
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