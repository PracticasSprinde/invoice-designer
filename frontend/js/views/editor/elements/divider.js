function addDivider() {

    //Función para añadir la línea de separación a la hoja
    addElement("btn-divider", "editor-divider", "", resizeDivider);

}

// Puntos de ajuste
function resizeDivider(element) {

    // Extremos del separador
    const sides = ["left", "right"];

    // Crear puntos de ajuste
    sides.forEach(function (side) {

        const handle = document.createElement("div");

        handle.classList.add("divider-handle", side);

        element.appendChild(handle);

        // Evento para modificar la longitud
        handle.addEventListener("mousedown", function (e) {

            startResizeDivider(e, element, side);

        });
    });

    // Añadir punto de rotación
    rotateDivider(element);
}

// Iniciar cambio de longitud del separador
function startResizeDivider(e, element, side) {

    // Evitar que se arrastre el separador completo
    e.stopPropagation();
    e.preventDefault();

    // Posición inicial ratón
    const startX = e.clientX;
    const startY = e.clientY;

    // Rotación actual del separador
    const rotation = Number(element.dataset.rotation || 0);

    //Convertir rotación en radianes
    const angle = rotation * Math.PI / 180;

    // Ancho inicial del separador
    const initialWidth = element.offsetWidth;

    // Posición inicial separador
    const initialLeft = element.offsetLeft;
    const initialTop = element.offsetTop;

    // longitud mínima del separador 
    const minWidth = 30;

    // Modifica longitud
    function resize(e) {

        // Distancia recorrida ratón
        const moveX = e.clientX - startX;
        const moveY = e.clientY -startY;

        // Desplazamiento en dirección separador
        const distance = moveX * Math.cos(angle) + moveY * Math.sin(angle);

        // Valores nuevos separador
        let newWidth = initialWidth;

        // Modificar extremo derecho
        if (side === "right") {

            // Limite ancho
            newWidth = Math.max(minWidth, initialWidth + distance);
        }

        // Modificar extremo izquierdo
        if (side === "left") {

            // Limite ancho
            newWidth = Math.max(minWidth, initialWidth - distance);
        }

        // Diferencia entre ancho nuevo e inicial
        const widthDifference = newWidth - initialWidth;

        // Dirección del extremo seleccionado
        const direction = side === "right" ? 1 : -1;

        // Calcular nueva posición
        const newLeft = initialLeft - widthDifference / 2 + direction * widthDifference / 2 * Math.cos(angle);

        const newTop = initialTop + direction * widthDifference / 2 * Math.sin(angle);

        // Aplicar nueva posición y ancho
        element.style.width = newWidth + "px";
        element.style.left = newLeft + "px";
        element.style.top = newTop + "px";
    }

    // Finalizar resize
    function stopResize() {

        // Eventos del ratón
        document.removeEventListener("mousemove", resize);
        document.removeEventListener("mouseup", stopResize);
    }

    // Eventos del ratón
    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);

}

// Punto de rotación del separador
function rotateDivider(element) {

    // Crear punto de rotación
    const rotateHandle = document.createElement("div");

    // Añadir clase
    rotateHandle.classList.add("divider-rotate-handle");

    // Icono de rotación
    rotateHandle.innerHTML = '<i class="bi bi-arrow-clockwise"></i>';

    // Añadir punto al separador
    element.appendChild(rotateHandle);

    // Evento para girar el separador
    rotateHandle.addEventListener("mousedown", function (e) {

        startRotateDivider(e, element);

    });
}

// Iniciar rotación del separador
function startRotateDivider(e, element) {

    // Evitar que se arrastre el separador completo
    e.stopPropagation();
    e.preventDefault();

    // Obtener las dimensiones y posición del separador
    const rect = element.getBoundingClientRect();

    // Calcular el centro del separador
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Ángulo inicial del ratón
    const startAngle = Math.atan2(
        e.clientY - centerY,
        e.clientX - centerX
    );

    // Rotación actual del separador
    const initialRotation = Number(element.dataset.rotation || 0);

    // Girar el separardor
    function rotate(e) {

        // Calcular el ángulo actual del ratón
        const currentAngle = Math.atan2(
            e.clientY - centerY,
            e.clientX - centerX
        );

        // Calcular rotación grados
        let  rotation = initialRotation + (currentAngle - startAngle) * 180 / Math.PI;

        // Ángulo magnético
        const snapAngle = Math.round(rotation / 90) * 90;

        // Toleracia
        const tolerance = 3;

        // Ajustar al acercar al ángulo magnético
        if(Math.abs(rotation - snapAngle) <= tolerance) {
            rotation = snapAngle;
        }

        
        // Aplicar rotación
        element.style.transform = "rotate(" + rotation + "deg)";

        // Guardar rotación
        element.dataset.rotation = rotation;

    }

    // Finalizar rotación
    function stopRotate() {

        // Eventos del ratón
        document.removeEventListener("mousemove", rotate);
        document.removeEventListener("mouseup", stopRotate);
    }

    // Eventos del ratón
    document.addEventListener("mousemove", rotate);
    document.addEventListener("mouseup", stopRotate);

}

