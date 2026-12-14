// 判定と切り札の効果はこの試作用。技能は取得記録と、現在使えるかどうかを分ける。
const gifts = {
 maker:     {skill:'音響調整', miracle:'完全復元', stat:'reason'},
 performer: {skill:'即興演技', miracle:'大喝采', stat:'emotion'},
 reporter:  {skill:'現場取材', miracle:'一斉報道', stat:'world'},
 guardian:  {skill:'付き添い', miracle:'無事の帰還', stat:'vitality'},
 sleuth:    {skill:'痕跡調査', miracle:'真相究明', stat:'reason'}
};
const skills = {listen:'聞き取り', repair:'機器修理', rapport:'接客'};
const implants = {eye:'暗視眼',ear:'集音耳'};
const maxMiracles = 3;

function prepareLife(life) {
 life.learned ??= [...new Set(life.styles)];
 life.skills ??= [];
 life.used ??= 0;
 life.draws ??= {};
 for (const age of new Set(encounters.map(v=>v.age))) {
  const pool=encounters.filter(v=>v.age===age);
  life.draws[age] ??= pool[Math.floor(Math.random()*pool.length)].id;
 }
 return life;
}

function meet(when,life) {
 if(!when) return true;
 return (!when.origin || life.origin===when.origin)
  && (!when.flag || life.flags.includes(when.flag))
  && (!when.any || when.any.some(f=>life.flags.includes(f)))
  && (!when.job || life.job===when.job)
  && (!when.style || life.styles.includes(when.style))
  && (!when.skill || life.skills.includes(when.skill))
  && (!when.gear || life.gear===when.gear);
}

// それぞれの事件で、同じスタイルでも異なる行動を選べる。
const incidents = [
 {
  id:'lift', age:29, title:'最上階に灯りがひとつ',
  lead:'{contact}から珍しく仕事中に連絡が入った。停電した雑居ビルで、取り壊し前のはずの最上階に灯りが見える。管理会社は空室の一点張りだ。「あそこ、まだ夜学の子たちがいるよ」',
  accept:'迎えに行く', decline:'一階で帰りを待てる場所を作る',
  scene:'非常階段に声が反響する。踊り場で足を止めると、ばらばらだった足音が一斉に止まった。上にも下にも同じ扉。声のする教室を見つけたい。',
  actions:{maker:'反響から教室を割り出す',performer:'おなじみの校内放送を真似る',reporter:'夜学の配信映像から階を特定する',guardian:'一人ずつ手をつないで降ろす',sleuth:'壁に残った出席番号を追う'},
  equipment:{eye:'黒板の白い文字を探す',ear:'子どもたちの点呼を拾う'},
  simple:'踊り場から名前を呼び続ける',special:'guardian',wonder:'最後の一人まで、全員を無事に階下へ連れ帰る',
  success:'階段の下で数え直すと、人数が一人多い。教室の隅にいた見学の子が、あなたの袖をつかんでいた。「来週も、ここに来ていい？」',
  fail:'階段を上り直すうち、別の棟から迎えが来た。全員降りられたが、行き違いで長い夜になった。あなたは朝まで名簿を作り直した。',
  leave:'息が続かず階下へ戻った。あなたの話を聞いた教員が別棟から迎えに向かった。夜明けに、全員の名前に丸がついた。',
  quiet:'一階の店から椅子を借りて並べた。一人、また一人と降りてきた子が、上着を枕に眠り込む。最後の椅子は先生に譲った。'
 },
 {
  id:'ferry',age:46,title:'余白の三秒間',when:{flag:'act'},
  scene:'夜祭の閉幕を告げる生放送の音と、[[actorName]]の「最後の注文！」。その返事に「[[actorName]]、船に二つ、一つは卵抜き」。食堂の常連だった[[clerkName]]の声だ。当時、北と南の桟橋には同名の渡船が一隻ずつあった。今週末、両方の船の元乗組員がそれぞれ集まる。どちらの船の集まりを訪ねよう。',
  actions:{maker:'雑踏から汽笛だけを取り出す',performer:'役者と声の掛け合いを再現する',reporter:'当時の店主に録音を聴いてもらう',guardian:'船員の家族に同行してもらう',sleuth:'当日の欠航記録を探す'},
  equipment:{eye:'退色した時刻表の書き込みを読む',ear:'録音の奥の船名を聞き取る'},
  simple:'両方の桟橋を訪ね歩く',special:'reporter',wonder:'街じゅうに呼びかけ、元船長から返事をもらう',
  success:'南桟橋の同窓会で、元船長が伝票の船の絵を見てうなずいた。「卵抜きの二つ目は私の分だよ」。電話を取り次いでもらうと、本人が近くの修理場で会おうと答えた。',
  fail:'一方の会場では誰も伝票に心当たりがない。もう片方の客もすでに帰った。声だけで生死は決められない。二人で伝票を元の額に戻した。',
  leave:'相手が名を変えて暮らしている可能性に思い至った。これ以上は追わないと伝えると、[[actorName]]は黙って切符を二枚払い戻した。'
 },
 {
  id:'clinicRun', age:56, title:'夜明けまでの診療券',
  when:{any:['minutes','copies']},
  lead:'夜勤の明細を一緒に調べた班員が訪ねてきた。委託会社が入れ替わる午前零時、十二人ぶんの診療予約が消えた。「一番早い人は朝の六時に手術なんだ」',
  accept:'旧委託先の記録を探す',decline:'家族の待つ休憩室に残る',
  scene:'旧事務所の引っ越しが始まっている。端末も紙の箱も、夜明けにはこの街を出ていく。診療所が求めているのは、昨日まで班にいたことの証明だ。',
  actions:{maker:'受付機の古い伝票を復元する',performer:'人の往来の中で十二人を点呼する',reporter:'元班長の証言を収録する',guardian:'窓口まで班員を一緒に連れていく',sleuth:'同じ筆跡の勤務票を集める'},
  equipment:{eye:'薄れた複写伝票の印影を読む',ear:'引っ越しの騒音から内線の呼び出しを拾う'},
  simple:'全員の控えを一枚ずつ集める',special:'maker',wonder:'故障した受付機を蘇らせ、十二人ぶんの受付票を刷り直す',
  success:'朝六時、端末の予約欄に十二人の名前が戻った。一番乗りの患者が寝台からあなたに手を振る。',
  fail:'受付に間に合わず、手術は翌週に延びた。今度こそ誰も抜けないよう、班員たちと順番に付き添う約束をした。',
  leave:'あなた一人に十二人分の責任は重かった。会社との話し合いを班長に戻し、家族に遅れを伝えた。',
  quiet:'家族が来るたび、誰を待っているか尋ねて隣の席を空けた。朝までに、遠い町から来た十二組が互いの名を覚えた。'
 },
 {
  id:'kitchen',age:56,title:'炊き出しの消えた晩',when:{flag:'meal'},
  lead:'明け方の鍋に食材が届かない。伝票上は全箱が受け取り済み。今夜は仕事帰りの三十人がここで食べる。「あの頃からのあんたに、頼めないかな」',
  accept:'配送センターへ向かう',decline:'厨房に残って今あるものを数える',
  scene:'集積所で箱を開けると、街じゅうの店の荷札が混じっていた。荷物を引き取れるのは交代の車が出るまで。温かいものから探そう。',
  actions:{maker:'荷札の読み取り機を直す',performer:'厨房の音頭をとって人手を集める',reporter:'ほかの店に一斉に取材する',guardian:'配送員と二人で冷蔵庫を見回る',sleuth:'誤配の始まった便を絞る'},
  equipment:{eye:'冷蔵庫の奥の荷札を読み取る',ear:'構内放送から便名を聞き分ける'},
  simple:'箱を一つずつ照合する',special:'performer',wonder:'即興の荷分け歌で倉庫を沸かせ、全員の手を借りる',
  success:'正しい店へ正しい箱が戻る。厨房で大きな鍋を開けると、配送員のぶんも一杯、先によそってあった。',
  fail:'箱の到着は昼過ぎになった。待ちくたびれた夜勤組が、次の班のために野菜を刻んで帰った。',
  leave:'慣れない倉庫で足を傷める前に引き返す。鍋の底を見ていた仲間の横に立ち、一緒に別の献立を考えた。',
  quiet:'水を足したスープに、客が次々と自分の弁当を分けてくれた。朝には何の味か分からなくなったが、一滴も残らなかった。'
 },
 {
  id:'lastboat',age:72,title:'名簿にない乗客',when:{any:['liftWon','ferryWon','clinicRunWon','kitchenWon']},
  lead:'{caller}から連絡が入った。廃止が決まった連絡船の最後の便に、転居先の決まらない人が残されたという。「あの時のあんたなら、話を聞いてくれると思って」',
  accept:'最終便の乗り場へ行く',decline:'陸で泊まれる部屋を探す',
  scene:'強い風の中、係員が桟橋を閉めようとしている。乗客の声が聞こえない。船を次の埠頭へ回してもらうには、船長にこちらの事情を伝える必要がある。',
  actions:{maker:'古い船内放送をつなぎ直す',performer:'乗客の注意を身振りで集める',reporter:'船長への呼びかけを中継する',guardian:'係員に付き添いを頼んで船に近づく',sleuth:'古い運航日誌から船長の連絡先を探す'},
  equipment:{eye:'暗い操舵室の人影に合図を送る',ear:'風の中で船長の返事を聞く'},
  simple:'揺れる桟橋の先まで行って呼ぶ',danger:true,special:'sleuth',wonder:'客の本当の行き先を突き止め、迎えの人を呼ぶ',
  success:'次の埠頭で全員が降りた。ひとり残っていた人が、山ほどの荷物の中から、あなたにみかんを二つくれた。',
  fail:'船は予定通りに出た。翌朝、遠い埠頭からかかってきた電話で、全員が無事だったことを知った。',
  leave:'手すりを握る指が震えた。係員に事情を伝え、桟橋を降りた。朝、迎えの車が無事に出たと聞いた。',
  quiet:'宿の人に頭を下げ、布団を一組確保した。明け方に着いた客は、靴を履いたまま布団の端で寝てしまった。'
 }
];

for (const incident of incidents) {
 const {id,age,title,when,lead,accept,decline,scene:body}=incident;
 if(lead) events.push({id:id+'Offer',age,title,when,body:lead,phase:'届いた依頼',options:[
  {label:accept,flag:id+'Taken'}, {label:decline,flag:id+'Quiet'}
 ]});
 events.push({id:id+'Trial',age,title,body,phase:'[[act]]',trial:id,when:lead?{flag:id+'Taken'}:when});
 const results=[
  ['Won','間に合ったもの',incident.success],
  ['Failed','間に合わなかったもの',incident.fail],
  ['Left','引き返した先で',incident.leave],
  ['Quiet','いつもの場所で',incident.quiet]
 ];
 for(const [suffix,heading,result] of results) {
  if(!result) continue;
  events.push({id:id+suffix,age,phase:title,title:heading,body:result,when:{flag:id+suffix},
   options:[{label:id==='ferry' && suffix==='Won'?'二人で話を聞く':'その日を年表に残す',note:result}]});
 }
 if(id==='lift'||id==='clinicRun'||id==='kitchen') {
  events.push({id:id+'Change',age,phase:'転機',title:'次に頼まれたら',
   body:'帰り道、{contact}に聞かれた。「次も、同じ役を買って出るかい？」 今のあなたは[[style]]の三つ目に{currentStyle}を持っている。',
   when:{any:[id+'Won',id+'Failed',id+'Left']},change:true});
 }
}

events.push(
 {id:'truth',age:46,phase:'[[act]]',when:{flag:'ferryWon'},title:'名前を置いてきた人',body:'「ここは空き家だった。なのに、ここと、ここと、ここ。別々の住人への立ち退き料が同じ口座に振り込まれてる」。[[clerkName]]が原簿を開く。「これを持ち出した翌日、会社は私を事故死扱いにした。祭の晩、あの船で逃げたんだ」',options:[{label:'なぜ今、会ってくれたのか聞く',note:'修理工になった[[clerkName]]が、架空の支払いを記した原簿を見せた。'}]},
 {id:'permission',age:46,phase:'[[act]]',when:{flag:'ferryWon'},title:'あの子に、声を届けてくれないか',body:'「妹まで追われるのが怖かった。船長から、あの船の絵を描いた子が来たと聞いてね。あの店なら妹も知ってる。君になら頼めると思った」。[[clerkName]]は妹宛ての声を録り、原簿を差し出した。「私の名前と居場所は伏せてほしい。その条件なら、これを公にしてもいい」',options:[
 {label:'妹に声を届け、匿名で原簿を報道局へ渡す',flag:'press',note:'本人の伝言を届け、帳簿の写しを街の局へ手渡した。'},
 {label:'妹に伝言だけ届け、原簿は本人に返す',flag:'letter',note:'声を録り直し、家族の玄関で一緒に再生した。'}]},
 {id:'ferryQuiet',age:48,phase:'食堂',when:{flag:'ordinary'},title:'いつもの一皿を二つ',
  body:'店を開けていたあの晩から、[[actorName]]は水曜の閉店を手伝ってくれる。今日はふたりで額を掛け直す。「あの夜、話を聞いてくれたのがありがたかった」。ねじを回す手は止まらない。',
  options:[{label:'まかないの卵を一つ多く焼く',note:'水曜のまかないには二人ぶんの皿が並ぶようになった。'}]}
);

function challengeOptions(incident, life) {
 const moves=[];
 function attempt(label, source, stat, base, lethal=false) {
  const chance=Math.min(95,base+5*life.stats[stat]);
  const risk=lethal?' ・ 失敗すると死亡':'';
  moves.push({label, chance, lethal, detail:source+' ＋ '+termRef(stat)+' ・ 成功率 '+chance+'%'+risk});
 }
 for (const id of new Set(life.styles)) {
  const gift=gifts[id];
  attempt(incident.actions[id],gift.skill,gift.stat,60);
 }
 const general={
  repair:['現場の機器を点検する','reason'],
  rapport:['居合わせた人の協力を頼む','emotion'],
  listen:['当事者の話を聞いて手掛かりをつなぐ','world']
 };
 for(const id of life.skills) {
  const [label,stat]=general[id];
  attempt(label,skills[id],stat,50);
 }
 if(incident.id==='ferry' && life.flags.includes('toast')) {
  attempt('乾杯を録った常連に、昔の船のことを聞く','12歳の縁','emotion',77);
 }
 if(incident.id==='ferry' && life.flags.includes('bowl')) {
  attempt('食券の裏に残った配達先を照合する','12歳の食券','reason',77);
 }
 if(life.gear) attempt(incident.equipment[life.gear],implants[life.gear],'reason',70);
 attempt(incident.simple,'自力で挑む','vitality',35,incident.danger);
 if(life.used<maxMiracles) {
  const caster=life.styles.includes(incident.special)?incident.special:life.styles[2];
  const action=caster===incident.special?incident.wonder:incident.actions[caster];
  moves.push({label:'神業「'+gifts[caster].miracle+'」',miracle:caster,
    detail:action+' ・ 必ず成功／残り'+(maxMiracles-life.used)+'回'});
 }
 moves.push({label:'ここで引き返す',retreat:true,detail:'依頼から退き、生活に戻る'});
 return moves;
}

function changeOptions(life) {
 const next=life.styles[2]==='guardian'?'sleuth':'guardian';
 const oldSkill=gifts[life.styles[2]].skill;
 const resume=life.learned.includes(next)?'再び使える':'習得する';
 return [
  {label:'今の役を続ける',detail:oldSkill+'を使い続ける'},
  {label:next==='guardian'?'人に付き添う側に回る':'原因を調べる側に回る',replace:next,
   detail:termRef(next)+'へ変更 ・ '+gifts[next].skill+'を'+resume+'。'+oldSkill+'は休止'}
 ];
}

function resolveTrial(life,trial,option,random=Math.random) {
 if(option.retreat) {
  life.flags.push(trial+'Left');
  return '撤退。';
 }
 if(option.miracle) {
  life.used++;
  life.flags.push(trial+'Won');
  return termRef(option.miracle)+'の神業で成功。生涯の残り'+(maxMiracles-life.used)+'回。'+(trial==='ferry'?'南桟橋の元船長が、卵抜きの弁当に覚えがあると名乗り出た。':'');
 }
 const roll=1+Math.floor(random()*100);
 const success=roll<=option.chance;
 const report=option.detail+' ／ 出目 '+roll+' ・ '+(success?'成功':'失敗');
 if(!success && option.lethal) {
  life.health=0;
  life.earlyEnd={end:true,age:72,phase:'終章',title:'最終便のあとに',
   body:'強い波が桟橋をさらった。あなたは岸に戻らなかった。{caller}は毎年、最終便の時刻に埠頭に来る。あなたがかつて、自分のために来てくれたように。'};
 } else life.flags.push(trial+(success?'Won':'Failed'));
 if(trial==='ferry' && success) return report+'。当時の店と船の記録がつながった。卵抜きの弁当を受け取ったのは南桟橋の船長だ。';
 return report;
}
