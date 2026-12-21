// Local equirectangular grid in metres. The ground and textures share this projection.
window.GyoenGeo=(()=>{
 const toLocal=(lon,lat)=>[lon,lat].every(Number.isFinite)?[700+(lon-139.7101)*90520,550+(lat-35.68525)*110950]:null
 const toGPS=(x,north)=>[x,north].every(Number.isFinite)?[139.7101+(x-700)/90520,35.68525+(north-550)/110950]:null
 function isOffSite(lon,lat,accuracy){
  const p=toLocal(lon,lat)
  if(!p||!Number.isFinite(accuracy)||accuracy<0)return false
  const x=p[0],y=1100-p[1]
  let inside=false,nearest=Infinity
  for(let i=1;i<landscape.border.length;i++){
   const [a,b]=landscape.border[i-1],[c,d]=landscape.border[i]
   if((b>y)!=(d>y)&&x<a+(c-a)*(y-b)/(d-b))inside=!inside
   const t=Math.min(1,Math.max(0,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2||1)))
   nearest=Math.min(nearest,Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t))
  }
  return !inside&&nearest>accuracy+6
 }
 return {toLocal,toGPS,isOffSite}
})()
