'use strict';

// El menú usa la API pública del juego, no una referencia global indirecta.
(() => {
  const bindMenu = () => {
    const button = document.getElementById('menu');
    const actions = window.DentistasGameActions;
    const openMenu = actions && typeof actions.menu === 'function'
      ? actions.menu
      : window.showMenu;

    if (!button || typeof openMenu !== 'function') return;

    button.type = 'button';
    button.disabled = false;
    button.removeAttribute('aria-disabled');
    button.onclick = event => {
      event.preventDefault();
      openMenu();
    };
    button.dataset.menuBound = 'true';
  };

  bindMenu();
  document.addEventListener('DOMContentLoaded', bindMenu, { once: true });
  window.addEventListener('pageshow', bindMenu);
})();
