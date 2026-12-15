// Función para aplicar bordes a la tabla
function tableBordersProperty(element, editorBar) {

    // Crear grupo de botones
    const bordersGroup = document.createElement("div");

    // Añadir clase
    bordersGroup.classList.add("table-borders-group");

    // Crear botones
    const bordersButton = document.createElement("button");
    bordersButton.type = "button";
    bordersButton.classList.add("table-borders-button");
    bordersButton.innerHTML=`<i class="bi bi-border-outer"></i>`
    bordersButton.title = "Bordes de tabla";

    // Crear panel
    const bordersPanel = document.createElement("div");
    bordersPanel.classList.add("table-borders-panel");

    // Array de opciones
    const borders = [
        {
            value: "all",
            icon: "bi-border-all",
            title: "Todos los bordes"
        }, {
            value: "outer",
            icon: "bi-border-outer",
            title: "Bordes exteriores"
        }, {
            value: "inner",
            icon: "bi-border-inner",
            title: "Bordes interiores"
        }, {
            value:"horizontal",
            icon: "bi-border-width",
            title: "Bordes horizontales"
        }, {
            value: "vertical",
            icon: "bi-border-middle",
            title: "Bordes verticales"
        }, {
            value: "none",
            icon: "bi-border",
            title: "Sin borde"
        }
    ];

    // Crear botones para cada borde
    borders.forEach(function(item) {

        // Crear botón
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("table-borders-option");
        button.title = item.title;
        button.innerHTML = `<i class="bi ${item.icon}"></i>`;
        
        // Añadir botones al panel
        bordersPanel.appendChild(button);

    });

    // Añadir botones a grupo y grupo a barra de propiedades
    bordersGroup.appendChild(bordersButton);
    bordersGroup.appendChild(bordersPanel);
    editorBar.appendChild(bordersGroup);

    // Abrir y cerrar panel
    bordersButton.addEventListener("click", function() {
        togglePropertyPanel(bordersPanel, editorBar);
    });
    

}