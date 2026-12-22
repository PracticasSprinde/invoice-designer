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

    // Aplicar las traducciones
    applyTranslations();
}


// Función para traducir los elementos del HTML
function applyTranslations() {

    // Obtener los elementos traducibles
    const elements = document.querySelectorAll("[data-i18n]");

    // Recorrer los elementos
    elements.forEach(function (element) {

        // Obtener la clave de traducción
        const key = element.dataset.i18n;

        // Aplicar el texto traducido
        element.textContent = i18next.t(key);

    });

    // Obtener los tooltips traducibles
    const tooltips = document.querySelectorAll("[data-i18n-title]");

    tooltips.forEach(function (element) {

        // Obtener la clave de traducción
        const key = element.dataset.i18nTitle;

        // Traducir el tooltip
        element.title = i18next.t(key);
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