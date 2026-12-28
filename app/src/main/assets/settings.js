'use strict';
(function(){
 const KEY='dentistas-display-settings-v1',defaults={fontScale:1,fontFamily:'Arial, Helvetica, sans-serif'};
 let prefs={...defaults};try{prefs={...prefs,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch(_){}
 const $=s=>document.querySelector(s);
 const families=[['Arial','Arial, Helvetica, sans-serif'],['Verdana','Verdana, Geneva, sans-serif'],['Tahoma','Tahoma, Geneva, sans-serif'],['Trebuchet MS','"Trebuchet MS", sans-serif'],['Georgia','Georgia, serif'],['Times New Roman','"Times New Roman", serif'],['Courier New','"Courier New", monospace'],['system-ui','system-ui, sans-serif']];
 function apply(){const scale=Number(prefs.fontScale)||1;document.documentElement.style.setProperty('--app-font-scale',String(scale));document.documentElement.style.setProperty('--app-font-family',prefs.fontFamily||defaults.fontFamily);document.documentElement.dataset.fontScale=String(scale);document.documentElement.classList.toggle('largeText',scale>1.05);if(document.body)document.body.style.fontSize=(16*scale)+'px';}
 function labels(){const en=window.DentistasBilingual?.isEnglish();const set=(id,es,eng)=>{const el=$(id);if(el)el.textContent=en?eng:es;};set('#settingsTitle','Configuración','Settings');set('#settingsLanguageLabel','Idioma','Language');set('#settingsFontSizeLabel','Tamaño de texto','Text size');set('#settingsFontFamilyLabel','Tipo de letra','Font family');set('#settingsTimerLabel','Tiempo por respuesta','Time per answer');set('#settingsSave','Guardar cambios','Save changes');set('#settingsCancel','Cancelar','Cancel');}
 function open(){
  const timer=typeof v2TimerSeconds==='number'?v2TimerSeconds:30;
  openModal('<h2 id="settingsTitle">Configuración</h2>'+
  '<label class="settingRow"><span id="settingsLanguageLabel">Idioma</span><select id="settingsLanguage"><option value="es">Español</option><option value="en">English</option></select></label>'+
  '<label class="settingRow"><span id="settingsFontSizeLabel">Tamaño de texto</span><select id="settingsFontSize"><option value="0.9">Pequeño</option><option value="1">Normal</option><option value="1.15">Grande</option><option value="1.3">Muy grande</option></select></label>'+
  '<label class="settingRow"><span id="settingsFontFamilyLabel">Tipo de letra</span><select id="settingsFontFamily">'+families.map(([n,v])=>'<option value="'+v.replace(/"/g,'&quot;')+'">'+n+'</option>').join('')+'</select></label>'+
  '<label class="settingRow"><span id="settingsTimerLabel">Tiempo por respuesta</span><select id="settingsTimer"><option value="10">10 segundos</option><option value="15">15 segundos</option><option value="20">20 segundos</option><option value="30">30 segundos</option></select></label>'+
  '<div class="settingsPreview" id="settingsPreview">Aa · Así los Dentistas lo Dijeron · 123</div><div class="settingsActions"><button id="settingsCancel" type="button">Cancelar</button><button id="settingsSave" class="setupStart" type="button">Guardar cambios</button></div>');
  $('#settingsLanguage').value=window.DentistasBilingual?.language||'es';$('#settingsFontSize').value=String(prefs.fontScale||1);$('#settingsFontFamily').value=prefs.fontFamily||defaults.fontFamily;$('#settingsTimer').value=String(timer);
  const preview=()=>{$('#settingsPreview').style.fontFamily=$('#settingsFontFamily').value;$('#settingsPreview').style.fontSize=(16*Number($('#settingsFontSize').value))+'px';};
  $('#settingsFontFamily').onchange=preview;$('#settingsFontSize').onchange=preview;preview();labels();
  $('#settingsCancel').onclick=()=>closeModal(false);
  $('#settingsSave').onclick=()=>{const language=$('#settingsLanguage').value;prefs={fontScale:Number($('#settingsFontSize').value)||1,fontFamily:$('#settingsFontFamily').value||defaults.fontFamily};apply();try{localStorage.setItem(KEY,JSON.stringify(prefs));}catch(_){}if(window.DentistasBilingual)window.DentistasBilingual.setLanguage(language);if(typeof v2TimerSeconds==='number'){v2TimerSeconds=Number($('#settingsTimer').value)||30;if(typeof v2SaveSettings==='function')v2SaveSettings();}closeModal(false);if(typeof gameVisible==='function'&&gameVisible()&&typeof phase!=='undefined'&&phase!=='over'&&typeof startTimer==='function')startTimer();};
 }
 apply();window.DentistasSettings={open,apply,get preferences(){return {...prefs};}};document.addEventListener('dentistas-language-change',labels);
})();