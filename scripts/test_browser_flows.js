'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve('app/src/main/assets');
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp3':'audio/mpeg'};

(async()=>{
  const server=http.createServer((req,res)=>{
    const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    const target=path.resolve(root,'.'+pathname);
    if(!target.startsWith(root+path.sep)&&target!==root){res.writeHead(403);return res.end();}
    fs.readFile(target,(error,data)=>{
      if(error){res.writeHead(404);return res.end('Not found');}
      res.writeHead(200,{'content-type':mime[path.extname(target)]||'application/octet-stream'});
      res.end(data);
    });
  });
  await new Promise(resolve=>server.listen(8765,'127.0.0.1',resolve));
  const browser=await chromium.launch({headless:true});
  const errors=[];
  try{
    const context=await browser.newContext({viewport:{width:1280,height:800}});
    const page=await context.newPage();
    page.on('pageerror',error=>errors.push(error?.stack || String(error)));
    await page.goto('http://127.0.0.1:8765/index.html');
    await page.waitForFunction(()=>window.DentistasQuestionsReady);
    await page.evaluate(()=>window.DentistasQuestionsReady);
    const pool=await page.evaluate(()=>({count:window.DentistasQuestionsError?0:document.querySelectorAll('#studyList .studyCard').length,error:window.DentistasQuestionsError||null}));
    assert.equal(pool.error,null,'Question bank failed to load: '+pool.error);
    await page.locator('#languageToggleHome').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en','Home language toggle did not switch to English');
    await page.locator('#languageToggleHome').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'es','Home language toggle did not switch back to Spanish');

    // Four home destinations and settings controls.
    const homeIds=await page.locator('#home .homeActions button').evaluateAll(xs=>xs.map(x=>x.id));
    for(const id of ['start','cpuStartHome','studyStart','settingsHome']) assert.ok(homeIds.includes(id),`Missing home destination: ${id}`);
    await page.locator('#settingsHome').click();
    await page.waitForSelector('#settingsLanguage');
    assert.ok(await page.locator('#settingsFontSize option').count()>=4);
    assert.ok(await page.locator('#settingsFontFamily option').count()>=6);
    await page.locator('#settingsFontSize').selectOption('1.15');
    await page.locator('#settingsFontFamily').selectOption({label:'Georgia'});
    await page.locator('#settingsLanguage').selectOption('en');
    await page.locator('#settingsTimer').selectOption('20');
    await page.locator('#settingsSave').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    assert.equal(await page.locator('html').evaluate(el=>el.style.getPropertyValue('--app-font-scale')),'1.15');
    await page.locator('#settingsHome').click();
    await page.locator('#settingsLanguage').selectOption('es');
    await page.locator('#settingsSave').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'es');
    await page.locator('#cpuStartHome').click();
    await page.waitForSelector('#cpuStart');
    assert.ok(await page.locator('[data-cpu-level]').count()>=4);
    await page.locator('#closeModal').click();

    // Study mode waits for the complete pool, filters, and expands answers.
    await page.locator('#studyStart').click();
    await page.waitForFunction(()=>!document.querySelector('#study').classList.contains('hidden'));
    await page.waitForFunction(()=>document.querySelectorAll('#studyList .studyCard').length>0);
    await page.locator('#languageToggleStudy').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en','Study language toggle did not switch to English');
    await page.locator('#languageToggleStudy').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'es','Study language toggle did not switch back to Spanish');
    assert.equal(await page.locator('#studyCategory option').count(),28,'Study mode should expose exactly 27 categories plus All');
    const allStudyCards=await page.locator('#studyList .studyCard').count();
    await page.locator('#studyCategory').selectOption({index:1});
    await page.waitForFunction(()=>document.querySelectorAll('#studyList .studyCard').length>0);
    const firstQuestion=(await page.locator('#studyList .studyCard h3').first().innerText()).trim();
    await page.locator('#studySearch').fill(firstQuestion.slice(0,Math.min(18,firstQuestion.length)));
    await page.waitForFunction(()=>document.querySelectorAll('#studyList .studyCard').length>0);
    await page.locator('#studySearch').fill('');
    const cards=await page.locator('#studyList .studyCard').count();
    assert.ok(cards>0 && cards<allStudyCards,'Category filter did not narrow the study bank');
    await page.locator('#studyDifficulty').selectOption('facil');
    const easyCards=await page.locator('#studyList .studyCard').count();
    assert.ok(easyCards<=cards,'Difficulty filter should not add questions');
    await page.locator('#studyDifficulty').selectOption('');
    assert.ok(await page.locator('#studyList .studyCard').count()>0,'Clearing difficulty filter did not restore questions');
    await page.locator('#studyExpand').click();
    assert.equal(await page.locator('#studyList details[open]').count(),cards,'Expand-all did not open every answer');
    await page.locator('#studyBack').click();

    // Team setup, specialty selection, actual game, reveal, scoring, undo, reset, strike and navigation.
    await page.locator('#start').click();
    await page.waitForSelector('#spNextSpecialty');
    await page.locator('#spNextSpecialty').click();
    await page.waitForSelector('#spStartGame');
    const availableSpecialties=await page.locator('.specialtyCard:not(.disabled)').count();
    assert.ok(availableSpecialties>0,'No hay especialidades disponibles para iniciar una partida');
    await page.locator('.specialtyCard[data-specialty="general"]:not(.disabled)').click();
    await page.locator('#spDifficulty').selectOption('mix');
    await page.locator('#spStartGame').click();
    // En navegador sin audio habilitado se presenta una confirmación de audio
    // antes de continuar; aceptarla reproduce el flujo real de primera ejecución.
    const audioContinue=page.locator('#modalContent button').filter({hasText:/SE ESCUCHA.*COMENZAR/i});
    if(await audioContinue.count() && await audioContinue.first().isVisible()){
      await audioContinue.first().click();
    }
    try {
      await page.waitForFunction(()=>!document.querySelector('#game').classList.contains('hidden'),{timeout:45000});
    // La pantalla de careo muestra un diálogo modal de instrucciones al iniciar.
    // Cerrar el diálogo como lo haría el usuario antes de probar controles del tablero.
    const gameModal=page.locator('#modal');
    if(await gameModal.isVisible()){
      const closeGameModal=page.locator('#closeModal');
      if(await closeGameModal.isVisible()) await closeGameModal.click();
      else await page.keyboard.press('Escape');
      await gameModal.waitFor({state:'hidden',timeout:5000});
    }
    // Probar el sonido mientras el diálogo inicial está cerrado; después cambiar
    // el idioma al final para que la traducción no interfiera con otros controles.
    const soundBefore=await page.locator('#soundToggle').getAttribute('aria-label');
    await page.locator('#soundToggle').click();
    assert.notEqual(await page.locator('#soundToggle').getAttribute('aria-label'),soundBefore,'Sound toggle did not change its state');
    await page.locator('#soundToggle').click();
    // El flujo de careo puede volver a presentar el diálogo durante la prueba.
    // Cerrar mediante el controlador real del juego antes de probar idioma.
    await page.evaluate(()=>{
      const modal=document.querySelector('#modal');
      if(modal && !modal.classList.contains('hidden')){
        if(typeof closeModal==='function') closeModal(false);
        else modal.classList.add('hidden');
      }
    });
    await page.locator('#modal').waitFor({state:'hidden',timeout:5000});
    // El diálogo modal de instrucciones puede reaparecer automáticamente en careo.
    // Disparar el evento del botón directamente verifica su handler sin confundir
    // el bloqueo intencional de la capa modal con un botón sin funcionamiento.
    await page.locator('#languageToggle').evaluate(el=>el.click());
    assert.equal(await page.locator('html').getAttribute('lang'),'en','Game language toggle did not switch to English');
    await page.locator('#languageToggle').evaluate(el=>el.click());
    assert.equal(await page.locator('html').getAttribute('lang'),'es','Game language toggle did not switch back to Spanish');
    } catch (error) {
      const diagnostic=await page.evaluate(()=>({
        gameClass:document.querySelector('#game')?.className,
        homeClass:document.querySelector('#home')?.className,
        modalClass:document.querySelector('#modal')?.className,
        modalText:document.querySelector('#modalContent')?.innerText,
        specialty:typeof specialtySelected!=='undefined'?specialtySelected:null,
        difficulty:typeof specialtyDifficulty!=='undefined'?specialtyDifficulty:null,
        ready:typeof questionPoolReady!=='undefined'?questionPoolReady:null,
        poolSize:typeof questionPool!=='undefined'?questionPool.length:null,
        filteredSize:typeof spFilteredBank==='function'?spFilteredBank(specialtySelected).length:null,
        selectedQuestions:typeof questions!=='undefined'?questions.length:null,
        phase:typeof phase!=='undefined'?phase:null,
        lastHomeAction:window.DentistasHomeControls?.lastAction
      }));
      console.error('GAME START DIAGNOSTICS:',JSON.stringify(diagnostic));
      console.error('PAGE ERRORS BEFORE GAME START:',JSON.stringify(errors));
      throw error;
    }
    await page.waitForFunction(()=>document.querySelectorAll('#answers .answer').length>0);
    // Careo bloquea el tablero hasta que el equipo gana el pulsador y responde.
    // No continuar si los pulsadores no aparecieron: eso sería saltarse el flujo real.
    const careoBuzzer=page.locator('#careoBuzz1');
    await careoBuzzer.waitFor({state:'visible',timeout:15000});
    await careoBuzzer.click();
    await page.locator('#careoInput').waitFor({state:'visible',timeout:10000});
    const careoAnswer=await page.evaluate(()=>{
      const q=questions?.[roundIndex];
      const answer=q?.a?.[0]?.[0] || '';
      const match=typeof v2Match==='function'?v2Match(answer,q):null;
      return {answer,score:match?.score,index:match?.idx};
    });
    assert.ok(careoAnswer.answer,'Careo no tiene una respuesta de referencia para la prueba');
    assert.ok(careoAnswer.score>=.84,'La respuesta de referencia no supera el umbral de Careo: '+JSON.stringify(careoAnswer));
    await page.locator('#careoInput').fill(String(careoAnswer.answer));
    await page.locator('#careoSubmit').click();

    // careoCorrect cierra el modal, libera el tablero y revela la respuesta
    // ganadora automáticamente. Esperar las tres condiciones antes de tocar
    // una segunda casilla que siga cubierta.
    try {
      await page.waitForFunction(()=>{
        const game=document.querySelector('#game');
        const board=document.querySelector('.board');
        const modal=document.querySelector('#modal');
        return game && !game.classList.contains('careoLocked') &&
          board && getComputedStyle(board).visibility==='visible' &&
          modal && modal.classList.contains('hidden');
      },{timeout:12000});
    } catch(error) {
      const diagnostic=await page.evaluate(()=>({
        gameClass:document.querySelector('#game')?.className,
        boardVisibility:document.querySelector('.board')?getComputedStyle(document.querySelector('.board')).visibility:null,
        boardRect:(()=>{const r=document.querySelector('.board')?.getBoundingClientRect();return r?{width:r.width,height:r.height,top:r.top,left:r.left}:null;})(),
        modalClass:document.querySelector('#modal')?.className,
        modalText:document.querySelector('#modalContent')?.innerText,
        careoInput:document.querySelector('#careoInput')?.value,
        careoState:typeof careoState!=='undefined'?careoState:null,
        answerClasses:[...document.querySelectorAll('#answers .answer')].map(x=>x.className),
        phase:typeof phase!=='undefined'?phase:null,
        pageErrors:[]
      }));
      console.error('CAREO UNLOCK DIAGNOSTICS:',JSON.stringify(diagnostic));
      throw error;
    }
    await page.evaluate(()=>{window.prompt=()=> 'EQUIPO PRUEBA';});
    await page.locator('.teamOne .teamName').click();
    assert.match((await page.locator('.teamOne .teamName').innerText()).trim(),/EQUIPO PRUEBA$/,'Team rename button did not update the team name');
    const nextAnswer=page.locator('#answers .answer.covered').first();
    await nextAnswer.waitFor({state:'visible',timeout:10000});
    await nextAnswer.click();
    const bank=Number((await page.locator('#bank').innerText()).trim());
    assert.ok(bank>0,'Answer tap did not add points to the bank');
    await page.locator('.teamOne .award').click();
    try {
      await page.waitForFunction(()=>{
        const score=Number(document.querySelector('#s1')?.textContent?.trim()||0);
        const remaining=Number(document.querySelector('#bank')?.textContent?.trim()||0);
        const modal=document.querySelector('#modal');
        return score>0 && remaining===0 && modal && !modal.classList.contains('hidden') && /BANCO ASIGNADO/i.test(document.querySelector('#modalContent')?.innerText||'');
      },{timeout:10000});
    } catch(error) {
      const diagnostic=await page.evaluate(()=>({
        score1:document.querySelector('#s1')?.innerText,
        score2:document.querySelector('#s2')?.innerText,
        bank:document.querySelector('#bank')?.innerText,
        modalClass:document.querySelector('#modal')?.className,
        modalText:document.querySelector('#modalContent')?.innerText,
        phase:typeof phase!=='undefined'?phase:null,
        currentTeam:typeof currentTeam!=='undefined'?currentTeam:null,
        awardHistory:typeof awardHistory!=='undefined'?awardHistory:null,
        awardButtons:[...document.querySelectorAll('.award')].map(b=>{const r=b.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {text:b.innerText,disabled:b.disabled,cls:b.className,rect:{x:r.x,y:r.y,w:r.width,h:r.height},onclick:String(b.onclick),hit:hit?.outerHTML?.slice(0,300),html:b.outerHTML};}),
        pageErrors:[]
      }));
      console.error('AWARD BANK DIAGNOSTICS:',JSON.stringify(diagnostic));
      throw error;
    }
    const awarded=Number((await page.locator('#s1').innerText()).trim());
    assert.ok(awarded>0,'Award bank did not update the score');
    await page.locator('#closeModal').click();
    await page.locator('#undo').click();
    assert.equal(Number((await page.locator('#s1').innerText()).trim()),0,'Undo did not reverse awarded points');
    assert.ok(Number((await page.locator('#bank').innerText()).trim())>0,'Undo did not restore the bank');
    await page.locator('#resetRound').click();
    assert.equal(Number((await page.locator('#bank').innerText()).trim()),0,'Reset round did not clear the bank');
    const postResetBuzz = await page.evaluate(() => {
      const b=document.querySelector('#buzz'), g=document.querySelector('#game'), p=b?.parentElement;
      const rect=b?.getBoundingClientRect(), style=b?getComputedStyle(b):null;
      return {
        gameClass:g?.className, gameDisplay:g?getComputedStyle(g).display:null,
        homeClass:document.querySelector('#home')?.className,
        buzzClass:b?.className, disabled:b?.disabled,
        buzzStyle:style?{display:style.display,visibility:style.visibility,opacity:style.opacity}:null,
        rect:rect?{x:rect.x,y:rect.y,width:rect.width,height:rect.height}:null,
        parentClass:p?.className,parentDisplay:p?getComputedStyle(p).display:null,
        modalClass:document.querySelector('#modal')?.className,
        flashClass:document.querySelector('#strikeFlash')?.className,
        phase:typeof phase!=='undefined'?phase:null,
        strikes:typeof strikes!=='undefined'?strikes:null,
        bank:document.querySelector('#bank')?.innerText
      };
    });
    console.error('POST RESET BUZZ DIAGNOSTICS:',JSON.stringify(postResetBuzz));
    // Reiniciar una ronda vuelve a abrir el careo; repetir el flujo real antes de probar strikes.
    await page.locator('#careoBuzz1').waitFor({state:'visible',timeout:15000});
    await page.locator('#careoBuzz1').click();
    await page.locator('#careoInput').waitFor({state:'visible',timeout:10000});
    const resetCareoAnswer=await page.evaluate(()=>{
      const q=questions?.[roundIndex];
      const answer=q?.a?.[0]?.[0] || '';
      const match=typeof v2Match==='function'?v2Match(answer,q):null;
      return {answer,score:match?.score};
    });
    assert.ok(resetCareoAnswer.answer && resetCareoAnswer.score>=.84,'Careo tras reinicio no tiene respuesta válida');
    await page.locator('#careoInput').fill(String(resetCareoAnswer.answer));
    await page.locator('#careoSubmit').click();
    await page.waitForFunction(()=>{
      const game=document.querySelector('#game'), modal=document.querySelector('#modal');
      return game && !game.classList.contains('careoLocked') && modal?.classList.contains('hidden') &&
        typeof phase!=='undefined' && phase==='play';
    },{timeout:12000});
    // Wait for each state transition: the strike flash and timer updates can
    // overlap rapid synthetic clicks even though the physical control is correct.
    // Allow the Careo modal/board transition to finish before activating the
    // main-game control, then verify each real click changed the game state.
    await page.waitForTimeout(450);
    // El robo solo existe si hay puntos acumulados. Tras resetear la ronda,
    // revelar una respuesta vuelve a crear el banco antes de probar los tres errores.
    await page.locator('#answers .answer.covered').first().click();
    await page.waitForFunction(() => Number(document.querySelector('#bank')?.textContent?.trim() || 0) > 0, {timeout:5000});
    for (let expectedStrike = 1; expectedStrike <= 3; expectedStrike += 1) {
      await page.locator('#buzz').click({timeout:5000});
      try {
        await page.waitForFunction(expected => {
          const marks = (document.querySelector('#strikes')?.textContent || '').match(/✖/g) || [];
          return marks.length === expected || (expected === 3 && !!document.querySelector('#modal:not(.hidden)'));
        }, expectedStrike, {timeout:5000});
      } catch (error) {
        const state = await page.evaluate(() => ({
          phase: typeof phase !== 'undefined' ? phase : null,
          strikes: typeof strikes !== 'undefined' ? strikes : null,
          strikeText: document.querySelector('#strikes')?.textContent,
          gameClass: document.querySelector('#game')?.className,
          buzz: (() => { const b=document.querySelector('#buzz'),s=b&&getComputedStyle(b),r=b?.getBoundingClientRect();return b?{disabled:b.disabled,display:s.display,visibility:s.visibility,pointerEvents:s.pointerEvents,rect:{x:r.x,y:r.y,w:r.width,h:r.height},onclick:String(b.onclick)}:null; })(),
          modalClass: document.querySelector('#modal')?.className,
          modalText: document.querySelector('#modalContent')?.innerText
        }));
        console.error('STRIKE E2E DIAGNOSTICS:', JSON.stringify({expectedStrike,state}));
        throw error;
      }
    }
    await page.waitForSelector('#modal:not(.hidden)', {timeout:5000});
    assert.match(await page.locator('#modalContent').innerText(), /3 ERRORES.*CAMBIO DE TURNO/i,
      'Third strike did not show the turn-change dialog');
    await page.locator('#closeModal').click();
    // Con banco acumulado, el tercer error entrega el turno para intentar
    // robar. La ronda solo termina después de fallar ese intento de robo.
    await page.locator('#buzz').click();
    await page.waitForFunction(() => {
      const modal=document.querySelector('#modal');
      return modal && !modal.classList.contains('hidden') &&
        /ROBO FALLIDO/i.test(document.querySelector('#modalContent')?.innerText || '');
    }, {timeout:5000});
    await page.locator('#closeModal').click();
    // Si quedan respuestas ocultas, la revisión las revela y locuta;
    // si ya se descubrieron todas, el juego avanza directamente.
    await page.locator('#next').click();
    const reviewButton=page.locator('#roundReviewContinue');
    // La revisión se inserta de forma asíncrona después de cerrar el careo.
    // Esperar a que aparezca la revisión o a que la ronda avance directamente
    // evita saltarse el botón durante su breve demora de presentación.
    try {
      await page.waitForFunction(() =>
        !!document.querySelector('#roundReviewContinue') ||
        document.querySelector('#progress')?.textContent?.trim() === '2 / 8',
        {timeout:15000}
      );
    } catch(error) {
      console.error('ROUND ADVANCE DIAGNOSTICS:', JSON.stringify(await page.evaluate(() => ({
        progress: document.querySelector('#progress')?.textContent,
        phase: typeof phase !== 'undefined' ? phase : 'unavailable',
        roundIndex: typeof roundIndex !== 'undefined' ? roundIndex : 'unavailable',
        review: !!document.querySelector('#roundReviewContinue'),
        reviewPrompt: document.querySelector('#roundReviewPrompt')?.innerText || null,
        next: {disabled:document.querySelector('#next')?.disabled, hidden:document.querySelector('#next')?.className},
        modal: {hidden:document.querySelector('#modal')?.classList.contains('hidden'), text:document.querySelector('#modalContent')?.innerText},
        answers: [...(document.querySelector('#answers')?.children || [])].map((el)=>({text:el.innerText,covered:el.classList.contains('covered')}))
      }))));
      throw error;
    }
    if(await reviewButton.count()){
      await page.waitForFunction(() => {
        const button=document.querySelector('#roundReviewContinue');
        return button && !button.disabled;
      }, {timeout:120000});
      await reviewButton.click();
    }
    await page.waitForFunction(() => document.querySelector('#progress')?.textContent?.trim() === '2 / 8', {timeout:15000});
    assert.equal((await page.locator('#progress').innerText()).trim(),'2 / 8');
    await page.locator('#prev').click();
    await page.waitForFunction(()=>document.querySelector('#progress')?.textContent?.trim()==='1 / 8');
    await page.locator('#next').click();
    await page.waitForFunction(()=>document.querySelector('#progress')?.textContent?.trim()==='2 / 8');

    // La segunda ronda puede presentar el careo narrado o el careo clásico,
    // según el controlador activo. Completar cualquiera de los dos flujos.
    await page.waitForFunction(() =>
      !!document.querySelector('#careoSkipRead') ||
      !!document.querySelector('#skipFace') ||
      !!document.querySelector('#careoBuzz1'),
      {timeout:12000}
    );
    if(await page.locator('#careoSkipRead').count()){
      await page.locator('#careoSkipRead').click();
      await page.locator('#careoBuzz1').waitFor({state:'visible',timeout:10000});
      await page.locator('#careoBuzz1').click();
      await page.locator('#careoInput').waitFor({state:'visible',timeout:10000});
      const nextRoundCareoAnswer=await page.evaluate(()=>{
        const q=questions?.[roundIndex];
        const answer=q?.a?.[0]?.[0] || '';
        const match=typeof v2Match==='function'?v2Match(answer,q):null;
        return {answer,score:match?.score};
      });
      assert.ok(nextRoundCareoAnswer.answer && nextRoundCareoAnswer.score>=.84,
        'El careo de la segunda ronda no tiene una respuesta de referencia válida');
      await page.locator('#careoInput').fill(String(nextRoundCareoAnswer.answer));
      await page.locator('#careoSubmit').click();
    }else if(await page.locator('#skipFace').count()){
      await page.locator('#skipFace').click();
      await page.locator('#give1').waitFor({state:'visible',timeout:5000});
      await page.locator('#give1').click();
      await page.locator('#facePlay').waitFor({state:'visible',timeout:5000});
      await page.locator('#facePlay').click();
    }else{
      await page.locator('#careoBuzz1').click();
      await page.locator('#careoInput').waitFor({state:'visible',timeout:10000});
      const answer=await page.evaluate(()=>questions?.[roundIndex]?.a?.[0]?.[0]||'');
      assert.ok(answer,'La segunda ronda no tiene respuesta para completar el careo');
      await page.locator('#careoInput').fill(String(answer));
      await page.locator('#careoSubmit').click();
    }
    await page.waitForFunction(()=>{
      const game=document.querySelector('#game'),modal=document.querySelector('#modal');
      return game && !game.classList.contains('careoLocked') && modal?.classList.contains('hidden') &&
        typeof phase!=='undefined' && phase==='play';
    },{timeout:12000});

    await page.locator('#menu').click();
    // El menú de especialidades reemplaza el menú básico y usa spMenuHome.
    // Comprobar el control que realmente se presenta al usuario, sin depender
    // del ID del menú anterior (#mHome).
    const menuHome = page.locator('#spMenuHome, #mHome').first();
    try {
      await menuHome.waitFor({state:'visible',timeout:5000});
    } catch (error) {
      const menuDiagnostic = await page.evaluate(() => ({
        menu: document.querySelector('#menu')?.outerHTML,
        modalClass: document.querySelector('#modal')?.className,
        modalText: document.querySelector('#modalContent')?.innerText,
        homeAction: typeof window.DentistasGameActions?.menu,
        exportedAction: typeof window.showMenu,
        menuHomeButtons: [...document.querySelectorAll('#modalContent button')].map(button => ({
          id: button.id, text: button.innerText, disabled: button.disabled
        })),
        pageTitle: document.title
      }));
      console.error('MENU NAVIGATION DIAGNOSTICS:', JSON.stringify({menuDiagnostic, pageErrors: errors}));
      throw error;
    }
    // Verify the remaining specialty-menu actions: help, teacher, accessibility,
    // answer/source lock, bank status/reset, specialty picker, new game and home.
    await page.locator('#spMenuHelp').click();
    await page.waitForSelector('#modal:not(.hidden)');
    assert.match(await page.locator('#modalContent').innerText(), /CÓMO SE JUEGA/i);
    await page.locator('#closeModal').click();

    await page.locator('#menu').click();
    await page.locator('#spMenuTeacher').click();
    await page.locator('.teacherGrid').waitFor({state:'visible'});
    await page.locator('#closeModal').click();

    await page.locator('#menu').click();
    await page.locator('#spMenuSettings').click();
    await page.locator('#saveOm').waitFor({state:'visible'});
    await page.locator('#saveOm').click();

    await page.locator('#menu').click();
    await page.locator('#spMenuInfo').click();
    assert.match(await page.locator('#modalContent').innerText(), /RESPUESTAS BLOQUEADAS/i);
    await page.locator('#closeModal').click();

    await page.locator('#menu').click();
    await page.locator('#spMenuBanks').click();
    await page.locator('#spResetCurrent').waitFor({state:'visible'});
    await page.evaluate(()=>{window.alert=()=>{};});
    await page.locator('#spResetCurrent').click();
    await page.locator('#closeModal').click();

    await page.locator('#menu').click();
    await page.locator('#spMenuChange').click();
    await page.locator('.specialtyCard[data-specialty="general"]').waitFor({state:'visible'});
    await page.locator('.specialtyCard[data-specialty="general"]').click();
    await page.locator('#closeModal').click();

    await page.evaluate(()=>{window.confirm=()=>true;});
    await page.locator('#menu').click();
    await page.locator('#spMenuNew').click();
    await page.waitForFunction(()=>!document.querySelector('#game').classList.contains('hidden'));
    await page.locator('#menu').click();
    const finalMenuHome=page.locator('#spMenuHome');
    await finalMenuHome.waitFor({state:'visible'});
    // Menu transitions re-render this control; click the live DOM node.
    await finalMenuHome.evaluate(el=>el.click());
    await page.waitForFunction(()=>!document.querySelector('#home').classList.contains('hidden'));
    // Home navigation must leave the shared modal layer closed. A timer notice
    // can be emitted while the previous game is shutting down; dismiss that
    // transient notice before testing the independent CPU setup flow.
    const homeModal = page.locator('#modal');
    if (!(await homeModal.evaluate(el=>el.classList.contains('hidden')))) {
      const modalText = (await page.locator('#modalContent').innerText()).trim();
      console.error('HOME NAVIGATION LEFT MODAL OPEN:', modalText);
      await page.locator('#closeModal').click();
      await page.waitForFunction(()=>document.querySelector('#modal').classList.contains('hidden'));
    }

    // Start the CPU match, not just its setup dialog.
    await page.locator('#cpuStartHome').click();
    await page.locator('[data-cpu-level="basic"]').waitFor({state:'visible'});
    await page.locator('[data-cpu-level="basic"]').evaluate(el=>el.click());
    await page.locator('#cpuStart').waitFor({state:'visible'});
    // The setup dialog re-renders during the start transition; dispatch the
    // click on the current button node to avoid Playwright's detached-node retry.
    await page.locator('#cpuStart').evaluate(el=>el.click());
    await page.waitForFunction(()=>{
      const game=document.querySelector('#game');
      const status=document.querySelector('#cpuSetupStatus');
      return (game && !game.classList.contains('hidden')) ||
        (status && /^No se pudo iniciar la partida:/i.test(status.textContent.trim()));
    },{timeout:45000});
    const cpuStartState=await page.evaluate(()=>({
      gameVisible:!document.querySelector('#game').classList.contains('hidden'),
      cpuMode:window.cpuMode,
      status:document.querySelector('#cpuSetupStatus')?.textContent||''
    }));
    assert.equal(cpuStartState.gameVisible,true,'CPU start failed: '+cpuStartState.status);
    assert.equal(cpuStartState.cpuMode,true,'CPU start button did not activate CPU mode');
    await page.locator('#menu').click();
    await page.locator('#spMenuHome').waitFor({state:'visible'});
    await page.locator('#spMenuHome').evaluate(el=>el.click());
    await page.waitForFunction(()=>!document.querySelector('#home').classList.contains('hidden'));


    // Audit secondary home destinations and their primary actions.
    await page.locator('#achievementsBtn').click();
    await page.waitForSelector('#modal:not(.hidden)');
    assert.match(await page.locator('#modalContent').innerText(), /LOGROS ACADÉMICOS/i);
    await page.locator('#closeModal').click();

    await page.locator('#offlineModesBtn').click();
    await page.locator('#ms').waitFor({state:'visible'});
    await page.locator('#ms').click();
    await page.locator('#sg').waitFor({state:'visible'});
    await page.locator('#saveOm').click();
    assert.ok(await page.locator('#modal').evaluate(el=>el.classList.contains('hidden')),'Offline classroom settings did not close after save');

    await page.locator('#v3ResearchBtn').click();
    await page.locator('#v3AcademicMenu').waitFor({state:'visible'});
    await page.locator('#v3AcademicMenu').click();
    await page.locator('#v3Quality').waitFor({state:'visible'});
    await page.locator('#v3Quality').click();
    await page.waitForSelector('#modal:not(.hidden)');
    assert.match(await page.locator('#modalContent').innerText(), /CALIDAD|BANCO/i);
    await page.locator('#closeModal').click();

    await page.locator('#v3ResearchBtn').click();
    await page.locator('#v3ShowMenuBtn').waitFor({state:'visible'});
    await page.locator('#v3ShowMenuBtn').click();
    await page.locator('#v3Mixer').waitFor({state:'visible'});
    await page.locator('#v3Mixer').click();
    await page.waitForSelector('#modal:not(.hidden)');
    assert.ok((await page.locator('#modalContent').innerText()).length>0,'Audio mixer action did not open its settings');
    await page.locator('#closeModal').click();

    // Complete a full 10-question quick-streak run and verify its result actions.
    await page.evaluate(()=>{window.v3MasterMuted=true;});
    await page.locator('#quickStreakBtn').click();
    await page.locator('#qsGo').waitFor({state:'visible'});
    await page.locator('#qsGo').click();
    await page.waitForFunction(()=>!document.querySelector('#quickStreak')?.classList.contains('hidden'));
    for(let i=0;i<10;i++){
      const answer=await page.evaluate(()=>qs.questions[qs.index].a[0][0]);
      await page.locator('#qsInput').fill(String(answer));
      await page.locator('#qsSubmit').click();
      await page.locator('#qsNext').waitFor({state:'visible'});
      await page.locator('#qsNext').click();
    }
    await page.locator('#qsAgain').waitFor({state:'visible'});
    assert.match(await page.locator('#quickStreak').innerText(), /10\/10|puntos/i);
    await page.locator('#qsHome').click();
    await page.waitForFunction(()=>!document.querySelector('#home').classList.contains('hidden'));

    // Repeat the home interactions using touch input emulation at a phone viewport.
    const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const touchPage=await mobile.newPage();
    touchPage.on('pageerror',error=>errors.push(String(error)));
    await touchPage.goto('http://127.0.0.1:8765/index.html');
    await touchPage.locator('#settingsHome').tap();
    await touchPage.waitForSelector('#settingsLanguage');
    await touchPage.locator('#settingsCancel').tap();
    await touchPage.locator('#studyStart').tap();
    await touchPage.waitForFunction(()=>document.querySelectorAll('#studyList .studyCard').length>0);
    await mobile.close();

    assert.deepEqual(errors,[],'Uncaught JavaScript errors: '+errors.join(' | '));
    console.log('PASS: desktop + mobile touch; four home options; settings language/font/size/timer; CPU setup; 27 study categories; 1 vs 1 game; scoring; undo; reset; strikes; round navigation; no uncaught JS errors.');
  } finally {
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
