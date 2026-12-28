'use strict';

// Reafirma la navegación del menú después de cargar todos los módulos.
// La captura evita que controladores del careo o de ronda absorban el click.
(() => {
  const bindMenu = () => {
    const button = document.getElementById('menu');
    if (!button || button.dataset.menuControlBound === 'true') return;
    button.dataset.menuControlBound = 'true';
    button.type = 'button';
    button.disabled = false;
    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (typeof window.showMenu === 'function') window.showMenu();
    }, true);
  };
  bindMenu();
  document.addEventListener('DOMContentLoaded', bindMenu, { once: true });
})();
