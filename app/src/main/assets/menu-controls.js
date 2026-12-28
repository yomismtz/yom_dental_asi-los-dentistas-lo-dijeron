'use strict';

// Bind the game menu on the button itself, in capture phase. This keeps the
// navigation action independent from delegated handlers installed by game modes.
(() => {
  const bindMenu = () => {
    const button = document.getElementById('menu');
    if (!button || button.dataset.dentistasMenuBound === 'true') return;

    button.type = 'button';
    button.disabled = false;
    button.removeAttribute('aria-disabled');
    button.style.pointerEvents = 'auto';
    button.dataset.dentistasMenuBound = 'true';

    button.addEventListener('click', event => {
      const action = window.DentistasGameActions?.menu || window.showMenu;
      if (typeof action !== 'function') {
        console.error('[Dentistas] No está disponible la acción del menú.');
        return;
      }

      event.preventDefault();
      event.stopImmediatePropagation();
      action();
    }, true);
  };

  bindMenu();
  document.addEventListener('DOMContentLoaded', bindMenu, { once: true });
  window.addEventListener('pageshow', bindMenu);
})();
