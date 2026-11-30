// Esperamos a que toda la página cargue antes de ejecutar el código
window.onload = function () {
  // Botones para abrir y cerrar el menú hamburguesa
    var openBtn = document.getElementById("menu-open-button");
    var closeBtn = document.getElementById("menu-close-button");
  // Contenedor principal del menú de navegación
    var navMenu = document.getElementById("nav-menu");
  // Enlaces que activan los submenús
    var productosLink = document.getElementById("productos-link");
    var pedidosLink = document.getElementById("pedidos-link");
  // Submenús desplegables que aparecen debajo de cada enlace
    var productosMenu = document.getElementById("productos-menu1");
    var pedidosMenu = document.getElementById("pedidos-menu2");
  // Al hacer clic en el botón de abrir, mostramos el menú y ocultamos el botón de abrir
    openBtn.onclick = function () {
        navMenu.classList.add("show"); // Agrega la clase "show" para mostrar el menú
        openBtn.style.display = "none"; // Oculta el botón de abrir
        closeBtn.style.display = "inline-block"; // Muestra el botón de cerrar
    };
  // Al hacer clic en el botón de cerrar, ocultamos todo y reiniciamos los submenús
    closeBtn.onclick = function () {
        navMenu.classList.remove("show");
        openBtn.style.display = "inline-block";
        closeBtn.style.display = "none";
        productosMenu.classList.remove("show");
        pedidosMenu.classList.remove("show");
    };
  // Al hacer clic en "Productos", mostramos su submenú y ocultamos el de "Pedidos"
    productosLink.onclick = function (e) {
        e.preventDefault(); // Evita que el enlace navegue
        productosMenu.classList.toggle("show"); // Alterna la visibilidad del submenú
        pedidosMenu.classList.remove("show"); // Oculta el otro submenú
    };

  // Al hacer clic en "Pedidos", mostramos su submenú y ocultamos el de "Productos"
    pedidosLink.onclick = function (e) {
        e.preventDefault();
        pedidosMenu.classList.toggle("show");
        productosMenu.classList.remove("show");
    };
  // Si el usuario hace clic fuera de los menús, se ocultan automáticamente
    document.onclick = function (e) {
    // Verificamos si el clic fue dentro del menú de "Productos" o "Pedidos"
        var dentroProductos = productosLink.contains(e.target) || productosMenu.contains(e.target);
        var dentroPedidos = pedidosLink.contains(e.target) || pedidosMenu.contains(e.target);

    // Si el clic fue afuera de ambos, los ocultamos
    if (!dentroProductos && !dentroPedidos) {
        productosMenu.classList.remove("show");
        pedidosMenu.classList.remove("show");
    }
  };
};
