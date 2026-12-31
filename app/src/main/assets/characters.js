'use strict';

const CHARACTERS = [
 {name:'AGAPORNIS',art:'Agapornis colorido en rama (1).png',sound:'agaporni.mp3',colors:['#f05b55','#2e9d72','#ffd36a'],icon:'🐦'},
 {name:'AVESTRUZ',art:'Avestruz.png',sound:'avestruz.m4a',colors:['#76513d','#d7b28b','#f2d6ae'],icon:'🐦'},
 {name:'BUITRE',art:'Buitre.png',sound:'Buitre.m4a',colors:['#6b5948','#b69b7b','#e2c7a2'],icon:'🦅'},
 {name:'BÚHO REAL',art:'Búho real sobre rama con hojas.png',sound:'buho real.mp3',colors:['#8b5e3c','#d6a96b','#f3dfb5'],icon:'🦉'},
 {name:'CACATÚA NINFA',art:'Cacatúa Ninfa Adorable en Perfil.png',sound:'ninfa.mp3',colors:['#e9a83e','#f3d7a2','#e66d55'],icon:'🐦'},
 {name:'CARDENAL ROJO',art:'Cardenal rojo sobre rama verde.png',sound:'Cardenal.m4a',colors:['#bd2635','#264d36','#f2d4a1'],icon:'🐦'},
 {name:'CISNE',art:'Cisne blanco.png',sound:'Cisne.m4a',colors:['#e9edf2','#a9c7d8','#d9b86c'],icon:'🦢'},
 {name:'COLIBRÍ',art:'Colibrí.png',sound:'colibri.mp3',colors:['#13a99a','#087b91','#e8c75a'],icon:'🐦'},
 {name:'COLORÍN SIETE COLORES',art:'Colorín Siete Colores en Rama.png',sound:'Colorin.mp3',colors:['#e94d55','#2c8eae','#f1c64f'],icon:'🐦'},
 {name:'CUERVO',art:'Cuervo caricaturesco en rama.png',sound:'cuervo.mp3',colors:['#34364c','#6b638b','#b9a9d0'],icon:'🐦‍⬛'},
 {name:'CÓNDOR ANDINO',art:'Cóndor Andino.png',sound:'Condor.m4a',colors:['#34343a','#a6a3a0','#c54d42'],icon:'🦅'},
 {name:'FAISÁN',art:'Faisán colorido de estilo caricaturesco.png',sound:'faisan.mp3',colors:['#b64a2b','#e3b34f','#286b54'],icon:'🐦'},
 {name:'FLAMENCO',art:'Flamenco rosa de estilo adhesivo.png',sound:'Flamingo.mp3',colors:['#ed8eaa','#f4c2ce','#397d91'],icon:'🦩'},
 {name:'GALLO',art:'Gallo caricaturesco multicolor con cola majestuosa.png',sound:'gallo.mp3',colors:['#bd3032','#e5a83c','#2c805a'],icon:'🐓'},
 {name:'GUACAMAYA ROJA',art:'Guacamaya roja colorida en vuelo (1).png',sound:'guacamaya roja.mp3',colors:['#d93232','#e9c33c','#278b68'],icon:'🦜'},
 {name:'GUACAMAYO AZUL',art:'Guacamayo azul y amarillo caricaturesco.png',sound:'guacamayo azul.mp3',colors:['#168bc1','#e9c63e','#dc733b'],icon:'🦜'},
 {name:'LORO CABEZA AMARILLA',art:'Loro cabeza amarilla.png',sound:'Loro cabeza amarilla.m4a',colors:['#e9c83d','#2b9864','#2685aa'],icon:'🦜'},
 {name:'PALOMA',art:'Paloma lavanda sobre rama verde.png',sound:'Paloma.m4a',colors:['#8c79b8','#c5b9dc','#678d69'],icon:'🕊️'},
 {name:'PATO ÁNADE',art:'Pato ánade.png',sound:'Pato anade.mp3',colors:['#327d58','#9b653c','#e2b84e'],icon:'🦆'},
 {name:'PAVO REAL',art:'Pavo caricaturesco con cola vibrante.png',sound:'pavo real.mp3',colors:['#087b83','#168eb1','#d5a63d'],icon:'🦚'},
 {name:'PELICANO',art:'Pelícano.png',sound:'pelicano.m4a',colors:['#e8e1d1','#e5a044','#6a91aa'],icon:'🐦'},
 {name:'PÁJARO CARPINTERO',art:'Pájaro Carpintero en el Tronco.png',sound:'Pajaro carpintero.m4a',colors:['#c94335','#252d36','#e2b36b'],icon:'🐦'},
 {name:'QUETZAL',art:'Quetzal Adorable de Plumas Esmeralda.png',sound:'quetzal.mp3',colors:['#087f65','#18a58b','#e04b3f'],icon:'🐦'},
 {name:'TUCÁN',art:'Tucán colorido de estilo mascotín.png',sound:'tucan.mp3',colors:['#25283a','#f0a52c','#e34b49'],icon:'🦜'},
 {name:'TÁNGARA DEL PARAÍSO',art:'Tángara del paraíso sobre una rama.png',sound:'Tángara del paraíso.mp3',colors:['#269a74','#e1b63d','#4376b8'],icon:'🐦'},
 {name:'CENZONTLE',art:'Cenzontle cantor sobre rama.png',sound:'Cenzontle (mp3cut.net).mp3',colors:['#8a7764','#c8b69b','#6d8b78'],icon:'🐦'},
 {name:'CHACHALACA',art:'Chachalaca caricaturesca con plumaje colorido.png',sound:'Chachalaca.mp3',colors:['#9a7048','#d7ad6c','#527b52'],icon:'🐦'},
 {name:'GOLONDRINA',art:'Golondrina.png',sound:'Golondrina.mp3',colors:['#263e5b','#9eb6c8','#b75c43'],icon:'🐦'},
 {name:'PAJARITO CANTOR',art:'Pajarito cantor sobre rama con hojas.png',sound:'Ruiseñor.mp3',colors:['#9a754d','#d8bd8d','#6f946a'],icon:'🐦'},
 {name:'URRACA',art:'Urraca colorida en una rama.png',sound:'Urraca.m4a',colors:['#315a70','#9db7bd','#d7a84d'],icon:'🐦'}
].map(c=>({...c,cardArt:'aves-dentistas-seleccion/'+encodeURI({"AGAPORNIS":"Agaporni.png","AVESTRUZ":"avestruz.png","BUITRE":"buitre.png","BÚHO REAL":"buho.png","CACATÚA NINFA":"cacaua o ninfa.png","CARDENAL ROJO":"cardenal.png","CISNE":"cisne.png","COLIBRÍ":"colibri.png","COLORÍN SIETE COLORES":"colorin.png","CUERVO":"cuervo.png","CÓNDOR ANDINO":"condor.png","FAISÁN":"faisan.png","FLAMENCO":"flamenco.png","GALLO":"Gallo.png","GUACAMAYA ROJA":"guacamayo rojo.png","GUACAMAYO AZUL":"guacamayo azul.png","LORO CABEZA AMARILLA":"loro cabeza amarila.png","PALOMA":"paloma.png","PATO ÁNADE":"Pato.png","PAVO REAL":"Pavoreal.png","PELICANO":"Pelicano.png","PÁJARO CARPINTERO":"pajaro carpintero.png","QUETZAL":"Quetzal.png","TUCÁN":"tucan.png","TÁNGARA DEL PARAÍSO":"Tangara 7 colores.png","CENZONTLE":"cenzontle.png","CHACHALACA":"Chachalaca.png","GOLONDRINA":"golondrina.png","PAJARITO CANTOR":"Ruiseñor.png","URRACA":"Urraca.png"}[c.name]),art:'birds/'+encodeURI(c.art),sound:c.sound?encodeURI(c.sound):null}));

let teamCharacters=[0,13];
(function loadCharacterSettings(){
 try{const saved=JSON.parse(localStorage.getItem('dentistas-characters')||'{}');if(Array.isArray(saved.teamCharacters)&&saved.teamCharacters.length===2)teamCharacters=saved.teamCharacters.map((n,i)=>Number.isInteger(Number(n))&&Number(n)>=0&&Number(n)<CHARACTERS.length?Number(n):(i===0?0:13));}catch(_){}
})();
const characterStyle=document.createElement('style');
characterStyle.textContent=`
.setupTeams{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem}
.setupTeam{min-width:0;border:1px solid #9d743e;border-radius:16px;padding:.8rem;background:#0c0505}
.setupTeam h3{margin:.1rem 0 .7rem;color:#ffe1a1}
.teamInput{width:100%;padding:.75rem;border:1px solid #b99151;border-radius:10px;background:#240707;color:white;font:inherit;font-weight:800}
.characterGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem;margin-top:.75rem;max-height:58vh;overflow-y:auto;padding:.15rem}
.characterCard{min-width:0;min-height:168px;border:2px solid #704b28;border-radius:14px;background:#260808;padding:.45rem;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:.35rem;overflow:hidden}
.characterCard .charArt{display:block;width:100%;height:128px;object-fit:contain;border-radius:9px}
.characterCard .charName{font-size:.76rem;font-weight:900;text-align:center;line-height:1.15;min-height:1.8em;display:flex;align-items:center;justify-content:center}
.characterCard.selected{border:2px solid #ffd36e;background:#493017;box-shadow:0 0 12px #b76b16}
.characterCard.unavailable{opacity:.3}
.setupStart{margin-top:1rem;width:100%;padding:1rem;border:2px solid #f1c56b;border-radius:14px;background:#a60b0b;font-weight:900;font-size:1.15rem}
.characterHint{text-align:center;opacity:.75;font-size:.9rem}
.teamName .avatarArt{width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:.3rem}
.winnerStage{text-align:center;padding:.5rem}
.winnerCharacters{font-size:clamp(70px,13vw,150px);line-height:1.1;margin:.25rem 0}
.winnerCharArt{width:clamp(130px,22vw,250px);height:clamp(150px,26vw,290px);object-fit:contain;vertical-align:middle;border-radius:16px}
.winnerName{font-size:clamp(26px,4vw,48px);font-weight:900;color:#ffe09a;margin:.4rem 0}
.winnerScore{font-size:clamp(22px,3vw,38px);font-weight:900}
@media(max-width:760px){.setupTeams{grid-template-columns:1fr}.characterGrid{grid-template-columns:repeat(2,minmax(0,1fr));max-height:48vh}.characterCard{min-height:158px}.characterCard .charArt{height:116px}}
`;
document.head.appendChild(characterStyle);

function characterFor(teamIndex){return CHARACTERS[teamCharacters[teamIndex]]||CHARACTERS[0];}
function characterArtHtml(teamIndex,className='winnerCharArt'){const c=characterFor(teamIndex);return `<img class="${className}" src="${c.cardArt}" alt="${c.name} y su dentista">`;}
function saveCharacterSettings(){localStorage.setItem('dentistas-characters',JSON.stringify({teamCharacters}));}
const birdAudioCache=new Map();
function playCharacterSound(character){
 if(!character?.sound)return;
 try{
  let a=birdAudioCache.get(character.sound);
  if(!a){a=new Audio(character.sound);a.preload='auto';birdAudioCache.set(character.sound,a);}
  a.pause();a.currentTime=0;a.volume=1;
  const p=a.play();
  if(p&&typeof p.catch==='function')p.catch(()=>{});
 }catch(_){}
}
function applyCharacterPalette(){
 const c=characterFor(currentTeam),root=document.documentElement;
 root.style.setProperty('--bird-primary',c.colors[0]);root.style.setProperty('--bird-secondary',c.colors[1]);root.style.setProperty('--bird-accent',c.colors[2]);
 document.body.dataset.bird=String(teamCharacters[currentTeam]);document.body.dataset.turnPhase=phase;
}
const originalUpdateScoreUI=updateScoreUI;
updateScoreUI=function updateScoreUIWithBirds(){
 originalUpdateScoreUI();
 document.querySelectorAll('.teamName').forEach((button,idx)=>{const c=characterFor(idx);button.innerHTML=`<img class="avatarArt" src="${c.art}" alt="" aria-hidden="true"><span>${teamNames[idx]}</span>`;button.title=c.name;});
};
const originalUpdateTurnUI=updateTurnUI;
updateTurnUI=function updateTurnUIWithBirds(){
 originalUpdateTurnUI();applyCharacterPalette();
 const turn=$('#turn');if(!turn||phase==='over')return;
 const c=characterFor(currentTeam);turn.textContent=(phase==='steal'?'ROBO: ':'TURNO: ')+c.icon+' '+teamNames[currentTeam];
};
function setupCharacterCards(teamIndex,container){
 container.innerHTML=CHARACTERS.map((c,i)=>`<button type="button" class="characterCard ${teamCharacters[teamIndex]===i?'selected':''}" data-character="${i}"><img class="charArt" src="${c.cardArt}" alt="${c.name} y su dentista"><span class="charName">${c.name}</span></button>`).join('');
 const refresh=()=>container.querySelectorAll('.characterCard').forEach(card=>{const i=Number(card.dataset.character);card.classList.toggle('selected',teamCharacters[teamIndex]===i);card.classList.toggle('unavailable',teamCharacters[1-teamIndex]===i&&teamCharacters[teamIndex]!==i);});
 container.querySelectorAll('.characterCard').forEach(card=>card.onclick=()=>{
  const i=Number(card.dataset.character);if(teamCharacters[1-teamIndex]===i)return;
  teamCharacters[teamIndex]=i;playCharacterSound(CHARACTERS[i]);refresh();
  const other=document.querySelector('#charactersTeam'+(2-teamIndex));if(other)other.querySelectorAll('.characterCard').forEach(x=>{const oi=Number(x.dataset.character);x.classList.toggle('unavailable',teamCharacters[1-teamIndex]===oi&&teamCharacters[teamIndex]!==oi);});
 });
 refresh();
}
function showCharacterSetup(){
 stopTimer();
 openModal(`<h2>ELIGE TUS EQUIPOS Y AVES</h2><p class="characterHint">Elige un ave diferente para cada equipo. Al seleccionarla escucharás su sonido cuando esté disponible.</p>
 <div class="setupTeams">
 <section class="setupTeam"><h3>EQUIPO 1</h3><input id="setupName1" class="teamInput" maxlength="18" value="${teamNames[0].replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" aria-label="Nombre del equipo 1"><div id="charactersTeam1" class="characterGrid"></div></section>
 <section class="setupTeam"><h3>EQUIPO 2</h3><input id="setupName2" class="teamInput" maxlength="18" value="${teamNames[1].replace(/&/g,'&amp;').replace(/"/g,'&quot;')}" aria-label="Nombre del equipo 2"><div id="charactersTeam2" class="characterGrid"></div></section></div>
 <button id="confirmTeams" class="setupStart">COMENZAR PARTIDA · 8 RONDAS</button>`);
 setupCharacterCards(0,$('#charactersTeam1'));setupCharacterCards(1,$('#charactersTeam2'));
 $('#confirmTeams').onclick=()=>{
  const n1=($('#setupName1').value||'EQUIPO 1').trim().toUpperCase().slice(0,18),n2=($('#setupName2').value||'EQUIPO 2').trim().toUpperCase().slice(0,18);
  if(teamCharacters[0]===teamCharacters[1]){alert('Cada equipo debe elegir un ave diferente.');return;}
  teamNames=[n1||'EQUIPO 1',n2||'EQUIPO 2'];saveState();saveCharacterSettings();closeModal(false);startNewGame();
 };
}
const originalFinishGame=finishGame;
finishGame=function finishGameWithBirds(){
 stopTimer();phase='over';updateTurnUI();let result;
 if(scores[0]===scores[1])result=`<div class="winnerStage"><div class="winnerCharacters">${characterArtHtml(0)} 🤝 ${characterArtHtml(1)}</div><div class="winnerName">EMPATE</div><div class="winnerScore">${scores[0]} PUNTOS CADA EQUIPO</div></div>`;
 else{const w=scores[0]>scores[1]?0:1,l=1-w;result=`<div class="winnerStage"><div class="winnerCharacters">${characterArtHtml(w)} 🏆</div><div class="winnerName">¡${teamNames[w]} GANA!</div><div class="winnerScore">${scores[w]} PUNTOS</div><p>${teamNames[l]} termina con <b>${scores[l]}</b> puntos.</p></div>`;}
 openModal(`${result}<p>Marcador final = suma de los bancos ganados durante las 8 rondas.</p><p>Rondas 1–2: <b>×1</b> · Rondas 3–4: <b>×2</b> · Rondas 5–8: <b>×3</b>.</p><div class="menuStack"><button id="mAgain">OTRA PARTIDA · MISMOS EQUIPOS</button><button id="mCharacters">CAMBIAR EQUIPOS / AVES</button><button id="mHomeFinal">VOLVER A PORTADA</button></div>`);
 $('#mAgain').onclick=()=>{closeModal(false);startNewGame();};
 $('#mCharacters').onclick=()=>{closeModal(false);$('#game').classList.add('hidden');$('#home').classList.remove('hidden');showCharacterSetup();};
 $('#mHomeFinal').onclick=()=>{closeModal(false);$('#game').classList.add('hidden');$('#home').classList.remove('hidden');};
};
$('#start').onclick=showCharacterSetup;
updateScoreUI();
