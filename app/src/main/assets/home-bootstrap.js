'use strict';
(function(){
 const byId=id=>document.getElementById(id),state={ready:false,lastAction:null,actions:[]};
 const reportError=(id,error)=>{console.error('[Dentistas] Error en botón '+id,error);const modal=byId('modal'),content=byId('modalContent');if(!modal||!content)return;content.replaceChildren();const h=document.createElement('h2'),p=document.createElement('p');h.textContent='No se pudo ejecutar la acción';p.textContent=String(error&&error.message||error);content.append(h,p);modal.classList.remove('hidden');};
 const run=(id,action)=>{const b=byId(id);if(!b)return;b.type='button';b.disabled=false;b.removeAttribute('aria-disabled');b.style.pointerEvents='auto';b.style.touchAction='manipulation';state.actions.push(id);b.onclick=async e=>{if(e){e.preventDefault();e.stopPropagation();}state.lastAction=id;b.setAttribute('aria-busy','true');try{await action();}catch(err){reportError(id,err);}finally{b.removeAttribute('aria-busy');}};};
 run('start',async()=>{if(window.DentistasQuestionsReady)await window.DentistasQuestionsReady;if(window.DentistasQuestionsError)throw new Error(window.DentistasQuestionsError);if(typeof spShowTeamSetup==='function')spShowTeamSetup();else if(window.DentistasCharacterActions?.setup)window.DentistasCharacterActions.setup();else throw new Error('No se encontró la configuración de 1 vs 1.');});
 run('cpuStartHome',async()=>{if(window.DentistasCPU?.open)await window.DentistasCPU.open();else throw new Error('El modo 1 vs Computadora no está disponible.');});
 run('studyStart',async()=>{if(window.DentistasStudy?.open)await window.DentistasStudy.open();else throw new Error('El modo estudio no terminó de inicializarse.');});
 run('settingsHome',()=>{if(window.DentistasSettings?.open)window.DentistasSettings.open();else throw new Error('La configuración no está disponible.');});
 const home=byId('home');if(home){home.style.pointerEvents='auto';home.querySelectorAll('button').forEach(b=>{b.style.pointerEvents='auto';b.style.position='relative';b.style.zIndex='20';});}
 document.documentElement.classList.add('home-controls-ready');state.ready=true;
 window.DentistasHomeControls=Object.freeze({get ready(){return state.ready;},get lastAction(){return state.lastAction;},actions:Object.freeze(state.actions.slice())});
 console.info('[Dentistas] Cuatro controles de portada inicializados',window.DentistasHomeControls);
})();