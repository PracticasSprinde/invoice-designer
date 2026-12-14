function addLogo() {

    const txtElement = "Doble clic para añadir imagen";

    //Función para añadir el logo a la hoja
    addElement("btn-logo", "editor-logo", txtElement, selectLogoImage);
}

// Función para seleccionar la imagen del logo
function selectLogoImage(element) {

    // Obtener texto del elemento
    const text = element.textContent;

    // Vaciar contenido
    element.innerHTML = "";

    // Icono del logo
    const icon = document.createElement("i");
    icon.classList.add("bi", "bi-image");

    // Texto del logo
    const span = document.createElement("span");
    span.classList.add("logo-text");
    span.textContent = text;

    // Añadir icono y texto
    element.appendChild(icon);
    element.appendChild(span);

    // Abrir selector de imagen con doble clic
    element.addEventListener("dblclick", function () {

        openLogoImage(element);
    });

    // Redimensionamiento
    resizeElement(element);
}

// Función para abrir el selector de imagen
function openLogoImage(element) {

    // Id del selector de imagen del HTML
    const logoInput = document.getElementById("logo-input");

    // Función para obtener imagen seleccionada
    logoInput.onchange = function () {

        // Obtener imagen seleccionada
        const file = logoInput.files[0];

        // Comprobar que se seleccionó una imagen
        if (!file) {
            return;
        }

        // Leer contenido del archivo
        const reader = new FileReader();

        // Leer imagen
        reader.onload = function () {

            // Crear elemento imagen
            const img = document.createElement("img");

            // Obtener dimensiones imagen
            img.onload = function () {

                // Obtener tamaños
                const imgWidth = img.naturalWidth;
                const imgHeight = img.naturalHeight;

                // Proporción original
                const imgRatio = imgWidth / imgHeight;

                // Hoja que contiene el elemento
                const invoiceSheet = element.parentElement;

                // Ancho máximo disponible
                const maxWidth = invoiceSheet.clientWidth - element.offsetLeft;

                // Alto máximo disponible
                const maxHeight = invoiceSheet.clientHeight - element.offsetTop;

                // Ancho actual contenedor
                const currentWidth = element.offsetWidth;

                // Calcular ancho respetando los límites de la hoja
                const newWidth = Math.min(currentWidth, maxWidth, maxHeight * imgRatio);

                // Calcular alto proporcional
                const newHeight = newWidth / imgRatio;

                // Actualizar dimensiones contenedor
                element.style.width = newWidth + "px";
                element.style.height = newHeight + "px";
            };

            // Imagen obtenida
            img.src = reader.result;

            // Desactivar movimiento
            img.draggable = false;

            // Vaciar contenido principal
            element.innerHTML = "";

            // Añadir imagen al elemento
            element.appendChild(img);

            // Redimensionamiento
            resizeElement(element);
        };

        // Leer archivo
        reader.readAsDataURL(file);
    };

    // Reiniciar selector de imagen
    logoInput.value = "";

    // Abrir selector de imagen
    logoInput.click();
}

// Función para redimensionar el elemento
function resizeElement(element) {

    // Hoja
    const invoiceSheet = element.parentElement;

    // Esquinas de redimensionamiento
    const corners = ["top-left", "top-right", "bottom-left", "bottom-right"];

    // Recorrer las esquinas
    corners.forEach(function (corner) {

        // Crear control de redimensionamiento
        const handle = document.createElement("div");

        // Control del CSS
        handle.classList.add("resize-handle", corner);

        // Añadir control al elemento
        element.appendChild(handle);

        // Evento para redimensionar el elemento
        handle.addEventListener("mousedown", function (e) {

            // Llamada a la función start
            startResize(e, element, corner, invoiceSheet);
        });
    });
}

// Función para iniciar el redimensionamiento
function startResize(e, element, corner, invoiceSheet) {

    e.stopPropagation();
    e.preventDefault();

    // ==================================================
    // DIMENSIONES Y POSICIONES INICIALES
    // ==================================================

    // Posición inicial del ratón
    const startX = e.clientX;
    const startY = e.clientY;

    // Posición inicial del elemento
    const initialLeft = element.offsetLeft;
    const initialTop = element.offsetTop;

    // Dimensiones iniciales del elemento
    const initialWidth = element.offsetWidth;
    const initialHeight = element.offsetHeight;

    // Proporción inicial del elemento
    const aspectRatio = initialWidth / initialHeight;

    // ==================================================
    // DIMENSIONES MÍNIMAS Y MÁXIMAS PERMITIDAS
    // ==================================================

    //Dimensiones mínimas del elemento
    const minWidth = 50;
    const minHeight = 50;

    // Ancho mínimo respetando la proporción
    const minProportionalWidth = Math.max(minWidth, minHeight * aspectRatio);

    // Ancho máximo hacia la izquierda y la derecha
    const maxLeftWidth = initialLeft + initialWidth;
    const maxRightWidth = invoiceSheet.clientWidth - initialLeft;


    // Alto máximo hacia arriba y abajo
    const maxTopHeight = initialTop + initialHeight;
    const maxBottomHeight = invoiceSheet.clientHeight - initialTop;

    // Función para redimensionar el elemento
    function resize(e) {

        // Desplazamiento del ratón
        const moveX = e.clientX - startX;
        const moveY = e.clientY - startY;

        // Nuevas dimensiones del elemento
        let newWidth = initialWidth;
        let newHeight = initialHeight;

        // Nueva posición del elemento
        let newLeft = initialLeft;
        let newTop = initialTop;

        // ==================================================
        // CÁLCULO DE DIMENSIONES Y POSICIÓN SEGÚN LA ESQUINA
        // ==================================================

        // Esquina inferior izquierda
        if (corner === "bottom-left") {

            // Restar desplazamiento horizontal y sumar desplazamiento vertical
            newWidth -= moveX;
            newHeight += moveY;

            // Actualizar la posición horizontal del elemento
            newLeft += moveX;
        }

        // Esquina inferior derecha
        if (corner === "bottom-right") {

            // Sumar los desplazamientos del ratón al ancho y alto iniciales
            newWidth += moveX;
            newHeight += moveY;
        }

        // Esquina superior izquierda
        if (corner === "top-left") {

            // Restar los desplazamientos del ratón al ancho y alto iniciales
            newWidth -= moveX;
            newHeight -= moveY;

            // Sumar los desplazamientos del ratón a la posición inicial del elemento
            newLeft += moveX;
            newTop += moveY;
        }

        // Esquina superior derecha
        if (corner === "top-right") {

            // Sumar desplazamiento horizontal y restar desplazamiento vertical
            newWidth += moveX;
            newHeight -= moveY;

            // Actualizar la posición vertical del elemento
            newTop += moveY;
        }

        // ==================================================
        // MANTENER LAS PROPORCIONES DEL ELEMENTO
        // ==================================================

        // Variación proporcional del ancho
        const widthScale = newWidth / initialWidth;

        // Variación proporcional del alto
        const heightScale = newHeight / initialHeight;

        // Diferencia proporcional respecto al tamaño inicial
        const widthDifference = Math.abs(widthScale - 1);
        const heightDifference = Math.abs(heightScale - 1);

        // Utilizar el alto si su variación es mayor
        if (heightDifference > widthDifference) {
            newWidth = newHeight * aspectRatio;
        }

        // Actualiza la altura
        newHeight = newWidth / aspectRatio;

        // ==================================================
        // LIMITAR LAS DIMENSIONES MÍNIMAS Y MÁXIMAS
        // ==================================================

        // Limitar las dimensiones mínimas manteniendo la proporción
        newWidth = Math.max(newWidth, minProportionalWidth);

        // Limitar el ancho al borde izquierdo de la hoja
        if (corner === "top-left" || corner === "bottom-left") {
            newWidth = Math.min(newWidth, maxLeftWidth);
        }

        // Limitar el ancho al borde derecho de la hoja
        if (corner === "top-right" || corner === "bottom-right") {
            newWidth = Math.min(newWidth, maxRightWidth);
        }

        // Limitar las dimensiones al borde superior de la hoja
        if (corner === "top-left" || corner === "top-right") {
            newWidth = Math.min(newWidth, maxTopHeight * aspectRatio);
        }

        // Limitar las dimensiones al borde inferior de la hoja
        if (corner === "bottom-left" || corner === "bottom-right") {
            newWidth = Math.min(newWidth, maxBottomHeight * aspectRatio);
        }

        // Calcular el alto proporcional definitivo
        newHeight = newWidth / aspectRatio;

        // ==================================================
        // AJUSTAR LA POSICIÓN SEGÚN LAS DIMENSIONES FINALES
        // ==================================================

        // Mantener el borde derecho fijo al redimensionar
        if (corner === "top-left" || corner === "bottom-left") {
            newLeft = initialLeft + initialWidth - newWidth;
        }

        // Mantener el borde inferior fijo al redimensionar
        if (corner === "top-left" || corner === "top-right") {
            newTop = initialTop + initialHeight - newHeight;
        }

        // ==================================================
        // APLICAR LAS NUEVAS DIMENSIONES Y POSICIÓN
        // ==================================================

        // Actualiza dimensiones elemento
        element.style.width = newWidth + "px";
        element.style.height = newHeight + "px";

        // Actualiza posición elemento
        element.style.left = newLeft + "px";
        element.style.top = newTop + "px";
    }

    // ==================================================
    // GESTIÓN DE EVENTOS DEL REDIMENSIONAMIENTO
    // ==================================================

    function stop() {

        // Llamada a la funcion stop
        stopResize(resize, stop);
    }

    // Detectar movimiento del ratón
    document.addEventListener("mousemove", resize);

    // Detectar cuando se suelta el botón del ratón
    document.addEventListener("mouseup", stop);
}

// Función para finalizar el redimensionamiento
function stopResize(resize, stop) {

    // Eliminar movimiento ratón
    document.removeEventListener("mousemove", resize);

    // Elimina soltar ratón
    document.removeEventListener("mouseup", stop);

}

// Función para cambiar la imagen del logo
function imageProperty(element, editorBar) {

    // Botón selector de imagen
    const imageButton = document.createElement("button");

    imageButton.type = "button";
    imageButton.classList.add("image-property-button");
    imageButton.title = "Seleccionar imagen";

    // Icono y texto del botón
    imageButton.innerHTML = `<i class="bi bi-image"></i><span>Seleccionar imagen</span>`;

    // Añadir botón a la barra
    editorBar.appendChild(imageButton);

    // Abrir selector de imagen
    imageButton.addEventListener("click", function () {

        openLogoImage(element);
    });

}

// Función para mostrar las propiedades del logo
function logoProperties(element, editorBar) {

    // Selector de imagen
    imageProperty(element, editorBar);

    // Separador
    propertySeparator(editorBar);

    // Color
    colorProperty(element, editorBar, "backgroundColor")

    // Separador
    propertySeparator(editorBar);

    //Borde
    borderStyleProperty(element, editorBar);
    borderWidthProperty(element, editorBar);
    borderRadiusProperty(element, editorBar);

}