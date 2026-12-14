function addNotes() {
 
    //Función para añadir una nota la hoja
    addElement("btn-notes", "editor-notes", "Escribe aquí tus observaciones");

}

// Funciión para las proiedades de notas
function notesProperties(element, editorBar){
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