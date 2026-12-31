
// Controlador de eventos globales del calendario
let calendarEventsController = null;


// Inicializar calendario
function initCalendar() {

    // Eliminar eventos globales anteriores
    if (calendarEventsController) {
        calendarEventsController.abort();
    }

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
        startYear: today.getFullYear() - 5,
        dateInput: dateInput,
        calendar: calendar,
        dateDisplay: dateDisplay,
        date: date,
        btnCalendar: btnCalendar,
        view: "days"
    };

    // Crear controlador de eventos globales
    calendarEventsController = new AbortController();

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

    // Abrir o cerrar calendario desde el botón
    state.btnCalendar.addEventListener("click", function () {

        toggleCalendar(state);

    });

    // Abrir o cerrar calendario desde el campo de fecha
    state.dateDisplay.addEventListener("click", function () {

        toggleCalendar(state);

    });

    // Navegar hacia atrás
    btnPrevMonth.addEventListener("click", function () {

        changeMonth(state, -1);

    });

    // Navegar hacia delante
    btnNextMonth.addEventListener("click", function () {

        changeMonth(state, 1);

    });

    // Cambiar vista del calendario
    btnMonthYear.addEventListener("click", function () {

        changeCalendarView(state);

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

    // Cerrar calendario al pulsar fuera
    document.addEventListener("click", function (event) {

        if (!state.calendar.hidden &&
            !state.dateInput.contains(event.target)) {

            closeCalendar(state);

        }

    }, { signal: calendarEventsController.signal });

    // Cerrar calendario al pulsar Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !state.calendar.hidden) {

            closeCalendar(state);

            state.btnCalendar.focus();

        }

    }, { signal: calendarEventsController.signal });

}


// Abrir o cerrar calendario
function toggleCalendar(state) {

    // Comprobar si está cerrado
    if (state.calendar.hidden) {

        state.calendar.hidden = false;

        state.view = "days";

        state.btnCalendar.setAttribute("aria-expanded", "true");

        renderCalendar(state);

    } else {

        closeCalendar(state);

    }

}


// Cerrar calendario
function closeCalendar(state) {

    state.calendar.hidden = true;

    state.view = "days";

    state.btnCalendar.setAttribute("aria-expanded", "false");

}


// Cambiar vista del calendario
function changeCalendarView(state) {

    // Cambiar de días a meses
    if (state.view === "days") {

        state.view = "months";

    // Cambiar de meses a años
    } else if (state.view === "months") {

        state.startYear = state.currentYear - 5;

        state.view = "years";

    // Volver a la vista de meses
    } else {

        state.view = "months";

    }

    // Actualizar calendario
    renderCalendar(state);

}


// Mostrar contenido del calendario
function renderCalendar(state) {

    // Obtener contenedores
    const weekdays = state.calendar.querySelector(".calendar-weekdays");
    const days = state.calendar.querySelector(".calendar-days");
    const months = state.calendar.querySelector(".calendar-months");
    const years = state.calendar.querySelector(".calendar-years");

    // Mostrar u ocultar contenedores
    weekdays.hidden = state.view !== "days";
    days.hidden = state.view !== "days";
    months.hidden = state.view !== "months";
    years.hidden = state.view !== "years";

    // Actualizar cabecera
    renderMonthYear(state);

    // Mostrar contenido de la vista actual
    if (state.view === "days") {

        renderWeekdays(state);
        renderDays(state);

    } else if (state.view === "months") {

        renderMonths(state);

    } else {

        renderYears(state);

    }

}


// Mostrar cabecera del calendario
function renderMonthYear(state) {

    // Obtener elemento de la cabecera
    const monthYear = state.calendar.querySelector(".calendar-month-year");

    // Mostrar rango de años
    if (state.view === "years") {

        monthYear.textContent =
            state.startYear + " - " + (state.startYear + 11);

        return;

    }

    // Mostrar únicamente el año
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


// Crear botón de un día
function createDayButton(state, buttonDate, today) {

    // Crear botón
    const button = document.createElement("button");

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


// Mostrar meses del año
function renderMonths(state) {

    // Obtener contenedor
    const months = state.calendar.querySelector(".calendar-months");

    // Limpiar contenido anterior
    months.innerHTML = "";

    // Generar los doce meses
    for (let month = 0; month < 12; month++) {

        // Crear botón del mes
        const button = createMonthButton(state, month);

        // Añadir botón al calendario
        months.appendChild(button);

    }

}


// Crear botón de un mes
function createMonthButton(state, month) {

    // Obtener fecha del mes
    const monthDate = new Date(state.currentYear, month, 1);

    // Crear botón
    const button = document.createElement("button");

    button.type = "button";

    // Mostrar nombre del mes
    button.textContent = monthDate.toLocaleDateString("es-ES", {
        month: "long"
    });

    // Resaltar mes visualizado
    if (month === state.currentMonth) {

        button.classList.add("selected");

    }

    // Evento para seleccionar mes
    button.addEventListener("click", function () {

        state.currentMonth = month;

        state.view = "days";

        renderCalendar(state);

    });

    return button;

}


// Mostrar años
function renderYears(state) {

    // Obtener contenedor
    const years = state.calendar.querySelector(".calendar-years");

    // Limpiar contenido anterior
    years.innerHTML = "";

    // Generar doce años
    for (let year = state.startYear; year < state.startYear + 12; year++) {

        // Crear botón del año
        const button = createYearButton(state, year);

        // Añadir botón al calendario
        years.appendChild(button);

    }

}


// Crear botón de un año
function createYearButton(state, year) {

    // Crear botón
    const button = document.createElement("button");

    button.type = "button";

    // Mostrar año
    button.textContent = year;

    // Resaltar año visualizado
    if (year === state.currentYear) {

        button.classList.add("selected");

    }

    // Evento para seleccionar año
    button.addEventListener("click", function () {

        state.currentYear = year;

        state.view = "months";

        renderCalendar(state);

    });

    return button;

}


// Cambiar mes, año o rango de años
function changeMonth(state, amount) {

    // Cambiar rango de años
    if (state.view === "years") {

        state.startYear += amount * 12;

    // Cambiar año
    } else if (state.view === "months") {

        state.currentYear += amount;

    // Cambiar mes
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
