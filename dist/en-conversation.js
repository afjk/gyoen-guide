'use strict'
// Match text and local speech to the same cards, place IDs and camera cues.
// The English path never needs a translation service or the Japanese search model.
window.makeEnglishConversation=function({guide}){
  const {points,faq,gyoenTrails:routes}=window
  const {keys,documents}=guide
  const normalize=s=>String(s??'').normalize('NFKD').toLowerCase()
    .replace(/[\u0300-\u036f'’]/g,'').replace(/#/g,' number ').replace(/[^a-z0-9]+/g,' ').trim()
  const questions=new Map(documents.map(d=>[normalize(d.title),d]))
  const topics=Object.fromEntries(faq.map(f=>[f.key,f]))
  const patterns=faq.map(f=>[f.key,new RegExp(f.match,'i')])
  const local=points.map(p=>p.match.map(m=>new RegExp(m,'i')))
  const aliases=new Map()
  for(const [i,p] of points.entries()){
    for(const alias of [p.name,p.kana,...p.alias]){
      const term=normalize(alias)
      if(term&&!aliases.has(term))aliases.set(term,i)
    }
  }
  // Consume the longest name first. Place names can also contain adjectives used
  // in a height comparison. Standalone dates and quantities are not pins.
  const names=new RegExp('\\b(?:'+[...aliases.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\b','g')
  const words='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ')
  const ordinals='first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split(' ')
  const ordinalPin=new RegExp('\\b('+ordinals.join('|')+') (?:pin|stop|marker|point)\\b','g')
  const numbers=new RegExp('\\b(?:(?:pins?|stops?|markers?|points?|sites?|places?|numbers?|no) )?(?:number )?(\\d+|'+words.join('|')+')\\b','g')
  function locations(q){
    const found=[]
    for(const m of q.matchAll(names))found.push([m.index,aliases.get(m[0])])
    for(const m of q.matchAll(ordinalPin))found.push([m.index,ordinals.indexOf(m[1])])
    for(const m of q.matchAll(numbers)){
      const [term,n]=m
      const lead=q.slice(0,m.index).trim(),after=q.slice(m.index+term.length).trim()
      if(term===n){
        if(/^\d{3,}$/.test(n)||/^(?:meters?|metres?|kilometers?|kilometres?|m|km|feet|steps?|days?|years?|months?|hours?|minutes?|o clock|yen|am|pm|gardens?|ponds?)\b/.test(after))continue
        if(lead&&!/^compare /.test(q)&&!/\b(?:show|me|about|what is|whats|is|at|see|visit|to|go|please|explain|on|of|compare|and|with|versus|vs|between|from|than)$/.test(lead))continue
        if(!lead&&after&&!/^(?:please|thanks|now|again|and|vs|versus|to|what|who|where|why|how|tell|show)\b/.test(after))continue
      }
      found.push([m.index,(Number.isNaN(+n)?words.indexOf(n):+n)-1])
    }
    return [...new Set(found.sort((a,b)=>a[0]-b[0]).map(([,i])=>i))]
  }

  const title=k=>topics[k].title
  const name=i=>points[i].name
  const show=i=>'Show me '+name(i)
  const season=()=>guide.seasonTopic[guide.seasonAt()]
  const nextQuestion='What should I see next?'
  const shortRoute='Show the short route',fullRoute='Show the whole route'
  const hideRoute='Clear route',reverseRoute='Reverse this route'
  const start=()=>['gardens',season(),'history'].map(title)
  const themes=[
    [/architecture|buildings?/, 'architecture', 'detail', [3,18,11,19,5,12,0]],
    [/history|edo|meiji/, 'history', 'why', [13,11,3,19,18,0,5]],
    [/plants?|flowers?|trees?|nature/, 'plants', 'season', [12,14,16,15,9,8,1,5,10]],
    [/ponds?|water|bridges?/, 'water', 'look', [4,6,7,13,18,2,3]],
    [/gardens?|views?|landscapes?|scenery/, 'gardens', 'look', [10,9,2,8,4,16]]
  ]
  const focus={sakura:14,roses:9,autumn:15,summer:4,winter:12,kiku:2}
  const related={
    intro:['gardens','history','size'],gardens:[9,10,2,'vista'],sakura:[14,6,'reservation'],roses:[9,8,'autumn'],
    autumn:[15,8,7],summer:[4,1,12],winter:[12,13,6],kiku:[2,3],history:[13,'designer',11],designer:[10,'vista','history'],
    vista:[0,10,9],access:['gates','hours','fee'],gates:[0,19,14],size:['walk','gardens','history'],
    fee:['hours','closed','access'],reservation:['sakura','hours','access'],closed:['hours','fee','access']
  }
  const routeOptions=['Show the Three Gardens route',shortRoute,'Show the Trees and Flowers route']
  const comparisons=['Compare 5 and 7','Compare 3 and 10','Compare 13 and 14']
  function routeChoice(q){
    if(/from (?:the )?sendagaya|to (?:the )?o+ki ?do/.test(q))return 'reverse'
    if(/trees and flowers|avenue and flowers|south|o+ki ?do|sendagaya|maple hill|azalea hill|cherry tree/.test(q))return 'south'
    if(/short|quick|japanese garden|mother and child/.test(q))return 'short'
    if(/long|loop|three gardens|3 gardens|shinjuku gate/.test(q))return 'loop'
  }
  function directions(i){
    const gate=i<6||i===10||i===11?'Shinjuku':i<10||(i>=14&&i<=18)?'Sendagaya':'Okido'
    const hint=i===0?'It is about a ten minute walk from Shinjuku Station.':'Look on the '+gate+' Gate side of the garden.'
    return say({index:i,targeted:true,text:name(i)+' is pin '+(i+1)+'. '+hint+' Check the official garden map for paths.',
      url:topics.gates.source,suggestions:[show(i),title('access')]})
  }
  function accessible(){return answer('accessibility')}
  function alerts(){
    return say({text:'I can’t check today’s flowers, crowds or closures. Please check the garden’s latest notices.',
      url:'https://fng.or.jp/shinjuku/',suggestions:[title('sakura'),title('roses'),title('autumn')]})
  }
  function siteQuestion(q,i,explicit,topic){
    if(/\b(?:three|3) ponds|ponds.*(?:connect|order|arrang|how many)|how many ponds/.test(q))
      return say({index:-1,topic:'ponds',text:'Upper Pond is in the west, Middle Pond is in the center and Lower Pond is in the southeast. Tamamo Pond is separate, to the northeast.',suggestions:[4,6,7].map(show)})
    if(/\b(?:three|3) (?:types of |styles of )?gardens?\b/.test(q))return answer('gardens')
    if(/^(?:the |a )?pond$|^(?:show me|tell me about|where is) the pond$/.test(q))
      return say({text:'Which pond would you like to see?',suggestions:[4,6,7,13].map(show)})
    if(!explicit&&/\bhow old\b/.test(q)&&/\b(?:shinjuku gyoen|garden)\b/.test(q))return answer('history')
    if(/\b(?:reservation|booking|book ahead|reserve|need to book|have to book)\b/.test(q))return answer('reservation')
    if(/\b(?:open|opened)\b.*\b(?:public|visitors)\b/.test(q))return answer('history')
    if((explicit||/\b(?:here|this stop|this place|it)\b/.test(q))&&i>=0&&/\b(?:which gate|what gate|nearest gate|closest gate|which entrance)\b/.test(q))return directions(i)
    if(i===12&&/\bhow many\b.*\b(?:species|varieties|plants|kinds)\b/.test(q))return select(12)
    if(i<0&&/\b(?:best time to visit|seasonal highlights)\b/.test(q))return answer(season())
    if(!explicit&&/\bhow long\b.*\b(?:garden|shinjuku gyoen)\b/.test(q)&&!topic)return answer('size')
    if(/\b(?:designer|who (?:planned|designed|laid out)|martinet)\b/.test(q)&&!explicit)return answer('designer')
    if(/^(?:who (?:built|made|created|designed) (?:it|this garden|the garden|shinjuku gyoen))$/.test(q))return answer('designer')
    if(/\b(?:parking|park my car|hotel|restaurant)\b/.test(q))return unknown()
    if(['reservation','hours','closed','access','accessibility','fee','rules','gates'].includes(topic)&&!(explicit&&topic==='gates'))return answer(topic)
    if(!explicit&&topic&&topic!=='intro'&&(/shinjuku gyoen|\bthe garden\b/.test(q)||['walk','kiku','roses','sakura','vista','gardens','autumn','summer','winter'].includes(topic)))
      return answer(topic)
    if(i>=0&&/\b(?:seasonal|best season|best time to visit|time of year|when to visit)\b/.test(q))return select(i,'season')
  }

  let active=-1,previous=-1,last=null,preference=null,quiet=false
  const read=new Set(),seen=new Set()
  function overview(){last=null;active=previous=-1}
  function say(reply){
    const index=reply.index??active
    if(index>=0&&index!==active&&active>=0)previous=active
    active=index
    const suggestions=[...new Set((reply.suggestions||start()).filter(Boolean))]
    return last={contextual:true,...reply,index,suggestions}
  }
  function unknown(){
    return say({unknown:true,text:'I don’t have a verified answer to that. Try one of these questions.',
      suggestions:active>=0?points[active].qs.slice(0,3):start()})
  }
  function select(i,key='intro'){
    const p=points[i]
    if(!p)return say({text:'The map has pins 1 through '+points.length+'. Which one would you like to see?',suggestions:['Pin 1','Pin 2','Pin 3']})
    seen.add(i)
    read.add(i+':'+key)
    const fav=preference?.[2]
    const score=k=>3*read.has(i+':'+k)-(k===fav)
    const suggestions=keys.slice(1).filter(k=>k!==key).sort((a,b)=>score(a)-score(b))
      .slice(0,3).map(k=>p.qs[keys.indexOf(k)-1])
    const route=routes?.current,step=route?.order.indexOf(i)??-1
    if(!quiet&&step>=0){
      const next=route.order[step+1]
      suggestions.unshift(next===undefined?fullRoute:'Next stop, '+name(next))
    }else if(!quiet)suggestions.push(nextQuestion)
    const opening=key==='intro'
    return say({index:i,text:p[key],source:p[key],card:key,opening,targeted:opening||active!==i,suggestions})
  }
  function answer(key){
    const f=topics[key],index=focus[key]??-1
    const suggestions=key==='walk'?routeOptions:(related[key]||['access','hours','fee']).filter(k=>k!==key)
      .map(k=>typeof k==='number'?show(k):title(k))
    const season=({sakura:'spring',summer:'summer',autumn:'autumn',winter:'winter'})[key]
    return say({index,topic:key,overview:index<0,targeted:index>=0,text:f.text,source:f.text,url:f.source,season,suggestions})
  }
  function recommend(){
    const order=[...(preference?.[3]||[]),...guide.stops]
    const i=order.find(n=>n!==active&&!seen.has(n))??(active+1)%points.length
    const r=select(i)
    r.text='Take a look at pin '+(i+1)+', '+name(i)+'. '+r.text
    return r
  }
  const height=/\b(?:elevations?|altitudes?|higher|lower|heights?|how high|sea level|profile|section)\b/
  function compare(a,b,q){
    const x=points[a],y=points[b],section=height.test(q)
    let text
    if(section){
      const u=x.elevation,v=y.elevation
      if([u,v].every(Number.isFinite)){
        text=x.name+' is about '+u+' meters above sea level. '+y.name+' is about '+v+' meters above sea level. '+
          (u===v?'They are at about the same height.':(u>v?x:y).name+' is about '+Math.abs(u-v)+' meters higher.')+
          ' The profile follows a straight line between the two pins.'
      }else text='Please try again when the elevation data has loaded.'
    }else if(/\b(?:far|apart|distance|meters?|metres?|walking|how long)\b/.test(q)){
      const d=Math.round(Math.hypot(x.xy[0]-y.xy[0],x.xy[1]-y.xy[1]))
      text=x.name+' and '+y.name+' are about '+d+' meters apart in a straight line. The walking distance depends on the path.'
    }else text='Pin '+(a+1)+' is '+x.name+'. '+x.fact+' Pin '+(b+1)+' is '+y.name+'. '+y.fact
    const pins=(a+1)+' and '+(b+1)
    return say({index:a,pair:[a,b],section,targeted:true,text,suggestions:[show(a),show(b),section?'Compare '+pins:'Compare the elevations of pins '+pins]})
  }
  function whichPair(){
    return say({text:'Which two places would you like to compare?',suggestions:comparisons})
  }

  // Returning a trail ID changes only the map. GPS always requires a separate action.
  function walking(q){
    if(!routes)return
    const current=routes.current
    const next=q.match(/^next stop (.+)$/)
    if(next&&aliases.has(next[1]))return select(aliases.get(next[1]))
    if(current&&/^(?:next|next (?:stop|pin|place)|whats next|what is next|where to next)$/.test(q)){
      const i=current.order[current.order.indexOf(active)+1]
      if(i!=null)return select(i)
      return say({index:-1,trail:current.id,text:'That’s the last stop. The walk ends at '+current.to+'.',suggestions:[fullRoute,hideRoute]})
    }
    const label=q.replace(/^(?:show|take|follow)(?: me)? (?:the |a )?/,'').replace(/ (?:tour|route)$/,'')
    const labeled=routes.courses.find(c=>label===normalize(c.name))
    if(!labeled&&!/\b(?:routes?|trails?|loops?|shortcut|walking (?:tour|path|course)|short walk|long walk|walk from|show me a walk|reverse it)\b/.test(q))return
    if(/\b(?:comparison|compare|between|difference|train|station|parking|fee|height|elevation)\b/.test(q))return
    if(/\b(?:remove|clear|hide|stop|end|close|cancel|turn off)\b/.test(q))
      return say({index:-1,trail:'clear',text:'The route is hidden.'})
    let id=labeled?.id||routeChoice(q)||current?.id||'loop'
    if(/\b(?:reverse|backwards|other way|opposite direction)\b/.test(q))id=current?.id==='reverse'?'south':'reverse'
    const c=routes.get(id)
    if(!c)return answer('walk')
    const endpoints=c.from===c.to?'starts and ends at '+c.from:'runs from '+c.from+' to '+c.to
    const text=c.name+' '+endpoints+'. '+c.description+' It’s about '+Math.round(c.metres/10)*10+' meters, or '+c.minutes+' minutes of walking. Follow the signs on site.'
    return say({index:-1,trail:id,text,suggestions:[show(c.order[0]),id==='loop'?shortRoute:id==='short'?routeOptions[0]:reverseRoute,hideRoute]})
  }
  function decide(raw){
    const q=normalize(raw).replace(/^(?:could|can|would) you /,'').replace(/^please | please$/g,'')
    // Resolve chips before keyword matching, even when the question names a
    // different point or includes a word such as "second" or "route".
    const doc=questions.get(normalize(raw))||questions.get(q)
    if(doc)return doc.loc?select(doc.loc-1,doc.key):answer(doc.key)
    if(aliases.has(q))return select(aliases.get(q))
    if(/^(?:repeat(?: that| it)?|say (?:that|it) again|play (?:it )?again|again|replay|once more)$/.test(q))
      return last?{...last,replay:true,opening:false}:answer('intro')
    if(/^(?:reset|start over|reset (?:my )?(?:interests|tour|guide)|clear history)$/.test(q)){
      overview();read.clear();seen.clear();preference=null;quiet=false
      return say({...answer('intro'),resetInterest:true})
    }
    if(/^(?:hi|hello|hey|good morning|good afternoon|good evening|help|start|lets begin|start the tour|overview)$/.test(q))return answer('intro')
    if(/^(?:thanks|thank you|thanks a lot|thank you very much)$/.test(q))return say({text:'You’re welcome. Enjoy your visit.',suggestions:[nextQuestion,title('walk')]})
    if(/^(?:no questions|stop asking questions|just (?:give me )?the facts|turn off questions)$/.test(q)){
      quiet=true
      return say({text:'Of course. I’ll keep to the facts.'})
    }
    if(/^(?:ask me questions|turn on questions)$/.test(q)){quiet=false;return answer('intro')}
    if(/^(?:no|no thanks|not now|maybe later|no thank you)$/.test(q))return say({text:'You can pick another place or ask about a different topic.'})
    const choice=q.match(/^(?:the )?(first|second|third|fourth)(?: one| option| question)?$/)
    if(choice&&last){
      const option=last.suggestions[['first','second','third','fourth'].indexOf(choice[1])]
      if(option&&normalize(option)!==q)return decide(option)
    }
    if(/^(?:where am i|where are we|where is this|what is this place|whats here|what is here|what is this|what is it|whats this|tell me about (?:it|this|this place))$/.test(q))
      return active>=0?select(active):answer('intro')
    if(/^(?:more|tell me more(?: about (?:it|this|that|this place|the site))?|go on|sounds good|yes|yes please|please|continue|interesting|wow|go deeper|more details|i see|what else|keep going|of course|sure|and then|what happened next)$/.test(q)){
      if(active>=0)return select(active,keys.slice(1).find(k=>!read.has(active+':'+k))||'detail')
      return last?.suggestions[0]?decide(last.suggestions[0]):answer('intro')
    }
    const ids=locations(q)
    // Ignore names during intent matching. For example, a question about the
    // location of a pin should not become a season, history or height question.
    const intent=q.replace(names,' ').replace(/ +/g,' ').trim()
    const i=ids[0]??active
    if(/\b(?:wheelchairs?|wheel chairs?|accessibility|accessible|step free|barrier free|no stairs|avoid (?:the )?(?:stairs|steps)|without (?:the )?(?:stairs|steps))\b/.test(q))
      return /\b(?:toilets?|restrooms?|bathrooms?)\b/.test(q)?answer('accessibility'):accessible()
    if(/\b(?:weather|forecast|president|cats|moon|mars|born|birthday|favorite color|wifi|wi fi|hotels?)\b/.test(q))return unknown()
    if(/\b(?:now|current|currently|right now|today|tomorrow|this week)\b/.test(q)&&/\b(?:closed?|opening|open|crowds?|crowded|busy|flower\w*|bloom\w*|blossom\w*|leaves|foliage|construction|closures?)\b/.test(q))return alerts(i)
    if(/\b(?:need to|have to|must i)\b.*\b(?:reach|go to|walk to|stand at)\b.*\b(?:pin|marker|point|stop)\b/.test(q))
      return say({text:'There’s no need to reach the marker. Select a pin or say its number to hear the guide.'})
    if(!/\b(?:what time|when|how late)\b/.test(q)&&/\b(?:safe|restricted|off limits|walkable|permitted|private property)\b|\b(?:can|could|may|should) (?:i|we|visitors) (?:still )?(?:go into|enter|swim|climb|cross|walk to|walk on|drive|access)|possible to (?:enter|visit|climb|cross)/.test(q))
      return say({text:'I can’t confirm current access. Please follow the signs on site. You can select the pin from here.'})
    if(/^(?:when|what time|how late) (?:can|may) (?:i|we) (?:enter|get in|visit)$/.test(q))return siteQuestion(q,i,false,'hours')||answer('hours')
    if(/^(?:what is there to see|what is famous here|what are the highlights|whats special about this place|what is your favorite)$/.test(q))return answer('intro')
    if(/^(?:what can (?:i|you|we) see from here|what can i see here)$/.test(q))return active>=0?select(active,'look'):answer('intro')
    if(active<0&&/^(?:how (?:do|can) (?:i|we) get there|where is it|where is this place)$/.test(q))return answer('access')
    const route=walking(q)
    if(route)return route
    if(/^(?:next(?: (?:place|pin|stop|one))?|which (?:stop|pin|point) is next|what else should i see|what (?:do|would) you (?:recommend|suggest)|whats next|what is next|what should i see(?: next)?|where (?:to|should i go) next|recommend\w*|any recommendations|another (?:place|story)|something else|surprise me|skip)$/.test(q))return recommend()
    if(!ids.length&&/^(?:i(?:m| am) interested in |i (?:like|love|enjoy|prefer|would like to see|want to see) |focus on |show me more |tell me more about )/.test(q)){
      const chosen=themes.find(([re])=>re.test(q))
      if(chosen){preference=chosen;return recommend()}
    }
    if(/\b(?:this season|this time of year|seasonal highlights)\b/.test(q)&&!ids.length)return answer(season())
    if(ids.some(n=>!points[n]))return select(-1)
    if(ids.length>2)return whichPair()
    if(ids.length===2)return compare(ids[0],ids[1],intent)
    if(/\b(?:compare|versus|vs|difference|how do they differ|how are they different|from here to|far from here|higher than|lower than)\b/.test(intent)&&!/(?:three|3) gardens/.test(q)){
      if(ids.length&&active>=0&&active!==i)return compare(active,i,intent)
      if(!ids.length&&active>=0&&previous>=0)return compare(active,previous,intent)
      return whichPair()
    }
    if(ids.length&&/^(?:(?:show|visit|select|open|tell me about|go to|take me to|show me|what is|whats) )?(?:the )?(?:(?:pin|stop|marker|point|place|site|no) )?(?:number )?(?:\d+|[a-z]+)(?: pin| stop| marker| point)?$/.test(q))return select(i)
    if(ids.length&&/^(?:show|show me|tell me about|take me to|lets see|explain|visit|go to|open|select|see|what is|whats|tell me about number|what about|lets visit|id like to see)(?: the)?$/.test(intent))return select(i)
    if(i>=0){
      if(/\b(?:what|which) (?:pin|stop|marker|point|number)\b/.test(intent))return say({index:i,targeted:true,text:name(i)+' is pin '+(i+1)+'.',suggestions:[show(i),nextQuestion]})
      if(/\b(?:from above|overhead|side view|from the side|birds eye view|top down)\b/.test(q))
        return say({...select(i,'look'),view:/side/.test(q)?'side':'above'})
      if(height.test(intent)){
        const n=points[i].elevation
        return say({index:i,targeted:!!ids.length,text:Number.isFinite(n)?name(i)+' is about '+n+' meters above sea level.':'Please try again when the elevation data has loaded.',suggestions:[show(i),'Tell me more',nextQuestion]})
      }
      if(/^(?:where(?: is|s| are| exactly)|how (?:do|can) (?:i|we) get to|how to get to|directions to|locate)\b/.test(q)&&
         (ids.length||/^(?:where is it|where exactly|where is that|how do i get there)$/.test(q)))return directions(i)
    }
    const topic=patterns.find(([,re])=>re.test(q))?.[0]
    const special=siteQuestion(q,i,!!ids.length,topic)
    if(special)return special
    if(i>=0){
      // Generic words like "why" must not pull an unrelated question into
      // the previous stop. Specific words still resolve a local follow-up.
      const slot=local[i].findIndex(re=>re.test(intent))
      if(!ids.length&&!topic&&slot>=0&&/^(?:why|what|when|how) (?:is|are|does|do|was|were) /.test(q)&&
          !/\b(?:it|they|we|these|those|here|there|that|this|its|their|you)\b/.test(q)&&
          !local[i][slot].test(q.replace(/^\w+ /,'')))return unknown()
      if(slot>=0)return select(i,keys[slot+1])
      if(/^(?:why|why is that|what for|how come|whats it for|why was it built|what was it used for)$/.test(intent))return select(i,'why')
      if(/\b(?:what should i (?:look|see|notice)|look for|what can i see|what to see|what to look at|closer look)\b/.test(intent))return select(i,'look')
      if(/^(?:history|its history|tell me (?:its|the) history|tell me about its history|when was it built|when|how old is it|more about it)$/.test(intent))return select(i,'detail')
      if(ids.length&&/\b(?:tell me more|details|more about)\b/.test(intent))return select(i,'detail')
      if(ids.length&&!/\b(?:who|why|when|how|what year|whose|where|cost|price|deep|timing)\b/.test(intent))return select(i)
    }
    if(topic)return answer(topic)
    return unknown()
  }
  return {
    select,overview,
    begin(){return last?null:answer('intro')},
    plan(text){return {reply:decide(text)}},
    setSpoken(answer,text){if(last===answer)last={...answer,text}},
    get interest(){return preference?.[1]||'walk'}
  }
}
