import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {SETS,storageKey,freshAttempt,restoreAttempt,correctAnswers,outcome} from '../engine.js';
const bank=JSON.parse(readFileSync(new URL('../questions-v5.json',import.meta.url)));
const fidelity=JSON.parse(readFileSync(new URL('fixtures/v5-source-fidelity.json',import.meta.url)));
const audit=JSON.parse(readFileSync(new URL('../VERSION_5_SELECTION_AUDIT.json',import.meta.url)));
const hash=x=>createHash('sha256').update(x).digest('hex');
test('V5 preserves four older content files and has independent content and saved-progress identity',()=>{
  assert.equal(bank.version,'ace-v5-2026-12-02');assert.equal(bank.reviewed,'2026-12-02');
  assert.equal(storageKey('v5'),'cloud-fieldnotes-ace-attempt-v1:v5');
  assert.equal(new Set(SETS.map(s=>storageKey(s.id))).size,5);
  for(const [file,digest] of Object.entries(fidelity.preservedBankSha256)){
    const bytes=readFileSync(new URL('../'+file,import.meta.url));assert.equal(hash(bytes),digest);
    const old=JSON.parse(bytes);assert.notEqual(old.version,bank.version);
    assert.equal(restoreAttempt(JSON.stringify(freshAttempt(old.version,old.questions.length)),bank.version,bank.questions.length,bank.questions),null);
    for(const q of bank.questions){
      assert.ok(!old.questions.some(o=>o.question===q.question));
      assert.ok(!old.questions.some(o=>typeof o.source==='object'&&o.source.question===q.source.question));
    }
  }
});
test('V5 preserves all 11 source stems, 44 choices, original order, pages and answer count',()=>{
  assert.equal(bank.questions.length,11);assert.equal(SETS.find(s=>s.id==='v5').count,11);
  assert.equal(new Set(bank.questions.map(q=>q.id)).size,11);
  assert.equal(new Set(bank.questions.map(q=>q.source.question)).size,11);
  assert.equal(bank.questions.filter(q=>q.studyDay===7).length,6);assert.equal(bank.questions.filter(q=>q.studyDay===8).length,5);
  for(const q of bank.questions){
    const f=fidelity.questions.find(x=>x.number===q.source.question);assert.ok(f);
    assert.equal(hash(JSON.stringify([q.question,q.options.map(o=>o.text)])),f.sha256);
    assert.equal(q.source.file,'GCPACE 2.pdf');assert.deepEqual(q.source.pages,f.pages);
    assert.equal(q.source.printedAnswer,f.printedAnswer);assert.equal(q.source.verifiedAnswer,correctAnswers(q).map(i=>'ABCDE'[i]).join(''));
    assert.equal(q.options.length,4);assert.equal(typeof q.answer,'number');
    assert.ok(q.conceptRefs.length&&q.conceptRefs.every(n=>n>=(q.studyDay===7?86:106)&&n<=(q.studyDay===7?105:125)));
    assert.ok(q.options.every(o=>o.explanation.length>60));
    assert.ok(q.docs.length&&q.docs.every(d=>/^https:\/\/(docs\.)?cloud\.google\.com\//.test(d.url)));
    if(q.source.printedAnswer!==q.source.verifiedAnswer)assert.equal(q.reviewNote.kind,'corrected-key');
    for(let i=0;i<q.options.length;i++)assert.equal(outcome(q,i),i===q.answer?'correct':'incorrect');
  }
  assert.deepEqual(bank.questions.filter(q=>q.reviewNote.kind==='corrected-key').map(q=>q.source.question).sort((a,b)=>a-b),[175,181]);
  assert.ok(bank.questions.find(q=>q.source.question===169).options[2].text.includes('(86P)'));
  assert.ok(bank.questions.find(q=>q.source.question===183).options[1].text.includes('MongoDB Alias'));
});
test('V5 full-source audit accounts for 322 questions, older sources, target mapping and shortfall',()=>{
  assert.equal(audit.sourceSha256,fidelity.pdfSha256);assert.equal(audit.sourcePhysicalPages,202);
  assert.deepEqual(audit.decisions.map(d=>d.pdfQuestion),Array.from({length:322},(_,i)=>i+1));
  assert.equal(audit.comparison.existingQuestionCount,117);assert.deepEqual(audit.comparison.mockRange,[1,125]);
  assert.equal(audit.shortfall,audit.target-bank.questions.length);assert.deepEqual(audit.dayDistribution,{'7':6,'8':5});
  const selected=audit.decisions.filter(d=>d.decision==='selected').map(d=>d.pdfQuestion);
  assert.deepEqual(selected,bank.questions.map(q=>q.source.question).sort((a,b)=>a-b));
  assert.deepEqual(audit.selectedComparison.map(d=>d.pdfQuestion).sort((a,b)=>a-b),selected);
  for(const [decision,count] of Object.entries(audit.summary))assert.equal(audit.decisions.filter(d=>d.decision===decision).length,count);
  assert.equal(Object.values(audit.summary).reduce((a,b)=>a+b,0),322);
  assert.ok(audit.decisions.every(d=>d.reason.length>35));
  for(const file of ['questions-v2.json','questions-v3.json','questions-v4.json']){
    for(const q of JSON.parse(readFileSync(new URL('../'+file,import.meta.url))).questions)assert.equal(audit.decisions[q.source.question-1].decision,'already-used');
  }
  for(const d of audit.decisions.filter(d=>d.pdfQuestion<=125))assert.ok(['already-used','mock-repeat'].includes(d.decision));
});
