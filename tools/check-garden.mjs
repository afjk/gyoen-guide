import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fingerprint,digest} from '../dist/search/core.js'
import {index} from '../dist/search/index.js'
globalThis.window=globalThis
for(const f of ['points','landscape','geo','terrain','arrival','guide-views','dialogue','qwen/phrases','trail-paths','trails','conversation'])await import('../dist/'+f+'.js')
const read=f=>fs.readFileSync(new URL('../dist/'+f,import.meta.url))
assert.equal(index.fingerprint,await fingerprint([points.map(x=>x.name),guide.documents]))
assert.equal(index.digest,await digest(read('search/vectors.bin')))
assert.equal(guide.documents.length,faq.length+guide.keys.length*points.length)
assert.equal(Object.keys(gyoenPhrases).length,guide.keys.length*points.length)
assert.deepEqual([...guide.stops].sort((a,b)=>a-b),points.map((_,i)=>i))
const months=['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter']
for(const [m,season] of months.entries()){
 const midnight=Date.UTC(2026,m,1,-9)
 assert.equal(guide.seasonAt(new Date(midnight)),season)
 assert.equal(guide.seasonAt(new Date(midnight-1)),months[(m+11)%12])
}
assert.equal(guide.season,guide.seasonAt())
for(let step of [1,2]){
 const map=read('surface'+step+'.bin')
 assert.equal(map.byteLength,(1400/step+1)*(1100/step+1)*4)
 for(let k=0;k<map.byteLength;k+=4)assert(map.readFloatLE(k)>20&&map.readFloatLE(k)<45)
}
const trip=makeArrival(anchors),talk=makeConversation({guide})
function ask(text){
 const a=talk.plan(text).reply
 assert(a?.text&&a.suggestions.length,text)
 assert(!/undefined|NaN/.test(a.text))
 return a
}
for(let [i,p] of points.entries()){
 const [x,north]=GyoenGeo.toLocal(p.lon,p.lat)
 assert(Math.hypot(x-p.xy[0],north-p.xy[1])<.08)
 assert(!GyoenGeo.isOffSite(p.lon,p.lat,1))
 assert(read('photos/'+(i+1)+'.jpg').length>10000)
 trip.reset()
 const fix={time:0,x,north,accuracy:5}
 assert.equal(trip.update(fix,0).state,'dwell')
 assert.equal(trip.update(fix,4999).state,'dwell')
 assert.equal(trip.update(fix,5000).state,'arrive')
 assert.equal(trip.update(fix,5100).state,'visited')
 assert.equal(ask(p.name).index,i,p.name)
 assert.equal(ask(p.name+'を見たい').index,i,p.name)
 assert.equal(ask(p.name+'はどこ？').index,i,p.name)
 assert.equal(ask(guide.pronunciations[i][1]).index,i,p.name)
 assert.equal(ask((i+1)+'番の見どころは？').index,i,p.name)
 assert.equal(p.photoCredit.number,i+1)
 assert.equal(ask((i+1)+'番を教えて').index,i)
 assert.equal(ask(p.kana).index,i)
 let q=talk.select(i)
 assert.equal(q.text,p.intro)
 assert(guideView(q).first.span>0)
 for(let title of p.qs){
  const k=guide.keys[p.qs.indexOf(title)+1]
  const a=ask(title)
  assert.equal(a.text,p[k])
  assert.equal(a.index,i)
 }
 for(let key of guide.keys){
  const z=gyoenPhrases[(i+1)+'.'+key]
  assert(z)
  assert.equal(new Set(z.slice(1,-1).split('|')).size,4)
 }
}
assert(GyoenGeo.isOffSite(138.4,35.7,10))
for(const x of faq){
 const a=ask(x.title);assert.equal(a.text,x.text,x.title)
 for(const q of a.suggestions)ask(q)
}
assert.equal(ask('建築が好き').suggestions[0],'地図で見る')
ask('地図で見る')
assert.equal(ask('13番と14番の高低差は？').section,true)
assert.equal(ask('桜はいつ楽しめる？').season,'spring')
assert.equal(ask('三つの池の並びは？').topic,'ponds')
assert.equal(ask('ビスタって何？').topic,'vista')
assert(ask('案内をリセット').resetInterest)
assert.equal(ask('二十番を教えて').index,19)
assert.equal(ask('じゅうきゅうばんを教えて').index,18)
assert.equal(ask('十五番と十七番の違いは？').pair.join(','),'14,16')
assert.equal(ask('この季節のおすすめは？').season,guide.seasonAt())
assert.equal(ask('モミジ山の紅葉の見頃は？').text,points[15].season)
assert.equal(ask('桜園地はいつ咲く？').text,points[14].season)
assert.equal(ask('大木戸門衛所はいつ建てられたの？').text,points[19].why)
assert.equal(ask('大木戸門').topic,'gates')
assert(ask((points.length+1)+'番').text.includes(points.length+'番まで'))
console.log('Verified JST transitions, GPS, heights, photos, local Q&A,',points.length,'places,',guide.documents.length,'cards,',Object.keys(gyoenPhrases).length*4,'rewrites.')
