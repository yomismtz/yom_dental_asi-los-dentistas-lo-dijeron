'use strict';
(function(){
  const $ = (s) => document.querySelector(s);
  let expandedAll = false;
  let filtered = [];
  const STUDY_CATEGORIES = ["Anatomía de cabeza y cuello","Anatomía dental","Anestesia dental","Aparatos dentomaxilares","Cariología","Cirugía oral","Datos curiosos de odontología","Desarrollo craneofacial y de la oclusión en etapa embrionaria","Endodoncia","Enfermedades sistémicas y su relación con odontología","Farmacología en odontología","Fisiología oral","Historia de la odontología","Laboratorio de ortodoncia y ortopedia","Materiales dentales","Microbiología oral","Nomenclatura","Oclusión","Odontopediatría","Operatoria dental","Ortodoncia correctiva","Ortodoncia interceptiva","Ortodoncia preventiva","Patología oral","Periodoncia","Prótesis dental","Urgencias odontológicas"];
  function studyQuestions(){return (Array.isArray(questionPool)?questionPool:[]).filter(q=>STUDY_CATEGORIES.includes(q.cat||q.category||''));}
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labelDifficulty = value => {const en=window.DentistasBilingual?.isEnglish();const map=en?{facil:'Basic',medio:'Intermediate',dificil:'Advanced'}:{facil:'Fácil',medio:'Intermedio',dificil:'Avanzado'};return map[String(value||'').toLowerCase()] || (value ? String(value) : (en?'Unclassified':'Sin clasificar'));};
  function answersHtml(q){
    return (Array.isArray(q.a) ? q.a : []).map((a,i)=>{
      const answer = window.DentistasBilingual ? window.DentistasBilingual.answer(q,i) : (Array.isArray(a) ? a[0] : a);
      const synonyms = window.DentistasBilingual?.isEnglish() ? (q.a_aliases_en?.[i]||[]) : (Array.isArray(a) && Array.isArray(a[2]) ? a[2] : []);
      return '<li><strong>'+escapeHtml(answer)+'</strong>'+(synonyms.length ? '<div class="studySynonyms"><span>'+(window.DentistasBilingual?.isEnglish()?'Also accepted:':'Sinónimos:')+'</span> '+synonyms.map(escapeHtml).join(' · ')+'</div>' : '')+'</li>';
    }).join('');
  }
  function render(){
    const list=$('#studyList');
    if(!list) return;
    const term=($('#studySearch').value||'').trim().toLocaleLowerCase('es');
    const cat=$('#studyCategory').value;
    const diff=$('#studyDifficulty').value;
    filtered=studyQuestions().filter(q=>{
      const category=q.cat||q.category||'Sin categoría';
      if(cat && category!==cat) return false;
      if(diff && String(q.difficulty||'').toLowerCase()!==diff) return false;
      const haystack=[q.q,q.q_en,...(q.a||[]).map((a,i)=>Array.isArray(a)?a[0]+' '+(q.a_en?.[i]||''):a),...(q.a||[]).flatMap(a=>Array.isArray(a)&&Array.isArray(a[2])?a[2]:[])].join(' ').toLocaleLowerCase();
      return !term || haystack.includes(term);
    });
    $('#studyCount').textContent=window.DentistasBilingual?.isEnglish()?filtered.length+' of '+studyQuestions().length+' questions':filtered.length+' de '+studyQuestions().length+' preguntas';
    list.innerHTML=filtered.map((q,i)=>'<article class="studyCard"><div class="studyMeta"><span>'+escapeHtml(q.cat||q.category||'Sin categoría')+'</span><span>'+escapeHtml(labelDifficulty(q.difficulty))+'</span></div><h3>'+escapeHtml(window.DentistasBilingual?window.DentistasBilingual.question(q):(q.q||q.open_q||'Pregunta sin texto'))+'</h3><details '+(expandedAll?'open':'')+'><summary>'+(window.DentistasBilingual?.isEnglish()?'Show answers (':'Ver respuestas (')+(q.a||[]).length+')</summary><ol>'+answersHtml(q)+'</ol>'+(q.source?'<p class="studySource">'+(window.DentistasBilingual?.isEnglish()?'Source: ':'Fuente: ')+escapeHtml(q.source)+'</p>':'')+'</details></article>').join('') || '<p class="studyEmpty">'+(window.DentistasBilingual?.isEnglish()?'No questions match these filters.':'No hay preguntas que coincidan con estos filtros.')+'</p>';
  }
  async function openStudy(){
    $('#home').classList.add('hidden');
    $('#game').classList.add('hidden');
    $('#study').classList.remove('hidden');
    $('#studyList').innerHTML='<p class="studyEmpty">'+(window.DentistasBilingual?.isEnglish()?'Loading the question bank…':'Cargando el banco de preguntas…')+'</p>';
    $('#studyCount').textContent=window.DentistasBilingual?.isEnglish()?'Loading…':'Cargando…';
    $('#studySearch').value='';
    $('#studyDifficulty').value='';
    expandedAll=false;
    // Android assets are read asynchronously through the native WebView bridge.
    // Wait for the same validated pool used by the team game before rendering filters.
    if(window.DentistasQuestionsReady) await window.DentistasQuestionsReady;
    if(window.DentistasQuestionsError){
      $('#studyCount').textContent=window.DentistasBilingual?.isEnglish()?'Bank unavailable':'Banco no disponible';
      $('#studyList').innerHTML='<p class="studyEmpty">'+escapeHtml(window.DentistasQuestionsError)+'</p>';
      return;
    }
    const cats=STUDY_CATEGORIES.slice();
    const allLabel=window.DentistasBilingual?.isEnglish()?'All categories':'Todas las categorías';
    $('#studyCategory').innerHTML='<option value="">'+allLabel+'</option>'+cats.map(c=>'<option value="'+escapeHtml(c)+'">'+escapeHtml(c)+'</option>').join('');
    render();
  }
  function closeStudy(){ $('#study').classList.add('hidden'); $('#home').classList.remove('hidden'); }
  document.addEventListener('dentistas-language-change',render);
  document.addEventListener('dentistas-questions-ready',()=>{
    if(!$('#study').classList.contains('hidden')) render();
  });
  // study-mode.js se incluye al final de index.html; no esperar a DOMContentLoaded.
  // Exponer acciones explícitas para el controlador único de portada.
  window.DentistasStudy={open:openStudy,close:closeStudy,render};
  $('#studyStart').onclick=function(event){event.preventDefault();openStudy();};
  $('#studyBack').onclick=function(event){event.preventDefault();closeStudy();};
  $('#studySearch').addEventListener('input',render);
  $('#studyCategory').addEventListener('change',render);
  $('#studyDifficulty').addEventListener('change',render);
  $('#studyExpand').onclick=function(event){
    event.preventDefault();
    expandedAll=!expandedAll;
    $('#studyExpand').textContent=expandedAll?(window.DentistasBilingual?.isEnglish()?'Collapse all answers':'Contraer todas las respuestas'):(window.DentistasBilingual?.isEnglish()?'Show all answers':'Mostrar todas las respuestas');
    render();
  };
})();