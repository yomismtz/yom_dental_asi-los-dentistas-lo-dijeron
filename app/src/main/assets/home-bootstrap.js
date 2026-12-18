'use strict';
/*
 * Controlador único de portada. Se carga al final de index.html, después
 * de todos los módulos que declaran las acciones. Asigna onclick de forma
 * determinista para que ningún módulo posterior lo sobrescriba.
 */
(function(){
  const byId=id=>document.getElementById(id);
  const state={ready:false,lastAction:null,actions:[]};
  const reportError=(id,error)=>{
    console.error('[Dentistas] Error en botón '+id,error);
    const modal=byId('modal');
    const content=byId('modalContent');
    if(!modal||!content)return;
    content.replaceChildren();
    const heading=document.createElement('h2');
    heading.textContent='No se pudo ejecutar la acción';
    const message=document.createElement('p');
    message.textContent=String(error&&error.message||error);
    content.append(heading,message);
    modal.classList.remove('hidden');
  };
  const run=(id,action)=>{
    const button=byId(id);
    if(!button)return;
    button.type='button';
    button.disabled=false;
    button.removeAttribute('aria-disabled');
    button.style.pointerEvents='auto';
    button.style.touchAction='manipulation';
    state.actions.push(id);
    button.onclick=async function(event){
      if(event){event.preventDefault();event.stopPropagation();}
      state.lastAction=id;
      button.setAttribute('aria-busy','true');
      try{
        await action();
      }catch(error){
        reportError(id,error);
      }finally{
        button.removeAttribute('aria-busy');
      }
    };
  };
  run('start',()=>{
    if(window.DentistasCharacterActions&&typeof window.DentistasCharacterActions.setup==='function')window.DentistasCharacterActions.setup();
    else if(window.DentistasGameActions&&typeof window.DentistasGameActions.start==='function')window.DentistasGameActions.start();
    else throw new Error('No se encontró la función de inicio de partida.');
  });
  run('studyStart',()=>{
    if(window.DentistasStudy&&typeof window.DentistasStudy.open==='function')window.DentistasStudy.open();
    else throw new Error('El modo estudio no terminó de inicializarse.');
  });
  run('help',()=>{
    if(window.DentistasGameActions&&typeof window.DentistasGameActions.help==='function')window.DentistasGameActions.help();
    else throw new Error('No se encontró la pantalla de instrucciones.');
  });
  run('languageToggleHome',()=>{
    if(window.DentistasBilingual&&typeof window.DentistasBilingual.toggle==='function')window.DentistasBilingual.toggle();
    else throw new Error('El selector de idioma no está disponible.');
  });
  // Garantizar que el toque llega a los controles y que ningún elemento
  // decorativo cubra la fila de acciones.
  const home=byId('home');
  if(home){
    home.style.pointerEvents='auto';
    home.querySelectorAll('button').forEach(button=>{
      button.style.pointerEvents='auto';
      button.style.position='relative';
      button.style.zIndex='20';
    });
  }
  document.documentElement.classList.add('home-controls-ready');
  state.ready=true;
  window.DentistasHomeControls=Object.freeze({
    get ready(){return state.ready;},
    get lastAction(){return state.lastAction;},
    actions:Object.freeze(state.actions.slice())
  });
  console.info('[Dentistas] Controles de portada inicializados',window.DentistasHomeControls);
})();