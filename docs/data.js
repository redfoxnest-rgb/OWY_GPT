// 確率はエリアごとの相対値。各エリア内では出自を均等に抽選する。
const areas = [
 ['yellow',35,'[[yellow]]'],['red',30,'[[red]]'],['green',20,'[[green]]'],['white',5,'[[white]]'],['abroad',10,'国外']
];
const origins = [
 {id:'diner',area:'yellow',name:'小劇場の隣の食堂',contact:'役者の[[actorName]]',place:'食堂',birth:'客席が二十しかない小劇場。その楽屋口と勝手口が向かい合う食堂で、あなたは産声をあげた。初めての子守歌は、売れない役者が隣でさらう台詞だった。'},
 {id:'pot',area:'red',name:'高架下の共同炊事場',contact:'賄い係の[[cookName]]',place:'共同炊事場',birth:'あなたが生まれた夜、表通りで銃声がした。店は一斉に鎧戸を下ろした。[[red]]のこの一角では、助けを呼んでも朝まで誰も来ない晩がある。高架下の炊事場で、[[cookName]]は戸口を見張る隣人にも、あなたを抱く親にも、同じ甘い粥をよそった。'},
 {id:'garden',area:'green',name:'団地の屋上菜園',contact:'庭師の[[gardenerName]]',place:'屋上菜園',birth:'給水塔の影に小さな畑がある。あなたが生まれた日、庭師の[[gardenerName]]は収穫札を一枚裏返し、そこにあなたの誕生日を書いた。'},
 {id:'gate',area:'white',name:'[[tower]]の使用人宿舎',contact:'運転手の[[driverName]]',place:'通用門',birth:'あなたの家は、[[white]]の内陸に建つ[[tower]]の使用人宿舎だ。診療階から運転手の[[driverName]]が迎えに来た朝、窓の下には官庁の庁舎が並んでいた。夜の雨で濡れた白い舗道を清掃機が磨き上げ、植え込みには落ち葉一枚ない。'},
 {id:'sea',area:'abroad',name:'[[country]]の港町',contact:'船員の[[sailorName]]',place:'船着き場',birth:'[[country]]の港町で生まれた。親の赴任で海を渡ったあなたを、[[shortCity]]の港の船着き場で出迎えたのは、紙の風車を持った船員の[[sailorName]]だった。'}
];
const stats=['reason','emotion','vitality','world'];
const jobs=[
 {id:'engineerJob',name:'[[engineerJob]]',style:'maker',stat:'reason',min:4,detail:'街角の音を途切れさせない。',later:'雨の日にかぎって途切れる回線を、今では音を一度聴くだけで見つけられる。'},
 {id:'reporterJob',name:'[[reporterJob]]',style:'reporter',stat:'world',min:3,detail:'通りの声を電波に乗せる。',later:'取材帳の電話番号はとうに古い。でも店を訪ねれば、今も奥から椅子が一つ出てくる。'},
 {id:'actorJob',name:'[[actorJob]]',style:'performer',stat:'emotion',min:3,detail:'幕が開くたび、別の誰かを生きる。',later:'台詞を飛ばした新人に目配せをする。昔は客席しか見えなかったあなたに、今は舞台の隅まで見えている。'},
 {id:'courierJob',name:'[[courierJob]]',detail:'顔なじみの店をつないで歩く。',later:'荷札の住所より先に顔が浮かぶ。二階まで運ぶ日は、膝の悪いあの人の声が少し弾む。'}
];
const events=[
 {id:'birth',age:0,phase:'出生',title:'{origin}に生まれる',body:'{birth}',options:[{label:'この街で育つ'}]},
 {id:'child',age:7,phase:'幼年期',title:'灯りの消えた夜',body:'停電の夜、{contact}が近所の子を集めた。あなたは懐中灯を頬にあてて一人芝居をし、笑い声が引くと、接触の悪い拡声器の線をつなぎ直した。どちらの瞬間にも、誰かがあなたの名を呼んだ。',options:[{label:'翌朝、拡声器の仕組みを調べる',gain:'reason',note:'回路を紙に描き、つながり方を覚えた。'},{label:'翌朝、客席でみんなの話を聞く',gain:'emotion',note:'怖くて笑えなかった子に気づき、隣に腰を下ろした。'}]},
 {id:'memory',age:9,phase:'幼年期',title:'いまも耳に残るもの',body:'{contact}が空欄のままの寄せ書きを回してきた。停電の夜のことを、あとで誰かに読んでもらうなら、どの瞬間を残そう。',options:[
 {label:'初めての拍手を書く',style:'performer',gain:'emotion',note:'手のひらが赤くなるまで拍手をしてくれた人がいた。'},
 {label:'声が戻った瞬間を書く',style:'maker',gain:'reason',note:'拡声器から聞こえた「聞こえる？」を忘れられない。'}]},
 {id:'festival',age:15,phase:'少年期',title:'夜祭、最後の一晩',body:'祭の中継を買っていた企業が今年で手を引く。最後の晩くらい好きにやろうと、大人たちは舞台から広告を下ろした。借りた[[handset]]が音を拾う。油のはぜる音まで、今夜はよく聞こえる。',options:[
 {label:'呼び声を録り歩く',style:'reporter',gain:'world',flag:'tape',note:'日付を書いた夜祭の録音を、大切にしまった。'},
 {label:'仮設舞台に飛び乗る',style:'performer',gain:'emotion',flag:'stage',note:'幕の代わりに干したシーツの前で、朝まで芝居をした。'},
 {label:'屋台の照明を最後まで預かる',style:'maker',gain:'reason',flag:'lamp',note:'祭が終わるまで、帰り道の足元に明かりを残した。'}]},
 {id:'door',age:19,phase:'青年期',title:'終電のあとの足音',body:'立ち退きについて証言した{contact}が、今夜だけ遠回りして帰るという。二人ぶんの足音の後ろに、もう一つ靴音がした。',options:[
 {label:'家まで並んで歩く',style:'guardian',gain:'vitality',note:'明かりがつくまで、門の前で待った。'},
 {label:'足音の主を確かめる',style:'sleuth',gain:'reason',note:'向かいの店から様子を見た。背広の男は街灯の下で引き返した。'}]},
 {id:'job',age:22,phase:'仕事',title:'最初の働き口',body:'[[handset]]に仕事の口が届いた。[[network]]の求人欄に出る前に、顔なじみがひと言添えて回してくれたものだ。どの戸をたたこう。',jobs:true},
 {id:'shift',age:34,phase:'生活',title:'働く手になった',body:'{jobLater} 仕事帰り、{place}の前で{contact}に会った。「変わったねえ、歩く速さが」と言われた。',options:[{label:'二人でゆっくり帰る'}]},
 {id:'request',age:46,phase:'再会',when:{origin:'diner',flag:'tape'},title:'録音、まだ持ってるか',body:'[[actorName]]が食堂のいつもの席に座った。「あいつが事故死したって発表されたのは祭の前日だ。でも俺、翌晩に声を聞いたんだ」。あなたの手元には、日付の入った録音がある。',options:[
 {label:'録音を持って会いに行く',flag:'act',note:'二人で最後の夜祭を巻き戻した。'},
 {label:'今夜はいつもの皿を出す',flag:'ordinary',note:'録音は箱に戻し、[[actorName]]の好きな玉子を一つ余計に焼いた。'}]},
 {id:'trace',age:46,phase:'[[act]]',when:{flag:'act'},title:'余白の三秒間',body:'屋台の呼び声のあと、確かに名を呼ぶ声がした。遠くで貨物船が三度鳴いている。[[actorName]]は古い渡船場の時刻表を持ち出した。',options:[{label:'朝一番の船で渡る',note:'船着き場で、昔の声に振り返る人がいた。'}]},
 {id:'truth',age:46,phase:'[[act]]',when:{flag:'act'},title:'名前を置いてきた人',body:'「生きてるよ。あの日、住んでもいない人にまで立ち退き料が払われていた。元の支払記録を持って逃げた」。声の主は油で黒くなった手を拭いた。「帳簿は出していい。うちの人には、私の声で伝えてくれ」',options:[
 {label:'名前を伏せて帳簿を報じる',flag:'press',note:'本人の伝言を届け、帳簿の写しを街の局へ手渡した。'},
 {label:'家族に伝言だけ届ける',flag:'letter',note:'声を録り直し、家族の玄関で一緒に再生した。'}]},
 {id:'broadcast',age:47,phase:'翌年',when:{flag:'press'},title:'放送の翌朝',body:'街の局に小さな相談窓口ができた。仕事の休みの日、あなたはそこで最初の電話を取った。向こうで誰かがほっと息をついた。',options:[{label:'相談者の話を聞く'}]},
 {id:'mail',age:47,phase:'翌年',when:{flag:'letter'},title:'差出人のない葉書',body:'消印はあの渡船場だ。家族で食べたらしい魚の骨が、一筆描きになっている。あなたはそれを仕事机の前に貼った。',options:[{label:'葉書を飾る'}]},
 {id:'replay',age:68,phase:'晩年',when:{flag:'tape'},title:'もう一度、あの夜を',body:'{place}の送別会。古い録音を流すと、一人の常連が箸を止めた。「これ、うちのかみさんの声だ」。あなたは頭出しをして、二人でもう一度そこを聴いた。',options:[{label:'その人に録音を分ける'}]},
 {id:'encore',age:68,phase:'晩年',when:{flag:'stage'},title:'もう一度だけ、幕を',body:'{place}の送別会に、子どもの手を引いた客が来た。「夜祭の芝居、この子にも見せたくて」。あなたが一声張ると、白いシーツがあの夜の幕になった。',options:[{label:'最後列の子におじぎする'}]},
 {id:'end',age:84,phase:'終章',title:'灯りを次の人へ',body:'ある静かな朝、{job}として暮らしたあなたの生涯は閉じた。{legacy} {place}の前を通るとき、今でもあなたの名を口にする人がいる。',end:true}
];
