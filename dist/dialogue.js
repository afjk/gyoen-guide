/* The same Japanese source cards feed direct replies, local retrieval and narration. */
window.guide=(()=>{
 const keys=['intro','detail','why','look','season']
 const documents=[...faq.map(({key,title,text})=>({loc:0,key,title,text}))]
 points.forEach((p,i)=>keys.forEach((key,n)=>documents.push({loc:i+1,key,title:n?p.qs[n-1]:p.name+'はどんなところ？',text:p[key]})))
 // Use the garden's calendar even when the visitor is in a different time zone.
 const seasonAt=(date=new Date())=>{
   const month=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Tokyo',month:'numeric'}).format(date))
   return ['winter','spring','summer','autumn'][Math.floor(month%12/3)]
 }
 const seasonTopic={spring:'sakura',summer:'summer',autumn:'autumn',winter:'winter'}
 const stops=[1,2,5,6,3,4,18,7,17,15,16,19,8,10,9,14,20,13,12,11].map(n=>n-1)
 const pronunciations=points.map(p=>[p.name,p.kana.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))])
 return {documents,keys,seasonAt,seasonTopic,season:seasonAt(),stops,pronunciations}
})()
