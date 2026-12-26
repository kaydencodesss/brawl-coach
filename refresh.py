"""Collect public aggregate figures only. Retain the last usable component on failure."""
from html.parser import HTMLParser
from urllib.request import urlopen,Request
from urllib.parse import urljoin,urlparse
import re, json, datetime, pathlib
class Page(HTMLParser):
 def __init__(self,url):
  super().__init__()
  self.links=[]; self.words=[]; self.skip=False; self.anchor=None
  with urlopen(Request(url,headers={'User-Agent':'BrawlCoach/3.7 (+https://github.com/kaydencodesss/brawl-coach)'}),timeout=20) as r:
   self.feed(r.read(7000000).decode('utf8','replace'))
  self.text=' '.join(' '.join(self.words).split())
 def handle_starttag(self,t,a):
  if t in ('script','style'):self.skip=True
  if t=='a':self.anchor=(dict(a).get('href',''),len(self.words))
 def handle_endtag(self,t):
  if t in ('script','style'):self.skip=False
  if t=='a' and self.anchor:
   href,i=self.anchor
   self.links.append((href,' '.join(' '.join(self.words[i:]).split())))
   self.anchor=None
 def handle_data(self,s):
  if not self.skip:self.words.append(s)
path=pathlib.Path('feed.json')
out=json.loads(path.read_text()) if path.exists() else {}
now=datetime.datetime.now(datetime.timezone.utc).isoformat()
def snapshot():
 r=out['ranked']
 return dict(checked=r['checked'],season=r['value']['season'],maps={m:[row[:3] for row in rows] for m,rows in r['value']['maps'].items()})
previous=snapshot() if out.get('ranked') else None
def save(k,v):
 out[k]={'checked':now,'value':v}
 print(k,'ok')
try:
 p=Page('https://brawlzone.net/ranked')
 print(p.text[420:670])
 age=re.search(r'Sampled ([^•]{1,36}?(?:ago|just now))',p.text,re.I)
 if not age or not re.search('minute|hour|second|just now',age[1],re.I):raise ValueError('Missing or stale sample clock')
 season=int(re.search(r'season\s+(\d+)',p.text,re.I)[1])
 data={}
 for href,name in p.links:
  if '/maps/' not in href or not name or len(name)>45:continue
  match=re.search(re.escape(name)+r'.{0,80}?([\d,]+) ranked battles.{0,55}?brawlers seen(.{0,450}?)Best trio',p.text,re.I)
  if not match:continue
  rows=re.findall(r'(?<![\d.])[123]\s+([\w.& -]{2,28}?)\s+([\d,]+) battles here\s*([\d.]+)\s*%',match[2])
  if rows:data[name]=[[b,int(n.replace(',','')),float(w)] for b,n,w in rows]
 import time
 details={}
 for href,name in p.links:
  if name not in data or name in details or not href.startswith('/maps/'):continue
  try:
   time.sleep(.45)
   u='https://brawlzone.net'+href
   page=Page(u)
   t=page.text

   picks=[]
   for _,s in page.links:
    m=re.match(r"^\d+\s+(.{1,32}?)\s+([\d,]+) decided battles\s*·\s*([\d.]+)\s*%\s*raw\s*([\d.]+)",s)
    if m:picks.append([m[1],int(m[2].replace(',','')),float(m[4]),float(m[3])])
   ranks={}
   band=t.partition('Best picks by rank')[2].partition('Best Ranked trios')[0]
   for start,end in [('Mythic','Legendary'),('Legendary','Masters to Pro'),('Masters to Pro',None)]:
    region=band.partition(start)[2]
    if end:region=region.partition(end)[0]
    top=re.findall(r"(?:^|\s)[1-5]\s+([\w.' &-]{1,32}?)\s+([\d.]+)\s*%",region)
    if len(top)==5 and all(0<float(w)<=100 for _,w in top):
     ranks[start]=[[b.strip(),float(w)] for b,w in top]
   trios=[]
   for a,n,players,w in re.findall(r"(?<![\d.])[1-5]\s+([\w.' &-]+ · [\w.' &-]+ · [\w.' &-]+)\s+([\d,]+) games · ([\d,]+) players\s*([\d.]+)",t):
    trios.append([a.strip().split(' · '),int(n.replace(',','')),float(w)])
   vs=[]
   section=t.partition('than usual.')[2].partition('Only matchups')[0]
   for a,v,b,n,d in re.findall(r"([\w.' &-]+?) (beats|loses to) ([\w.' &-]+?) ([\d,]+) battles here\s*([+−-]\s*[\d.]+)",section):
    pair=[a.strip(),b.strip()]
    if pair[0].casefold()==pair[1].casefold():continue
    if v=='loses to':pair.reverse()
    vs.append(pair+[int(n.replace(',','')),d.replace(' ','')])
   if len(picks)>=3:
    data[name]=picks
    details[name]=dict(url=u,trios=trios,vs=vs,ranks=ranks)
  except Exception as e:print(name,e)
 print('Detailed maps',len(details),'Rank bands',sum(len(d['ranks']) for d in details.values()))
 if len(data)>=12 and details:save('details',details)
 if len(data)>=12:save('ranked',{'age':age[1] if age else '', 'season':season,'maps':data})
 else:print('Incomplete map sample',len(data))
except Exception as e:print('Ranked unavailable',e)
try:
 p=Page('https://brawlzone.net/ranked/stats')
 bans={}
 for url,s in p.links:
  if '/brawlers/' in url and re.fullmatch(r'\d+(?:\.\d+)?\s*%',s):
   bans[url.rstrip('/').split('/')[-1]]=float(s.strip('% '))
 if len(bans)>=5 and 'Mythic and up' in p.text:save('bans',bans)
 else:print('Bans unavailable',p.text[:240])
except Exception as e:print('Bans unavailable',e)
try:
 base='https://supercell.com/brawlstars/en/blog/'
 p=Page(base)
 links={}
 for href,title in p.links:
  u=urljoin(base,href)
  if urlparse(u).hostname=='supercell.com' and '/blog/' in u and re.search('release notes|balance changes|maintenance|patch notes',title,re.I) and 16<len(title)<200:
   links[u]=title
 if links:save('news',list(links.items())[:8])
except Exception as e:print('News unavailable',e)
# Independently date the secondary index and each map. Only follow known map URLs.
def ninja_date(page,index=False):
 text=page.text
 heading='Best Brawlers in Ranked' if index else r'Best Brawlers for [^()]{1,100}'
 stamp=re.search(heading+r'\s*\(Updated (\w+ \d{1,2})\)',text)
 if not stamp:raise ValueError('No dated ranking')
 today=datetime.datetime.fromisoformat(now).date()
 day=datetime.datetime.strptime(stamp[1]+' '+str(today.year),'%b %d %Y').date()
 if day>today+datetime.timedelta(days=1):day=day.replace(year=day.year-1)
 if not 0<=(today-day).days<=2:raise ValueError('Outside freshness window')
 return day.isoformat()+'T00:00:00Z'

def ninja_bans(page):
 block=page.text.rpartition('Most banned in Ranked')[2].split('Show all')[0]
 bans={}
 for i,b,pct in re.findall(r'(?:^|\s)([1-6])\s+([\w. &\x27-]{1,26}?)\s+([\d.]+)\s*%',block):
  if 0<float(pct)<=100:bans[b]=float(pct)
 if len(bans)<3:raise ValueError('Incomplete ban table')
 return bans

def ninja(page):
 from urllib.parse import unquote
 import time
 checked=ninja_date(page,True)
 names={re.sub('[^a-z0-9]','',m.lower()):m for m in out['ranked']['value']['maps']}
 rows={};links={};active=None
 for href,title in page.links:
  u=urljoin('https://brawltime.ninja/',href)
  parsed=urlparse(u)
  if parsed.netloc!='brawltime.ninja' or parsed.scheme!='https':continue
  path=parsed.path.rstrip('/')
  if '/map/' in path:
   slug=re.sub('[^a-z0-9]','',unquote(path.split('/')[-1]).lower())
   active=names.get(slug)
   if active and re.fullmatch('/tier-list/mode/[a-z-]+/map/[^/]+',path):
    links[active]='https://brawltime.ninja'+path
   continue
  if '/brawler/' not in path:continue
  who=unquote(path.split('/')[-1]).replace('-',' ')
  hit=re.fullmatch(r'\+([\d.]+)\s*%',title.strip())
  if active and hit and 0<float(hit[1])<=50:rows.setdefault(active,{})[who]=float(hit[1])
 good={m:list(r.items())[:3] for m,r in rows.items() if len(r)>=3}
 if len(good)<6:raise ValueError('Incomplete ranked index')
 previous=out.get('ninja',{})
 if previous.get('checked','')>checked:raise ValueError('Older index')
 local={m:v for m,v in previous.get('value',{}).get('byMap',{}).items() if m in names.values()}
 out['ninja']={'checked':checked,'fetched':now,'value':dict(maps=good,bans=ninja_bans(page),byMap=local)}
 end=time.monotonic()+75
 for m,u in list(links.items())[:32]:
  if time.monotonic()>end:break
  try:
   time.sleep(.65)
   detail=Page(u)
   stamp=ninja_date(detail)
   if stamp>=local.get(m,{}).get('checked',''):
    local[m]=dict(checked=stamp,fetched=now,bans=ninja_bans(detail),url=u)
  except Exception as e:
   print('Secondary map',m,e)
   if getattr(e,'code',None) in (403,429):break
 print('Secondary maps',len(good),'ban tables',len(local))
try:ninja(Page('https://brawltime.ninja/tier-list/ranked'))
except Exception as e:print('Secondary rankings unavailable',e)
# Retain a rolling series of like-for-like map results across feed updates.
if out.get('ranked',{}).get('checked')==now:
 series=out.get('daily',[])
 if previous and not any(s["checked"]==previous["checked"] for s in series):series.append(previous)
 series=[s for s in series if s['checked']!=now]
 out['daily']=(series+[snapshot()])[-32:]

out['attempt']=now
# Both catalog sources expose the same list envelope. Keep the last good
# snapshot on failure. A catalog fetch says nothing about Ranked win rates.
for provider,url in [('BrawlAPI','https://api.brawlapi.com/v1/brawlers'),('Brawlify','https://api.brawlify.com/v1/brawlers')]:
 try:
  with urlopen(Request(url,headers={'User-Agent':'BrawlCoach/3.7 (+https://github.com/kaydencodesss/brawl-coach)'}),timeout=15) as r:
   items=json.load(r)['list']
  gear={str(b['id']):[[[i['name'],(i.get('description') or '')[:320]] for i in b[k]] for k in ('gadgets','starPowers')] for b in items if b.get('gadgets') and b.get('starPowers')}
  if len(gear)<=80:raise ValueError('Incomplete ability catalog')
  save('gear',gear)
  out['gear']['source']=provider
  print('Ability catalog',provider,len(gear))
  break
 except Exception as e:print('Build catalog unavailable',provider,e)
path.write_text(json.dumps(out,ensure_ascii=False,indent=1))
