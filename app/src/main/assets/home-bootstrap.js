'use strict';
// Enlaces de respaldo para los controles de portada en Android WebView.
// Se inicializa al final del HTML, cuando todos los módulos ya existen.
(function(){
  const $=selector=>document.querySelector(selector);
  const bind=(selector,handler)=>{
    const el=$(selector);
    if(!el)return;
    el.onclick=null;
    el.addEventListener('click',event=>{
      event.preventDefault();
      try{handler();}catch(error){console.error('Home action failed:',selector,error);}
    },{passive:false});
    el.setAttribute('aria-disabled','false');
  };
  bind('#start',()=>typeof showCharacterSetup==='function'?showCharacterSetup():typeof startNewGame==='function'&&startNewGame());
  bind('#help',()=>typeof showHelp==='function'&&showHelp());
  // Study mode and language toggle are bound in their own modules.
  document.querySelectorAll('#home button').forEach(button=>{
    button.style.pointerEvents='auto';
    button.style.touchAction='manipulation';
  });
  document.documentElement.classList.add('home-controls-ready');
  console.info('Home controls ready');
})();