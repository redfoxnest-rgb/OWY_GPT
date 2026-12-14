// 試遊用の調整値。判定は日常を送る居住地区で、指定年齢につき一度だけ行う。
const healthAges = [4, 11, 17, 25, 33, 45, 55, 66, 75, 82];
const districtHealth = {
 red: {
  area:'[[red]]', sudden:0.07, setback:0.42, damage:23, recovery:5,
  loss:'高架下で食事の支度が始まった頃、通りで争いが起きた。そこを通りかかったあなたのもとに、救護の車は間に合わなかった。',
  hurt:'通りで騒ぎが続き、近くの診療所まで閉まった。手当てを待つあいだ、体調を崩した。',
  rest:'共同炊事場の仲間が温かいものを運んでくれた。ようやく、ゆっくり眠れた。'
 },
 yellow: {
  area:'[[yellow]]', sudden:0.018, setback:0.29, damage:17, recovery:7,
  loss:'商店街で搬送車の事故があった。居合わせた店の人がすぐ助けを呼んだが、あなたは帰らなかった。',
  hurt:'店が連日立て込んで、休みも診療の順番も後回しになった。',rest:'商店街の顔なじみが用事を代わってくれた。休んで調子が戻った。'
 },
 green: {
  area:'[[green]]', sudden:0.006, setback:0.18, damage:13, recovery:9,
  loss:'集合住宅で火災が起きた。救助隊が到着したときには、あなたのいた階には煙が回っていた。',
  hurt:'集合住宅で風邪が流行った。診療を受けて、しばらく家で休んだ。',rest:'住区の診療所で早めに手当てを受け、日課を取り戻した。'
 },
 white: {
  area:'[[white]]', sudden:0.002, setback:0.09, damage:9, recovery:12,
  loss:'[[tower]]の歩廊であなたは突然倒れた。診療階のスタッフがすぐに駆けつけたが、助けることはできなかった。',
  hurt:'診療階で不調が見つかった。すぐに手当てを受け、宿舎で療養した。',rest:'診療階で経過を見てもらう日。予約どおりに診察を終え、磨かれた歩廊を帰った。'
 }
};
const initialHealth = 80;
function boundHealth(value) { return Math.max(0, Math.min(100, value)); }

// 国外出身の子は来街後の港で暮らす。試作では[[yellow]]と同じ数値を使う。
const portHealth = {
 ...districtHealth.yellow, area:'港の生活圏',
 loss:'荷を降ろす桟橋で事故が起きた。船着き場からすぐ救助が呼ばれたが、あなたは戻らなかった。',
 hurt:'港の診療所に船員たちが詰めかけた。空きが出るまで、体調はすぐれなかった。',
 rest:'入港した船の診療員に診てもらえた。久しぶりによく眠れた。'
};

function advanceHealth(life, area, fromAge, toAge, random = Math.random) {
 const district = area === 'abroad' ? portHealth : districtHealth[area];
 life.healthNotice = '';
 for (const age of healthAges) {
  if (age <= fromAge || age > toAge) continue;
  const roll = random();
  const before = life.health;
  const sudden = !life.protected && roll < district.sudden;
  const setback = roll < district.sudden + district.setback;
  const aging = age >= 66 ? 6 : 0;
  const next = setback ? before - district.damage - aging : before + district.recovery - aging;
  life.health = sudden ? 0 : boundHealth(next);
  if (life.protected) life.health=Math.max(1,life.health);
  if (life.health === 0) {
   const lastChoice = life.log.findLast(entry => !entry.healthRecord && entry.age > 0);
   const keepsake = lastChoice
    ? '残された年表には「' + (lastChoice.note || lastChoice.choice) + '」という一行がある。'
    : '{contact}は今も、あなたが生まれた日のことを覚えている。';
   const cause = sudden ? district.loss : '何度か崩した体調が、今度は戻らなかった。{contact}は、あなたの好きだったものを枕元に持ってきた。';
   life.earlyEnd = {age,phase:'終章',title:'街に残ったあなたの記録',body:cause+' '+keepsake,end:true};
   return;
  }
  if (life.health === before) continue;
  const label = '健康 '+ before +' → '+life.health;
  const note = setback ? district.hurt : district.rest;
  life.log.push({age, title:district.area+'での暮らし', choice:label, note, healthRecord:true});
  life.healthNotice = age+'歳 ｜ '+label+'　'+note;
 }
}
