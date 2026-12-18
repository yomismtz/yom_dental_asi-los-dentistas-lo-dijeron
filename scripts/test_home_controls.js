'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function element(id) {
  return {
    id, type:'', disabled:false, style:{}, attributes:{}, onclick:null,
    setAttribute(name,value){this.attributes[name]=value;},
    removeAttribute(name){delete this.attributes[name];}
  };
}

(async()=>{
  const ids=['start','cpuStartHome','studyStart','settingsHome'];
  const buttons=Object.fromEntries(ids.map(id=>[id,element(id)]));
  const home={
    style:{},
    querySelectorAll(selector){assert.equal(selector,'button');return Object.values(buttons);}
  };
  const document={
    getElementById(id){return id==='home'?home:(buttons[id]||null);},
    documentElement:{classList:{values:[],add(value){this.values.push(value);}}}
  };
  const calls=[];
  const window={
    DentistasQuestionsReady:Promise.resolve(),
    DentistasCharacterActions:{setup(){calls.push('start');}},
    DentistasCPU:{async open(){await Promise.resolve();calls.push('cpu');}},
    DentistasStudy:{async open(){await Promise.resolve();calls.push('study');}},
    DentistasSettings:{open(){calls.push('settings');}}
  };
  const context={window,document,console,Promise};
  vm.runInNewContext(fs.readFileSync('app/src/main/assets/home-bootstrap.js','utf8'),context);
  assert.equal(window.DentistasHomeControls.ready,true);
  assert.deepEqual(Array.from(window.DentistasHomeControls.actions),ids);
  for(const [id,expected] of ids.map((id,i)=>[id,['start','cpu','study','settings'][i]])){
    await buttons[id].onclick({preventDefault(){},stopPropagation(){}});
    assert.equal(calls.at(-1),expected,`Button ${id} did not invoke its real action`);
    assert.equal(buttons[id].attributes['aria-busy'],undefined);
  }
  assert.equal(window.DentistasHomeControls.lastAction,'settingsHome');
  console.log('PASS: all four home controls invoke their actual actions; async action completes; busy state clears.');
})().catch(error=>{console.error(error);process.exitCode=1;});
