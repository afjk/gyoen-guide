#!/usr/bin/env python3
"""Rebuild trail-paths.js using the park's OSM extract and the current points.

Inputs: gyoen-osm.xml (© OpenStreetMap contributors, ODbL 1.0), points.js.
Coordinates: local metres east and north of the southwest corner.
This is a snapshot-based guide, not a general-purpose live routing service.
"""
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
import json, math, collections, heapq
dist=Path(__file__).resolve().parents[1]/'dist'
root=ET.parse(sys.argv[1] if len(sys.argv)>1 else 'gyoen-osm.xml').getroot()
def tags(n): return {t.get('k'):t.get('v') for t in n.findall('tag')}
xy={n.get('id'): (round(700+(float(n.get('lon'))-139.7101)*90520,1),round(550+(float(n.get('lat'))-35.68525)*110950,1)) for n in root.findall('node')}
tagsAt={n.get('id'): tags(n) for n in root.findall('node') if n.find('tag') is not None}
ways={n.get('id'): ([m.get('ref') for m in n.findall("nd")], tags(n)) for n in root.findall('way')}
points=json.JSONDecoder().raw_decode((dist/'points.js').read_text().split('window.points=')[1])[0]
pins={i+1:tuple(p['xy']) for i,p in enumerate(points)}
border=[xy[id] for id in ways['15772074'][0]]
def inside(x,y): return sum(1 for (a,b),(c,d) in zip(border,border[1:]) if (b>y)!=(d>y) and x<a+(c-a)*(y-b)/(d-b))%2==1
indoors={id for id,pt in xy.items() if inside(*pt)}|set(ways['15772074'][0])
highways={k:(p,t) for k,(p,t) in ways.items() if 'highway' in t and any(id in indoors for id in p)}
GATES={1:'8594482192',21:'1986327021',22:'1986321852'}
for i in [21,22]:pins[i]=xy[GATES[i]]
S=collections.defaultdict(dict)
wayids={}
def add(a,b,w):
 d=math.dist(xy[a],xy[b])
 S[a][b]=S[b][a]=d
 wayids[a,b]=wayids[b,a]=w
for w,(p,t) in highways.items():
 if t['highway'] not in ('footway','pedestrian','steps') or t.get('access') in ['private','no'] or t.get('foot')=='no' or t.get('area')=='yes' or t.get('tunnel') not in [None,'building_passage'] or t.get('name') in ['玉川上水・内藤新宿分水散歩道']:continue
 for a,b in zip(p,p[1:]):
  if a in indoors and b in indoors and all(tagsAt.get(id,{}).get('access') not in ['private','no'] for id in (a,b)):add(a,b,w)
def flood(start):
 reached={start}
 stack=[start]
 while stack:
  cur=stack.pop()
  for n in S[cur]:
   if n not in reached: reached.add(n); stack.append(n)
 return reached
component=flood(GATES[1])
def proj(q,a,b):
 dx,dy=b[0]-a[0],b[1]-a[1]
 f=min(1,max(0,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy+1e-12)))
 p=(a[0]+dx*f,a[1]+dy*f)
 return (math.dist(q,p),p)
selected={}
for i,pt in pins.items():
 if i in GATES:
  selected[i]=GATES[i]
  continue
 d,(x,y),a,b=min((*proj(pt,xy[a],xy[b]),a,b) for a in component for b in S[a] if b>a)
 p=(round(x,1),round(y,1))
 if p in (xy[a],xy[b]):n=a if xy[a]==p else b
 else:
  n='projection'+str(i)
  xy[n]=p
  component.add(n)
  w=wayids[a,b]
  del S[a][b],S[b][a]
  add(a,n,w);add(n,b,w)
 selected[i]=n
# Gate tunnels above are pedestrian passages. The beds, pond approaches
# and two southern bridges below are kept out of all suggested itineraries.
# https://fng.or.jp/shinjuku/2026/11/13/20261113-01/
# https://fng.or.jp/shinjuku/2026/11/04/20261104_02/
def shortest(start,end,seen=(),avoid=()):
 d={start:0};v={}
 queue=[(0,start)]
 while queue:
  dist,current=heapq.heappop(queue)
  if current==end:
   path=[current]
   while current!=start:current=v[current];path.append(current)
   return path[::-1]
  if dist>d[current]:continue
  for nb,w in S[current].items():
   way=wayids[current,nb]
   if way in avoid or way in ['229076842','229076844','229076841','229076846','229076852','229076849','693772495','1321874093','1321874094','1321874095','1321874098','1321874099','1321874100','1321874101','1321874102','1322002408','925872130']:continue
   step=w
   if nb in seen:step*=3
   if highways[way][1].get('highway')=='steps':step*=2
   if dist+step<d.get(nb,1e10):
    d[nb]=dist+step
    v[nb]=current
    heapq.heappush(queue,(d[nb],nb))
 raise ValueError((start,end))
def chain(stops,avoid=()):
 ids=[selected[i] if type(i)==int else i for i in stops]
 route=[ids[0]]
 for a,b in zip(ids,ids[1:]):route.extend(shortest(a,b,set(route),avoid)[1:])
 return route
def length(route):return sum(math.dist(xy[a],xy[b]) for a,b in zip(route,route[1:]))
def progress(route):
 pts=[xy[n]for n in route]
 cum=[0];near={}
 for a,b in zip(pts,pts[1:]):
  for i,q in pins.items():
   d,p=proj(q,a,b)
   if i not in near or near[i][0]>d+.01:near[i]=(d,cum[-1]+math.dist(a,p),p)
  cum.append(cum[-1]+math.dist(a,b))
 return [(i,round(m,1),round(d,1)) for i,(d,m,p) in sorted(near.items(),key=lambda item:item[1][1]) if d<=20]
def at(x,y):
 return next(n for n in S if xy[n]==(x,y))
# The forest path is a spur. Stop before its end and turn back.
last=selected[2]
prev=next(iter(S[last]))
xy['forest']=tuple(round(.6*u+.4*v,1) for u,v in zip(xy[prev],xy[last]))
del S[prev][last],S[last][prev]
add(prev,'forest',wayids[prev,last])
add('forest',last,wayids[prev,last])
selected[2]='forest'
# Internal IDs 21 and 22 are Okido and Sendagaya gates. The waypoints
# in metres select specific branches without straight-line cross-country hops.
visits={
'loop':[1,5,6,at(459.2,556.4),at(580.5,447.5),at(755.2,410.0),8,at(1127,245),9,10,at(750.7,481.9),11,12,1],
'short':[1,2,5,6,at(459.2,556.4),at(509.9,548.2),1],
'south':[21,14,9,10,at(936.3,255.7),19,16,at(785,163),17,at(715.2,347.4),at(655.3,268.4),15,22]
}
out=[]
def turn(a,b,p):return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
for name,stops in visits.items():
 r=chain(stops,{w for w,(p,t) in highways.items() if t['highway']=='steps'})
 path=[xy[n] for n in r]
 for a,b in zip(r,r[1:]):
  assert highways[wayids[a,b]][1]['highway'] in ['footway','pedestrian']
  for j in range(11):
   x,y=[a1+(b1-a1)*j/10 for a1,b1 in zip(xy[a],xy[b])]
   assert inside(x,y) or math.dist((x,y),pins[22])<12,(name,a,b,x,y)
 for k,(a,b)in enumerate(zip(path,path[1:])):
  for l,(c,d)in enumerate(zip(path,path[1:])):
   if l>=k or a in (c,d) or b in (c,d):continue
   assert not (turn(a,b,c)*turn(a,b,d)<0 and turn(c,d,a)*turn(c,d,b)<0),(name,k,l,a,b,c,d)
 station=[]
 for i,m,off in progress(r):
  if i>20:continue
  q=pins[i]
  distances=[math.dist(q,p)for p in path]
  closest=min(distances)
  assert closest<18.5
  idx=distances.index(closest)
  station.append([i,idx])
 meta={'id':name,'path':path,'stops':station}
 out.append(meta)
 print(name,round(length(r),1),'meters',len(path),'vertices',station)
 for i,k in station:print(i,round(length(r[:k+1]),1),round(math.dist(pins[i],path[k]),1),end=' | ')
 print()
header='''// Garden paths derived from © OpenStreetMap contributors, ODbL 1.0.
// Approximate walking routes, not a survey. Coordinates are east and north in metres.
window.gyoenPaths=[
'''
rows=',\n'.join(json.dumps(course,separators=(',',':')) for course in out)
(dist/'trail-paths.js').write_text(header+rows+'\n]\n')
