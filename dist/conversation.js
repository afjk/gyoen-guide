'use strict'
window.makeConversation=function({guide}){
 const fold=s=>(s||'').normalize('NFKC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[、。！!?？・「」\s]/g,'').toLowerCase()
 const common=Object.fromEntries(faq.map(o=>[o.key,o]))
 const topics=faq.map(o=>({...o,test:new RegExp(o.match,'iu')}))
 const start=()=>['gardens',guide.seasonTopic[guide.season],'history'].map(k=>common[k].title)
 const aliases=points.flatMap((p,i)=>[p.name,p.kana,...p.alias].map(n=>[fold(n),i])).sort((a,b)=>b[0].length-a[0].length)
 const digit=['','いち','に','さん','よん','ご','ろく','なな','はち','きゅう']
 const numbers=points.map((_,i)=>{
   const n=i+1,tens=Math.floor(n/10)
   const word='〇一二三四五六七八九'[n%10]
   const kanji=(tens?(tens>1?'〇一二三四五六七八九'[tens]:'')+'十':'')+(n%10?word:'')
   const sound=(tens?(tens>1?digit[tens]:'')+'じゅう':'')+digit[n%10]
   return [kanji+'番',kanji+'ばん',sound+'ばん',sound+'番']
 })
 function locate(t,phonetic=false){
  const found=[]
  function add(i,at,len){
   if(found.some(m=>m.at<at+len&&at<m.at+m.len))return
   found.push({i,at,len})
  }
  for(let m of t.matchAll(/(?<![0-9])([0-9]{1,3})(?:番|ばん|$)/g))add(+m[1]-1,m.index,m[0].length)
  for(let i=numbers.length-1;i>=0;i--)for(let k of numbers[i]){
   const at=t.indexOf(k)
   if(at>=0&&!/いちばん(大|小|広|高|古|低|近|遠|長|おすすめ)/.test(t))add(i,at,k.length)
  }
  for(const [term,i] of aliases){
   if(!term)continue
   const at=t.indexOf(term)
   if(at>=0)add(i,at,term.length)
  }
  return [...new Set(found.sort((a,b)=>a.at-b.at).map(m=>m.i))]
 }
 const order={建築:[3,18,11,19,5,12,0],歴史:[13,11,3,19,18,0,5],植物:[12,14,16,15,9,8,1,5,10],水辺:[4,6,7,13,18,2,3],庭園:[10,9,2,8,4,16],散策:guide.stops}
 const more=['次のおすすめは？','ここをもっと']
 const tour=new Set(),read=new Set()
 const gates=['新宿門','新宿門','新宿門','新宿門','新宿門','新宿門','千駄ヶ谷門','千駄ヶ谷門','千駄ヶ谷門','千駄ヶ谷門','新宿門','新宿門','大木戸門','大木戸門','千駄ヶ谷門','千駄ヶ谷門','千駄ヶ谷門','千駄ヶ谷門','千駄ヶ谷門','大木戸門']
 const summaries=['芝生とバラ花壇の先まで見渡す入口','水音や葉の音に耳を澄ませる林','池をめぐるうちに景色が入れ替わる庭','池にせり出す台湾ゆかりの建物','橋とその影が水の上で向かい合う池','梅の木々に囲まれた茶屋','水に映る桜が美しい大きな池','島にメタセコイアが立つ池','直線の奥行きを楽しめる並木','左右対称の花壇と並木の庭','芝生と大きな木のつくる眺めが広がる庭','温室の見学の合間に使われた明治の休憩所','熱帯の水辺や乾燥地の植物を見られる温室','江戸時代の大名庭園の面影が残る池','八重桜と一重の桜を見比べられる一角','斜面にカエデの枝が重なる紅葉の名所','丸く刈り込んだツツジが並ぶ丘','親子でのびのび遊べる芝生の広場','丸太そっくりのコンクリートの橋','大木戸門のそばに残る昭和初期の建物']
 let active=-1,interest='散策',last=null,proposed=-1,quiet=false,choices=null
 const name=i=>points[i].name
 function say(reply){
   const v={index:active,suggestions:start(),...reply}
   v.suggestions=[...new Set(v.suggestions.filter(Boolean))]
   active=v.index
   last=v
   return v
 }
 const fresh=()=>[...order[interest],...order.散策].find(i=>!tour.has(i)&&i!==active)??(active+1)%points.length
 function recommend(){
   const j=fresh();proposed=j
   return say({text:'次は、'+(j+1)+'番の'+name(j)+'はいかがですか。'+summaries[j]+'です。',suggestions:['地図で見る','別のおすすめ',active>=0?more[1]:common.gardens.title]})
 }
 function select(i,key='intro'){
  if(!points[i])return say({text:'番号は１番から'+points.length+'番までです。気になる場所の名前でも聞けます。'})
  proposed=-1;choices=null;tour.add(i);read.add(i+':'+key)
  const p=points[i],opening=key==='intro',index=guide.keys.indexOf(key)
  const qs=p.qs.map((q,j)=>({q,k:guide.keys[j+1]})).filter(z=>z.k!==key)
  const fav=({建築:'detail',歴史:'why',植物:'season',水辺:'look',庭園:'look'})[interest]
  qs.sort((a,b)=>(read.has(i+':'+a.k)*3-(a.k===fav))-(read.has(i+':'+b.k)*3-(b.k===fav)))
  const suggestions=qs.slice(0,3).map(z=>z.q)
  const route=window.gyoenTrails?.current,step=route?.order.indexOf(i)??-1
  if(!quiet&&step>=0){
    const next=route.order[step+1]
    suggestions.unshift(next===undefined?'ルート全体を見る':'次の地点へ・'+name(next))
  }else if(!quiet)suggestions.push(more[0])
  return say({index:i,text:p[key],source:p[key],card:key,opening,targeted:active!==i||opening,suggestions})
 }
 function answer(key){
  const g=common[key]
  const mapping={
   intro:['gardens','history','size'],gardens:[9,10,2,'vista'],sakura:[14,6,'reservation'],roses:[9,8,'autumn'],
   autumn:[15,8,7],summer:[4,1,12],winter:[12,13,6],kiku:[2,3],history:[13,'designer',11],designer:[10,'vista','history'],
   vista:[0,10,9],access:['gates','hours','fee'],walk:['gates','gardens',0],gates:[0,19,14],size:['walk','gardens','history'],
   fee:['hours','closed','access'],reservation:['sakura','hours','access'],closed:['hours','fee','access']
  }
  const n={sakura:14,roses:9,autumn:15,summer:4,winter:12,kiku:2}[key]??-1
  const url=['reservation','hours','closed','fee','access','accessibility','rules','gates','walk'].includes(key)?g.source:null
  if(key==='walk'&&window.gyoenTrails)return say({index:-1,topic:key,overview:true,text:g.text,source:g.text,url,suggestions:['三庭園めぐりを見せて','短いコースは？','並木と花めぐりを見せて']})
  return say({index:n,topic:key,overview:n<0,text:g.text,source:g.text,url,season:({sakura:'spring',summer:'summer',winter:'winter',autumn:'autumn'})[key],suggestions:(mapping[key]||['access','hours','fee']).map(k=>typeof k==='number'?name(k)+'を見たい':common[k].title)})
 }
 function compare(a,b,t){
   const dist=Math.round(Math.hypot(points[a].xy[0]-points[b].xy[0],points[a].xy[1]-points[b].xy[1]))
   const section=/高低|標高|高さ|断面|高い|低い|起伏|ひょうこう/.test(t)
   let text=name(a)+'は'+summaries[a]+'、'+name(b)+'は'+summaries[b]+'です。'
   if(section){
     const u=points[a].elevation,v=points[b].elevation
     if(Number.isFinite(u)&&Number.isFinite(v))text=name(a)+'は標高約'+u+'メートル、'+name(b)+'は約'+v+'メートル。'+(u===v?'ほぼ同じ高さです。':name(u>v?a:b)+'のほうが約'+Math.abs(u-v)+'メートル高くなっています。')+'断面図は２つのピンの間を直線で測ったものです。'
     else text='標高データを読み込んでから、もう一度お試しください。'
   }else if(/距離|どのくらい|離れ|何めーとる|何分|行き方|歩/.test(t))text=name(a)+'と'+name(b)+'を結ぶ直線は約'+dist+'メートルです。実際に歩く距離は園路によって変わります。'
   return say({index:a,pair:[a,b],section,text,suggestions:[name(a)+'を見たい',name(b)+'を見たい',name(a)+'と'+name(b)+(section?'の違いは？':'の高低差は？')]})
 }
 // A request for a walk displays the path only. GPS is always a separate action.
 function routeRequest(t,sound){
   // Kana folding also transforms ヶ into ゖ and ケ into け.
   t=t.replace(/千駄[ゖけかが]谷/g,'千駄が谷')
   // The recognizer's phonetic line often preserves the starting gate even
   // when the text decoder chooses an unrelated proper noun.
   const spoken=sound||t
   const fromSendagaya=/せんだがやもん(から|はつ)/.test(spoken)
   const fromOkido=/お[おうー][きち]どもん(から|はつ)/.test(spoken)
   const routes=window.gyoenTrails
   if(!routes||/最寄り?|駅|駐車|行き方|乗換|アクセス|あくせす|公式|国民公園協会|通行|規制|立入|料金|時間まで|休園/.test(t))return
   const current=routes.current
   const next=t.match(/^次の地点へ(.+)$/)
   if(next){
     const n=points.findIndex(p=>fold(p.name)===next[1])
     if(n>=0)return select(n)
   }
   if(current&&/^(次へ|つぎへ|次の地点|次の見どころ|次の場所|次はどこ|次は)$/.test(t)){
     const n=current.order[current.order.indexOf(active)+1]
     if(n!==undefined)return select(n)
     return say({index:-1,trail:current.id,text:'このコースの最後の見どころです。ゴールは'+current.to+'です。',suggestions:['ルート全体を見る','散策ルートを消して']})
   }
   const key=/散策路|さんさくるうと|さんさくこうす|さんぽこーす|さんさくろ|さんさくるーと|散策るーと|散策こーす|さんさくこーす|散歩こーす|るーと|こーす|園内一周|一周したい|三庭園めぐり|さんていえんめぐり|日本庭園さんぽ|日本庭園散歩|にほんていえんさんぽ|並木と花めぐり|なみきとはなめぐり|(門|もん)から.*(歩きたい|あるきたい|散策|めぐりたい|出発)|さんさくみち/
   if(!key.test(t)||/どうやって.*(行|いく)|比較|高低差|アクセス/.test(t))return
   proposed=-1;choices=null
   if(/消し|消す|解除|非表示|隠し|おわり|終了|けして|かくして/.test(t))return say({index:-1,trail:'clear',text:'散策ルートを非表示にしました。',suggestions:start()})
   let id=current?.id||'loop'
   if(fromSendagaya||/千駄が谷門から|せんだがやもんから|千駄が谷門発|大木戸門まで/.test(t))id='reverse'
   else if(fromOkido||/並木と花|なみきとはな|大木戸門|おおきどもん|千駄が谷門|桜園地|つつじ山|もみじ山|花めぐり/.test(t))id='south'
   else if(/短い|みじかい|短時間|手軽|近道|日本庭園|にほんていえん|母と子の森|25分|30分/.test(t))id='short'
   else if(/三庭園|さんていえん|新宿門|3つの庭園|一周|いっしゅう|長い|60分|1時間/.test(t))id='loop'
   if(current&&/逆向き|逆から|逆方向/.test(t)&&['south','reverse'].includes(current.id))id=current.id==='south'?'reverse':'south'
   const c=routes.get(id),round=c.from===c.to
   const lead=round?c.from+'を出て、'+c.from+'に戻る「'+c.name+'」です。':c.from+'から'+c.to+'に向かう「'+c.name+'」です。'
   const detail={loop:'上の池から日本庭園を歩き、池に沿って東へ。整形式庭園の並木から、風景式庭園の芝生を通って戻ります。',short:'母と子の森の入口から少し入って折り返し、上の池、楽羽亭、日本庭園をめぐります。',south:'玉藻池から並木を抜け、擬木橋を見たら、モミジ山、ツツジ山、桜園地の順に歩きます。',reverse:'桜園地からツツジ山とモミジ山をめぐり、擬木橋から並木を通って玉藻池に向かいます。'}
   const length='距離は約'+(c.metres/1000).toFixed(1).replace(/\.0$/,'')+'キロ、歩くだけなら約'+c.minutes+'分です。'
   const first=c.order[0]
   return say({index:-1,trail:id,text:lead+detail[id]+length+'園内の通行案内に従ってください。',suggestions:[name(first)+'を見たい',round?(id==='loop'?'短いコースは？':'三庭園めぐりを見せて'):'逆向きのルートを見せて','散策ルートを消して']})
 }
 function plan(raw,kana='',allowSocial=false){
  const x=raw.normalize('NFKC').trim(),t=fold(x),direct=reply=>({reply})
  if(/案内.*りせっと|最初から|履歴.*消/.test(t)){
    active=proposed=-1;read.clear();tour.clear();interest='散策';choices=null;quiet=false
    return direct(say({text:'見た場所と興味の記録をリセットしました。どこから始めましょうか。',resetInterest:true}))
  }
  if(/もう一度|もう1度|もういちど|繰り返|もう一回|もう1回|聞き直|りぴーと/.test(t))return direct(last?{...last,replay:true,opening:false}:answer('intro'))
  if(choices){
    const num=/^(1|一|ひと|最初|前者)/.test(t)?0:/^(2|二|ふた|後者)/.test(t)?1:-1
    const pick=choices[num];choices=null
    if(pick)return direct(card(pick))
  }
  if(proposed>=0){
    const n=proposed;proposed=-1
    if(/^(はい|うん|行こう|そこ|お願い|地図で見る|見たい|見てみたい|いいね|おねがい)/.test(t))return direct(select(n))
    if(/別の|ほか|他の|いいえ/.test(t)){tour.add(n);return direct(recommend())}
  }
  if(/説明だけ|質問して|問いかけ/.test(t)){
    quiet=/だけ|やめ|不要/.test(t)
    return direct(say({text:quiet?'案内を続けるときは、場所の名前や番号でお知らせください。':'場所に合わせて、次のおすすめもご紹介します。',suggestions:quiet?[]:start()}))
  }
  const walking=routeRequest(t,fold(kana))||kana&&routeRequest(fold(kana))
  if(walking)return direct(walking)
  if(/^(次のおすすめ|次は|次の場所|つぎ|おすすめ|次へ|ほかには|別のおすすめ)/.test(t))return direct(recommend())
  if(/好き|興味|中心に|重点|の話を聞きたい|関心/.test(t)){
    const choice=[[/歴史|江戸|明治/,'歴史'],[/建築|建物/,'建築'],[/植物|花|木|樹/,'植物'],[/池|水辺|橋/,'水辺'],[/庭|景色|眺/,'庭園']].find(([r])=>r.test(t))
    if(choice){interest=choice[1];return direct(recommend())}
  }
  if(active>=0){
    const q=points[active].qs.findIndex(q=>fold(q)===t)
    if(q!==-1)return direct(select(active,guide.keys[q+1]))
  }
  const known=faq.find(o=>fold(o.title)===t)
  if(known)return direct(answer(known.key))
  const same=guide.documents.find(o=>o.loc&&fold(o.title)===t)
  if(same)return direct(card(same))
  let ids=locate(t)
  if(!ids.length&&kana)ids=locate(fold(kana),true)
  if(ids.some(i=>i<0||i>=points.length))return direct(select(-1))
  if(ids.length>=2)return direct(compare(ids[0],ids[1],t))
  let i=ids[0]??active
  if(ids.length&&active>=0&&active!==i&&/ここから|ここと|ここまで/.test(t))return direct(compare(active,i,t))
  if(/池.*(つなが|繋が|並び|いくつ|配置|三つ|3つ)|[3三]つの池/.test(t))return direct(say({index:-1,topic:'ponds',text:'西の上の池、中央の中の池、南東の下の池が並んでいます。北東の玉藻池はこの３つから少し離れた場所にあります。',suggestions:['上の池を見たい','中の池を見たい','下の池を見たい']}))
  const hit=topics.find(o=>o.test.test(x))
  if(hit&&!(hit.key==='gates'&&i===19&&ids.length)&&['reservation','hours','closed','access','accessibility','fee','rules','gates','walk'].includes(hit.key))return direct(answer(hit.key))
  if(!ids.length&&/^(今|いま|この)(の)?(時期|季節|シーズン)(の|は|に)?(おすすめ|楽しみ方|見どころ|みどころ)/.test(t))return direct(answer(guide.seasonTopic[guide.seasonAt()]))
  if(/(いま|今|今日|現在|きょう).*(咲|開花|混雑|見頃|みごろ|何が見|花|紅葉)/.test(t))return direct(say({text:'その日の開花や混雑状況は、国民公園協会が更新する新宿御苑の最新情報をご覧ください。',url:'https://fng.or.jp/shinjuku/',suggestions:[common.sakura.title,common.roses.title,common.autumn.title]}))
  if(i>=0){
    const specific=[
      [/門衛|門番/],[/気根|らくうしょう|突起|根っこ/],[/鴨場|かもば/],[/台湾杉|材料|びんなん/],[/おしどり|鳥/],
      [/いつ|歴史|何年/],[/枝垂|しだれ/],[/いつ植|歴史|どこから来|苗|植えた|あめりか/],[/どんな木|樹種|何の木/],[/何株|何種類|何本|品種/],
      [/設計|まるちね/],[/くらぶはうす|てにす|ごるふ/],[/暖房|いつから|いつでき/],[/江戸|一般|いつ|完成/],
      [/いちよう|一葉|めしべ/],[/歩いて|どの門|入口/],[/整え|熊手|機械/],[/遊び方|遊べる/],[/いつ架|いつ作|いつでき|いつ造|何年|最初|初めて|歴史/],[/何をする|誰が|役目|何のため/]
    ]
    if(ids.length&&(/(?:番|ばん)$/.test(t)||t===fold(points[i].name)||t===fold(points[i].kana)))return direct(select(i))
    if(i===19&&/いつ|何年|歴史|昭和/.test(t))return direct(select(i,'why'))
    if(i===7&&/化石|絶滅/.test(t)&&/なぜ|由来|理由/.test(t))return direct(select(i,'why'))
    if(i===16&&/なぜ|理由|花芽/.test(t))return direct(select(i,'why'))
    if(i===18&&/木に見え|何ででき|材質|材料|本物の木/.test(t))return direct(select(i,'why'))
    if(specific[i]?.[0].test(t))return direct(select(i,'detail'))
    if((i===3&&/窓|文字|まど/.test(t))||(i===10&&/ゆりのき|しんぼる/.test(t)&&!/花|咲/.test(t))||(i===9&&/とぴありー/.test(t))||(i===12&&/おおおにばす/.test(t)))return direct(select(i,'look'))
    if(i===13&&/上水|水源/.test(t)||i===3&&/台湾|誰|いつ|なぜ/.test(t)||i===11&&/重要文化財|指定/.test(t)||i===12&&/絶滅/.test(t))return direct(select(i,'why'))
    if(i===8&&/なぜ|形|そろ|剪定/.test(t))return direct(select(i,'why'))
    const p=points[i]
    if(/標高|ひょうこう|海抜|地面の高さ/.test(t))return direct(say({index:i,text:p.elevation?name(i)+'のピンの位置は、標高約'+p.elevation+'メートルです。':'標高の読み込み後、もう一度お試しください。',suggestions:['ここをもっと',more[0]]}))
    if(/行き方|行けば|向かう|どこにある|どこにあり|どの辺|どこから|どこ$|場所を/.test(t)){
     return direct(say({index:i,targeted:true,text:name(i)+'は地図の'+(i+1)+'番です。'+(i===0?'新宿駅から歩いておよそ１０分です。':gates[i]+'側から探してみてください。')+'詳しい道順は公式の園内マップでご確認ください。',url:'https://policies.env.go.jp/national-garden/shinjukugyoen/guide/map/',suggestions:[name(i)+'を見たい',common.access.title]}))
    }
    if(/高いところから|真上|横から/.test(t))return direct(say({...select(i,'look'),view:/横/.test(t)?'side':'above'}))
    if(/^(どうして|なぜ|なんで|理由|どういう意味)/.test(t)&&!ids.length)return direct(select(i,'why'))
    if(/もっと|ここを|詳し|くわし|続き|深掘|ほかに|他に|さらに/.test(t))return direct(select(i,guide.keys.slice(1).find(k=>!read.has(i+':'+k))||'detail'))
    if(/見えた|みえた|見つけた|見るところ|観察|何を見る|見方|注目/.test(t))return direct(select(i,'look'))
    if(ids.length){
     if(/(ごらん|見たい|みたい|へ行く|を聞く|案内して|教えて)$/.test(t)||t===fold(p.name)||t===fold(p.kana)||/^[0-9]+(番|ばん)?$/.test(t))return direct(select(i))
     if(![14,15,16].includes(i)&&/桜|さくら|ばら|バラ|薔薇|紅葉|菊花壇/.test(x)&&hit&&['roses','kiku','autumn','sakura'].includes(hit.key))return direct(answer(hit.key))
     if(/いつ|季節|見頃|春|夏|秋|冬|咲|見ごろ|何月/.test(t)&&!/いつから|いつ建|いつでき/.test(t))return direct(select(i,'season'))
     if(/歴史|昔|いつから|造ら|できた|誰が|建て|気根|突起|らくうしょう/.test(t))return direct(select(i,'detail'))
     if(/なぜ|理由|どうして|由来/.test(t))return direct(select(i,'why'))
     if(!/(いくつ|何本|深さ|何人|何年|どれくらい|何めーとる)/.test(t))return direct(select(i))
    }
  }
  if(hit)return direct(answer(hit.key))
  if(allowSocial)return {social:true}
  if(/^(こんにちは|おはよう|はじめまして|こんばんは|よろしく|はい|お願い|開始|すたーと)/.test(t))return direct(answer('intro'))
  if(/ありがと/.test(t))return direct(say({text:'どういたしまして。どうぞ、ゆっくりお楽しみください。',suggestions:[more[0],common.walk.title]}))
  if(/どれくらい深|水深|何人|何めーとる|駐車|天気|明日の|営業時間外/.test(t))return direct(unknown())
  return {loc:i+1,query:x}
 }
 const card=d=>d.loc?select(d.loc-1,d.key):answer(d.key)
 function unknown(){return say({text:'手元の資料ではそこまでわかりません。別の質問を選ぶか、場所の名前で聞いてみてください。',suggestions:active>=0?points[active].qs.slice(0,3):start()})}
 function finish(plan,matches){
  const [a,b]=matches
  if(!a||a.score<.89)return unknown()
  if(a.score>.91&&(!b||a.score-b.score>.016))return card(guide.documents[a.id])
  choices=matches.slice(0,2).map(m=>guide.documents[m.id])
  return say({text:'どちらの話に近いですか。'+choices.map(d=>d.title).join('　'),suggestions:choices.map(d=>d.title)})
 }
 return {select,plan,finish,overview(){active=proposed=-1;last=choices=null},begin(){return last?null:answer('intro')},setSpoken(a,text){if(last===a)last={...a,text}},get interest(){return interest}}
}
