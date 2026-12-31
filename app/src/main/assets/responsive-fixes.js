/* Revisión visible de respuestas no encontradas + cierre de ronda. */
'use strict';
(function installMissingAnswerDisplay(){
  if(typeof window.rpRevealMissingBeforeAdvance!=='function')return;
  const originalReview=window.rpRevealMissingBeforeAdvance;
  let answerObserver=null;
  function addVisibleAnswer(idx){
    const prompt=document.querySelector('#roundReviewPrompt');
    if(!prompt)return;
    let list=prompt.querySelector('#roundReviewAnswers');
    if(!list){
      list=document.createElement('div');
      list.id='roundReviewAnswers';
      list.className='roundReviewAnswers';
      const status=prompt.querySelector('#roundReviewStatus');
      if(status)status.insertAdjacentElement('afterend',list);
      else prompt.firstElementChild?.appendChild(list);
    }
    if(list.querySelector('[data-answer-index="'+idx+'"]'))return;
    const answer=questions?.[roundIndex]?.a?.[idx]?.[0];
    if(!answer)return;
    const item=document.createElement('span');
    item.className='roundReviewAnswer';
    item.dataset.answerIndex=String(idx);
    item.textContent=String(answer);
    list.appendChild(item);
  }
  function watchReveals(){
    if(answerObserver)answerObserver.disconnect();
    const box=document.querySelector('#answers');
    if(!box)return;
    answerObserver=new MutationObserver(()=>{
      box.querySelectorAll('.answer.missedAnswer').forEach(btn=>{
        const idx=Array.prototype.indexOf.call(box.children,btn);
        if(idx>=0)addVisibleAnswer(idx);
      });
    });
    answerObserver.observe(box,{subtree:true,attributes:true,attributeFilter:['class']});
    box.querySelectorAll('.answer.missedAnswer').forEach(btn=>{
      const idx=Array.prototype.indexOf.call(box.children,btn);
      if(idx>=0)addVisibleAnswer(idx);
    });
  }
  window.rpRevealMissingBeforeAdvance=function(){
    const result=originalReview.apply(this,arguments);
    if(result)requestAnimationFrame(watchReveals);
    return result;
  };
  function reviewWhenRoundEnds(previousPhase){
    if(previousPhase==='over'||window.phase!=='over')return;
    setTimeout(()=>{
      if(window.phase==='over')window.rpRevealMissingBeforeAdvance();
    },0);
  }
  if(typeof window.addStrike==='function'){
    const base=window.addStrike;
    window.addStrike=function(){
      const before=window.phase;const result=base.apply(this,arguments);
      reviewWhenRoundEnds(before);return result;
    };
  }
  if(typeof window.revealAnswer==='function'){
    const base=window.revealAnswer;
    window.revealAnswer=function(){
      const before=window.phase;const result=base.apply(this,arguments);
      reviewWhenRoundEnds(before);return result;
    };
  }
  if(typeof window.awardBank==='function'){
    const base=window.awardBank;
    window.awardBank=function(){
      const before=window.phase;const result=base.apply(this,arguments);
      reviewWhenRoundEnds(before);return result;
    };
  }
  window.DentistasResponsiveReview={version:'1.0.0'};
})();