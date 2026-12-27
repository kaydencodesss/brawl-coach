const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const elements={},store={};
function element(id=''){
return elements[id]??=( {id,value:'',classList:{toggle(){}},dataset:{},scrollTop:0,setAttribute(n,v){this[n]=v},blur(){},addEventListener(){},insertAdjacentHTML(){},getBoundingClientRect(){return {bottom:20}},showModal(){this.open=true},close(){this.open=false},append(){},remove(){}})
}
const ctx={localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},document:{getElementById:element,querySelector:element,querySelectorAll:()=>[],addEventListener(){},createElement:()=>element('new')},window:{innerWidth:390},navigator:{},setTimeout(){},clearTimeout(){},console,AbortSignal,AbortController,fetch:async()=>({ok:false}),assert};
const base='brawl_coach_pwa/brawl_coach_pwa/';
ctx.TEST=JSON.parse(fs.readFileSync(process.argv[2]||'feed.json'));
const js=['roster.js','app.js'].map(f=>fs.readFileSync((process.argv[3]||base)+f,'utf8')).join('\n');
vm.runInNewContext(js+`
function replay(mode,map,allies,enemies,target=8){
 state.mode=mode;state.map=map;state.target=target;state.slots.fill(null);
 for(let [group,i] of [[allies,6],[enemies,9]])group.forEach((n,j)=>state.slots[i+j]=findB(n).id);
 return analysis()
}
const names=list=>list.slice(0,5).map(x=>x.b.name);
const rated=(l,n)=>l.find(x=>x.b.name===n);
weight=false;
// Partial drafts reconstructed from public reports, not measured outcomes.
// reddit.com/r/BrawlStarsCompetitive/comments/1gir7ts — map unspecified.
let bait=replay('Other','Unknown',['Colette'],['Frank','Gale'],7);
assert(rated(bait,'El Primo').risks.some(x=>x.includes('Gale')));
assert(rated(bait,'Griff').why.some(x=>x.includes('already covered')));
// reddit.com/r/BrawlStarsCompetitive/comments/1y8ww5m — Triple Dribble
let aggro=replay('Brawl Ball','Triple Dribble',['Lumi','Bo'],['Fang','Sam','Draco']);
assert(names(aggro).some(n=>traits.pressure.has(n)));
assert(rated(aggro,'Griff').score>rated(aggro,'Juju').score);
// reddit.com/r/BrawlStarsCompetitive/comments/1l1n4lm — map unspecified.
let defend=replay('Other','Unknown',['Belle','Mr. P'],['Gene','Kenji','Max']);
assert(names(defend).some(n=>traits.stop.has(n)));
console.log('Scenario options',names(bait),names(aggro),names(defend));
let heist=replay('Heist','Bridge Too Far',['Byron','Belle'],['Edgar','Rico','Jessie']);
assert(names(heist).some(n=>traits.safe.has(n)));
let first=replay('Bounty','Shooting Star',[],[],6);
assert(names(first).some(n=>reach(findB(n))));
assert(rated(first,'Edgar').risks.length);
weight=true;feed=TEST;
const now=new Date().toISOString();for(const k of ['ranked','bans','details'])feed[k].checked=now;console.log(rotation().length,fresh('ranked'));
let preview=replay('Bounty','Hideout',[],[],6);
assert(rated(preview,'Sprout').risks.some(r=>r.includes('dive opening')));
assert(rated(replay('Bounty','Hideout',['Sprout'],['Hank'],7),'Gale').why.some(r=>r.includes('Protects Sprout')));
assert(rated(replay('Heist','Safe Zone',['Colt'],['Amber'],7),'Cordelius').why.some(r=>r.includes('Defends while')));
const zone=replay('Hot Zone','Unknown',['Spike','Tara'],['Hank','Penny','Dynamike']);
assert(rated(zone,'Frank').why.some(r=>r.includes('occupy')));
assert(!rated(replay('Hot Zone','Unknown',['Spike','Tara'],['Hank','Penny','Colette']),'Frank').why.some(r=>r.includes('occupy')));
for(const rank of ['Overall','Mythic','Legendary','Masters to Pro']){
 const chart=rotationBoard('All modes',rank);
 assert(chart.coverage>0&&chart.total>0&&chart.list.length===roster.length);
 assert(chart.list.every(x=>x.results.length?x.tier!=='?':x.tier==='?'));
 assert(rotationBoard('Heist',rank).list.every(x=>x.results.every(r=>r.m.mode==='Heist')))
}
tierBoard();assert($('tierRows').innerHTML.includes('S tier'));
console.log('Creator scenario and season board checks passed');
state.first=true;state.slots.fill(null);state.target=6;const expected=analysis()[0].b.id;assign(expected);assert.equal(pickHistory()[0].top[0],expected);state.slots[0]=findB('Bo').id;assert.equal(pickHistory().length,0);state.slots.fill(null);state.decisions={};
const beforePractice=JSON.stringify(state);
practice(0,'Colt');assert($('body').innerHTML.includes('Same pick'));
practice(1,'Grom');assert($('body').innerHTML.includes('Different choice'));
for(const b of roster)counters(b.name,true);
planner();trends();assert.equal(JSON.stringify(state),beforePractice);
assert(!validPair(['Bo','bo',100]));
assert.deepEqual(movements({maps:{X:[['Bo',500,50]]}},{maps:{X:[['Bo',600,52]]}})[0].delta,2);
feed.ninja={checked:now,value:{...ninjaSeed.value,maps:{...ninjaSeed.value.maps,'Flaring Phoenix':[['Grom',7.5]]}}};
state.rank='Blend';state.plan=null;
let open34=replay('Knockout','Flaring Phoenix',[],[],6);
assert(rated(open34,'Grom').why.some(x=>x.includes('Ninja')));
assert(rated(open34,'Barley').risks.some(x=>x.includes('Save throwers')));
state.target=0;state.plan=findB('Grom').id;
assert(!analysis().some(x=>x.b.name==='Grom'));
state.plan=null;
// Personal context is local, source-isolated, sample-limited and independent
// of the confidence rating. Simulated fixtures only.
{
 const savedState=JSON.stringify(state),tag='PYY',now=Date.now(),id=findB('Colt').id;
 const game=(i,changes={})=>({origin:'Synced',t:new Date(now-(i+1)*3600000).toISOString(),r:'victory',type:'soloRanked',map:'Bridge Too Far',brawler:'Colt',board:{mode:'heist',id,allies:'1.2.3',enemies:[findB('Piper').id,8,9].join('.')},...changes});
 const p={manual:[],games:Array.from({length:8},(_,i)=>game(i)),history:[]};
 const persist=()=>save('player3_'+tag,p);
 save('bc3tag',tag);save('personal_'+tag,false);persist();
 const options=(target=6)=>rated(replay('Heist','Bridge Too Far',[],[],target),'Colt');
 const off=options();assert.equal(off.personalDelta,0);
 save('personal_'+tag,true);
 const on=options();assert(on.personalDelta>0&&on.personalDelta<1.5);assert.equal(on.evidence.level,off.evidence.level);assert(on.score>off.score);
 assert(on.why.some(s=>s.includes('Your form · Synced · this map')));
 assert.equal(options(0).personalDelta,0);assert.equal(options(9).personalDelta,0);
 assert.equal(learningRows({games:[game(1),game(1),game(1,{r:'draw'}),game(2,{type:'friendly'}),game(3,{origin:'Imported'}),game(4,{t:new Date(now-29*864e5).toISOString()}),game(5,{t:new Date(now+864e5).toISOString()}),game(6,{board:null,brawler:undefined})]},'Synced').length,1);
 assert.equal(learningRows({games:[game(1),game(1.1)]},'Synced').length,1);
 const partial=game(1,{board:null,mode:'heist'}),missing={...partial,brawler:undefined,confirmed:id};
 assert.equal(learningRows({games:[missing]},'Synced').length,0);
 assert.equal(learningRows({games:[missing]},'Manual')[0].id,id);
 assert.equal(learningRows({games:[partial]},'Synced')[0].vs.length,0);
 assert.equal(learningRows({games:[partial,game(1.1)]},'Synced').length,1);
 assert.equal(learningRows({games:[partial],boards:[{map:partial.map,t:now-7201000,allies:[],enemies:[]}]},'Synced').length,0);
 const ownItem={battleTime:partial.t,event:{mode:'heist',map:partial.map},battle:{type:'ranked',result:'victory',players:[{tag:'#PYY',brawler:{id}}]}};
 const ownGame=mergeLog([],[ownItem],tag);
 assert.equal(learningRows({games:ownGame},'Synced')[0].mode,'heist');
 assert.equal(battlePick({brawler:{name:'Shelly',id}}),undefined);
 p.games=p.games.map(g=>({...g,r:'defeat'}));persist();assert(options().personalDelta<0);
 p.games=p.games.slice(0,4);persist();assert.equal(options().personalDelta,0);
 p.games=Array.from({length:10},(_,i)=>game(i,{origin:'Imported'}));persist();
 assert.equal(options().personalDelta,0);save('formSource_PYY','Imported');assert(options().personalDelta>0);
 state.map='Hot Potato';assert.equal(formSignal(personal(),id,[]).scope,'Heist');
 assert(formSignal(personal(),id,[findB('Piper')]).scope.includes('Piper'));
 p.manual=Array.from({length:12},(_,i)=>({t:now-i*60000,r:'victory',boardId:'manual'+i,pick:{id},map:'Bridge Too Far',mode:'Heist'}));persist();
 save('formSource_PYY','Manual');assert(options().personalDelta>0);
 p.manual=p.manual.map(g=>({...g,boardId:'one'}));persist();assert.equal(options().personalDelta,0);
 learningPanel();assert($('body').innerHTML.includes('eligible results'));$('toggle38').onclick();assert(!personal().enabled);closePanel();
 save('formSource_PYY','Synced');save('bc3tag','');save('player3_PYY',{games:[],history:[],manual:[]});state=JSON.parse(savedState);
 console.log('V3.8 map, mode, opponent, source isolation, stale data, duplicate rounds and switch checks passed')
}
delete feed.ninja;
console.log('Practice, counters, plans, trends and opt-in fixtures passed');
state.rank='Masters';
const mapTest="Belle's Rock";
let opts36=replay('Knockout',mapTest,[],[],6);
assert(rated(opts36,'Grom').risks.some(s=>s.includes('Dive picks')));
assert(rated(replay('Knockout',mapTest,['Barley'],[],7),'Grom').unsafe);
assert(rated(replay('Brawl Ball','Center Stage',[],['Colette','Gale'],6),'Frank').unsafe);
assert(rated(replay('Heist','Bridge Too Far',['Gene','Gus'],['Bibi','Edgar','Piper']),'Poco').unsafe);
assert(rated(replay('Bounty','Shooting Star',['Buzz','Bull'],[]),'Jacky').unsafe);
assert(!replay('Heist','Bridge Too Far',['Gene','Gus'],['Bibi','Edgar','Piper']).slice(0,3).some(x=>x.unsafe));
const old36=new Date(Date.now()-4*864e5).toISOString();
feed.ninja={checked:now,value:{...ninjaSeed.value,byMap:{[mapTest]:{checked:now,bans:{Edgar:61.5,Gene:13,Bea:5},url:'https://brawltime.ninja/tier-list/mode/knockout/map/Belle%27s-Rock'}}}};
assert(rated(replay('Knockout',mapTest,[],[],0),'Edgar').why.some(s=>s.includes('61.5% banned here')));
$('coach').onclick();assert($('body').innerHTML.includes('confidence'));meta(1);assert($('body').innerHTML.includes('61.5%'));closePanel();
assert(assess({record:['Edgar',500,55],placements:[{wr:51}],boost:true,hits:1,total:1}).level==='High');
assert(assess({record:['Edgar',500,55],placements:[{wr:51}],boost:true,hits:0,total:1}).level==='Low');
feed.ranked.checked=old36;feed.details.checked=old36;
assert(!canWeight());assert(!tierSignals().length);
feed.ranked.checked=feed.details.checked=now;
const seedDate=ninjaSeed.value.byMap[mapTest].checked;
ninjaSeed.value.byMap[mapTest].checked=feed.ninja.value.byMap[mapTest].checked=old36;
assert(!mapBans());assert(!rated(analysis(),'Edgar').why.some(s=>s.includes('banned here')));
ninjaSeed.value.byMap[mapTest].checked=seedDate;
for(const m of rotation()){
 replay(m.mode,m.name,[],[],6);
 const pair=detail()?.vs?.[0];if(!pair)continue;
 const [w,l]=pair;
 const a=rated(replay(m.mode,m.name,[],[l],6),findB(w).name);
 assert(a.why.some(s=>s.startsWith('Favorable vs ')));
 assert(a.evidence.notes.includes('1/1'));
}
delete feed.ninja;state.rank='Blend';
console.log('V3.6 risk, confidence, map bans, expiry and Masters checks passed');
// Competitive engine regression cases. The feed supplies normalized winner-first rows.
{
 const old=JSON.stringify(state),saved=feed.details.value['Double Swoosh'].vs;
 const one=['Amber','Ruby',80,'+22'],two=['Amber','Ruby',40,'−19'];
 assert.deepEqual(pairs40([two,one,one]),[one]);
 assert.equal(pairs40([one,['Ruby','Amber',100,'+20']]).length,0);
 for(const row of [null,[],['a','b',39,'+30'],['a','b',60,'NaN'],['a','b',60,'+120']])assert(!validPair(row));
 assert(strength40(one)>strength40(two));
 assert(strength40(one)>strength40(['Amber','Ruby',80,'+10']));
 feed.details.value['Double Swoosh'].vs=[one,two];
 const draft=(a=[],b=[],i=6)=>replay('Gem Grab','Double Swoosh',a,b,i);
 state.first=true;state.plan=null;
 const first=rated(draft(),'Ruby');
 assert(first.risks.some(x=>x.includes('Open map counter · Amber')));
 assert.equal(reply40(6).title,'Blind opener');
 state.slots[0]=findB('Amber').id;
 assert(!rated(analysis(),'Ruby').risks.some(x=>x.includes('Open map counter')));
 assert.equal(follow40(analysis()).size,0);
 state.first=false;
 const single=draft([],['Ruby']),favorable=rated(single,'Amber');
 assert.equal(favorable.why.filter(x=>x.startsWith('Favorable vs')).length,1);
 assert(favorable.why.some(x=>x.includes('22 pp shift')));
 assert.equal(reply40(6).title,'Back-to-back picks');
 const before=JSON.stringify(state),partners=follow40(single);
 assert.equal(before,JSON.stringify(state));
 assert(partners.size>0);
 for(const [id,name] of partners){
  assert.notEqual(id,findB(name).id);assert.notEqual(name,'Ruby')
 }
 $('coach').onclick();assert($('body').innerHTML.includes('Next ally pick'));closePanel();
 const testList=replay('Knockout',"Belle's Rock",[],['Mr. P'],6);
 const thrower=rated(testList,'Grom');assert(thrower.diveGap);
 const backup=follow40([thrower]).get(thrower.b.id);
 assert(!backup||traits.stop.has(backup));
 const duo=replay('Knockout',"Belle's Rock",['Grom'],['Mr. P'],7);
 assert(rated(duo,'Amber').diveGap);
 assert(!rated(duo,'Gale').diveGap);
 assert(rated(duo,'Gale').why.some(x=>x.includes('Protects your thrower')));
 const lose=rated(draft([],['Amber']),'Ruby');
 assert.equal(lose.evidence.level,'Low');assert(lose.risks.some(x=>x.startsWith('Unfavorable vs')));
 draft(['Bo','Colt'],['Ruby','Piper','Gus'],8);
 assert.equal(reply40(8).title,'Final pick');assert.equal(follow40(analysis()).size,0);
 state.first=true;draft(['Bo','Colt'],['Ruby','Piper'],8);
 assert.equal(reply40(8).title,'Team lock');
 state.rank='Diamond';assert(!rated(draft([],['Ruby']),'Amber').why.some(x=>x.startsWith('Favorable vs')));
 feed.details.value['Double Swoosh'].vs=saved;Object.assign(state,JSON.parse(old));
 console.log('V4.0 counter direction, duplicates, exclusions, timing and consecutive ally previews passed')
}
// Synthetic outcomes only. No scores or records are injected into a shipped profile.
{
 const now=Date.now(),a=findB('Spike').id,b=findB('Colt').id,c=findB('Nita').id,d=findB('Carl').id;
 const game=(i,id,won)=>({boardId:'test'+i,r:won?'victory':'defeat',mode:'Brawl Ball',map:'Sneaky Fields',t:now-(i+1)*864e5,pick:{v:'3.9',id,top:[a,b,c],noForm:[d,b,c]}});
 const sample=Array.from({length:8},(_,i)=>game(i,a,i%4===0));
 const rest=Array.from({length:10},(_,i)=>game(i+8,b,i<7));
 const group=[...sample,...rest],watch=list=>mapReview39(decisions39(list)).filter(x=>x.flag);
 assert.equal(watch(group).length,1);assert.equal(watch(group)[0].gap,-45);
 assert.equal(watch(group.slice(1)).length,0);
 assert.equal(watch(group.slice(0,-1)).length,0);
 assert.equal(watch(group.map(x=>({...x,t:now-100}))).length,0);
 assert.equal(watch([...sample,...rest.map(x=>({...x,map:'Pinball Dreams'}))]).length,0);
 assert.equal(watch([...sample,...rest.map(x=>({...x,pick:{...x.pick,v:'3.8'}}))]).length,0);
 assert.equal(watch([...sample.map((x,i)=>({...x,r:i<4?'victory':'defeat'})),...rest]).length,0);
 assert.equal(decisions39([...group,group[0],{...game(20,d,false),r:'draw'}, {...game(21,d,false),boardId:null}]).length,18);
 assert.equal(rate39(group).range,'29–71%');
 assert.equal(rate39([]).text,'No decisions');
 const rendered=outcomes39([...group,game(30,d,true)]);
 assert(rendered.includes('Map watchlist · 1'));assert(rendered.includes('2W 6L · 25.0%'));
 assert(rendered.includes('1W 0L · 100.0%'));assert(rendered.includes('18 of 19')===false);
 assert(rendered.includes('19 of 19'));
 console.log('V3.9 repeated shortfall, map and version isolation, noisy samples, intervals and rank shifts passed')
}
// Frozen, synthetic fixtures. These never enter a user's history.
{
 const old=JSON.stringify(state),savedWeight=weight;
 save('bc3tag','PYY');weight=false;state.first=true;
 const actors=['Colette','Brock','Colt','Edgar','Rico','Nita'];
 state.mode='Heist';state.map='Bridge Too Far';$('reset').onclick();$('skip').onclick();
 const firstThree=analysis().slice(0,3).map(x=>x.b.id);
 for(const i of order())assign(findB(actors[i-6]).id,i);
 const p=storedPlayer('PYY');assert.equal(p.boards.length,1);
 const snap=p.boards[0],start=snap.t;
 assert.equal(snap.choices.length,3);assert.deepEqual(snap.choices[0].top,firstThree);assert.equal(snap.choices[0].v,"4.0");assert.deepEqual(snap.choices[0].noForm,firstThree);
 assert.deepEqual(snap.choices.map(x=>x.position),[1,4,5]);
 $('undo').onclick();assert.equal(storedPlayer('PYY').boards.length,0);
 assign(findB('Nita').id);$('reset').onclick();
 assert.equal(storedPlayer('PYY').boards.length,1);
 const toStamp=t=>new Date(t).toISOString().replace(/[-:]/g,'');
 const participants=actors.map((name,i)=>({tag:i?'#LQY'+i:'#PYY',brawler:{name}}));
 const item={battleTime:toStamp(start-60000),event:{map:'Bridge Too Far'},battle:{type:'soloRanked',mode:'heist',teams:[participants.slice(3),participants.slice(0,3)],result:'victory'}};
 snap.t=start-120000;
 const games=mergeLog([], [item,item],'PYY');
 assert.equal(games.length,1);
 assert(!JSON.stringify(games).includes('LQY'));
 const outcome=(g=games,d=[snap])=>matchBoards({games:g,boards:d});
 assert.equal(outcome().links.length,1);
 assert.equal(outcome().links[0].pick.id,findB('Colette').id);
 assert.equal(outcome(games,[snap,{...snap,id:'second'}]).links.length,0);
 assert.equal(outcome(games,[{...snap,t:start}]).links.length,0);
 assert.equal(outcome(games,[{...snap,t:start-22*60000}]).links.length,0);
 assert.equal(outcome(games,[{...snap,map:'Safe Zone'}]).links.length,0);
 assert.equal(outcome(games,[{...snap,mode:'Hot Zone'}]).links.length,0);
 assert.equal(outcome(games,[{...snap,enemies:snap.allies}]).links.length,0);
 for(const type of ['friendly','rankedDuo','regular'])assert.equal(outcome([{...games[0],type}]).links.length,0);
 assert.equal(outcome(mergeLog([],[item],'GQQ')).links.length,0);
 assert.equal(outcome(mergeLog([],[{...item,battle:{...item.battle,teams:[[participants[0]],participants.slice(3)]}}],'PYY')).links.length,0);
 const rounds=mergeLog(games,[{...item,battleTime:toStamp(start-30000)}],'PYY');
 assert.equal(outcome(rounds).links.length,0);
 assert.equal(outcome(rounds).waiting[0].hits.length,2);
 assert.equal(outcome(rounds,[{...snap,locked:games[0].t}]).links.length,1);
 const pasted=mergeLog([], [item],'PYY','Imported');
 assert.equal(outcome(pasted).links[0].origin,'Imported');
 assert.equal(mergeLog(games,[{...item,battle:{...item.battle,result:'defeat'}}],'PYY','Imported')[0].r,'victory');
 assert.equal(mergeLog(pasted,[item],'PYY')[0].origin,'Synced');
 p.boards=[snap];p.games=[];save('player3_PYY',p);
 importPlayer('PYY',JSON.stringify({items:[item]}));
 performancePanel('Imported');assert($('body').innerHTML.includes('1 recorded pick'));
 assert($('body').innerHTML.includes('100.0% wins'));
 performancePanel('Synced');assert($('body').innerHTML.includes('0 recorded picks'));
 assert(!reportRows([{...outcome().links[0],r:'draw'}]).includes('100.0% wins'));
 closePanel();save('player3_PYY',{manual:[],games:[],history:[]});save('bc3tag','');state=JSON.parse(old);weight=savedWeight;log=[];
 console.log('V3.7 attribution, invalidation, ambiguous rounds, duplicate and source checks passed')
}
let signals=0, matchups=0, trios=0;
for(const m of rotation()){
 state.mode=m.mode;state.map=m.name;state.rank='Blend';
 const rec=detail();
 if(!rec)continue;
 for(const [winner,loser] of rec.vs){
  const options=replay(m.mode,m.name,[],[loser],6);
  const counter=rated(options,findB(winner).name);
  assert(counter.why.some(r=>r.startsWith('Favorable vs ')));
  assert(!options.some(x=>x.b.id===findB(loser).id));matchups++
 }
 for(const [team] of rec.trios){
  const options=replay(m.mode,m.name,team.slice(0,2),[],8);
  assert(rated(options,findB(team[2]).name).why.some(r=>r.startsWith('Trio ')));
  trios++
 }
}
console.log('Observed counter and trio evidence checks',matchups,trios);
assert(matchups&&trios);

for(const m of rotation()){
 replay(m.mode,m.name,[],[],6);
 for(const r of ['Mythic','Legendary','Masters']){
  state.rank=r;
  const records=tierSignals();
  if(records.length){assert.equal(records.length,5);assert(records.every(x=>findB(x.name)));signals++}
 }
 state.rank='Blend';
 for(const first of [true,false]){
  state.first=first;state.slots.fill(null);
  for(const i of [0,1,2,3,4,5,...order()]){
   state.target=i;
   const best=analysis()[0];assert(Number.isFinite(best.score));assert(!state.slots.includes(best.b.id));state.slots[i]=best.b.id
  }
 }
}
assert(signals>0);console.log('Rank lists tested',signals);
assert.equal(copiedStats('#PYY Trophies 12,345 best 23,456 3v3 victories 150 Battle record 28 days 50%Win rate 2 wins 2 losses','PYY')['28-day wins'],2);
assert.throws(()=>copiedStats('#PYY Trophies 1 best 4','PQQ'));
assert.throws(()=>importPlayer('PYY',JSON.stringify({items:[{battleTime:'a',battle:{result:'defeat'}}]})));
for(const stamp of [Date.now(),Math.floor(Date.now()/1000),new Date().toISOString()])assert(timely(sourceTime({timestamp:stamp}),24));
assert(!timely(sourceTime({timestamp:Date.now()-86401000}),24));
assert(!timely(sourceTime({timestamp:Date.now()+900000}),24));
assert.equal(profileData({tag:'#PYY',timestamp:1798185357,data:{trophies:321}},'PYY').trophies,321);
assert.throws(()=>profileData({tag:'#PYY',data:{tag:'#PQQ',trophies:1}},'PYY'));
assert.equal(trackedRanked([{type:'soloRanked'},{type:'friendly'}]).length,1);
assert.equal(cleanTag(' #p y o j '),'PY0J');
assert.throws(()=>profileData({tag:'#PJQ',trophies:5},'PYY'));
assert.equal(profileData({data:{player:{tag:'#PYY',trophies:0}}},'PYY').trophies,0);
assert.throws(()=>normalizeGames({items:[null]},'PYY'));
assert.throws(()=>normalizeGames([{battleTime:'123',battle:{players:[{tag:'#QQQ'}]}}],'PYY'));
const battle={battleTime:'20261225T000000.000Z',battle:{players:[{tag:'#PYY'}],result:'victory'}};
assert.equal(mergeLog([],[battle,battle]).length,1);
assert(lookupError(404).includes('No record'));
assert(lookupError(403).includes('denied'));
assert(lookupError(503).includes('temporarily'));
assert(lookupError(429,'45').includes('45'));
assert(lookupError(429,'56941').includes('after'));assert.equal(read('bc3retry',0),retryAt);
assert(!cooldownText().includes('56941'));
retryAt=0;
(async()=>{
 player();$('tag').value='#PYY';
 fetch=async (url,opts)=>({ok:true,json:async()=>url.endsWith('battlelog')?{items:[battle]}:{tag:'#PYY',timestamp:Date.now(),data:{name:'Test',trophies:333}}});
 await resolvePlayer();assert.equal(storedPlayer('PYY').games.length,1);assert.equal(storedPlayer('PYY').origin,'Synced');
 fetch=async()=>({ok:false,status:404});$('tag').value='#QQQ';await resolvePlayer();assert.equal(read('bc3tag',''),'PYY');
 assert.equal(storedPlayer('PYY').info.trophies,333);
 const expireCache=()=>save('player3_PYY',{...storedPlayer('PYY'),checked:Date.now()-60000});
 let duplicates=0;fetch=async()=>{duplicates++;throw Error('repeat')};$('tag').value='#PYY';await resolvePlayer();assert.equal(duplicates,0);
 expireCache();
 fetch=async(url,opts)=>{if(url!==lookupHost+'/lookup')throw Error('offline');return {ok:true,json:async()=>opts.body.startsWith('battles:')?{items:[battle]}:{tag:'#PYY',timestamp:Date.now(),data:{name:'Test',trophies:333}}}};
 $('tag').value='#PYY';await resolvePlayer();assert.equal(storedPlayer('PYY').games.length,1);assert.equal(storedPlayer('PYY').origin,'Synced');
assert.equal(profileData({tag:'#PYY',data:{player:{trophies:100}}},'PYY').trophies,100);
expireCache();let transport=0;
fetch=async(url,opts)=>{
 transport++;
 if(url!==lookupHost+'/lookup')return {ok:false,status:503};
 return {ok:true,json:async()=>opts.body.startsWith('battles:')?{data:{battleLog:{items:[battle]}}}:{tag:'#PYY',timestamp:Date.now(),data:{trophies:334}}}
};
await resolvePlayer();assert.equal(transport,4);assert.equal(storedPlayer('PYY').info.trophies,334);
expireCache();fetch=async()=>({ok:true,json:async()=>({tag:'#PYY',timestamp:Date.now()-3*864e5,data:{trophies:111}})});
await resolvePlayer();assert.equal(storedPlayer('PYY').info.trophies,334);
let profiles=0,logs=0;
fetch=async(url,opts)=>{
 const log=url.endsWith('battlelog');
 if(log)logs++;else profiles++;
 return {ok:true,json:async()=>log?{items:logs===1?[]:[battle]}:{tag:'#PYY',timestamp:Date.now(),data:{trophies:335}}}
};
await resolvePlayer();assert(storedPlayer('PYY').awaitingLog);assert.equal(storedPlayer('PYY').games.length,1);
await resolvePlayer();assert.equal(profiles,1);assert.equal(logs,2);assert.equal(storedPlayer('PYY').awaitingLog,false);
 const oldStamp=Date.now()-3*864e5;
 $('tag').value='#QYY';let queries=0;
 const item38={battleTime:new Date(Date.now()-60000).toISOString(),battle:{players:[{tag:'#QYY'}],result:'victory'}};
 fetch=async url=>{queries++;return {ok:true,json:async()=>url.endsWith('battlelog')?{tag:'#QYY',data:{items:[item38]}}:{tag:'#QYY',timestamp:oldStamp,data:{trophies:234}}}};
 await resolvePlayer();
 assert.equal(queries,2);assert.equal(storedPlayer('QYY').origin,'Older snapshot');assert.equal(storedPlayer('QYY').games.length,1);
 assert(!personal().ready);
 $('tag').value='#QLL';let logRequests=0;
 fetch=async url=>{assert(url.endsWith('battlelog'));logRequests++;return {ok:true,json:async()=>({tag:'#QLL',items:[{...item38,battle:{result:'victory',players:[{tag:'#QLL'}]}}]})}};
 await resolvePlayer(true);assert.equal(logRequests,1);assert.equal(storedPlayer('QLL').games.length,1);assert(!storedPlayer('QLL').info);
 await resolvePlayer(true);assert.equal(logRequests,1);
 $('tag').value='#QPP';fetch=async()=>({ok:true,json:async()=>({tag:'#QLL',items:[item38]})});await resolvePlayer(true);
 assert.equal(read('bc3tag',''),'QLL');assert(!storedPlayer('QPP').games.length);
 $('tag').value='#PYY';
 expireCache();let calls=0;
 fetch=async()=>{calls++;return {ok:false,status:429,headers:{get:()=> '3600'}}};
 await resolvePlayer();await resolvePlayer();assert.equal(calls,1);
 assert.equal(storedPlayer('PYY').games.length,1);
 assert.equal($('lookup').disabled,true);
 console.log('Player and cooldown fixtures passed')
})();
`,ctx)
