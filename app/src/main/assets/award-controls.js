'use strict';
(() => {
  const bindAwardButtons = () => {
    document.querySelectorAll('button.award[data-team]').forEach((button) => {
      if (button.dataset.awardBound === 'true') return;
      button.dataset.awardBound = 'true';
      button.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
        const team = Number(button.dataset.team);
        if ((team !== 1 && team !== 2) || typeof window.DentistasAwardBank !== 'function') {
          console.error('[Dentistas] No se pudo asignar el banco: acción no disponible.', {team});
          return;
        }
        window.DentistasAwardBank(team);
      }, true);
    });
  };
  bindAwardButtons();
  document.addEventListener('DOMContentLoaded', bindAwardButtons, {once:true});
  window.addEventListener('pageshow', bindAwardButtons);
})();
