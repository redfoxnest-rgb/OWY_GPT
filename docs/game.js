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
 return {termsVersion:1,origin:origin.id,event:'birth',health:initialHealth,stats:Object.fromEntries(stats.map(k=>[k,2])),styles:[],flags:[],job:'',log:[]};
}
function load(){
 try{const s=JSON.parse(localStorage.getItem(saveKey));if(s && origins.some(o=>o.id===s.origin)&&events.some(e=>e.id===s.event)&&Array.isArray(s.log)&&Array.isArray(s.styles)&&Array.isArray(s.flags)&&s.stats){
  if(!Number.isFinite(s.health)) s.health=s.event==='end'?0:initialHealth;
  return migrateTerminology(s);
 }}catch{}
 return fresh(drawOrigin());
}
let state=load();
function profile(){return origins.find(o=>o.id===state.origin)}
function scene(){return state.earlyEnd || ordered.find(e=>e.id===state.event)}
function eligible(e){
 const w=e.when||{};
 return (!w.origin||state.origin===w.origin)&&(!w.flag||state.flags.includes(w.flag))&&(!w.job||state.job===w.job)&&(!w.style||state.styles.includes(w.style));
}
function offers(){return jobs.filter(j=>(!j.style||state.styles.includes(j.style))&&(!j.stat||state.stats[j.stat]>=j.min))}
function choices(e){return e.jobs?offers().map(j=>({label:j.name,detail:j.detail,job:j.id})):e.options||[]}
function fill(str){
 const o=profile(), flags=state.flags;
 let legacy=flags.includes('press')?'局の電話番は今も交代制だ。机の端には、あなたが作った最初の当番表が貼ってある。':flags.includes('letter')?'遺された葉書の束の最後には、「帰る場所をくれてありがとう」とある。':flags.includes('stage')?'あの晩おじぎを返した子が、今夜は舞台で新しい幕を引く。':'あの声を分けてもらった常連の家から、夕飯どきには祭の音がこぼれる。';
 if(flags.includes('lamp') && !flags.includes('act')) legacy='あなたから工具を受け取った子は、いつも帰り道の明かりを最後に消す。';
 if(flags.includes('supper')) legacy+=' 夜勤明け、誰かのポケットで「ごはん、食べた？」とあなたの声がする。';
 if(flags.includes('greeting')) legacy+=' あなたに教わった握手を、その若者は自分の子にも教えた。';
 const vars={...o,origin:o.name,job:state.job && termRef(state.job),jobLater:jobs.find(j=>j.id===state.job)?.later,legacy};
 return str.replace(/\{(\w+)\}/g,(_,k)=>vars[k]??'');
}
function el(tag,txt='',cls=''){
 const node=document.createElement(tag);node.textContent=showTerms(txt);if(cls)node.className=cls;return node;
}
function choose(option){
 const e=scene();
 if(e.end) return;
 state.log.push({age:e.age,title:fill(e.title),choice:option.label,note:option.note||''});
 if(option.style)state.styles.push(option.style);
 if(option.gain)state.stats[option.gain]++;
 if(option.flag)state.flags.push(option.flag);
 if(option.job)state.job=option.job;
 const next=ordered.slice(ordered.indexOf(e)+1).find(eligible);
 advanceHealth(state,profile().area,e.age,next.age);
 state.event=next.id;
 if(next.end && !state.earlyEnd) state.health=0;
 render();$('story').focus({preventScroll:true});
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
 const box=el('div','','choices');
 function button(label,detail,action){const b=el('button'),txt=el('span',label);if(detail)txt.append(el('small',detail));const a=el('span','→','arrow');a.ariaHidden='true';b.append(txt,a);b.onclick=action;box.append(b)}
 for(const op of choices(e))button(op.label,op.detail,()=>choose(op));
 if(e.end){button('生涯の年表を読む','',showLog);button('同じ出自でもう一度','',()=>reset(o))}
 s.append(box);
 const f=$('file');f.replaceChildren(row('年齢',e.age+' 歳'),row('健康',state.health+' / 100'+(e.end?'（生涯終了）':'')),row('出身',o.area==='abroad'?'[[country]]':areas.find(a=>a[0]===o.area)[2]+'エリア'),row('職業',state.job?termRef(state.job):'未就業'),row('顔なじみ',o.contact));
 const slots=el('div','','slots');for(let i=0;i<3;i++)slots.append(el('span',state.styles[i]?termRef(state.styles[i]):'未定',state.styles[i]?'slot':'slot empty'));
 f.append(el('div','[[style]]','sectionname'),slots,el('div','能力値','sectionname'));
 const g=el('div','','statgrid');for(const k of stats){const d=el('div');d.append(el('span',termRef(k)),el('b',String(state.stats[k]).padStart(2,'0'),'meter'));g.append(d)}f.append(g);
 try{localStorage.setItem(saveKey,JSON.stringify(state))}catch{}
}
function popup(title){$('dialogtitle').textContent=title;$('dialogbody').replaceChildren();if(!$('dialog').open)$('dialog').showModal();return $('dialogbody')}
function showLog(){
 const body=popup('人生の年表');
 for(const entry of [...state.log,{age:scene().age,title:fill(scene().title),choice:scene().end?'生涯の終わり':'現在',note:scene().end?fill(scene().body):''}]){
 const item=el('div','','entry');item.append(el('small',entry.age+' 歳 ｜ '+entry.choice),el('h3',entry.title));if(entry.note)item.append(el('p',entry.note));body.append(item)}
}
function reset(origin){
 const begin=()=>{if($('dialog').open)$('dialog').close();state=fresh(origin||drawOrigin());render();window.scrollTo(0,0)};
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
