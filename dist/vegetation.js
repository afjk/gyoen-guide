// Tree symbols represent stands, not individual surveyed trees. The positions
// and shadows of the symbols track the orthographic view of the DEM.
function gardenObjects(scene,project,ground){
 const under=document.createElement('canvas'),over=document.createElement('canvas')
 scene.prepend(under);scene.querySelector('#surface').after(over)
 const table=[
 ['337451','498852','649b54','8db749','b4c654','f3aaba','ffcfcc','78a344'],
 ['1d5943','28734c','468747','63a343','75ad4a','64a844','428839','388149'],
 ['236349','557940','a5a438','d98527','efb83a','d24720','ed702d','d8a530'],
 ['235343','536c54','827c55','af9875','b1a289','89795e','ad9474','928668']
 ]
 let season,atlas
 function crowns(index){
  const sheet=document.createElement('canvas')
  sheet.width=8*96;sheet.height=4*96
  const g=sheet.getContext('2d')
  let seed=335260
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let c=0;c<8;c++)for(let j=0;j<4;j++){
    let base=table[index][c].match(/../g).map(t=>parseInt(t,16))
    const shade=v=>'rgb('+base.map(n=>Math.round(v>0?n+(255-n)*v:n*(1+v))).join(',')+')'
    g.save();g.translate(96*c+48,j*96+48)
    g.fillStyle=shade(-.45);g.beginPath();g.arc(0,1,33,0,Math.PI*2);g.fill()
    // A broad crown is built from successively finer leaves in the light.
    for(let direction=0;direction<19;direction++){
      const a=direction*2.39996,r=direction<11?28+rand()*3:rand()*20
      const x=r*Math.cos(a),y=r*Math.sin(a),radius=10+rand()*6
      const v=.05-(x*.005+y*.009)+rand()*.12-.06
      const gradient=g.createLinearGradient(x-4,y-radius,x+5,y+radius)
      gradient.addColorStop(0,shade(v+.22));gradient.addColorStop(.65,shade(v-.06));gradient.addColorStop(1,shade(v-.28))
      g.fillStyle=gradient;g.beginPath();g.arc(x,y,radius,0,Math.PI*2);g.fill()
      for(let q=0;q<27;q++){
       const u=rand()*Math.PI*2,k=Math.sqrt(rand())*radius
       const X=x+Math.cos(u)*k,Y=y+Math.sin(u)*k
       g.fillStyle=shade(v+.08+rand()*.32-.23+(y-Y)*.015)
       g.beginPath();g.arc(X,Y,1+rand()*2.3,0,Math.PI*2);g.fill()
      }
    }
    g.restore()
  }
  return sheet
 }
 const objects=[...landscape.trees.map(([x,y,r,t,j])=>({x,north:1100-y,r,t,j})),...landscape.buildings.map(([p,type,name])=>{
   const x=p.reduce((n,v)=>n+v[0],0)/p.length,north=1100-p.reduce((n,v)=>n+v[1],0)/p.length
   return {x,north,p,type,name}
 })]
 // Apply seasonal accents only inside the three mapped groves.
 const groves={"桜園地":[1513,1514,1515,1516,1517,1532,1533,1534,1535,1550,1551,1552,1553,1554,1555,1556,1557,1573,1574,1575,1576,1577,1578,1579,1580,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1611,1612,1613,1614,1615,1616,1617,1618,1619,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1664,1665,1666,1667,1668,1669,1670,1671,1672,1695,1696,1697,1698,1699,1700,1701,1702,1726,1727,1728,1729,1730],"モミジ山":[1621,1622,1623,1643,1644,1645,1646,1647,1648,1673,1674,1675,1676,1677,1678,1679,1703,1704,1705,1706,1707,1708,1709,1710,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1756],"ツツジ山":[1460,1461,1467,1468,1480,1489,1490,1501,1518,1519,1536,1537,1538,1539,1558,1559,1560,1581,1582,1583,1584,1585,1586,1604,1605,1606]}
 for(const [name,indices] of Object.entries(groves))for(const i of indices)objects[i].grove=name
 let mounted=null
 function paint(terrain,view,W,H,S,fast){
  const ratio=fast?1:Math.min(devicePixelRatio,2)
  function size(c){
   const w=Math.ceil(W*ratio),h=Math.ceil(H*ratio)
   if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   const g=c.getContext('2d');g.setTransform(ratio,0,0,ratio,0,0);g.clearRect(0,0,W,H)
   return g
  }
  const b=size(under),g=size(over)
  const polygon=(ctx,p,fill,line,l)=>{
   ctx.beginPath();ctx.moveTo(...p[0]);for(let i=1;i<p.length;i++)ctx.lineTo(...p[i])
   ctx.closePath();ctx.fillStyle=fill;ctx.fill()
   if(line){ctx.strokeStyle=line;ctx.lineWidth=l;ctx.stroke()}
  }
  if(mounted!==terrain.grid){
   for(const p of objects)p.h=ground(p).y
   mounted=terrain.grid
  }
  const boundary=landscape.border.map(([x,y])=>project(x,ground({x,north:1100-y}).y,y-1100))
  const rise=Math.cos(view.tilt),depth=32*S*rise
  const lower=boundary.map(([x,y])=>[x,y+depth])
  polygon(b,lower,'#9d805d')
  b.lineJoin='round'
  for(let i=1;i<boundary.length;i++){
   let [x,y]=boundary[i-1],[u,v]=boundary[i]
   if(u>x)continue
   let delta=.8+.17*(v-y)/(Math.hypot(u-x,v-y)||1)
   function band(start,end,r,g,k){
    const color='rgb('+[r,g,k].map(z=>Math.round(z*delta)).join(',')+')'
    polygon(b,[[x,y+depth*start],[u,v+depth*start],[u,v+depth*end],[x,y+depth*end]],color,color,.8)
   }
   band(0,1,186,143,98);band(.19,.84,219,181,131);band(.1,.34,192,152,96);band(0,.18,119,148,74)
  }
  polygon(b,boundary,'#73904d')
  if(terrain.photo)return
  if(!atlas)atlas=crowns(season)
  const draw=[]
  for(let p of objects){
   const [x,y]=project(p.x,p.h,-p.north),margin=(p.r?4*p.r:100)*S
   if(x<-margin||y<-margin||x>W+margin||y>H+margin)continue
   p.sx=x;p.sy=y;draw.push(p)
  }
  draw.sort((a,b)=>a.sy-b.sy)
  g.lineJoin='round';g.lineCap='round'
  for(const p of draw){
    const {sx:x,sy:y,h,r,j}=p
    let t=p.t
    if(season===0&&p.grove==='桜園地'||season===2&&p.grove==='モミジ山')t=5+(j%2)
    if(p.grove==='ツツジ山')t=season===0?5:j%2
    if(!r){
     const glass=p.type==='conservatory'||p.type==='greenhouse',large=p.type==='conservatory'
     const roof=p.name==='旧御涼亭'?'#bd5836':glass?'#c7ded3':p.name==='旧洋館御休所'?'#417369':'#776953'
     const pts=p.p.map(([a,b])=>project(a,h,b-1100))
     const high=(large?12:glass?4:6)*rise*S
     const top=pts.map(([u,v])=>[u,v-high])
     for(let i=1;i<pts.length;i++)if(pts[i][0]<pts[i-1][0])polygon(g,[pts[i-1],pts[i],top[i],top[i-1]],glass?'#7da19d':'#fff2d2','#786e54',.5)
     polygon(g,top,roof,glass?'#669c9c':'#534f40',.6)
     if(glass){
      g.save();g.clip()
      for(let k=-60;k<62;k+=large?4:6){
       let a=project(p.x+k,h,-p.north-50),b=project(p.x+k,h,-p.north+50)
       g.beginPath();g.moveTo(a[0],a[1]-high);g.lineTo(b[0],b[1]-high);g.lineWidth=.8*S;g.strokeStyle='#ffffffc0';g.stroke()
      }
      g.restore()
     }else{
      polygon(g,top.map(([u,v])=>[x+(u-x)*.76-1,y-high+(v-y+high)*.76-1.6*S*rise]),p.name==='旧御涼亭'?'#e78c53':'#ffffff44')
     }
     continue
    }
    const R=r*S,cy=y-R*rise*1.55
    if(!fast&&R>4){
      g.fillStyle='#61513e';g.fillRect(x-R*.105,cy,R*.21,y-cy)
    }
    if(season===3&&t>=2){
      g.strokeStyle=['#5f533d','#806c50','#806e50','#8e7d5d'][j];g.lineWidth=Math.max(.68,R*.11)
      g.beginPath();g.moveTo(x,y);g.lineTo(x,cy-R*.79)
      for(let k=0;k<7;k++){const a=2.4*k+j;g.moveTo(x,cy);g.lineTo(x+Math.cos(a)*R*.7,cy+Math.sin(a)*R*.72-R*.4)}
      g.stroke()
    }else g.drawImage(atlas,96*t,96*j,96,96,x-R*1.08,cy-R*1.2,R*2.16,R*2.35)
  }
 }
 return {paint,season(i){season=i;atlas=null}}
}
