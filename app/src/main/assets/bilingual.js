/* Bilingual presentation and speech-language support for the game. */
(function(){
  'use strict';
  const STORAGE_KEY='dentistas-language';
  let language='es';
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
      const translator=translatorFor(category);
      if(translator&&typeof translator.translate==='function'){
        translatedQuestion=postprocess(translator.translate(q.q));
        translatedAnswers=q.a.map(answer=>postprocess(translator.translate(String(answer&&answer[0]||''))));
      }
    }
    if(translatedQuestion&&translatedAnswers.length===q.a.length&&translatedAnswers.every(Boolean)){
      q.q_en=translatedQuestion;
      q.a_en=translatedAnswers;
      q.a_aliases_en=q.a.map(answer=>{
        const aliases=Array.isArray(answer&&answer[2])?answer[2]:[];
        const translator=category>=1&&category<=6?null:translatorFor(category);
        if(category>=1&&category<=6)return [];
        return aliases.map(alias=>postprocess(translator&&translator.translate?translator.translate(String(alias)):alias)).filter(Boolean);
      });
      q.translation_status='complete';
    } else {
      q.translation_status='missing';
      q.q_en=q.q_en||'';
      q.a_en=Array.isArray(q.a_en)?q.a_en:[];
      q.a_aliases_en=Array.isArray(q.a_aliases_en)?q.a_aliases_en:[];
    }
    return q;
  }
  function isEnglish(){return language==='en';}
  function question(q){translateQuestion(q);return isEnglish()?(q.q_en||q.q):q.q;}
  function answer(q,index){translateQuestion(q);const item=q.a[index];return isEnglish()?(q.a_en[index]||item[0]):item[0];}
  function voiceLocale(){return isEnglish()?'en-US':'es-MX';}
  function escapeHtml(value){
    return String(value==null?'':value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function setText(selector,value){const el=document.querySelector(selector);if(el)el.textContent=value;}
  function apply(){
    document.documentElement.lang=isEnglish()?'en':'es';
    const next=isEnglish()?'ES':'EN';
    ['#languageToggle','#languageToggleHome'].forEach(selector=>{
      const el=document.querySelector(selector);if(el){el.textContent=next;el.setAttribute('aria-label',isEnglish()?'Switch to Spanish':'Cambiar a inglés');}
    });
    const english=isEnglish();
    const labels=english?{
      '#start':'TEAM GAME','#studyStart':'STUDY MODE · QUESTIONS AND ANSWERS','#help':'HOW TO PLAY',
      '#prev':'Previous round','#next':'Next round','#menu':'Menu','#buzz':'✖ STRIKE',
      '#undo':'Undo last award','#resetRound':'↻ RESET ROUND','#timerLabel':'TIME','#bankLabel':'BANK',
      '#studyBack':'← Home','#studyExpand':'Show all answers','#studySearch':'Search questions or answers…'
    }:{
      '#start':'PARTIDA EN EQUIPO','#studyStart':'MODO ESTUDIO · PREGUNTAS Y RESPUESTAS','#help':'¿CÓMO SE JUEGA?',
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
    const turn=document.querySelector('#turn');
    if(turn&&window.phase!=='over'){
      const names=Array.isArray(window.teamNames)?window.teamNames:['TEAM 1','TEAM 2'];
      const team=names[window.currentTeam||0];
      turn.textContent=window.phase==='steal'?(english?'STEAL: ':'ROBO: ')+team:(english?'TURN: ':'TURNO: ')+team;
    }
    const questionEl=document.querySelector('#question');
    if(questionEl&&Array.isArray(window.questions)&&window.questions[window.roundIndex]){
      const q=window.questions[window.roundIndex];
      questionEl.textContent=question(q);
      const nodes=document.querySelectorAll('#answers .answer');
      nodes.forEach((node,index)=>{
        const label=node.querySelector('.txt');
        if(label&&q.a[index]){label.textContent=(typeof window.v2ShortLabel==='function'?window.v2ShortLabel(answer(q,index)):answer(q,index));label.title=answer(q,index);}
      });
    }
    const response=$('#responseInput');
    if(response)response.placeholder=english?'Type an answer…':'Escribe la respuesta…';
    setText('#voiceBtn',english?'🎙️ ANSWER':'🎙️ RESPONDER');
    setText('#checkBtn',english?'CHECK':'COMPROBAR');
    const teacher=document.querySelector('#teacherBtn');if(teacher)teacher.title=english?'Teacher mode':'Modo docente';
    document.querySelectorAll('.award').forEach(button=>button.textContent=english?'AWARD BANK':'DAR BANCO');
    document.querySelectorAll('.teamName').forEach((button,index)=>{
      if(/^EQUIPO [12]$/i.test(button.textContent.trim()))button.textContent=english?'TEAM '+(index+1):'EQUIPO '+(index+1);
    });
    const round=document.querySelector('#round');
    if(round&&Number.isFinite(window.roundIndex))round.textContent=(english?'ROUND ':'RONDA ')+(window.roundIndex+1)+' · ×'+(typeof window.roundMultiplier==='function'?window.roundMultiplier():1);
    const progress=document.querySelector('#progress');
    if(progress&&Array.isArray(window.questions))progress.textContent=(window.roundIndex+1)+' / '+window.questions.length;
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
  document.addEventListener('DOMContentLoaded',function(){
    ['#languageToggle','#languageToggleHome'].forEach(selector=>{
      const el=document.querySelector(selector);if(el)el.addEventListener('click',toggle);
    });
    apply();
  });
  document.addEventListener('dentistas-language-change',apply);
})();