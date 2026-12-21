// Paths and stops are on mapped paths, independent of the landmark pins.
// Retain the actual path between stops for terrain projection and simulated GPS.
window.gyoenTrails=(()=>{
 const specs={
  loop:{name:'三庭園めぐり',badge:'三庭園',from:'新宿門',to:'新宿門',
   description:'日本庭園の池から、整形式庭園の並木、風景式庭園の芝生へ。'},
  short:{name:'日本庭園さんぽ',badge:'日本庭園',from:'新宿門',to:'新宿門',
   description:'母と子の森や上の池を訪ね、日本庭園を楽しむ短い周回。'},
  south:{name:'並木と花めぐり',badge:'並木と花',from:'大木戸門',to:'千駄ヶ谷門',
   description:'玉藻池、プラタナス並木、擬木橋を経て、モミジ山・ツツジ山から桜園地へ。'},
  reverse:{name:'並木と花めぐり',badge:'並木と花',from:'千駄ヶ谷門',to:'大木戸門',
   description:'桜園地からツツジ山、モミジ山、擬木橋、プラタナス並木を経て、玉藻池へ。'}
 }
 const distance=(a,b)=>Math.hypot(b.x-a.x,b.north-a.north)
 function leg(path,index){
  let length=0
  const steps=path.map((p,i)=>i?(length+=distance(path[i-1],p)):0)
  function sample(t){
   if(t<=0||!length)return path[0]
   if(t>=1)return path.at(-1)
   const metres=t*length,i=steps.findIndex(s=>s>=metres)
   const a=path[i-1],b=path[i],u=(metres-steps[i-1])/(steps[i]-steps[i-1])
   return {x:a.x+u*(b.x-a.x),north:a.north+u*(b.north-a.north)}
  }
  return {path,index,length,sample,duration:Math.max(1200,Math.min(12000,length*35))}
 }
 function build({id,path:raw,stops}){
  const path=raw.map(([x,north])=>({x,north}))
  const areas={},legs=[]
  let first=0
  for(const [number,vertex] of stops){
   areas[number]={...path[vertex],radius:20}
   legs.push(leg(path.slice(first,vertex+1),number-1))
   first=vertex
  }
  if(first<path.length-1)legs.push(leg(path.slice(first),-1))
  const metres=legs.reduce((s,p)=>s+p.length,0)
  const label='約'+(metres/1000).toFixed(1)+' km'
  const minutes=Math.round(metres/250)*5
  return {id,...specs[id],path,legs,areas,metres,label,minutes,order:stops.map(([n])=>n-1)}
 }
 const courses=gyoenPaths.map(build),south=gyoenPaths.find(c=>c.id==='south')
 courses.push(build({id:'reverse',path:[...south.path].reverse(),
   stops:[...south.stops].reverse().map(([n,i])=>[n,south.path.length-1-i])}))
 const get=id=>courses.find(c=>c.id===id)||null
 return {get,courses,current:null}
})()

// Selecting a line is independent of permission to use location or a microphone.
window.makeTrailPicker=function(map,selected,onChange){
 const by=id=>document.getElementById(id)
 const dialog=by('trails'),open=by('trail-open'),options=by('trail-options')
 const list=by('list'),buttons=[...list.children],pins=[...by('pins').children]
 const items=new Map()
 const icon=(c)=>{
   // Use the same vectors as the map. Retain north-up orientation here.
   const path=c.path.map(({x,north})=>x+','+(1100-north)).join(' ')
   const border=landscape.border.map(p=>p.join(',')).join(' ')
   const a=c.path[0]
   return '<svg class="course-mini" viewBox="100 110 1160 880" aria-hidden="true"><polygon points="'+border+'"/><polyline points="'+path+'"/><circle cx="'+a.x+'" cy="'+(1100-a.north)+'" r="52"/></svg>'
 }
 const routeEnds=c=>c.from===c.to?c.from+'発着':c.from+' → '+c.to
 const format=c=>c.label+' ・ 約'+c.minutes+'分'
 const {get}=gyoenTrails
 const summary=c=>icon(c)+'<span class="trail-text"><b>'+c.name+'</b><span class="trail-length">'+format(c)+'</span><span class="trail-ends">'+routeEnds(c)+'</span><small>'+c.description+'</small></span>'
 for(const c of [get('loop'),get('short'),get('south')]){
   const multi=c.id==='south'
   const box=document.createElement(multi?'div':'button')
   box.className='trail-option'
   box.innerHTML=summary(c)
   options.append(box)
   const actions=document.createElement('div')
   if(multi){
     actions.className='course-ends'
     box.append(actions)
     box.querySelector('.trail-ends').textContent='大木戸門 ⇄ 千駄ヶ谷門'
   }
   for(const item of multi?[c,get('reverse')]:[c]){
     const b=multi?document.createElement('button'):box
     if(multi){b.textContent=item.from+'から';actions.append(b)}
     b.type='button';b.id='trail-'+item.id
     b.onclick=()=>choose(item)
     b.setAttribute('aria-pressed','false')
     items.set(item,b)
   }
 }
 function display(course,fit=false){
   gyoenTrails.current=course
   const enabled=!!course
   open.toggleAttribute('data-active',enabled)
   open.setAttribute('aria-label',course?course.name+'の散策ルートを変更':'散策ルートを選ぶ')
   by('trail-label').textContent=course?course.badge:'散策ルート'
   for(const [item,b] of items)b.setAttribute('aria-pressed',String(item===course))
   by('trail-clear').hidden=!enabled
   by('starters').hidden=enabled
   by('course-info').hidden=!enabled
   by('spot-title').textContent=enabled?'ルート順の見どころ':'ガイド地点'
   by('spot-count').textContent=enabled?course.order.length+'か所':'全'+points.length+'か所'
   list.toggleAttribute('data-routed',enabled)
   const order=course?.order||[]
   const rest=buttons.map((_,i)=>i).filter(i=>!order.includes(i))
   for(const [i,b] of buttons.entries()){
     b.classList.toggle('on-trail',order.includes(i))
     pins[i].classList.toggle('off-trail',enabled&&!order.includes(i))
     pins[i].classList.toggle('origin-pin',enabled&&course.from===course.to&&i===order[0])
   }
   list.replaceChildren(...order.map(i=>buttons[i]))
   if(course){
     by('course-name').textContent=course.name
     by('course-time').textContent=routeEnds(course)+'　'+format(course)
     const other=document.createElement('span')
     other.className='more-spots'
     other.textContent='ほかの見どころ'
     list.append(other)
   }
   list.append(...rest.map(i=>buttons[i]))
   by('cover').scrollTop=0
   const url=new URL(location.href)
   if(course)url.searchParams.set('route',course.id)
   else url.searchParams.delete('route')
   if(url.href!==location.href)try{history.replaceState(history.state,'',url)}catch{}
   map.setTrail(course?.path,fit)
 }
 function choose(c){
   dialog.close()
   onChange(c)
   if(!by('chat').hidden)by('all').click()
   display(c,true)
 }
 open.onclick=()=>{dialog.showModal();dialog.scrollTop=0}
 by('trail-dismiss').onclick=()=>dialog.close()
 by('trail-clear').onclick=()=>choose(null)
 if(selected)display(selected,true)
 return {display,get current(){return gyoenTrails.current},get open(){return dialog.open}}
}
