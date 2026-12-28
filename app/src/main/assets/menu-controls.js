'use strict';

// Captura el toque/clic antes de que otros controladores del juego puedan
// interceptarlo. El menú debe seguir disponible durante cualquier fase.
(() => {
  const handleMenuClick = event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    const button = target?.closest('#menu');
    if (!button) return;

    const actions = window.DentistasGameActions;
    const openMenu = actions && typeof actions.menu === 'function'
      ? actions.menu
      : window.showMenu;

    if (typeof openMenu !== 'function') {
      console.error('[Dentistas] No está disponible la acción del menú.');
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    openMenu();
  };

  document.addEventListener('click', handleMenuClick, true);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('menu');
    if (button) {
      button.type = 'button';
      button.disabled = false;
      button.removeAttribute('aria-disabled');
      button.dataset.menuBound = 'true';
    }
  }, { once: true });
})();
