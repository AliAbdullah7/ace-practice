import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import * as engine from '../engine.js';
const banks=engine.SETS.map(s=>({...s,...JSON.parse(readFileSync(new URL('../'+s.file,import.meta.url)))}));
// Small event/element adapter runs the actual app controller with its real content banks.
// Browser QA additionally verifies native form submission, controls and visual layout.
async function appHarness(store=new Map()){
  class Element {
    constructor(){this.handlers={};this.value='';this.innerHTML='';this.textContent='';this.classList={toggle(){}};}
    addEventListener(name,fn){(this.handlers[name]??=[]).push(fn);}
    emit(name,event={}){for(const fn of this.handlers[name]||[])fn(event);}
    focus(){} scrollIntoView(){} showModal(){this.open=true;}
    querySelectorAll(){return this.checkedInputs||[];}
    querySelector(selector){return selector==='form'?(this.form??=new Element()):new Element();}
  }
  const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
  const context={...engine,document:{getElementById:get},localStorage:{getItem:key=>store.get(key)??null,setItem:(key,value)=>store.set(key,value)},console,fetch:async url=>({ok:true,json:async()=>banks.find(b=>'./'+b.file===url)})};
  const source=readFileSync(new URL('../app.js',import.meta.url),'utf8').replace(/^import .*?;\n/,'').replace(/init\(\);\s*$/,'globalThis.ready=init();');
  runInNewContext(source,context);await context.ready;
  const select=id=>get('exam-version').emit('change',{target:{value:id}});
  const click=id=>get('workspace').emit('click',{target:{closest:selector=>selector==='#'+id?{}:null}});
  const choose=index=>{const values=Array.isArray(index)?index:[index];get('workspace').checkedInputs=values.map(v=>({value:String(v)}));get('workspace').emit('change',{target:{name:'answer',value:String(values.at(-1))}});};
  const go=i=>get('navigator').emit('click',{target:{closest:()=>({dataset:{go:String(i)}})}});
  return {get,store,select,click,choose,go};
}
test('actual app gates all answer notes, explanations, source metadata and links until confirmation',async()=>{
  const app=await appHarness();
  for(const b of banks){
    app.select(b.id);
    const before=app.get('workspace').innerHTML;
    assert.ok(before.includes('Confirm answer'));
    assert.ok(!/class="(?:explanation |review-note|docs|source-reference)/.test(before));
    app.choose(b.questions[0].answer);app.click('confirm-answer');
    const after=app.get('workspace').innerHTML;
    assert.equal((after.match(/<article class="explanation/g)||[]).length,4);
    assert.ok(after.includes('Read the official documentation'));
    if(b.questions[0].reviewNote)assert.ok(after.includes(b.questions[0].reviewNote.text));
  }
});
test('restart confirmation resets its set synchronously before a rapid switch; cancel and Escape preserve attempts',async()=>{
  const app=await appHarness();
  for(const b of banks){app.select(b.id);app.choose(b.questions[0].answer);app.click('confirm-answer');}
  const original=new Map(app.store);
  for(const b of banks){
    app.select(b.id);app.get('restart').emit('click');
    app.get('confirm-dialog').querySelector('form').emit('submit',{submitter:{value:'cancel'}});
    app.get('confirm-dialog').emit('close');
    assert.equal(app.store.get(engine.storageKey(b.id)),original.get(engine.storageKey(b.id)));
    app.get('restart').emit('click');app.get('confirm-dialog').emit('close');
    assert.equal(app.store.get(engine.storageKey(b.id)),original.get(engine.storageKey(b.id)));
  }
  app.select('v3');app.get('restart').emit('click');
  app.get('confirm-dialog').querySelector('form').emit('submit',{submitter:{value:'confirm'}});
  app.select('v1');app.get('confirm-dialog').emit('close');
  assert.equal(app.store.get(engine.storageKey('v1')),original.get(engine.storageKey('v1')));
  assert.equal(app.store.get(engine.storageKey('v2')),original.get(engine.storageKey('v2')));
  assert.equal(JSON.parse(app.store.get(engine.storageKey('v3'))).confirmed.filter(Boolean).length,0);
  const reloaded=await appHarness(app.store);reloaded.select('v1');
  assert.ok(reloaded.get('progress-text').textContent.startsWith('1 of 40 confirmed'));
  reloaded.select('v2');assert.ok(reloaded.get('progress-text').textContent.startsWith('1 of 30 confirmed'));
  reloaded.select('v3');assert.ok(reloaded.get('progress-text').textContent.startsWith('0 of 30 confirmed'));
});

test('each appended V3 question reveals only its own explanations on confirmation',async()=>{
  const app=await appHarness();app.select('v3');
  const bank=banks.find(b=>b.id==='v3');
  for(let i=19;i<30;i++){
    const q=bank.questions[i];app.go(i);
    const before=app.get('workspace').innerHTML;
    assert.ok(!/class="(?:explanation |review-note|docs|source-reference)/.test(before));
    for(const o of q.options)assert.ok(!before.includes(o.explanation));
    app.choose(q.answer);app.click('confirm-answer');
    const after=app.get('workspace').innerHTML;
    assert.equal((after.match(/<article class="explanation/g)||[]).length,q.options.length);
    assert.ok(after.includes('original question '+q.source.question));
    const saved=JSON.parse(app.store.get(engine.storageKey('v3')));
    assert.equal(saved.confirmed.filter(Boolean).length,i-18);
    assert.ok(saved.confirmed.slice(0,19).every(x=>!x));
  }
});

test('every V4 selection stays hidden until independent confirmation, including its choose-two question',async()=>{
  const app=await appHarness(),bank=banks.find(b=>b.id==='v4');
  for(const b of banks.filter(b=>b.id!=='v4')){app.select(b.id);app.choose(b.questions[0].answer);app.click('confirm-answer');}
  const preserved=new Map(app.store);app.select('v4');
  for(let i=0;i<bank.questions.length;i++){
    const q=bank.questions[i];app.go(i);
    const hidden=()=>{
      const html=app.get('workspace').innerHTML;
      assert.ok(!/class="(?:explanation |review-note|review-meta|docs|source-reference)/.test(html));
      assert.ok(!html.includes(q.topic));assert.ok(!html.includes(q.reviewNote.text));
      for(const o of q.options)assert.ok(!html.includes(o.explanation));
    };
    hidden();
    if(Array.isArray(q.answer)){
      app.choose([q.answer[0]]);assert.equal(app.get('confirm-answer').disabled,true);
      app.click('confirm-answer');hidden();
      assert.equal(JSON.parse(app.store.get(engine.storageKey('v4'))).confirmed[i],false);
    }
    app.choose(q.answer);hidden();app.click('confirm-answer');
    const html=app.get('workspace').innerHTML;
    assert.equal((html.match(/<article class="explanation/g)||[]).length,q.options.length);
    assert.ok(html.includes('original question '+q.source.question));
    assert.ok(html.includes(q.reviewNote.text.replaceAll('&','&amp;')));
    const saved=JSON.parse(app.store.get(engine.storageKey('v4')));
    assert.equal(saved.confirmed.filter(Boolean).length,i+1);
    assert.ok(saved.confirmed.slice(i+1).every(x=>!x));
  }
  for(const b of banks.filter(b=>b.id!=='v4'))assert.equal(app.store.get(engine.storageKey(b.id)),preserved.get(engine.storageKey(b.id)));
  const reloaded=await appHarness(app.store);reloaded.select('v4');
  assert.ok(reloaded.get('progress-text').textContent.startsWith('17 of 17 confirmed'));
  reloaded.get('restart').emit('click');reloaded.get('confirm-dialog').querySelector('form').emit('submit',{submitter:{value:'confirm'}});
  for(const b of banks.filter(b=>b.id!=='v4'))assert.equal(reloaded.store.get(engine.storageKey(b.id)),preserved.get(engine.storageKey(b.id)));
});
test('every V5 selection stays hidden until independent confirmation, with all four older attempts preserved',async()=>{
  const app=await appHarness(),bank=banks.find(b=>b.id==='v5');
  for(const b of banks.filter(b=>b.id!=='v5')){app.select(b.id);app.choose(b.questions[0].answer);app.click('confirm-answer');}
  const preserved=new Map(app.store);app.select('v5');
  for(let i=0;i<bank.questions.length;i++){
    const q=bank.questions[i];app.go(i);
    const hidden=()=>{
      const html=app.get('workspace').innerHTML;
      assert.ok(!/class="(?:explanation |review-note|review-meta|docs|source-reference)/.test(html));
      assert.ok(!html.includes(q.topic));assert.ok(!html.includes(q.reviewNote.text));
      for(const o of q.options)assert.ok(!html.includes(o.explanation));
    };
    hidden();
    if(Array.isArray(q.answer)){
      app.choose([q.answer[0]]);assert.equal(app.get('confirm-answer').disabled,true);
      app.click('confirm-answer');hidden();
      assert.equal(JSON.parse(app.store.get(engine.storageKey('v5'))).confirmed[i],false);
    }
    app.choose(q.answer);hidden();app.click('confirm-answer');
    const html=app.get('workspace').innerHTML;
    assert.equal((html.match(/<article class="explanation/g)||[]).length,q.options.length);
    if(q.source.kind==='discussion-original'){assert.ok(html.includes(q.source.title));assert.ok(!html.includes('original question undefined'));assert.ok(!html.includes('PDF page'));}
    else assert.ok(html.includes('original question '+q.source.question));
    assert.ok(html.includes(q.reviewNote.text.replaceAll('&','&amp;')));
    const saved=JSON.parse(app.store.get(engine.storageKey('v5')));
    assert.equal(saved.confirmed.filter(Boolean).length,i+1);
    assert.ok(saved.confirmed.slice(i+1).every(x=>!x));
  }
  for(const b of banks.filter(b=>b.id!=='v5'))assert.equal(app.store.get(engine.storageKey(b.id)),preserved.get(engine.storageKey(b.id)));
  const reloaded=await appHarness(app.store);reloaded.select('v5');
  assert.ok(reloaded.get('progress-text').textContent.startsWith('30 of 30 confirmed'));
  reloaded.get('restart').emit('click');reloaded.get('confirm-dialog').querySelector('form').emit('submit',{submitter:{value:'confirm'}});
  for(const b of banks.filter(b=>b.id!=='v5'))assert.equal(reloaded.store.get(engine.storageKey(b.id)),preserved.get(engine.storageKey(b.id)));
});
