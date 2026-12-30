// Funcion para cargar la vista seleccionada en el menú del sidebar
async function loadView(name) {
  const response = await fetch(`views/${name}.html`); //Solicita archivo HTML
  const html = await response.text();
  document.getElementById("view").innerHTML = html; // Busca elemento HTML con etiqueta "view"

  // Activar el sidebar reducido únicamente en el editor
  document.querySelector(".app").classList.toggle("editor-active", name === "editor");

  // Inicializar la vista de clientes
  if (name === "clients") {
    initClients();
  }

  // Inicializar la vista de productos
  if (name === "products") {
    initProducts();
  }

  // Inicializar la vista de facturas
  if (name === "invoices") {
    initInvoices();
  }

  // Inicializar la vista del formulario de facturas
  if (name === "invoice-form") {
    initInvoiceForm();
  }

  // Inicializar la vista de emisor
  if (name === "issuer") {
    initIssuer();
  }

  // Inicializar la vista de plantillas
  if (name === "templates") {
    initTemplates();
  }

  // Inicializar la vista de editor
  if (name === "editor") {
    initEditor();
  }

  // Inicializar la vista de configuración
  if (name === "settings") {
    initSettings();
  }

  // Aplicar las traducciones a la vista cargada
  applyTranslations();

  // Completar filas vacías de las tablas
  fillEmptyRows();
}

// Detecta los clicks del menú
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    // Quitar la clase active de todos los enlaces
    document.querySelectorAll("nav a").forEach(function (item) {
      item.classList.remove("active");
    });

    // Añadir active al enlace pulsado (en css es .active)
    link.classList.add("active");

    loadView(link.dataset.view);
  });
});

// Función para inicializar la aplicación
async function initApp() {

  // Cargar el tema seleccionado
  loadTheme();

  // Inicializar las traducciones
  await initTranslations();

  // Cargar la vista inicial
  await loadView("invoices");

  // Marcar la vista inicial como activa
  document.querySelector('[data-view="invoices"]').classList.add("active");
}

// Inicializar la aplicación
initApp();