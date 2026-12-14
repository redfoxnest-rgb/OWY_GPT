'use strict';
const $ = id => document.getElementById(id);
const saveKey='nova-city-margins-v1';
const namesKey='nova-city-margins-names';
let nameMode='neutral';
try { if(localStorage.getItem(namesKey)==='original') nameMode='original'; } catch {}
const showTerms = text => displayTerms(text,nameMode);
const ordered=[...events].sort((a,b)=>a.age-b.age);
function drawOrigin(){
 let roll=Math.random()*areas.reduce((sum,a)=>sum+a[1],0);
 const area=areas.find(a=>(roll-=a[1])<0)||areas.at(-1);
 const pool=origins.filter(o=>o.area===area[0]);
 return pool[Math.floor(Math.random()*pool.length)];
}
function fresh(origin){
 return prepareLife({termsVersion:1,origin:origin.id,event:'birth',health:initialHealth,stats:Object.fromEntries(stats.map(k=>[k,2])),styles:[],flags:[],job:'',log:[]});
}
function load(){
 try{const s=JSON.parse(localStorage.getItem(saveKey));
  // v4 の録音調査の途中からも、同じ場面で再開する。
  if(s?.event==='truth' && !s.flags.includes('ferryWon')) s.flags.push('ferryWon');
  if(s?.event==='trace') s.event='ferryTrial';
  if(s && origins.some(o=>o.id===s.origin)&&events.some(e=>e.id===s.event)&&Array.isArray(s.log)&&Array.isArray(s.styles)&&Array.isArray(s.flags)&&s.stats){
  if(!Number.isFinite(s.health)) s.health=s.event==='end'?0:initialHealth;
  return prepareLife(migrateTerminology(s));
 }}catch{}
 return fresh(drawOrigin());
}
let state=load();
function profile(){return origins.find(o=>o.id===state.origin)}
function scene(){return state.earlyEnd || ordered.find(e=>e.id===state.event)}
function eligible(e){
 return (!e.draw || state.draws[e.age]===e.id) && meet(e.when,state);
}
function offers(){return jobs.filter(j=>(!j.style||state.styles.includes(j.style))&&(!j.stat||state.stats[j.stat]>=j.min))}
function choices(e){
 if(e.trial) return challengeOptions(incidents.find(i=>i.id===e.trial),state);
 if(e.change) return changeOptions(state);
 return e.jobs?offers().map(j=>({label:j.name,detail:j.detail,job:j.id})):e.options||[]}
function fill(str){
 const o=profile(), flags=state.flags;
 let legacy=flags.includes('press')?'局の電話番は今も交代制だ。机の端には、あなたが作った最初の当番表が貼ってある。':flags.includes('letter')?'遺された葉書の束の最後には、「帰る場所をくれてありがとう」とある。':flags.includes('stage')?'あの晩おじぎを返した子が、今夜は舞台で新しい幕を引く。':'あの声を分けてもらった常連の家から、夕飯どきには祭の音がこぼれる。';
 if(flags.includes('lamp') && !flags.includes('act')) legacy='あなたから工具を受け取った子は、いつも帰り道の明かりを最後に消す。';
 if(flags.includes('lastboatWon')) legacy+=' 葬儀の帰り、かつて最終便を降りた乗客が、みかんを二つ置いていった。';
 if(flags.includes('lastboatQuiet')) legacy+=' あの日あなたが部屋を取った宿には、今も行き先に困った客のための布団が一組ある。';
 if(flags.includes('supper')) legacy+=' 夜勤明け、誰かのポケットで「ごはん、食べた？」とあなたの声がする。';
 if(flags.includes('greeting')) legacy+=' あなたに教わった握手を、その若者は自分の子にも教えた。';
 const festivalGuest=o.id==='diner'?'常連の経理係[[clerkName]]の席には、きのう届いた訃報と、小さな花が一輪。':'';
 const caller=flags.includes('ferryWon')?'船の修理工[[clerkName]]':flags.includes('liftWon')?'あの夜学の見学の子':flags.includes('kitchenWon')?'あの朝の配送員':'かつて手術を受けた班員';
 const vars={...o,festivalGuest,caller,currentStyle:termRef(state.styles[2]),origin:o.name,job:state.job && termRef(state.job),jobLater:jobs.find(j=>j.id===state.job)?.later,legacy};
 return str.replace(/\{(\w+)\}/g,(_,k)=>vars[k]??'');
}
function el(tag,txt='',cls=''){
 const node=document.createElement(tag);node.textContent=showTerms(txt);if(cls)node.className=cls;return node;
}
function choose(option){
 const e=scene();
 if(e.end) return;
 const notes=[];
 if(option.note) notes.push(fill(option.note));
 if(option.style || option.replace) {
  const id=option.style || option.replace;
  if(option.replace) {
   notes.push(termRef(state.styles[2])+' → '+termRef(id));
   state.styles[2]=id;
  } else state.styles.push(id);
  if(!state.learned.includes(id)) {
   state.learned.push(id);
   notes.push(termRef(id)+'の「'+gifts[id].skill+'」を習得。');
  } else if(option.replace) notes.push(gifts[id].skill+'が再び使える。');
 }
 if(option.learn && !state.skills.includes(option.learn)){
  state.skills.push(option.learn);
  notes.push(skills[option.learn]+'を習得。');
 }
 if(option.gear) {
  state.gear=option.gear;
  notes.push(implants[option.gear]+'を装着。');
 }
 if(option.gain)state.stats[option.gain]++;
 if(option.flag)state.flags.push(option.flag);
 if(option.job)state.job=option.job;
 if(e.trial) notes.push(resolveTrial(state,e.trial,option));
 state.log.push({age:e.age,title:fill(e.title),choice:option.label,note:notes.join(' ')});
 if(!state.earlyEnd){
  const next=ordered.slice(ordered.indexOf(e)+1).find(eligible);
  advanceHealth(state,profile().area,e.age,next.age);
  state.event=next.id;
  if(next.end && !state.earlyEnd) state.health=0;
 }
 render();
 $('story').focus({preventScroll:true});
 if($('story').getBoundingClientRect().top<0) $('story').scrollIntoView({block:'start'});
}
function row(label,value){const d=el('div','','row');d.append(el('span',label),el('b',value));return d}
function render(){
 const e=scene(),o=profile(),s=$('story');s.tabIndex=-1;s.replaceChildren();
 const landscape=landscapes[o.area] || landscapes.city;
 const picture=$('landscape');
 picture.src=landscape.image; picture.alt=showTerms(landscape.description); $('district').textContent=showTerms(landscape.caption);
 const meta=el('div','','meta');meta.append(el('span',e.age+' 歳','age'),el('span',e.phase),el('i'),el('span','LIFE / '+String(state.log.filter(entry=>!entry.healthRecord).length+1).padStart(2,'0'),'minor'));
 s.append(meta,el('h2',fill(e.title)),el('p',fill(e.body)));
 if(state.healthNotice && !e.end) s.append(el('p',state.healthNotice,'health-note'));
 if(e.trial) s.append(el('p','神業の残り '+(maxMiracles-state.used)+' 回 ／ 生涯で3回まで','health-note'));
 const last=state.log.findLast(entry=>!entry.healthRecord);
 if(last && incidents.some(i=>[i.id+'Won',i.id+'Failed',i.id+'Left'].includes(e.id))) {
  s.append(el('p',last.note,'health-note'));
 }
 const box=el('div','','choices');
 function button(label,detail,action){const b=el('button'),txt=el('span',label);if(detail)txt.append(el('small',detail));const a=el('span','→','arrow');a.ariaHidden='true';b.append(txt,a);b.onclick=action;box.append(b)}
 for(const op of choices(e))button(op.label,op.detail,()=>choose(op));
 if(e.end){button('生涯の年表を読む','',showLog);button('キャラクターシートを見る','',showSheet);button('人生録とシートを保存','テキストファイル',downloadLife);button('同じ出自でもう一度','',()=>reset(o))}
 s.append(box);
 const f=$('file');f.replaceChildren(row('年齢',e.age+' 歳'),row('健康',state.health+' / 100'+(e.end?'（生涯終了）':'')),row('出身',o.area==='abroad'?'[[country]]':areas.find(a=>a[0]===o.area)[2]+'エリア'),row('職業',state.job?termRef(state.job):'未就業'),row('顔なじみ',o.contact));
 const slots=el('div','','slots');for(let i=0;i<3;i++)slots.append(el('span',state.styles[i]?termRef(state.styles[i]):'未定',state.styles[i]?'slot':'slot empty'));
 f.append(el('div','[[style]]','sectionname'),slots,el('div','能力値','sectionname'));
 const g=el('div','','statgrid');for(const k of stats){const d=el('div');d.append(el('span',termRef(k)),el('b',String(state.stats[k]).padStart(2,'0'),'meter'));g.append(d)}f.append(g);
 f.append(row('神業','残り '+(maxMiracles-state.used)+' / '+maxMiracles));
 if(state.gear) f.append(row('装着',implants[state.gear]));
 const sheet=el('button','技能とシートを見る →','sheet-link');
 sheet.onclick=showSheet;
 f.append(sheet);
 if(state.protected) f.append(el('small','試遊中 ・ 街での早期死亡を防止'));
 try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{}
}
function popup(title){$('dialogtitle').textContent=title;$('dialogbody').replaceChildren();if(!$('dialog').open)$('dialog').showModal();$('dialog').scrollTop=0;return $('dialogbody')}
function sheetRows(){
 const o=profile();
 const rows=[
  ['出自',o.name],['生活圏',o.area==='abroad'?'港の生活圏':termRef(o.area)],['年齢',scene().age+'歳'],['顔なじみ',o.contact],['職業',state.job?termRef(state.job):'未就業'],
  ['[[style]]',state.styles.map(termRef).join(' ／ ')||'未定'],
  ['神業の使用',state.used+' / '+maxMiracles+' 回'],
  ['一般技能',state.skills.map(id=>skills[id]).join('、')||'未取得'],
  ['サイバーウェア',implants[state.gear]||'なし']
 ];
 for(const id of state.learned) {
  const active=state.styles.includes(id);
  rows.push([termRef(id),gifts[id].skill+(active?' ・ 使用可':' ・ 休止中')]);
  if(active) rows.push(['神業',gifts[id].miracle]);
 }
 for(const key of stats) rows.push([termRef(key),String(state.stats[key])]);
 return rows;
}
function showSheet(){
 const body=popup('キャラクターシート');
 for(const [k,v] of sheetRows()) body.append(row(k,v));
}
function recordEntries(){
 const e=scene();
 return [...state.log,{age:e.age,title:fill(e.title),choice:e.end?'生涯の終わり':'現在',note:e.end?fill(e.body):''}];
}
function downloadLife(){
 const lines=['[[gameTitle]]　キャラクターシート',...sheetRows().map(pair=>pair.join('　')),'','人生のレコード'];
 for(const entry of recordEntries()) lines.push('',entry.age+'歳　'+entry.title,entry.choice,entry.note);
 const file=new Blob([showTerms(lines.join('\n'))],{type:'text/plain;charset=utf-8'});
 const link=el('a');
 link.download='街の余白-'+scene().age+'歳.txt';
 link.href=URL.createObjectURL(file);
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function showLog(){
 const body=popup('人生の年表');
 for(const entry of recordEntries()){
 const item=el('div','','entry');item.append(el('small',entry.age+' 歳 ｜ '+entry.choice),el('h3',entry.title));if(entry.note)item.append(el('p',entry.note));body.append(item)}
}
function reset(origin){
 const begin=()=>{if($('dialog').open)$('dialog').close();state=fresh(origin||drawOrigin());state.protected=!!origin && $('longlife').checked;render();window.scrollTo(0,0)};
 if(!state.log.length){begin();return}
 const body=popup('新しい人生を始めますか');body.append(el('p','いまの人生と年表は、新しい記録に置き換わります。'));const b=el('button','新しい記録を始める','go');b.onclick=begin;body.append(b)
}
$('close').onclick=()=>$('dialog').close();$('journal').onclick=showLog;$('life').onclick=()=>window.scrollTo(0,0);
function renderNames() {
 for(const node of document.querySelectorAll('[data-credit]')) node.textContent=dictionary[node.dataset.credit].original;
 for(const node of document.querySelectorAll('[data-terms]')) node.textContent=showTerms(node.dataset.terms);
 const selector=$('trial-origin'), selected=selector.value;
 selector.replaceChildren();
 for (const o of origins) {
 const opt=el('option',areas.find(a=>a[0]===o.area)[2]+' ｜ '+o.name);
 opt.value=o.id; selector.append(opt);
 }
 if(selected) selector.value=selected;
}
$('names').value=nameMode;
$('names').onchange=()=>{
 nameMode=$('names').value;
 try{localStorage.setItem(namesKey,nameMode)}catch{}
 renderNames();render();
};
$('glossary').onclick=()=>{
 const body=popup(showTerms('[[style]]の辞典'));
 const available=new Set(events.flatMap(e=>(e.options||[]).map(op=>op.style).filter(Boolean)));
 body.append(el('p','基本22種。今の試作で獲得できる生き方には「試遊対象」と表示します。'));
 for(const [id,term] of Object.entries(dictionary)){
  if(!term.description) continue;
  const item=el('section','','entry');
  item.append(el('h3',term[nameMode]+'（'+term[nameMode==='original'?'neutral':'original']+'）'));
  if(available.has(id)) item.append(el('small','試遊対象'));
  item.append(el('p',term.description));body.append(item);
 }
};
renderNames();
$('diner').onclick=()=>reset(origins.find(o=>o.id===$('trial-origin').value));$('random').onclick=()=>reset();render();
