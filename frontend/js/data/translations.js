// Función para inicializar las traducciones
async function initTranslations() {

    // Cargar archivos de traducciones
    const es = await fetch("js/data/locales/es.json");
    const en = await fetch("js/data/locales/en.json");
    const fr = await fetch("js/data/locales/fr.json");

    // Obtener el idioma guardado
    const language = localStorage.getItem("language") || "es";

    // Inicializar i18next
    await i18next.init({
        lng: language,
        fallbackLng: "es",
        resources: {
            es: { translation: await es.json() },
            en: { translation: await en.json() },
            fr: { translation: await fr.json() }
        }
    });

    // Actualizar el idioma del documento
    document.documentElement.lang = language;

    // Aplicar las traducciones
    applyTranslations();
}


// Función para traducir los elementos del HTML
function applyTranslations() {

    // Obtener los elementos traducibles
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(function (element) {

        const key = element.dataset.i18n;

        element.textContent = i18next.t(key);
    });

    // Traducir los tooltips
    const tooltips = document.querySelectorAll("[data-i18n-title]");

    tooltips.forEach(function (element) {

        const key = element.dataset.i18nTitle;

        element.title = i18next.t(key);
    });

    // Traducir los placeholders
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");

    placeholders.forEach(function (element) {

        const key = element.dataset.i18nPlaceholder;

        element.placeholder = i18next.t(key);
    });

    // Traducir las etiquetas de accesibilidad
    const ariaLabels = document.querySelectorAll("[data-i18n-aria-label]");

    ariaLabels.forEach(function (element) {

        const key = element.dataset.i18nAriaLabel;

        element.setAttribute("aria-label", i18next.t(key));
    });
}

// Función para cambiar el idioma
async function changeLanguage(language) {

    // Cambiar el idioma de i18next
    await i18next.changeLanguage(language);

    // Guardar el idioma seleccionado
    localStorage.setItem("language", language);

    // Actualizar el idioma del documento
    document.documentElement.lang = language;

    // Aplicar las traducciones
    applyTranslations();

}