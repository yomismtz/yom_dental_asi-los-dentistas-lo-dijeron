'use strict';

// Use a document-level capture listener so the menu remains available if a
// game mode replaces the top-bar button or installs a handler on the button.
(() => {
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const button = target?.closest('#menu');
    if (!button) return;

    const action = window.DentistasGameActions?.menu || window.showMenu;
    if (typeof action !== 'function') {
      console.error('[Dentistas] No está disponible la acción del menú.', {
        gameClass: document.getElementById('game')?.className,
        button: button.outerHTML
      });
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    try {
      action();
    } catch (error) {
      console.error('[Dentistas] No se pudo abrir el menú.', error);
    }
  }, true);
})();
