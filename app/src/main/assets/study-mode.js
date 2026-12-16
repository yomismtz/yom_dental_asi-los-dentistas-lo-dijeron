'use strict';
(function(){
  const $ = (s) => document.querySelector(s);
  let expandedAll = false;
  let filtered = [];
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const labelDifficulty = value => ({facil:'Fácil',medio:'Intermedio',dificil:'Avanzado'}[String(value||'').toLowerCase()] || (value ? String(value) : 'Sin clasificar'));
  function answersHtml(q){
    return (Array.isArray(q.a) ? q.a : []).map((a,i)=>{
      const answer = Array.isArray(a) ? a[0] : a;
      const synonyms = Array.isArray(a) && Array.isArray(a[2]) ? a[2] : [];
      return '<li><strong>'+escapeHtml(answer)+'</strong>'+(synonyms.length ? '<div class="studySynonyms"><span>Sinónimos:</span> '+synonyms.map(escapeHtml).join(' · ')+'</div>' : '')+'</li>';
    }).join('');
  }
  function render(){
    const list=$('#studyList');
    if(!list) return;
    const term=($('#studySearch').value||'').trim().toLocaleLowerCase('es');
    const cat=$('#studyCategory').value;
    const diff=$('#studyDifficulty').value;
    filtered=(Array.isArray(questionPool)?questionPool:[]).filter(q=>{
      const category=q.cat||q.category||'Sin categoría';
      if(cat && category!==cat) return false;
      if(diff && String(q.difficulty||'').toLowerCase()!==diff) return false;
      const haystack=[q.q,...(q.a||[]).map(a=>Array.isArray(a)?a[0]:a),...(q.a||[]).flatMap(a=>Array.isArray(a)&&Array.isArray(a[2])?a[2]:[])].join(' ').toLocaleLowerCase('es');
      return !term || haystack.includes(term);
    });
    $('#studyCount').textContent=filtered.length+' de '+(questionPool||[]).length+' preguntas';
    list.innerHTML=filtered.map((q,i)=>'<article class="studyCard"><div class="studyMeta"><span>'+escapeHtml(q.cat||q.category||'Sin categoría')+'</span><span>'+escapeHtml(labelDifficulty(q.difficulty))+'</span></div><h3>'+escapeHtml(q.q||q.open_q||'Pregunta sin texto')+'</h3><details '+(expandedAll?'open':'')+'><summary>Ver respuestas ('+(q.a||[]).length+')</summary><ol>'+answersHtml(q)+'</ol>'+(q.source?'<p class="studySource">Fuente: '+escapeHtml(q.source)+'</p>':'')+'</details></article>').join('') || '<p class="studyEmpty">No hay preguntas que coincidan con estos filtros.</p>';
  }
  function openStudy(){
    $('#home').classList.add('hidden');
    $('#game').classList.add('hidden');
    $('#study').classList.remove('hidden');
    const cats=[...new Set((questionPool||[]).map(q=>q.cat||q.category||'Sin categoría'))].sort((a,b)=>a.localeCompare(b,'es'));
    $('#studyCategory').innerHTML='<option value="">Todas las categorías</option>'+cats.map(c=>'<option value="'+escapeHtml(c)+'">'+escapeHtml(c)+'</option>').join('');
    $('#studySearch').value='';
    $('#studyDifficulty').value='';
    expandedAll=false;
    render();
  }
  function closeStudy(){ $('#study').classList.add('hidden'); $('#home').classList.remove('hidden'); }
  document.addEventListener('DOMContentLoaded',()=>{
    $('#studyStart').addEventListener('click',openStudy);
    $('#studyBack').addEventListener('click',closeStudy);
    $('#studySearch').addEventListener('input',render);
    $('#studyCategory').addEventListener('change',render);
    $('#studyDifficulty').addEventListener('change',render);
    $('#studyExpand').addEventListener('click',()=>{
      expandedAll=!expandedAll;
      $('#studyExpand').textContent=expandedAll?'Contraer todas las respuestas':'Mostrar todas las respuestas';
      render();
    });
  });
})();