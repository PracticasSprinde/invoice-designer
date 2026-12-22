//Función para añadir el logo a la hoja
function addLogo() {

    addElement("btn-logo", "editor-logo", "", function (element) {

        // Iniciar logo
        initLogo(element);

    });
}

// Inicializar elemento logo
function initLogo(element) {

    // Icono del logo
    const icon = document.createElement("i");
    icon.classList.add("bi", "bi-image");

    // Texto del logo
    const span = document.createElement("span");
    span.classList.add("logo-text");
    span.dataset.i18n = "editor.addImage";
    span.textContent = i18next.t("editor.addImage");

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

            // Mostrar imagen
            renderLogo(element, reader.result);
        };

        // Leer archivo
        reader.readAsDataURL(file);
    };

    // Reiniciar selector de imagen
    logoInput.value = "";

    // Abrir selector de imagen
    logoInput.click();
}

// Función para mostrar la imagen del logo
function renderLogo(element, image, adjustSize = true) {

    // Crear elemento imagen
    const img = document.createElement("img");

    // Ajustar dimensiones solo si es necesario
    if (adjustSize === true) {

        // Ajustar dimensiones de la imagen
        img.onload = function () {

            // Comprobar que la imagen sigue en el editor
            if (!element.isConnected || img.parentElement !== element) {
                return;
            }

            adjustLogoSize(element, img);

            // Guardar cambio en el historial
            saveHistory();
        };

    }

    // Imagen obtenida
    img.src = image;

    // Desactivar movimiento
    img.draggable = false;

    // Vaciar contenido principal
    element.innerHTML = "";

    // Añadir imagen al elemento
    element.appendChild(img);

    // Redimensionamiento
    resizeElement(element);
}

// Función para ajustar las dimensiones del logo
function adjustLogoSize(element, img) {

    // Proporción original de la imagen
    const imgRatio = img.naturalWidth / img.naturalHeight;

    // Hoja que contiene el elemento
    const invoiceSheet = element.parentElement;

    // Dimensiones máximas disponibles
    const maxWidth = invoiceSheet.clientWidth - element.offsetLeft;
    const maxHeight = invoiceSheet.clientHeight - element.offsetTop;

    // Ancho actual del elemento
    const currentWidth = element.offsetWidth;

    // Calcular dimensiones proporcionales
    const newWidth = Math.min(currentWidth, maxWidth, maxHeight * imgRatio);
    const newHeight = newWidth / imgRatio;

    // Actualizar dimensiones del elemento
    element.style.width = newWidth + "px";
    element.style.height = newHeight + "px";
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

    // ========== DIMENSIONES Y POSICIONES INICIALES ==========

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

    // ========== DIMENSIONES MÍNIMAS Y MÁXIMAS PERMITIDAS ==========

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

    // Dirección del redimensionamiento 
    const isLeft = corner.includes("left");
    const isTop = corner.includes("top");

    // Ancho y alto máximo según dirección
    const maxWidth = isLeft ? maxLeftWidth : maxRightWidth;
    const maxHeight = isTop ? maxTopHeight : maxBottomHeight;

    // Función para redimensionar el elemento
    function resize(e) {

        // Desplazamiento del ratón
        const moveX = e.clientX - startX;
        const moveY = e.clientY - startY;

        // Nuevas dimensiones del elemento
        let newWidth = initialWidth + (isLeft ? -moveX : moveX);
        let newHeight = initialHeight + (isTop ? -moveY : moveY);

        // Nueva posición del elemento
        let newLeft = initialLeft;
        let newTop = initialTop;

        // ========== MANTENER LAS PROPORCIONES DEL ELEMENTO ==========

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

        // ========== LIMITAR LAS DIMENSIONES MÍNIMAS Y MÁXIMAS ==========

        // Limitar las dimensiones mínimas
        newWidth = Math.max(newWidth, minProportionalWidth);

        // Limitar dimensiones respetando la proporción
        newWidth = Math.min(newWidth, maxWidth, maxHeight * aspectRatio);

        // Calcular el alto proporcional definitivo
        newHeight = newWidth / aspectRatio;

        // ========== AJUSTAR LA POSICIÓN SEGÚN LAS DIMENSIONES FINALES ==========

        // Mantener el borde derecho fijo
        if (isLeft) {
            newLeft = initialLeft + initialWidth - newWidth;
        }

        // Mantener el borde inferior fijo
        if (isTop) {
            newTop = initialTop + initialHeight - newHeight;
        }

        // ========== APLICAR LAS NUEVAS DIMENSIONES Y POSICIÓN ==========

        // Actualiza dimensiones elemento
        element.style.width = newWidth + "px";
        element.style.height = newHeight + "px";

        // Actualiza posición elemento
        element.style.left = newLeft + "px";
        element.style.top = newTop + "px";
    }

    // ========== GESTIÓN DE EVENTOS DEL REDIMENSIONAMIENTO ==========

    // Gestionar eventos de redimensionamiento
    resizeEvents(resize);
}

// Función para cambiar la imagen del logo
function imageProperty(element, editorBar) {

    // Botón selector de imagen
    const imageButton = document.createElement("button");

    imageButton.type = "button";
    imageButton.classList.add("image-property-button");
    imageButton.dataset.i18nTitle = "editor.selectImage";
    imageButton.title = i18next.t("editor.selectImage");

    // Icono y texto del botón
    imageButton.innerHTML = `
        <i class="bi bi-image"></i>
        <span data-i18n="editor.selectImage">${i18next.t("editor.selectImage")}</span>
    `;

    // Añadir botón a la barra
    editorBar.appendChild(imageButton);

    // Abrir selector de imagen
    imageButton.addEventListener("click", function () {

        openLogoImage(element);
    });
}