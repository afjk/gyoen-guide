window.guideView=answer=>{
 const {index:i,pair,section,card,topic}=answer
 const shot=(span,tilt,yaw=0,center,trace)=>({span,tilt,yaw,center,trace})
 const a=anchors
 const vista=shot(1240,1.07,-.58,[722,590],[a[0],a[9]])
 const ponds=shot(1100,1.1,-.35,[640,439],[a[4],a[3],a[6],a[7]])
 const formal=shot(345,1.48,-.74,[1048,321])
 if(section&&pair)return {pair,first:{section:true,comparePins:true}}
 if(pair)return {pair,first:'above'}
 if(topic==='vista')return {pair:[0,9],first:vista}
 if(topic==='ponds')return {pair:[4,7],first:ponds}
 if(topic==='gardens')return {pair:[9,2],first:shot(1280,1.22,-.32,[700,510],[a[9],a[10],a[2]])}
 if(!points[i])return
 const view=[
  shot(480,1,-.25),shot(345,.86,.35),shot(436,1.13,-.3,[417,554]),
  shot(237,.74,-.45),shot(357,.9,-.48,[363,566]),shot(208,.87,-.08),
  shot(435,.87,-.53),shot(378,1.05,-.1),shot(318,.73,.8,[1054,315]),
  formal,shot(635,.92,-.7),shot(230,.89,.17),shot(286,.89,-.15),shot(285,1.1,.48),
  shot(310,.94,-.4),shot(279,1.01,.26),shot(251,.89,.3),
  shot(347,1.08,-.2),shot(211,.87,-.5),shot(228,1.16,.35)
 ]
 if(answer.view)return {first:answer.view}
 if(card==='intro'||answer.opening){
  const follow={
   0:[/じつは|バラ花壇/,vista],2:[/木の陰|さっき/,shot(365,.81,.22,[395,568])],
   3:[/ここは|旧御凉亭/,shot(186,.96,.12)],4:[/風のない/,shot(247,1.04,.31)],
   6:[/池の向こう/,shot(361,1.07,-.23,[789,372])],
   7:[/ほとり|メタセコイア/,shot(322,.93,-.54,[909,277])],
   8:[/横にずれる/,formal],9:[/両側|左右/,shot(395,1.15,-.14,[1045,325])],
   10:[/遠く/,shot(735,1.12,-.38)],11:[/温室|平屋/,shot(338,1.15,-.18,[856,725])],
   12:[/熱帯/,shot(196,1.28,-.25)],13:[/高遠藩/,shot(225,.93,.07)]
  }
  const [when,next]=follow[i]||[]
  // Use the card's second sentence as the camera cue in English.
  // A spoken GPS preface must not advance the camera early.
  if(next&&window.guideLang==='en'){
   const cue=points[i].intro.split(/[.!?]\s+(?=[A-Z0-9“])/)[1]
   if(cue)return {first:view[i],when:{test:text=>text.includes(cue)},next}
  }
  return {first:view[i],when,next}
 }
 if(card==='look'||card==='why')return {first:i===0?vista:i===9?formal:{...view[i],tilt:1.26,yaw:view[i].yaw+.32}}
}
