// 表示名はここで編集します。キーはセーブとイベントの共通IDです。
const dictionary = {
 clerkName: {original:'ミツ',neutral:'ヒナ'},
 boatName: {original:'夕凪丸',neutral:'夕映え丸'},
 author: {"original":"鈴吹太郎","neutral":"鈴吹太郎"},
 publisher: {"original":"F.E.A.R.","neutral":"F.E.A.R."},
 chassis: {"original":"義体","neutral":"人工身体"},
 shortIdentity: {"original":"ID","neutral":"身分証"},
 performer: {"original": "カブキ", "neutral": "表現者", "description": "演奏、演技、語りなど、自分の表現によって人の心を動かす。観客が一人でも、そこはその人の舞台になる。"},
 sorcerer: {"original": "バサラ", "neutral": "異能者", "description": "常識では説明できない力を振るい、物や現象そのものに働きかける。何にその力を使うかが生き方に表れる。"},
 maker: {"original": "タタラ", "neutral": "技術者", "description": "知識と手仕事で、必要なものを作ったり直したりする。壊れた拡声器に声を取り戻す子も、この生き方の入口にいる。"},
 carer: {"original": "ミストレス", "neutral": "支え手", "description": "相手の弱さを受け止め、もう一度立ち上がるのを助ける。人を支える姿勢を表し、性別や家族関係は問わない。"},
 guardian: {"original": "カブト", "neutral": "護り手", "description": "誰かの無事を引き受け、その人と危険の間に立つ。夜道を一緒に歩き、家の明かりがつくまで待つのもその一歩。"},
 leader: {"original": "カリスマ", "neutral": "導き手", "description": "言葉や信念で人々を引きつけ、集団を一つの方向へ動かす。後に続く人に何を信じさせるかが問われる。"},
 charmer: {"original": "マネキン", "neutral": "魅了者", "description": "魅力や振る舞いによって、相手の愛情や欲望を呼び起こす。誰かがその人のために動きたくなる関係を築く。"},
 rider: {"original": "カゼ", "neutral": "乗り手", "description": "車両などを自在に操り、移動の腕に生き方を託す。客や荷物を時間どおり送り届ける仕事にもその腕が出る。"},
 sleuth: {"original": "フェイト", "neutral": "探偵", "description": "小さな食い違いを見過ごさず、人に会い、事情を調べて真相に近づく。依頼人の言葉だけで結論を決めない。"},
 patron: {"original": "クロマク", "neutral": "仕掛け人", "description": "表に立つ人を後ろから動かす。貸し借りや人脈を頼りに、離れた場所にいる人の行動まで変える。"},
 executive: {"original": "エグゼク", "neutral": "経営者", "description": "組織の資産、人員、決裁権を動かす立場にいる。一つの指示が、自分の知らない現場の暮らしにも届く。"},
 duelist: {"original": "カタナ", "neutral": "剣士", "description": "近接戦の技を磨き、その腕を頼りに生きる。誰のために戦い、いつ武器を収めるかに本人の流儀が表れる。"},
 operative: {"original": "クグツ", "neutral": "組織の実働員", "description": "組織の命を受けて現場を動く。忠誠と職務を背負い、ときには自分の望みと食い違う仕事にも向き合う。"},
 shadow: {"original": "カゲ", "neutral": "隠密", "description": "姿や素性を隠して役目を果たす。潜入や密かな仕事に長け、何をしたかが人目に触れないことも多い。"},
 adept: {"original": "チャクラ", "neutral": "武術家", "description": "鍛えた肉体と精神を一つにして力を発揮する。日々繰り返す稽古そのものが、生き方の芯にある。"},
 outlaw: {"original": "レッガー", "neutral": "裏社会の住人", "description": "裏社会の掟や縄張り、人の縁の中で生きる。街の表向きの決まりとは違う仁義や貸し借りを背負う。"},
 shooter: {"original": "カブトワリ", "neutral": "射手", "description": "銃器と射撃の腕に自分の仕事を託す。狙いを定める技と、引き金を引くかどうかの判断が背中合わせにある。"},
 orbital: {"original": "ハイランダー", "neutral": "軌道の人", "description": "地上から隔たった軌道社会と深い縁を持つ。地上では手の届かない背景や、自分の出自の謎が人生を左右する。"},
 seer: {"original": "マヤカシ", "neutral": "霊能者", "description": "精神や霊的な領域に触れ、目に見えるものだけでは分からない兆しを読む。幻や啓示が判断の手掛かりになる。"},
 reporter: {"original": "トーキー", "neutral": "報道者", "description": "何が起きたかを記録し、他人に届く形で伝える。誰の声を拾い、何を公にするかも本人の選択になる。"},
 officer: {"original": "イヌ", "neutral": "法の執行者", "description": "犯罪を捜査し、法を執行する側に立つ。個人的な正義と、公の権限をどう使うかが問われる。"},
 netdiver: {"original": "ニューロ", "neutral": "電脳使い", "description": "電脳空間を自分の活動場所とし、情報やシステムを扱う。実際の街路に出なくても誰かの仕事や生活に関われる。"},
 city: {"original": "トーキョーN◎VA", "neutral": "環湾市"},
 shortCity: {"original": "N◎VA", "neutral": "環湾市"},
 mastheadCity: {"original": "TOKYO N◎VA", "neutral": "BAY CITY"},
 captionCity: {"original": "NOVA CITY", "neutral": "BAY CITY"},
 bay: {"original": "東京湾", "neutral": "東部湾"},
 country: {"original": "北米連合", "neutral": "北方連邦"},
 disaster: {"original": "災厄", "neutral": "大変動"},
 red: {"original": "レッド", "neutral": "旧市街"},
 yellow: {"original": "イエロー", "neutral": "商業街"},
 green: {"original": "グリーン", "neutral": "居住区"},
 white: {"original": "ホワイト", "neutral": "官庁区"},
 company: {"original": "千早重工", "neutral": "北辰工業"},
 police: {"original": "ブラックハウンド", "neutral": "都市警察隊"},
 tower: {"original": "アーコロジー", "neutral": "自立型複合区画"},
 handset: {"original": "ポケットロン", "neutral": "携帯端末"},
 network: {"original": "ウェブ", "neutral": "都市ネット"},
 terminal: {"original": "タップ", "neutral": "接続端末"},
 identity: {"original": "市民ID", "neutral": "市民証"},
 actorName: {"original": "ナギ", "neutral": "ハル"},
 cookName: {"original": "タエ", "neutral": "フミ"},
 gardenerName: {"original": "レン", "neutral": "ソウ"},
 driverName: {"original": "ユキ", "neutral": "チカ"},
 sailorName: {"original": "レイ", "neutral": "アキ"},
 style: {"original": "スタイル", "neutral": "生き方"},
 act: {"original": "アクト", "neutral": "事件"},
 reason: {"original": "理性", "neutral": "思考"},
 emotion: {"original": "感情", "neutral": "共感"},
 vitality: {"original": "生命", "neutral": "体力"},
 world: {"original": "外界", "neutral": "社会力"},
 engineerJob: {"original": "中継技師", "neutral": "放送技術員"},
 reporterJob: {"original": "街頭リポーター", "neutral": "街の記者"},
 actorJob: {"original": "劇団員", "neutral": "舞台俳優"},
 courierJob: {"original": "配達員", "neutral": "配送担当"},
 gameTitle: {"original": "街の余白", "neutral": "街の余白"},
 gameTitleEn: {"original": "CITY MARGINS", "neutral": "CITY MARGINS"},
};

function displayTerms(text, mode) {
 return text.replace(/\[\[(\w+)\]\]/g, (_, id) => dictionary[id][mode]);
}

function termRef(id) { return '[[' + id + ']]'; }

// v3以前の年表には画面に出した原作名が直接保存されていた。
// 長い表記を先に扱い、作品名とその略称などを二重変換しない。
const originalIds = new Map(Object.entries(dictionary).map(([id, term]) => [term.original, id]));
const oldNames = [...originalIds.keys()].sort((a,b)=>b.length-a.length);
const oldNamePattern = new RegExp(oldNames.map(name=>name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
function migrateTerminology(life) {
 if(life.termsVersion===1) return life;
 const idOf = value => originalIds.get(value) || value;
 life.styles = life.styles.map(idOf);
 life.job = idOf(life.job);
 life.stats = Object.fromEntries(Object.entries(life.stats).map(([key,v])=>[idOf(key),v]));
 function migrateText(record, fields) {
  for(const field of fields) if(typeof record[field]==='string') {
   record[field]=record[field].replace(oldNamePattern,name=>termRef(originalIds.get(name)));
  }
 }
 for(const entry of life.log) migrateText(entry,['title','choice','note']);
 migrateText(life,['healthNotice']);
 if(life.earlyEnd) migrateText(life.earlyEnd,['title','body','phase']);
 life.termsVersion=1;
 return life;
}
