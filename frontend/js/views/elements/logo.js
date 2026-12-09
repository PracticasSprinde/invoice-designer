function addLogo() {

    const txtElement = "Doble clic para añadir imagen";
 
    //Función para añadir el logo a la hoja
    addElement("btn-logo", "editor-logo", txtElement, selectLogoImage);
}

// Función para seleccionar la imagen del logo
function selectLogoImage(element){

    // Icono del logo
    const icon = document.createElement("i");
    icon.classList.add("bi", "bi-image");
    element.prepend(icon);

    // Id del selector de imagen del HTML
    const logoInput = document.getElementById("logo-input");

    // Función para abrir selector de imagen 
    element.addEventListener("dblclick", function() {

        // Función para obtener imagen seleccionada
        logoInput.onchange = function() {

            // obtener imagen seleccionada
            const file = logoInput.files[0];

            // Comprobar que se seleccionó una imagen
            if(!file){
                return;
            }

            // Leer contenido del archivo
            const reader = new FileReader();

            // leer imagen
            reader.onload = function() {

                // Crear elemento imagen
                const img = document.createElement("img");

                // Imagen obtenida
                img.src = reader.result;   

                // Desactivar movimiento
                img.draggable = false;

                // Vaciar contenido principal
                element.innerHTML = "";

                // Añadir imagen al elemento
                element.appendChild(img);
            }

            // leer archivo
            reader.readAsDataURL(file);
        }

        // Reiniciar selector de imagen
        logoInput.value = "";

        // Abre selector imagen
        logoInput.click();

    });

}

// Función para redimensionar el elemento
function resizeElement(element) {

    

}