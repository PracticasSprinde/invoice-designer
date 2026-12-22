// Historial de estados del editor
let editorHistory = [];

// Posición actual dentro del historial
let historyIndex = -1;

// Controlar si se está restaurando un estado
let isRestoringHistory = false;

// Guardar estado actual del editor
function saveHistory() {

    // Evitar guardar durante una restauración
    if (isRestoringHistory) {
        return;
    }

    // Obtener estado actual de la plantilla
    const layout = getTemplateLayout();

    // Comprobar si existen cambios
    if (historyIndex >= 0) {

        const currentLayout = editorHistory[historyIndex];

        if (JSON.stringify(layout) === JSON.stringify(currentLayout)) {
            return;
        }
    }

    // Eliminar estados posteriores
    editorHistory = editorHistory.slice(0, historyIndex + 1);

    // Añadir estado al historial
    editorHistory.push(layout);

    // Limitar historial a 50 estados
    if (editorHistory.length > 50) {
        editorHistory.shift();
    }

    // Actualizar posición actual del historial
    historyIndex = editorHistory.length - 1;

    // Actualizar botones del historial
    updateHistoryButtons();
}

// Deshacer último cambio
function undoHistory() {

    // Comprobar si existe un estado anterior
    if (historyIndex <= 0) {
        return;
    }

    // Retroceder en el historial
    historyIndex--;

    // Restaurar estado anterior
    restoreHistory();

    // Actualizar botones del historial
    updateHistoryButtons();
}

// Rehacer último cambio
function redoHistory() {

    // Comprobar si existe un estado posterior
    if (historyIndex >= editorHistory.length - 1) {
        return;
    }

    // Avanzar en el historial
    historyIndex++;

    // Restaurar estado posterior
    restoreHistory();

    // Actualizar botones del historial
    updateHistoryButtons();
}

// Restaurar estado del historial
function restoreHistory() {

    // Indicar que se está restaurando un estado
    isRestoringHistory = true;

    try {

        // Obtener estado guardado
        const layout = editorHistory[historyIndex];

        // Restaurar plantilla
        restoreTemplate(layout, true);

    } finally {

        // Finalizar restauración
        isRestoringHistory = false;
    }
}

// Inicializar historial del editor
function initHistory() {

    // Reiniciar historial
    editorHistory = [];
    historyIndex = -1;
    isRestoringHistory = false;

    // Obtener botones del historial
    const btnUndo = document.querySelector(".btn-undo");
    const btnRedo = document.querySelector(".btn-redo");

    // Evento para deshacer
    btnUndo.addEventListener("click", function () {
        undoHistory();
    });

    // Evento para rehacer
    btnRedo.addEventListener("click", function () {
        redoHistory();
    });

    // Guardar estado inicial del editor
    saveHistory();
}

// Actualizar estado de los botones del historial
function updateHistoryButtons() {

    // Obtener botones
    const btnUndo = document.querySelector(".btn-undo");
    const btnRedo = document.querySelector(".btn-redo");

    // Deshabilitar si no existen estados anteriores
    btnUndo.disabled = historyIndex <= 0;

    // Deshabilitar si no existen estados posteriores
    btnRedo.disabled = historyIndex >= editorHistory.length - 1;
}