'use strict';

// Vincula el botón al menú después de que app.js haya publicado su API.
// Evita interceptores de captura que pueden cancelar el flujo normal.
(() => {
  const bindMenu = () => {
    const button = document.getElementById('menu');
    if (!button || typeof window.showMenu !== 'function') return;
    button.type = 'button';
    button.disabled = false;
    button.onclick = event => {
      event.preventDefault();
      window.showMenu();
    };
  };
  bindMenu();
  document.addEventListener('DOMContentLoaded', bindMenu, { once: true });
})();
