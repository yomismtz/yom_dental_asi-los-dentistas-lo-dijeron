'use strict';
(() => {
  const bindAwardButtons = () => {
    const buzz = document.getElementById('buzz');
    if (buzz && buzz.dataset.strikeBound !== 'true') {
      buzz.dataset.strikeBound = 'true';
      buzz.onclick = (event) => {
        event.preventDefault();
        const action = window.DentistasAddStrike;
        if (typeof action !== 'function') {
          console.error('[Dentistas] La acción de strike no está disponible.');
          return;
        }
        action('manual');
      };
    }
    const undo = document.getElementById('undo');
    if (undo && undo.dataset.undoBound !== 'true') {
      undo.dataset.undoBound = 'true';
      undo.onclick = (event) => {
        event.preventDefault();
        const action = window.DentistasUndoAward;
        if (typeof action !== 'function') {
          console.error('[Dentistas] La acción de deshacer no está disponible.');
          return;
        }
        action();
      };
    }
    const reset = document.getElementById('resetRound');
    if (reset && reset.dataset.resetBound !== 'true') {
      reset.dataset.resetBound = 'true';
      reset.onclick = (event) => {
        event.preventDefault();
        const action = window.DentistasResetRound;
        if (typeof action !== 'function') {
          console.error('[Dentistas] La acción de reiniciar ronda no está disponible.');
          return;
        }
        action();
      };
    }
    document.querySelectorAll('button.award[data-team]').forEach((button) => {
      const team = Number(button.dataset.team);
      if ((team !== 1 && team !== 2) || button.dataset.awardBound === 'true') return;
      button.dataset.awardBound = 'true';
      // Use the button's native activation property: the action is explicit,
      // directly inspectable by the browser E2E test, and survives bubbling
      // handlers elsewhere in the game.
      button.onclick = (event) => {
        event.preventDefault();
        const action = window.DentistasAwardBank;
        if (typeof action !== 'function') {
          console.error('[Dentistas] La acción de asignar banco no está disponible.');
          return;
        }
        action(team);
      };
    });
  };
  // This script loads after the game extensions, so it calls the final wrapped action.
  window.DentistasAddStrike = (reason) => addStrike(reason || 'manual');
  bindAwardButtons();
  document.addEventListener('DOMContentLoaded', bindAwardButtons, {once:true});
  const observer = new MutationObserver(bindAwardButtons);
  observer.observe(document.documentElement, {childList:true,subtree:true});
  window.addEventListener('pageshow', bindAwardButtons);
})();
