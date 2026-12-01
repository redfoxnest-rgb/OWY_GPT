// 12歳の選択と37歳の再訪。後半の場面は選んだ方だけを収録順に挿入する。
const neighborhoods = [
 {
  origin:'diner', title:'勘定は誰につける', body:'[[yellow]]の食堂に、芝居を[[network]]でしか観たことのない客が来た。「あの役者に一杯」。[[actorName]]は折悪く留守だ。画面の向こうの客が置いていった一杯を、どう預かろう。',
  paths:[
   {flag:'bowl',choice:'一杯ぶんの食券を壁に貼る',title:'剝がす人のいる壁',body:'食堂の壁には、誰でも剝がして使える食券がまだある。今日はよそゆきの上着を着た[[actorName]]が一枚剝がした。「オーディションの日に限って財布が軽いんだ」。',reply:'黙って麺を多めにする'},
   {flag:'toast',choice:'客の乾杯を録って[[actorName]]に届ける',title:'音だけの常連席',body:'あの日の客はとうに街を離れた。食堂の端末を鳴らすときだけ、今も同じ卓に座る。今夜は[[actorName]]のほうから一杯おごった。画面の向こうで氷が鳴った。',reply:'グラスを端末に寄せる'}
  ]
 },
 {
  origin:'pot',title:'配送先が見つかりません',body:'[[red]]の高架下。[[cookName]]が鍋の豆を数えている。業務用の配送サービスで住所を引くと、ここは空き地だ。隣の屋台にも豆はない。二人で空鍋を抱えて出かけた。',
  paths:[
   {flag:'pan',choice:'隣の店と材料を持ち寄る',title:'片方ずつの鍋蓋',body:'あの日から鍋蓋は一枚ずつ別の店にある。[[cookName]]が寝込んだ朝も、隣の店が鍋を出す。あなたが蓋を持っていくと、ちょうど煮立ったところだった。',reply:'最初の一皿を[[cookName]]に運ぶ'},
   {flag:'pickup',choice:'配送車が止まる所まで台車を押す',title:'終点からもう一駅',body:'配送会社の経路は相変わらず高架の手前まで。それでも荷台には、炊事場の鍋にぴったりの量の豆が載っている。引退する運転手が次の担当にそう教えたという。',reply:'新しい運転手に粥をよそう'}
  ]
 },
 {
  origin:'garden',title:'屋上の利用者欄',body:'[[green]]の集合住宅で、屋上に上がれるのは住人と届け出た客だけだ。収穫祭に外の友達を呼びたい。[[gardenerName]]は管理室に渡す来客票と、苗を運ぶ空き箱を並べた。',
  paths:[
   {flag:'guest',choice:'自分が迎えに行くと来客票に書く',title:'入口で待つ人',body:'菜園の招待客を迎えに階下へ降りたら、昔あなたが連れてきた子が先にいた。「今日は私が迎える番」。不慣れな客にも分かるよう、自分の帽子を高く振った。',reply:'帽子が見える位置で待つ'},
   {flag:'seed',choice:'苗を持って友達に会いに行く',title:'窓辺の二代目',body:'屋上菜園の作物が病気で全滅した。[[gardenerName]]と土を片づけていると、外から苗が届く。あなたが運び出した株が、友達の窓辺では代を重ねていた。',reply:'元の畝に苗を戻す'}
  ]
 },
 {
  origin:'gate',title:'門のこちらで祝う',body:'[[white]]の[[tower]]にある雇い主の住居には、料理人の家族でも来客を勝手に通せない。あなたの誕生日に来た友達は、通用門の向こうで冷めていくパイを抱えている。[[driverName]]が車の鍵を置いた。',
  paths:[
   {flag:'curb',choice:'上着を持って門の外で食べる',title:'夜勤の休憩所',body:'門の外でパイを食べた縁石に、[[driverName]]が今日も座っている。今は配車待ちの運転手が弁当を広げる場所だ。初めて来た一人が、腰を下ろしていいかと尋ねた。',reply:'一人分、横に詰める'},
   {flag:'ride',choice:'[[driverName]]と友達を送り、家で一緒に食べる',title:'助手席の地図',body:'[[driverName]]最後の勤務日。いつもの車寄せではなく、あのパイを切り分けた家で降りたいという。今日はあなたが先に席を立ち、運転手のためにドアを開けた。',reply:'友達に三人分のお茶を頼む'}
  ]
 },
 {
  origin:'sea',title:'海を渡る注文',body:'[[sailorName]]の船が[[country]]から戻った。故郷の味を知らない子に渡すつもりの香辛料は、船会社の都合で荷下ろしが来月になる。桟橋にいるうちに、何か一つ持って帰りたい。',
  paths:[
   {flag:'recipe',choice:'[[handset]]に作り方を吹き込んでもらう',title:'同じ匂いのする港',body:'故郷でしか買えなかった香辛料を売る店が[[shortCity]]にできた。[[sailorName]]の古いレシピを再生すると、途中で船の汽笛まで鳴る。店の主人が「あの船！」と笑った。',reply:'主人にもレシピを渡す'},
   {flag:'table',choice:'[[sailorName]]を連れ、街の食材で一緒に作る',title:'船員の裏メニュー',body:'船着き場の店で、昔[[sailorName]]と考えた代用品のスープが今も出る。新入りの船員が「故郷の味と違う」とこぼした。[[sailorName]]が笑う。「うん。こっちに帰ってきた味だ」',reply:'新入りの椀にも注ぐ'}
  ]
 }
];

for (const n of neighborhoods) {
 events.push({id:n.origin+'_errand',age:12,phase:'街の用事',when:{origin:n.origin},title:n.title,body:n.body,
  options:n.paths.map(p=>({label:p.choice,flag:p.flag}))});
 for (const p of n.paths) {
  events.push({id:p.flag+'_return',age:37,phase:'街の顔',when:{flag:p.flag},title:p.title,body:p.body,options:[{label:p.reply}]});
 }
}

// 仕事ごとに異なる一件を引き受け、その選択で後年の働き方が変わる。
const trades = [
 {job:'engineerJob',id:'relay',title:'七秒遅れの生中継',body:'スポンサー向けの映像だけ七秒遅い。街頭の観客が転んだ子を助け起こすところが、広告の差し込みで毎回切れる。送り先を二つに分ける予算はない。',
  paths:[
   {flag:'rawfeed',choice:'街頭の受像機に生の映像を返す',title:'遅れのない返事',body:'古い回線に子どもたちの劇が流れる。観客が「うしろ！」と叫ぶと役者はその場で振り返る。その一呼吸を残してほしいという仕事が、今ではあなたのところに来る。',reply:'客席の音を舞台に返す'},
   {flag:'caption',choice:'局に残って切れた場面の字幕を打つ',title:'音を切っても届く声',body:'今は聞き取りづらい放送の字幕を任されている。新入りが拍手を全部「拍手」と打った。あなたは一か所だけ「まばらだった手が、だんだん揃う」と直した。',reply:'実際の音を二人で聴き直す'}
  ]},
 {job:'reporterJob',id:'desk',title:'配信に映り込んだ背中',body:'事故の現場で義手の修理屋がけが人を手当てした。配信デスクは救助の映像が欲しい。修理屋は「顔を映すなら店は畳む。名前を出せない客も来る」と言う。',
  paths:[
   {flag:'offrecord',choice:'カメラをしまい、手当ての手順を聞く',title:'カメラを下ろす記者',body:'修理屋の裏口で紹介された若者が、取材に一つだけ条件を出した。「撮る前に、私にも画面を見せて」。あなたは二つある椅子を同じ側に並べた。',reply:'本人と並んで素材を見る'},
   {flag:'hands',choice:'本人と一緒に手元だけの映像を選ぶ',title:'指先だけのニュース',body:'修理屋の手を撮った短報を覚えている視聴者がいた。今度は自分の義手が合わないことを取材してほしいという。撮影台に、本人がいちばん好きな布を敷いた。',reply:'本人に最初のカットを選んでもらう'}
  ]},
 {job:'actorJob',id:'double',title:'代役は[[network]]にいる',body:'主役の義足が本番直前に故障した。舞台袖の[[terminal]]からなら声だけで出演できる。舞台監督は休演も考えている。客席には、ずっとこの日を待っていた子がいる。',
  paths:[
   {flag:'duet',choice:'本人に台詞を任せ、自分が体を演じる',title:'二人で一役の稽古',body:'声と体を二人で演じた夜の噂を聞き、[[network]]から稽古に参加したいという子が来た。第一声は妙に間が空いた。相棒が半歩待つと、ぴたりと合った。',reply:'半歩待つ印を台本につける'},
   {flag:'understudy',choice:'本人に客席で見てもらい、代役に立つ',title:'下手の一席',body:'若い代役の初日だ。稽古を見てきたあなたの席は舞台下手に一つ。緊張していた子が一度だけこちらを見た。かつて主役がしてくれたように、小さくうなずく。',reply:'幕が降りるまで席にいる'}
  ]},
 {job:'courierJob',id:'runner',title:'受取人のいない義眼',body:'修理上がりの義眼が一つ。配達先の住人は引っ越し済みで、業者の端末には「持ち戻り」と出た。向かいの床屋は届け先を知っているが、人前で住所を言いたくないらしい。',
  paths:[
   {flag:'barber',choice:'床屋から本人に受取場所を伝えてもらう',title:'床屋の二番椅子',body:'あの店の二番椅子は今も荷物を開ける場所だ。見え具合を確かめる客のため、床屋は鏡の隅にやたら細かい字の料金表を貼った。今日は一番下まで読めた。',reply:'受領のしるしに丸をもらう'},
   {flag:'counter',choice:'営業所に戻り、窓口受取を手配する',title:'窓口の低いベル',body:'営業所に窓口受取が根づいた。[[chassis]]の調整中で指が使いにくい客が、肘で呼べるようにベルの位置を変える。最初に鳴らしたのは、あの義眼の持ち主だった。',reply:'よく見える所に受取票を置く'}
  ]}
];
for (const t of trades) {
 events.push({id:t.id,age:26,phase:'仕事場',when:{job:t.job},title:t.title,body:t.body,
  options:t.paths.map(p=>({label:p.choice,flag:p.flag}))});
 for(const p of t.paths) {
  events.push({id:p.flag+'_shift',age:52,phase:'仕事場',when:{flag:p.flag},title:p.title,body:p.body,options:[{label:p.reply}]});
 }
}

events.push(
 {id:'red_way',age:6,phase:'帰り道',when:{origin:'pot'},title:'一人ぶん足りない夕飯',body:'いつもの買い出しの人が戻らない。通りの店先が荒らされ、薬屋まで閉まっている。[[cookName]]が背伸びしても、子どもの目の高さからは割れた瓶しか見えない。戻ってきた人は手ぶらだった。代金を巻き上げられた、と笑う口が切れていた。',options:[{label:'その人の分の椀を先に置く',note:'何も持ち帰れなかった人にも、熱い一杯を残した。'}]},
 {id:'white_way',age:6,phase:'帰り道',when:{origin:'gate'},title:'白い舗道の朝の五分',body:'官庁街へ続く歩廊に、鉢植えの土がひと握り落ちた。制服の人がほうきで集め、別の人が布で磨く。次の通勤客は白い床に映る自分の靴しか見なかった。あなたは二人の手袋だけが汚れたことに気づいた。',options:[{label:'手袋の二人に朝の挨拶をする',note:'官庁街の朝を整える人の名を覚えた。'}]},
 {id:'lamplight',age:68,phase:'晩年',when:{flag:'lamp'},title:'あの日の最後の一灯',body:'{place}の送別会が終わっても、あなたは帰り道の照明を消さずに待つ。工具を持った若い人が笑った。「あの夜祭で迷子だったんだ。最後までここが明るかったから帰れた」。二人で最後の一灯を片づける。',options:[{label:'工具を若い人の手に渡す'}]},
 {id:'first_screen',age:5,phase:'幼年期',title:'見えているのは誰の街',body:'{contact}の[[handset]]を両手で持つ。画面越しの通りには、空席ありの文字や[[chassis]]の広告が浮かぶ。顔を上げると、同じ場所に座っている人が、靴ずれを手当てしていた。「今いるとこ、分かった？」',options:[
  {label:'靴ずれの人がいる角を覚える',note:'人に道を教えるとき、まず座れる場所を探すようになった。'},
  {label:'看板を指でなぞって地図を読む',note:'画面の街と目の前の街を初めて見比べた。'}]},
 {id:'guard',age:31,phase:'[[style]]',when:{style:'guardian'},title:'背中を預ける十分間',body:'[[police]]の制服が入口を横切ると、待合室の客が一人立ち上がった。[[identity]]のない連れを心配している。追われているわけでもない。診察が済むまで隣に腰を下ろした。',options:[{label:'番号が呼ばれたら二人で立つ',note:'守ってほしかったのは、待つ間の十分間だった。'}]},
 {id:'inquiry',age:31,phase:'[[style]]',when:{style:'sleuth'},title:'届かない予約通知',body:'診療所の予約を三度もすっぽかしたことになっている客がいる。事情を聞けば、通知が届くのは前の勤め先から借りた[[handset]]だ。端末を返した日に、仕事も連絡先も一緒に失ったという。',options:[{label:'受付で新しい連絡先を一緒に伝える',note:'調べ終わると相手は笑った。「予約、一つ空いてるってさ」'}]},
 {id:'receipt',age:42,phase:'街の依頼',title:'端数の行き先',body:'{place}で見せられた清掃の明細。[[company]]の関連会社から来た仕事だが、間にいくつも業者が入る。夜勤の割増が一人につき缶コーヒー一本ぶんほど足りない。班の代表が、仕事のあとで話を聞いてくれないかと言う。',options:[
  {label:'班の人たちと明細を突き合わせる',flag:'audit',note:'一人ずつ、自分の分だけを持ってきてもらった。'},
  {label:'今夜の夜勤に弁当を差し入れる',flag:'meal',note:'仕事場から帰る道に、温かいものが食べられる場所を作った。'}]},
 {id:'ledger',age:43,phase:'街の依頼',when:{flag:'audit'},title:'空白の十五分',body:'[[network]]で送られた勤怠を机に並べる。どの人も、交代前に道具を数える十五分だけ仕事をしていないことになっていた。明細を公にすると次の契約を失う、という人もいる。',options:[
  {label:'班の了解を取り、時間の合計だけで交渉する',flag:'minutes',note:'全員ぶんの引き継ぎ時間が翌月から有給になった。'},
  {label:'一人ずつ自分の記録を持ち帰ってもらう',flag:'copies',note:'訴えるかどうかを決める権利ごと、一人ずつに記録を返した。'}]},
 {id:'canteen',age:43,phase:'夜勤明け',when:{flag:'meal'},title:'午前四時の定食',body:'夜勤明けに集まった人たちが弁当代を少しずつ置いていく。ひと月で鍋を買い足せた。明細の問題はまだ片づいていない。けれど今夜は、困っている誰かが黙って食べられる席がある。',options:[{label:'最後の一席に自分も座る'}]},
 {id:'paid',age:60,phase:'再訪',when:{flag:'minutes'},title:'終業前の十五分',body:'新しい清掃班長が、まだ手を動かしている新人の退勤入力を止めた。「道具を数えるとこまでが仕事」。理由を説明するまでもなく、そう教わって育った人だった。',options:[{label:'十五分待ってから一緒に帰る'}]},
 {id:'stubs',age:60,phase:'再訪',when:{flag:'copies'},title:'明細を読む食卓',body:'古参の一人が、初任給をもらったばかりの娘を連れてきた。小さな[[handset]]が二つ並ぶ。「あのとき覚えた見方、この子にも」。今日は娘のほうが先に夜勤欄を見つけた。',options:[{label:'自分の初任給の話もする'}]},
 {id:'steam',age:60,phase:'再訪',when:{flag:'meal'},title:'明け方の当番表',body:'夜勤明けの鍋は、今は三人が交代で見ている。今日はあなたの休みだ。初めて客として座ると、曇った窓に指で「おかわり」と書いている人がいた。',options:[{label:'湯気の向こうで手を挙げる'}]},
 {id:'last_message',age:77,phase:'晩年',title:'留守番の声',body:'古い[[handset]]を手放す日がきた。引っ越すたび持ち歩いたこの端末には、{contact}の笑い声まで残っている。機械を次に使う若者が、あなたの声も残してほしいという。',options:[
  {label:'「ごはん、食べた？」と吹き込む',flag:'supper',note:'次の持ち主のために短い声を残した。'},
  {label:'二人だけの挨拶を直接教える',flag:'greeting',note:'端末を空にして渡し、握手の仕方をひとつ教えた。'}]}
);

const landscapes = {
 city:{image:'assets/evening.png',caption:'都市風景記録',description:'濡れた路地に看板の灯りが反射する[[shortCity]]の街景'},
 red:{image:'assets/red.png',caption:'出身地の記録・[[red]]',description:'暗い高架の下、壊れた街灯と閉まった鎧戸の間で炊事場の窓だけが灯っている'},
 white:{image:'assets/white.png',caption:'出身地の記録・[[white]]',description:'内陸の官庁街。白い庁舎と段状の[[tower]]を結ぶ、清掃の行き届いた広場'}
};

events.push(
 {id:'green_out',age:18,phase:'エリア境界',when:{origin:'garden'},title:'行きは一緒に通れた',body:'[[gardenerName]]の苗を届けに、[[green]]から[[red]]へ出る。検問の係員は台車をちらりと見て、そのまま先へ促した。帰りは空箱ひとつ。さっきの道を戻ると、向こう側だけ列がほとんど動いていない。',options:[{label:'[[green]]へ入る列の後ろにつく'}]},
 {id:'green_back',age:18,phase:'エリア境界',when:{origin:'garden'},title:'帰りの空箱',body:'[[red]]から[[green]]へ入る列では、一人ずつ[[shortIdentity]]を確かめ、荷の中まで見ている。自分の照合は済んだ。だが、台車をここまで押してくれた苗屋は、届け先が応答するまで待つよう言われた。',options:[
  {label:'苗屋と一緒に、[[gardenerName]]からの返事を待つ',flag:'waitgate',note:'二人で冷たいお茶を分けた。[[gardenerName]]が応答して、ようやく台車ごと中へ入れた。'},
  {label:'[[red]]側で空箱を引き取り、一人で戻る',flag:'handcart',note:'苗屋は引き返し、確認の済んだ自分が空箱を運び込んだ。'}]},
 {id:'red_in',age:18,phase:'エリア境界',when:{origin:'pot'},title:'鍋ひとつ隔てた境界',body:'炊事場の寸胴を[[green]]の知人に貸す日。こちらから入る検問では、[[shortIdentity]]と訪問先の照合が続く。反対の列では、[[green]]から[[red]]へ出る人が次々と通る。向こうで知人があなたに気づいた。',options:[
  {label:'訪問先の確認を待ち、自分で届ける',flag:'waitgate',note:'知人からの返事で確認が取れた。夕飯には遅れたが、鍋を火に掛けるまで一緒にいた。'},
  {label:'知人に[[red]]側へ出てきてもらう',flag:'handcart',note:'知人はすぐに出てこられた。鍋を渡して別れたあと、その背中は[[green]]へ戻る列の最後尾に並んだ。'}]},
 {id:'gate_bench',age:63,phase:'境界の暮らし',when:{flag:'waitgate'},title:'まだ冷たい二本目',body:'[[green]]へ入る列の脇に、昔はなかった腰掛けがある。先に確認が済んでも連れを待つ人の席だ。あなたは二本買った茶を足元に置く。今日は若い同行者が、あなたの確認が終わるまで付き合ってくれた。',options:[{label:'二本目の茶を手渡す'}]},
 {id:'gate_handoff',age:63,phase:'境界の暮らし',when:{flag:'handcart'},title:'待ち合わせは[[red]]側で',body:'地区をまたぐ荷の受け渡しを頼まれるたび、あなたは待ち合わせを[[red]]側にしてきた。今日の若い[[courierJob]]は帰りの入域確認にかかる時間まで計算して来た。「前にあんたに待たせたからね」',options:[{label:'急がずに済む時間に礼を言う'}]}
);
