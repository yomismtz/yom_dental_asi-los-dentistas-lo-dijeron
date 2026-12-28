'use strict';

// El menú se atiende en captura desde window para evitar que los controladores
// de las pantallas del juego consuman el evento antes de abrirlo.
(() => {
  const handleMenuClick = event => {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
    const button = path.find(node => node && node.id === 'menu') ||
      (event.target instanceof Element ? event.target.closest('#menu') : null);
    if (!button) return;

    const action = window.DentistasGameActions?.menu || window.showMenu;
    if (typeof action !== 'function') {
      console.error('[Dentistas] No está disponible la acción del menú.');
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    action();
  };

  window.addEventListener('click', handleMenuClick, true);
  window.addEventListener('pageshow', () => {
    const button = document.getElementById('menu');
    if (button) {
      button.type = 'button';
      button.disabled = false;
      button.removeAttribute('aria-disabled');
    }
  });
})();
