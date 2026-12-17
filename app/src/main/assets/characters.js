'use strict';

const CHARACTERS = [
{ name:'AGAPORNI', icon:'🦜', subtitle:'El compañero colorido', sound:'agaporni.mp3', colors:['#176b55','#0b2925','#b6e6a4','#f2c66d'] },
{ name:'BÚHO REAL', icon:'🦉', subtitle:'El observador', sound:'buho real.mp3', colors:['#79502d','#24170f','#e7c99b','#e4a64c'] },
{ name:'COLIBRÍ', icon:'🐦', subtitle:'El veloz', sound:'colibri.mp3', colors:['#087e8b','#092d3c','#9be9df','#f3cf65'] },
{ name:'CUERVO', icon:'🐦‍⬛', subtitle:'El estratega', sound:'cuervo.mp3', colors:['#454b59','#11151e','#c3c9d5','#8e9cb5'] },
{ name:'FAISÁN', icon:'🦚', subtitle:'El elegante', sound:'faisan.mp3', colors:['#9a4b20','#2b1b22','#f0b66c','#b7c86a'] },
{ name:'GALLO', icon:'🐓', subtitle:'El enérgico', sound:'gallo.mp3', colors:['#a62924','#35100e','#f1c56b','#f5e4c1'] },
{ name:'GUACAMAYA ROJA', icon:'🦜', subtitle:'La vibrante', sound:'guacamaya roja.mp3', colors:['#b52d25','#35100d','#ffd36c','#2b9b65'] },
{ name:'GUACAMAYO AZUL', icon:'🦜', subtitle:'El tropical', sound:'guacamayo azul.mp3', colors:['#1764a5','#0a203d','#f3d56b','#f3b64f'] },
{ name:'NINFA', icon:'🐤', subtitle:'La curiosa', sound:'ninfa.mp3', colors:['#b77b35','#332317','#f5d99b','#d77d62'] },
{ name:'PAVO REAL', icon:'🦚', subtitle:'El majestuoso', sound:'pavo real.mp3', colors:['#167b76','#102b43','#8ed9c7','#d9b45b'] },
{ name:'QUETZAL', icon:'🐦', subtitle:'El emblemático', sound:'quetzal.mp3', colors:['#16734e','#092a25','#b5e8a7','#d6b85b'] },
{ name:'TUCÁN', icon:'🐧', subtitle:'La mascota principal', sound:'tucan.mp3', colors:['#510333','#210b22','#f0c5dc','#d9b45b'] }
];

let teamCharacters = [11, 0];

(function loadCharacterSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('dentistas-characters') || '{}');
    if (Array.isArray(saved.teamCharacters) && saved.teamCharacters.length === 2) {
      teamCharacters = saved.teamCharacters.map((n, idx) => {
        const value = Number(n);
        return Number.isInteger(value) && value >= 0 && value < CHARACTERS.length ? value : (idx === 0 ? 11 : 0);
      });
    }
  } catch (_) {}
})();

const characterStyle = document.createElement('style');
characterStyle.textContent = `
  .setupTeams{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem}
  .setupTeam{border:1px solid #9d743e;border-radius:16px;padding:1rem;background:#0c0505}
  .setupTeam h3{margin:.1rem 0 .7rem;color:#ffe1a1}
  .teamInput{width:100%;padding:.75rem;border:1px solid #b99151;border-radius:10px;background:#240707;color:white;font:inherit;font-weight:800;text-transform:uppercase}
  .characterGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:.45rem;margin-top:.75rem}
  .characterCard{min-height:82px;border:1px solid #704b28;border-radius:12px;background:#260808;padding:.45rem .25rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.18rem}
  .characterCard .charIcon{font-size:2.3rem;line-height:1}\n  .characterCard{border-color:var(--mascot-accent,#704b28);background:var(--mascot-panel,#260808);color:var(--mascot-text,#fff)}
  .characterCard .charArt{width:54px;height:54px;object-fit:contain;border-radius:12px}
  .teamName .avatarArt{width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:.3rem}
  .characterCard .charName{font-size:.68rem;font-weight:900;text-align:center}
  .characterCard.selected{border:2px solid #ffd36e;background:#7b150b;box-shadow:0 0 14px #b76b16}
  .characterCard.unavailable{opacity:.35}
  .setupStart{margin-top:1rem;width:100%;padding:1rem;border:2px solid #f1c56b;border-radius:14px;background:#a60b0b;font-weight:900;font-size:1.15rem}
  .characterHint{text-align:center;opacity:.75;font-size:.9rem}
  .teamName .avatar{font-size:1.35em;margin-right:.25rem;vertical-align:-.08em}
  .winnerStage{text-align:center;padding:.5rem}
  .winnerCharacters{font-size:clamp(70px,13vw,150px);line-height:1.1;margin:.25rem 0;filter:drop-shadow(0 0 16px #d69b30)}
  .winnerCharacters .trophy{display:inline-block;transform:translateY(-.08em);margin-left:.12em}
  .winnerCharArt{width:clamp(92px,15vw,180px);height:clamp(92px,15vw,180px);object-fit:contain;vertical-align:middle;filter:drop-shadow(0 0 18px #d69b3066)}
  .winnerName{font-size:clamp(26px,4vw,48px);font-weight:900;color:#ffe09a;margin:.4rem 0}
  .winnerScore{font-size:clamp(22px,3vw,38px);font-weight:900}
  @media(max-width:760px){.setupTeams{grid-template-columns:1fr}.characterGrid{grid-template-columns:repeat(4,1fr)}}
`;
document.head.appendChild(characterStyle);

function characterFor(teamIndex) {
  return CHARACTERS[teamCharacters[teamIndex]] || CHARACTERS[0];
}
function characterArtHtml(teamIndex,className='winnerCharArt'){
  const c=characterFor(teamIndex);
  return c&&c.art?`<img class="${className}" src="${c.art}" alt="${c.name}">`:`<span>${c?.icon||'🦷'}</span>`;
}

function mascotApplyTheme(teamIndex){
  const mascot=characterFor(typeof teamIndex==='number'?teamIndex:0);
  if(!mascot||!mascot.colors)return;
  const root=document.documentElement;
  root.style.setProperty('--mascot-primary',mascot.colors[0]);
  root.style.setProperty('--mascot-deep',mascot.colors[1]);
  root.style.setProperty('--mascot-accent',mascot.colors[2]);
  root.style.setProperty('--mascot-fire',mascot.colors[3]);
  root.style.setProperty('--mascot-panel',mascot.colors[1]);
  root.dataset.mascot=mascot.name.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  document.querySelectorAll('.team').forEach((el,idx)=>el.style.setProperty('--team-mascot-color',characterFor(idx).colors[0]));
}
function mascotPlaySound(teamIndex){
  const mascot=characterFor(typeof teamIndex==='number'?teamIndex:0);
  if(!mascot||!mascot.sound||window.v3MasterMuted)return;
  try{const audio=new Audio(mascot.sound);audio.volume=.75;audio.play().catch(()=>{});}catch(_){}
}
function saveCharacterSettings() {
  localStorage.setItem('dentistas-characters', JSON.stringify({ teamCharacters }));
}

const originalUpdateScoreUI = updateScoreUI;
updateScoreUI = function updateScoreUIWithCharacters() {
  originalUpdateScoreUI();
  document.querySelectorAll('.teamName').forEach((button, idx) => {
    const character = characterFor(idx);
    button.innerHTML = `<span class="avatar" aria-hidden="true">${character.icon}</span><span>${teamNames[idx]}</span>`;
    button.title = character.name;
  });
};

const originalUpdateTurnUI = updateTurnUI;
updateTurnUI = function updateTurnUIWithCharacters() {
  originalUpdateTurnUI();
  const turn = $('#turn');
  if (!turn || phase === 'over') return;
  const character = characterFor(currentTeam);
  turn.textContent = phase === 'steal'
    ? `ROBO: ${character.icon} ${teamNames[currentTeam]}`
    : `TURNO: ${character.icon} ${teamNames[currentTeam]}`;
};

function setupCharacterCards(teamIndex, container) {
  container.innerHTML = CHARACTERS.map((character, idx) => `
    <button type="button" class="characterCard ${teamCharacters[teamIndex] === idx ? 'selected' : ''}" data-character="${idx}">
      <span class="charIcon" aria-hidden="true">${character.icon}</span>
      <span class="charName">${character.name}</span>
    </button>
  `).join('');

  const refresh = () => {
    container.querySelectorAll('.characterCard').forEach(card => {
      const idx = Number(card.dataset.character);
      card.classList.toggle('selected', teamCharacters[teamIndex] === idx);
      card.classList.toggle('unavailable', teamCharacters[1 - teamIndex] === idx && teamCharacters[teamIndex] !== idx);
    });
  };

  container.querySelectorAll('.characterCard').forEach(card => {
    card.onclick = () => {
      const idx = Number(card.dataset.character);
      if (teamCharacters[1 - teamIndex] === idx) return;
      teamCharacters[teamIndex] = idx;
      refresh();
      const other = document.querySelector(`#charactersTeam${2 - teamIndex}`);
      if (other) {
        other.querySelectorAll('.characterCard').forEach(otherCard => {
          const otherIdx = Number(otherCard.dataset.character);
          otherCard.classList.toggle('unavailable', otherIdx === idx && teamCharacters[1 - teamIndex] !== otherIdx);
        });
      }
    };
  });

  refresh();
}

function showCharacterSetup() {
  stopTimer();
  openModal(`
    <h2>ELIGE TUS EQUIPOS Y PERSONAJES</h2>
    <p class="characterHint">Cada personaje es visual: ninguno da ventajas o puntos extra.</p>
    <div class="setupTeams">
      <section class="setupTeam">
        <h3>EQUIPO 1</h3>
        <input id="setupName1" class="teamInput" maxlength="18" value="${teamNames[0].replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" aria-label="Nombre del equipo 1">
        <div id="charactersTeam1" class="characterGrid"></div>
      </section>
      <section class="setupTeam">
        <h3>EQUIPO 2</h3>
        <input id="setupName2" class="teamInput" maxlength="18" value="${teamNames[1].replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" aria-label="Nombre del equipo 2">
        <div id="charactersTeam2" class="characterGrid"></div>
      </section>
    </div>
    <button id="confirmTeams" class="setupStart">COMENZAR PARTIDA · 8 RONDAS</button>
  `);

  setupCharacterCards(0, $('#charactersTeam1'));
  setupCharacterCards(1, $('#charactersTeam2'));
  mascotApplyTheme(0);

  $('#confirmTeams').onclick = () => {
    const name1 = ($('#setupName1').value || 'EQUIPO 1').trim().toUpperCase().slice(0, 18);
    const name2 = ($('#setupName2').value || 'EQUIPO 2').trim().toUpperCase().slice(0, 18);
    if (teamCharacters[0] === teamCharacters[1]) {
      alert('Cada equipo debe elegir un personaje diferente.');
      return;
    }
    teamNames = [name1 || 'EQUIPO 1', name2 || 'EQUIPO 2'];
    saveState();
    saveCharacterSettings();
    closeModal(false);
    startNewGame();
  };
}

const originalFinishGame = finishGame;
finishGame = function finishGameWithCharacters() {
  stopTimer();
  phase = 'over';
  updateTurnUI();

  let result;
  if (scores[0] === scores[1]) {
    result = `
      <div class="winnerStage">
        <div class="winnerCharacters">${characterFor(0).icon} 🤝 ${characterFor(1).icon}</div>
        <div class="winnerName">EMPATE</div>
        <div class="winnerScore">${scores[0]} PUNTOS CADA EQUIPO</div>
      </div>`;
  } else {
    const winner = scores[0] > scores[1] ? 0 : 1;
    const loser = 1 - winner;
    const character = characterFor(winner);
    result = `
      <div class="winnerStage">
        <div class="winnerCharacters"><span>${character.icon}</span><span class="trophy">🏆</span></div>
        <div class="winnerName">¡${teamNames[winner]} GANA!</div>
        <div class="winnerScore">${scores[winner]} PUNTOS</div>
        <p>${teamNames[loser]} termina con <b>${scores[loser]}</b> puntos.</p>
      </div>`;
  }

  openModal(`
    ${result}
    <p>Marcador final = suma de los bancos ganados durante las 8 rondas.</p>
    <p>Rondas 1–2: <b>×1</b> · Rondas 3–4: <b>×2</b> · Rondas 5–8: <b>×3</b>.</p>
    <div class="menuStack">
      <button id="mAgain">OTRA PARTIDA · MISMOS EQUIPOS</button>
      <button id="mCharacters">CAMBIAR EQUIPOS / PERSONAJES</button>
      <button id="mHomeFinal">VOLVER A PORTADA</button>
    </div>
  `);

  $('#mAgain').onclick = () => {
    closeModal(false);
    startNewGame();
  };
  $('#mCharacters').onclick = () => {
    closeModal(false);
    $('#game').classList.add('hidden');
    $('#home').classList.remove('hidden');
    showCharacterSetup();
  };
  $('#mHomeFinal').onclick = () => {
    closeModal(false);
    $('#game').classList.add('hidden');
    $('#home').classList.remove('hidden');
  };
};

$('#start').onclick = showCharacterSetup;
updateScoreUI();

let mascotLastTeam=-1;
const mascotTurnObserver=setInterval(()=>{
 if(typeof currentTeam==='number'&&currentTeam!==mascotLastTeam&&phase!=='over'&&!$('#game')?.classList.contains('hidden')){
  mascotLastTeam=currentTeam;mascotApplyTheme(currentTeam);mascotPlaySound(currentTeam);
 }
},180);


// Public API consumed by the Android home-screen controller.
window.DentistasCharacterActions = { setup: showCharacterSetup };
