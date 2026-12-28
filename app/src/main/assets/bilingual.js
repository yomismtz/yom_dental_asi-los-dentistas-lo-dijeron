/* Bilingual presentation and speech-language support for the game. */
(function(){
  'use strict';
  const STORAGE_KEY='dentistas-language';
  let language='es';
  // Cache de traducciones fuera del objeto de pregunta: algunos bancos exponen q_en
  // mediante un getter de solo lectura y no deben mutarse durante la partida.
  const translationCache = new WeakMap();
  function safeWrite(target,key,value){
    try{
      let owner=target, descriptor;
      while(owner&&!descriptor){descriptor=Object.getOwnPropertyDescriptor(owner,key);owner=Object.getPrototypeOf(owner);}
      if(descriptor&&!Object.prototype.hasOwnProperty.call(descriptor,'value')&&typeof descriptor.set!=='function')return false;
      target[key]=value;
      return true;
    }catch(_){return false;}
  }
  function cachedValue(q,key){
    const cached=q&&typeof q==='object'?translationCache.get(q):null;
    if(cached&&cached[key]!==undefined)return cached[key];
    try{return q&&q[key];}catch(_){return undefined;}
  }
  try {
    const saved=localStorage.getItem(STORAGE_KEY);
    if(saved==='en'||saved==='es') language=saved;
  } catch(_) {}

  function categoryOf(q){
    const match=String(q&&q.id||'').match(/^ORG(\d+)-/i);
    return match?Number(match[1]):0;
  }
  function translatorFor(category){
    if(category>=7&&category<=12)return window.DentistasEnglishAutoTranslate;
    if(category>=13&&category<=18)return window.DentistasEnglishAutoTranslate1318;
    if(category>=19&&category<=24)return window.DentistasEnglishAutoTranslate1924;
    if(category>=25&&category<=30)return window.DentistasEnglishAutoTranslate2530;
    if(category===31)return window.DentistasEnglishAutoTranslate31;
    if(category>=32&&category<=45)return window.DentistasEnglishAutoTranslate3245;
    return null;
  }
  function supplementalTranslator(q){
    const id=String(q&&q.id||'');
    if(/^ORTPREV-/i.test(id))return window.DentistasEnglishAutoTranslate1924||window.DentistasEnglishAutoTranslate;
    if(/^(ETY|LAB)-/i.test(id))return window.DentistasEnglishAutoTranslate1924||window.DentistasEnglishAutoTranslate3245;
    return null;
  }
  function translatePrompt(text,translator,q){
    let source=String(text||'');
    let prefix='';
    const patterns=[
      [/^Caso de laboratorio:\\s*/i,'Laboratory case: '],
      [/^Selecciona como respuesta principal una opción válida para esta consigna:\\s*/i,'Select one valid primary answer for this prompt: '],
      [/^En una práctica de ortodoncia u ortopedia,\\s*/i,'In an orthodontic or orthopedic lab exercise, '],
      [/^Indica\\s+/i,'Name ']
    ];
    for(const [pattern,replacement] of patterns){
      if(pattern.test(source)){source=source.replace(pattern,'');prefix=replacement;break;}
    }
    const translated=translator&&typeof translator.translate==='function'?translator.translate(source):source;
    return postprocess(prefix+translated);
  }
  function postprocess(value){
    const text=String(value||'').trim();
    return typeof window.DentistasEnglishPostprocess==='function'
      ? window.DentistasEnglishPostprocess(text) : text;
  }
  function translateQuestion(q){
    if(!q||!q.q)return q;
    if(Array.isArray(q.a_en)&&q.a_en.length===q.a.length&&q.q_en)return q;
    const category=categoryOf(q);
    let translatedQuestion='';
    let translatedAnswers=[];
    if(category>=1&&category<=6){
      const override=window.DentistasEnglishOverrides&&window.DentistasEnglishOverrides[q.id];
      if(override&&override[0]&&Array.isArray(override[1])){
        translatedQuestion=override[0];
        translatedAnswers=override[1].map(postprocess);
      }
    } else {
      const translator=translatorFor(category)||supplementalTranslator(q);
      if(translator&&typeof translator.translate==='function'){
        translatedQuestion=translatePrompt(q.q,translator,q);
        translatedAnswers=q.a.map(answer=>postprocess(translator.translate(String(answer&&answer[0]||''))));
      }
    }
    if(translatedQuestion&&translatedAnswers.length===q.a.length&&translatedAnswers.every(Boolean)){
      const aliasesEn=q.a.map(answer=>{
        const aliases=Array.isArray(answer&&answer[2])?answer[2]:[];
        const translator=category>=1&&category<=6?null:(translatorFor(category)||supplementalTranslator(q));
        if(category>=1&&category<=6)return [];
        return aliases.map(alias=>postprocess(translator&&translator.translate?translator.translate(String(alias)):alias)).filter(Boolean);
      });
      const cached={q_en:translatedQuestion,a_en:translatedAnswers,a_aliases_en:aliasesEn,translation_status:'complete'};
      translationCache.set(q,cached);
      safeWrite(q,'q_en',translatedQuestion);
      safeWrite(q,'a_en',translatedAnswers);
      safeWrite(q,'a_aliases_en',aliasesEn);
      safeWrite(q,'translation_status','complete');
    } else {
      const existingQuestion=cachedValue(q,'q_en')||'';
      const existingAnswers=Array.isArray(cachedValue(q,'a_en'))?cachedValue(q,'a_en'):[];
      const existingAliases=Array.isArray(cachedValue(q,'a_aliases_en'))?cachedValue(q,'a_aliases_en'):[];
      translationCache.set(q,{q_en:existingQuestion,a_en:existingAnswers,a_aliases_en:existingAliases,translation_status:'missing'});
      safeWrite(q,'translation_status','missing');
      safeWrite(q,'q_en',existingQuestion);
      safeWrite(q,'a_en',existingAnswers);
      safeWrite(q,'a_aliases_en',existingAliases);
    }
    return q;
  }
  function isEnglish(){return language==='en';}
  function question(q){translateQuestion(q);return isEnglish()?(cachedValue(q,'q_en')||q.q):q.q;}
  function answer(q,index){translateQuestion(q);const item=q.a[index];const translated=cachedValue(q,'a_en');return isEnglish()?((Array.isArray(translated)&&translated[index])||item[0]):item[0];}
  function voiceLocale(){return isEnglish()?'en-US':'es-MX';}
  function escapeHtml(value){
    return String(value==null?'':value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function setText(selector,value){const el=document.querySelector(selector);if(el)el.textContent=value;}
  function apply(){
    document.documentElement.lang=isEnglish()?'en':'es';
    const next=isEnglish()?'ES':'EN';
    ['#languageToggle','#languageToggleHome','#languageToggleStudy'].forEach(selector=>{
      const el=document.querySelector(selector);if(el){el.textContent=next;el.setAttribute('aria-label',isEnglish()?'Switch to Spanish':'Cambiar a inglés');}
    });
    const english=isEnglish();
    const homeTitle=document.querySelector('.homeTitle');if(homeTitle)homeTitle.innerHTML=english?'Knowledge that <span>smiles</span>':'Conocimiento que <span>sonríe</span>';
    const homeSubtitle=document.querySelector('.homeSubtitle');if(homeSubtitle)homeSubtitle.textContent=english?'DENTISTRY EDUCATIONAL PLATFORM':'PLATAFORMA EDUCATIVA DE ODONTOLOGÍA';
    const labels=english?{
      '#start':'1 VS 1','#cpuStartHome':'1 VS COMPUTER','#studyStart':'STUDY MODE · 27 CATEGORIES','#settingsHome':'SETTINGS',
      '#prev':'Previous round','#next':'Next round','#menu':'Menu','#buzz':'✖ STRIKE',
      '#undo':'Undo last award','#resetRound':'↻ RESET ROUND','#timerLabel':'TIME','#bankLabel':'BANK',
      '#studyBack':'← Home','#studyExpand':'Show all answers','#studySearch':'Search questions or answers…'
    }:{
      '#start':'1 VS 1','#cpuStartHome':'1 VS COMPUTADORA','#studyStart':'MODO ESTUDIO · 27 CATEGORÍAS','#settingsHome':'CONFIGURACIÓN',
      '#prev':'Ronda anterior','#next':'Ronda siguiente','#menu':'Menú','#buzz':'✖ ERROR',
      '#undo':'Deshacer última asignación','#resetRound':'↻ RONDA','#timerLabel':'TIEMPO','#bankLabel':'BANCO',
      '#studyBack':'← Portada','#studyExpand':'Mostrar todas las respuestas','#studySearch':'Buscar pregunta o respuesta…'
    };
    Object.entries(labels).forEach(([selector,value])=>{
      const el=document.querySelector(selector);
      if(!el)return;
      if(selector==='#studySearch')el.placeholder=value;
      else if(selector==='#prev'||selector==='#next'||selector==='#menu'||selector==='#undo')el.title=value;
      else el.textContent=value;
    });
    const studyTitle=document.querySelector('#studyTitle');if(studyTitle)studyTitle.textContent=english?'Study Mode':'Modo Estudio';
    const studyIntro=document.querySelector('#studyIntro');if(studyIntro)studyIntro.textContent=english?'Browse the questions and answers in the full bank.':'Consulta las preguntas y revisa las respuestas del banco completo.';
    const studyCategory=document.querySelector('#studyCategory');if(studyCategory&&studyCategory.options.length)studyCategory.options[0].textContent=english?'All categories':'Todas las categorías';
    const studyDifficulty=document.querySelector('#studyDifficulty');
    if(studyDifficulty&&studyDifficulty.options.length>=4){
      studyDifficulty.options[0].textContent=english?'All difficulty levels':'Todas las dificultades';
      studyDifficulty.options[1].textContent=english?'Basic':'Fácil';
      studyDifficulty.options[2].textContent=english?'Intermediate':'Intermedio';
      studyDifficulty.options[3].textContent=english?'Advanced':'Avanzado';
    }
    const response=document.querySelector('#responseInput');
    if(response)response.placeholder=english?'Type an answer…':'Escribe la respuesta…';
    setText('#voiceBtn',english?'🎙️ ANSWER':'🎙️ RESPONDER');
    setText('#checkBtn',english?'CHECK':'COMPROBAR');
    const teacher=document.querySelector('#teacherBtn');if(teacher)teacher.title=english?'Teacher mode':'Modo docente';
    document.querySelectorAll('.award').forEach(button=>button.textContent=english?'AWARD BANK':'DAR BANCO');
    document.querySelectorAll('.teamName').forEach((button,index)=>{
      if(/^EQUIPO [12]$/i.test(button.textContent.trim()))button.textContent=english?'TEAM '+(index+1):'EQUIPO '+(index+1);
    });
    const responseBar=document.querySelector('#responseBar');
    if(responseBar){
      const voice=document.querySelector('#voiceBtn');if(voice)voice.textContent=english?'🎙️ ANSWER':'🎙️ RESPONDER';
      const check=document.querySelector('#checkBtn');if(check)check.textContent=english?'CHECK':'COMPROBAR';
      const input=document.querySelector('#responseInput');if(input)input.placeholder=english?'Type an answer…':'Escribe la respuesta…';
    }
  }
  function setLanguage(next){
    language=next==='en'?'en':'es';
    try{localStorage.setItem(STORAGE_KEY,language);}catch(_){}
    apply();
    document.dispatchEvent(new CustomEvent('dentistas-language-change',{detail:{language}}));
  }
  function toggle(){setLanguage(isEnglish()?'es':'en');}
  function preparePool(pool){return (Array.isArray(pool)?pool:[]).map(translateQuestion);}
  window.DentistasBilingual={
    get language(){return language;},isEnglish,voiceLocale,question,answer,translateQuestion,
    preparePool,setLanguage,toggle,apply,escapeHtml
  };
  // El script se carga al final del documento: DOMContentLoaded ya pudo ocurrir.
  // Enlazar ahora evita que los controles queden sin respuesta en Android WebView.
  ['#languageToggle','#languageToggleHome','#languageToggleStudy'].forEach(selector=>{
    const el=document.querySelector(selector);
    if(el)el.onclick=function(event){event.preventDefault();toggle();};
  });
  apply();
  document.addEventListener('dentistas-language-change',apply);
})();