// Inicializar calendario
function initCalendar() {

    // Obtener contenedor del campo de fecha
    const dateInput = document.querySelector(".date-input");

    if (!dateInput) {
        return;
    }

    // Obtener elementos del calendario
    const calendar = dateInput.querySelector(".calendar");
    const btnCalendar = dateInput.querySelector(".btn-calendar");
    const dateDisplay = dateInput.querySelector("#date-display");
    const date = dateInput.querySelector("#date");

    // Comprobar que existen los elementos
    if (!calendar || !btnCalendar || !dateDisplay || !date) {
        return;
    }

    // Obtener fecha actual
    const today = new Date();

    // Estado del calendario
    const state = {
        currentMonth: today.getMonth(),
        currentYear: today.getFullYear(),
        calendar: calendar,
        dateDisplay: dateDisplay,
        date: date,
        btnCalendar: btnCalendar,
        view: "days"
    };

    // Inicializar eventos
    initCalendarEvents(state);

}


// Inicializar eventos del calendario
function initCalendarEvents(state) {

    // Obtener botones del calendario
    const btnPrevMonth = state.calendar.querySelector(".btn-prev-month");
    const btnNextMonth = state.calendar.querySelector(".btn-next-month");
    const btnClearDate = state.calendar.querySelector(".btn-clear-date");
    const btnToday = state.calendar.querySelector(".btn-today");
    const btnMonthYear = state.calendar.querySelector(".calendar-month-year");

    // Cambiar entre vista de días y meses
    btnMonthYear.addEventListener("click", function () {

        if (state.view === "days") {
            state.view = "months";
        } else {
            state.view = "days";
        }

        renderCalendar(state);

    });

    // Abrir o cerrar calendario
    state.btnCalendar.addEventListener("click", function () {

        toggleCalendar(state);

    });

    // Mostrar mes anterior
    btnPrevMonth.addEventListener("click", function () {

        changeMonth(state, -1);

    });

    // Mostrar mes siguiente
    btnNextMonth.addEventListener("click", function () {

        changeMonth(state, 1);

    });

    // Borrar fecha seleccionada
    btnClearDate.addEventListener("click", function () {

        clearDate(state);

    });

    // Seleccionar fecha actual
    btnToday.addEventListener("click", function () {

        const today = new Date();

        selectDate(state, today);

    });

}


// Abrir o cerrar calendario
function toggleCalendar(state) {

    // Cambiar visibilidad
    state.calendar.hidden = !state.calendar.hidden;

    // Actualizar estado del botón
    state.btnCalendar.setAttribute(
        "aria-expanded",
        String(!state.calendar.hidden)
    );

    // Generar contenido al abrir
    if (!state.calendar.hidden) {
        renderCalendar(state);
    }

}


// Cerrar calendario
function closeCalendar(state) {

    state.calendar.hidden = true;

    state.view = "days";

    state.btnCalendar.setAttribute("aria-expanded", "false");

}


// Mostrar contenido del calendario
function renderCalendar(state) {

    // Obtener contenedores
    const weekdays = state.calendar.querySelector(".calendar-weekdays");
    const days = state.calendar.querySelector(".calendar-days");
    const months = state.calendar.querySelector(".calendar-months");

    // Comprobar vista actual
    const showMonths = state.view === "months";

    // Mostrar u ocultar contenedores
    weekdays.hidden = showMonths;
    days.hidden = showMonths;
    months.hidden = !showMonths;

    // Actualizar cabecera
    renderMonthYear(state);

    // Mostrar contenido de la vista actual
    if (showMonths) {

        renderMonths(state);

    } else {

        renderWeekdays(state);
        renderDays(state);

    }

}


// Mostrar mes y año
function renderMonthYear(state) {

    // Obtener elemento de la cabecera
    const monthYear = state.calendar.querySelector(".calendar-month-year");

    // Mostrar únicamente el año en la vista de meses
    if (state.view === "months") {

        monthYear.textContent = state.currentYear;
        return;

    }

    // Obtener primer día del mes
    const firstDay = new Date(
        state.currentYear,
        state.currentMonth,
        1
    );

    // Obtener nombre del mes
    const monthName = firstDay.toLocaleDateString("es-ES", {
        month: "long"
    });

    // Mostrar mes y año
    monthYear.textContent = monthName + " " + state.currentYear;

}


// Mostrar días de la semana
function renderWeekdays(state) {

    // Obtener contenedor
    const weekdays = state.calendar.querySelector(".calendar-weekdays");

    // Días de la semana
    const weekDaysNames = ["L", "M", "X", "J", "V", "S", "D"];

    // Limpiar contenido anterior
    weekdays.innerHTML = "";

    // Recorrer días de la semana
    weekDaysNames.forEach(function (dayName) {

        // Crear elemento
        const span = document.createElement("span");

        // Asignar nombre del día
        span.textContent = dayName;

        // Añadir al calendario
        weekdays.appendChild(span);

    });

}


// Mostrar días del mes
function renderDays(state) {

    // Obtener contenedor de los días
    const days = state.calendar.querySelector(".calendar-days");

    // Limpiar contenido anterior
    days.innerHTML = "";

    // Obtener primer día del mes
    const firstDay = new Date(
        state.currentYear,
        state.currentMonth,
        1
    );

    // Obtener último día del mes
    const lastDay = new Date(
        state.currentYear,
        state.currentMonth + 1,
        0
    );

    // Obtener día de inicio de la semana
    const startDay = (firstDay.getDay() + 6) % 7;

    // Obtener número de días del mes
    const daysInMonth = lastDay.getDate();

    // Calcular número de días mostrados
    const totalDays = startDay + daysInMonth;

    // Calcular días necesarios para completar la semana
    const daysInNextMonth = (7 - (totalDays % 7)) % 7;

    // Obtener fecha actual
    const today = new Date();

    // Generar todos los días del calendario
    for (let day = 1 - startDay; day <= daysInMonth + daysInNextMonth; day++) {

        // Obtener fecha del botón
        const buttonDate = new Date(
            state.currentYear,
            state.currentMonth,
            day
        );

        // Crear botón
        const button = createDayButton(state, buttonDate, today);

        // Añadir botón al calendario
        days.appendChild(button);

    }

}

// Mostrar meses del año
function renderMonths(state) {

    // Obtener contenedor de los meses
    const months = state.calendar.querySelector(".calendar-months");

    // Limpiar contenido anterior
    months.innerHTML = "";

    // Generar los doce meses
    for (let month = 0; month < 12; month++) {

        // Obtener fecha del mes
        const monthDate = new Date(state.currentYear, month, 1);

        // Obtener nombre del mes
        const monthName = monthDate.toLocaleDateString("es-ES", {
            month: "long"
        });

        // Crear botón
        const button = document.createElement("button");

        // Establecer tipo de botón
        button.type = "button";

        // Mostrar nombre del mes
        button.textContent = monthName;

        // Resaltar mes visualizado
        if (month === state.currentMonth) {

            button.classList.add("selected");

        }

        // Evento para seleccionar mes
        button.addEventListener("click", function () {

            // Actualizar mes visualizado
            state.currentMonth = month;

            // Volver a la vista de días
            state.view = "days";

            // Actualizar calendario
            renderCalendar(state);

        });

        // Añadir botón al calendario
        months.appendChild(button);

    }

}


// Crear botón de un día
function createDayButton(state, buttonDate, today) {

    // Crear botón
    const button = document.createElement("button");

    // Establecer tipo de botón
    button.type = "button";

    // Mostrar número del día
    button.textContent = buttonDate.getDate();

    // Comprobar si pertenece a otro mes
    if (buttonDate.getMonth() !== state.currentMonth) {

        button.classList.add("other-month");

    }

    // Comprobar si es el día actual
    if (formatDate(buttonDate) === formatDate(today)) {

        button.classList.add("today");

    }

    // Comprobar si es la fecha seleccionada
    if (formatDate(buttonDate) === state.date.value) {

        button.classList.add("selected");

    }

    // Evento para seleccionar fecha
    button.addEventListener("click", function () {

        selectDate(state, buttonDate);

    });

    return button;

}


// Cambiar mes o año visualizado
function changeMonth(state, amount) {

    // Cambiar año en la vista de meses
    if (state.view === "months") {

        state.currentYear += amount;

    } else {

        // Obtener nueva fecha
        const newDate = new Date(
            state.currentYear,
            state.currentMonth + amount,
            1
        );

        // Actualizar mes y año
        state.currentMonth = newDate.getMonth();
        state.currentYear = newDate.getFullYear();

    }

    // Actualizar calendario
    renderCalendar(state);

}


// Seleccionar fecha
function selectDate(state, selectedDate) {

    // Mostrar fecha en el campo visible
    state.dateDisplay.value = selectedDate.toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });

    // Guardar fecha para el backend
    state.date.value = formatDate(selectedDate);

    // Actualizar mes y año visualizados
    state.currentMonth = selectedDate.getMonth();
    state.currentYear = selectedDate.getFullYear();

    // Cerrar calendario
    closeCalendar(state);

}


// Borrar fecha seleccionada
function clearDate(state) {

    // Borrar fecha visible
    state.dateDisplay.value = "";

    // Borrar fecha almacenada
    state.date.value = "";

    // Obtener fecha actual
    const today = new Date();

    // Restablecer mes y año
    state.currentMonth = today.getMonth();
    state.currentYear = today.getFullYear();

    // Cerrar calendario
    closeCalendar(state);

}


// Formatear fecha para el backend
function formatDate(date) {

    // Obtener año
    const year = date.getFullYear();

    // Formatear mes
    const month = String(date.getMonth() + 1).padStart(2, "0");

    // Formatear día
    const day = String(date.getDate()).padStart(2, "0");

    // Devolver fecha en formato YYYY-MM-DD
    return year + "-" + month + "-" + day;

}