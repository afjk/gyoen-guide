// Exercise the real field-guide handlers and path segments. Only the clock,
// map rendering, DOM and device location source are simulated.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Script,createContext} from 'node:vm'

globalThis.window=globalThis
for(const name of ['points','dialogue','terrain','landscape','geo','arrival','trail-paths','trails'])await import('../dist/'+name+'.js')
const read=name=>readFileSync(new URL('../dist/'+name,import.meta.url),'utf8')
const field=new Script(read('field.js'),{filename:'field.js'})
const html=read('index.html')

class Element extends EventTarget{
  open=false;checked=false;value='';children=[]
  append(child){this.children.push(child)}
  showModal(){this.open=true}
  close(){this.open=false;this.dispatchEvent(new Event('close'))}
  setAttribute(k,v){this[k]=String(v)}
  removeAttribute(k){delete this[k]}
  toggleAttribute(k,on){this[k]=on}
  click(){assert(!this.disabled);this.onclick()}
}
function visit(search){
  let now=100000,interval=null,watch=null
  const ids=new Map([...html.matchAll(/<[^<>]*\bid="([^"]+)"[^<>]*>/g)].map(([tag,id])=>
    [id,Object.assign(new Element(),{hidden:/\bhidden\b/.test(tag)})]))
  const accuracy=[5,12,30].map(n=>Object.assign(new Element(),{dataset:{accuracy:n}}))
  const get=id=>{assert(ids.has(id),'Missing #'+id);return ids.get(id)}
  const document=Object.assign(new EventTarget(),{
    createElement:()=>new Element(),getElementById:get,querySelectorAll:()=>accuracy
  })
  const ui={
    el:id=>get('walk-'+id),click:id=>ui.el(id).click(),
    select(id,value){ui.el(id).value=String(value);ui.el(id).onchange()},
    accuracy:n=>accuracy.find(b=>b.dataset.accuracy===n).click(),
    advance(ms){for(let i=0;i<ms;i+=250){now+=250;interval?.()}},
    position(p){const [longitude,latitude]=GyoenGeo.toGPS(p.x,p.north)
      watch({coords:{longitude,latitude,accuracy:5},timestamp:now})},
    trips:[],visits:[],busy:false,watchCount:0,
    get tracking(){return !!watch},get ticking(){return !!interval}
  }
  const geolocation={
    watchPosition(fn){ui.watchCount++;watch=fn;return 0},
    clearWatch(id){assert.equal(id,0);watch=null}
  }
  const map={
    setLocation(p){ui.dot=p},pickLocation(callback){ui.pick=callback},
    centerLocation(){},frameTrip(from,to,via){ui.trips.push({from,to,via})}
  }
  const env=createContext({
    location:{search},URLSearchParams,icon:()=>'',navigator:{geolocation},document,addEventListener(){},
    Date:{now:()=>now},setInterval(fn,delay){assert.equal(delay,250);assert(!interval);interval=fn;return 1},
    clearInterval(){interval=null},points,guide,anchors,makeArrival,GyoenGeo,gyoenTrails,
    makeTrailPicker(_,initial,onChange){
      const picker=ui.picker={current:initial,display(course){picker.current=course},
        choose(course){onChange(course);picker.display(course)}}
      return picker
    }
  })
  env.window=env
  field.runInContext(env)
  ui.field=env.makeFieldGuide({map,busy:()=>ui.busy,prime(){},stopAudio(){},
    arrive(i){assert(!ui.busy);ui.visits.push(i);ui.field.mark(i)}})
  assert(!ui.tracking&&!ui.ticking)
  assert.equal(get('walk').open,search.includes('gps=sim'))
  return ui
}

for(const id of ['loop','short','south','reverse']){
  const course=gyoenTrails.get(id)
  assert(course?.legs.length,id)
  for(const p of course.path)
    assert(!GyoenGeo.isOffSite(...GyoenGeo.toGPS(p.x,p.north),5),id+' should stay in the park')
  const v=visit('?gps=sim&route='+id)
  assert.equal(v.el('course').value,id)
  assert(v.el('pin-fields').hidden&&v.el('auto').checked&&!v.el('route-note').hidden)
  v.click('start')
  v.advance(500)
  v.click('pause')
  const before={...v.dot}
  v.advance(10000)
  assert.deepEqual({...v.dot},before)
  assert(v.el('next').disabled)
  v.click('pause')
  v.advance(course.legs.reduce((n,leg)=>n+leg.duration+15000,0))
  const expected=course.legs.map(s=>s.index).filter(i=>i>=0)
  assert.deepEqual(v.visits,expected,id+' should visit each stop in order')
  assert.equal(v.trips.length,course.legs.length)
  v.trips.forEach(({from,to,via},i)=>{
    assert.equal(via,course.legs[i].path)
    assert.equal(from,via[0]);assert.equal(to,via.at(-1))
  })
  assert(v.el('next').disabled)
  const end=course.path.at(-1)
  assert(Math.hypot(v.dot.x-end.x,v.dot.north-end.north)<.01)
  v.click('settings');v.click('restart')
  v.advance(course.legs[0].duration+5500)
  assert.equal(v.visits.length,expected.length+1)
  v.field.showTrail(null)
  assert(!v.dot&&!v.ticking&&!v.picker.current)
  assert.equal(v.watchCount,0)
  console.log(id,expected.length,'stops')
}

// Skip only the current movement, preserving the five-second arrival wait.
// With automatic advance disabled, the next movement must be explicit.
{
  const v=visit('?gps=sim&route=south')
  const [head,next]=v.picker.current.legs
  v.el('auto').checked=false
  v.click('start');v.click('next')
  v.advance(4750);assert.deepEqual(v.visits,[])
  v.advance(30000);assert.deepEqual(v.visits,[head.index])
  v.click('next');v.click('next');v.advance(5250)
  assert.deepEqual(v.visits,[head.index,next.index])
  v.click('end');assert(!v.ticking)
}

// Accuracy can improve at a stop. Route changes should never leave an old
// simulation running behind the new line.
{
  const v=visit('?gps=sim')
  v.select('course','short');v.accuracy(30);v.click('start')
  v.advance(30000)
  assert.deepEqual(v.visits,[])
  v.click('settings');v.accuracy(5);v.click('start');v.advance(5500)
  assert.equal(v.visits.length,1)
  v.picker.choose(gyoenTrails.get('loop'))
  assert(!v.ticking&&!v.dot)
  v.click('open');v.select('course','');v.select('stop',1);v.select('offset',10)
  v.click('start');v.advance(10000)
  assert.equal(v.visits.at(-1),1)
  assert(!v.picker.current)
  v.click('settings');v.click('pick')
  const [x,north]=anchors[2]
  v.pick({x,north});v.advance(5500)
  assert.equal(v.visits.at(-1),2)
  assert.equal(v.watchCount,0)
}

// A route is just an overlay until the user explicitly requests live GPS.
{
  const v=visit('?route=loop')
  v.field.showTrail('short')
  assert.equal(v.watchCount,0)
  v.click('open');v.click('live')
  const course=gyoenTrails.get('short')
  // Pick a position inside the route-side zone but outside the raw pin.
  const [pin,area]=Object.entries(course.areas).find(([n,p])=>
    p&&Math.hypot(p.x-anchors[n-1][0],p.north-anchors[n-1][1])>10)
  const [x,north]=anchors[+pin-1]
  const extra=12/Math.hypot(area.x-x,area.north-north)
  const edge={x:area.x+(area.x-x)*extra,north:area.north+(area.north-north)*extra}
  assert(Math.hypot(edge.x-x,edge.north-north)>20)
  v.position(edge);v.advance(4750)
  assert.deepEqual(v.visits,[])
  v.busy=true;v.advance(1000)
  assert.deepEqual(v.visits,[])
  v.busy=false;v.advance(250)
  assert.deepEqual(v.visits,[+pin-1])
  v.field.showTrail(null)
  v.position({x,north});v.advance(6000)
  assert.equal(v.visits.length,1)
  assert.equal(v.watchCount,1)
  v.click('end')
  assert(!v.tracking&&!v.dot&&!v.ticking)
}
console.log('Path follow, pause, accuracy, restart, manual stops and live GPS switching OK')

await import('../dist/conversation.js')
const talk=makeConversation({guide})
const reply=q=>talk.plan(q).reply
for(const [id,terms] of Object.entries({
  loop:['新宿門から歩きたい','散策路を見せて','散策ルートを見せて','三庭園めぐりを見せて','園内一周コース'],
  short:['短いコースは？','日本庭園さんぽ','にほんていえんさんぽ','母と子の森のコース'],
  south:['大木戸門からの散策コースは？','並木と花めぐりを見せて'],
  reverse:['千駄ヶ谷門から歩きたい','千駄ケ谷門発のコース','千駄が谷門からのルート','せんだがやもんからあるきたい'],
  clear:['散策ルートを消して','ルートを非表示にして']
})){
 for(const q of terms)assert.equal(reply(q)?.trail,id,q)
}
for(const c of gyoenTrails.courses){
 gyoenTrails.current=c
 assert.equal(reply('このルートを案内して').trail,c.id)
 const first=reply('次へ')
 assert.equal(first.index,c.order[0])
 for(const index of c.order){
  const a=talk.select(index)
  const next=reply(a.suggestions[0])
  if(index===c.order.at(-1))assert.equal(next.trail,c.id)
  else assert.equal(next.index,c.order[c.order.indexOf(index)+1])
 }
 assert.equal(reply('このルートの所要時間は？').trail,c.id)
 if(c.id==='south')assert.equal(reply('逆向きのルートを見せて').trail,'reverse')
 if(c.id==='reverse')assert.equal(reply('逆向きのルートを見せて').trail,'south')
}
assert.equal(reply('新宿御苑への最寄駅からのルートは？').topic,'access')
assert.equal(reply('散策には何分かかる？').topic,'walk')
console.log('Route questions, alternate spellings, next stops and gate directions OK')
