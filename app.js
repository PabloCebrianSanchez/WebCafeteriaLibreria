const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav__menu');

menuToggle.addEventListener('click', () => {
  // Alterna la clase que muestra/oculta los enlaces
  navMenu.classList.toggle('is-open');
  
  // Actualiza accesibilidad y el icono del botón
  const isOpen = navMenu.classList.contains('is-open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.textContent = isOpen ? '✕' : '☰';
});
