// Run with: node --test tests/dictionary.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({});
for (const file of ['dictionary', 'data', 'streets', 'health', 'encounters', 'acts']) {
 const source = fs.readFileSync(path.join(__dirname, '../docs', file + '.js'), 'utf8');
 vm.runInContext(source, context, { filename: file + '.js' });
}
const evaluate = expression => vm.runInContext(expression, context);

test('the 22 style entries and both display vocabularies cover game data', () => {
 assert.equal(evaluate('Object.values(dictionary).filter(term=>term.description).length'), 22);
 const data = evaluate('JSON.stringify([areas,origins,jobs,events,landscapes,districtHealth,portHealth])');
 for(const [,id] of data.matchAll(/\[\[(\w+)\]\]/g)) {
  const term = evaluate('dictionary')[id];
  assert.ok(term?.original && term?.neutral, 'Missing vocabulary for ' + id);
 }
 for(const event of evaluate('events')) {
  for(const option of event.options || []) {
   if(option.style) assert.ok(evaluate('dictionary')[option.style]?.description);
  }
 }
});

test('saved v3 IDs and history migrate once and can be read in either vocabulary', () => {
 const life = {job:'中継技師',styles:['カブキ','カブキ','カブト'],stats:{理性:4},
  log:[{note:'役者のナギがポケットロンを持ってきた。'}],
  earlyEnd:{body:'ホワイトのアーコロジーの歩廊で倒れた。'}};
 const migrate = evaluate('migrateTerminology');
 const display = evaluate('displayTerms');
 migrate(life);
 assert.deepEqual(life.styles,['performer','performer','guardian']);
 assert.equal(life.job,'engineerJob');
 assert.equal(life.stats.reason,4);
 assert.equal(display(life.log[0].note,'neutral'),'役者のハルが携帯端末を持ってきた。');
 assert.equal(display(life.earlyEnd.body,'original'),'ホワイトのアーコロジーの歩廊で倒れた。');
 const after=JSON.stringify(life);migrate(life);
 assert.equal(JSON.stringify(life),after);
});

test('changing back restores an acquired skill, while miracles remain spent', () => {
 const life = {styles:['maker','reporter','guardian'],flags:[],skills:[],used:0};
 const prepare = evaluate('prepareLife');
 const resolve = evaluate('resolveTrial');
 const options = evaluate('challengeOptions');
 const incidents = evaluate('incidents');
 life.stats={reason:3,world:3,emotion:2,vitality:2};
 prepare(life);
 function useGift(index) {
  const incident=incidents[index];
  const move=options(incident,life).find(op=>op.miracle);
  assert.ok(move);
  resolve(life,incident.id,move);
 }
 useGift(0);
 life.styles[2]='sleuth';
 life.learned.push('sleuth');
 assert.ok(life.learned.includes('guardian'));
 assert.ok(!options(incidents[1],life).some(op=>op.detail.includes('付き添い')));
 useGift(1);
 useGift(2);
 life.styles[2]='guardian';
 const last=options(incidents.at(-1),life);
 assert.ok(last.some(op=>op.detail.includes('付き添い')));
 assert.ok(!last.some(op=>op.miracle));
 assert.equal(life.used,3);
});

test('only successful investigation leads to the clerk and the choice of publication', () => {
 const meet=evaluate('meet');
 const resolve=evaluate('resolveTrial');
 const scenes=evaluate('events.filter(e=>["truth","permission"].includes(e.id))');
 assert.equal(scenes.length,2);
 for(const [option,roll,found] of [[{retreat:true},0,false],[{chance:70},0.7,false],[{chance:70},0.69,true]]){
  const life={flags:['act','tape']};
  resolve(life,'ferry',option,()=>roll);
  for(const event of scenes) assert.equal(meet(event.when,life),found);
 }
});
