const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const elements={},store={};
function element(id=''){
return elements[id]??=( {id,value:'',classList:{toggle(){}},dataset:{},scrollTop:0,setAttribute(n,v){this[n]=v},blur(){},addEventListener(){},insertAdjacentHTML(){},getBoundingClientRect(){return {bottom:20}},showModal(){this.open=true},close(){this.open=false},append(){},remove(){}})
}
const ctx={localStorage:{setItem:(k,v)=>store[k]=v,getItem:k=>store[k]},document:{getElementById:element,querySelector:element,querySelectorAll:()=>[],addEventListener(){},createElement:()=>element('new')},window:{innerWidth:1160},navigator:{},setTimeout(){},clearTimeout(){},console,AbortSignal,AbortController,fetch:async()=>({ok:false}),assert};
const base='brawl_coach_pwa/brawl_coach_pwa/';
ctx.TEST=JSON.parse(fs.readFileSync(process.argv[2]||'feed.json'));
const js=['roster.js','app.js'].map(f=>fs.readFileSync((process.argv[3]||base)+f,'utf8')).join('\n');
vm.runInNewContext(js+`
feed=TEST;draw();
assert.equal(($('recList').innerHTML.match(/data-rec=/g)||[]).length,3);
const firstId=Number($('recList').innerHTML.match(/data-rec="(\\d+)"/)[1]);
$('recList').onclick({target:{closest(){return {dataset:{rec:firstId}}}}});
assert.equal(state.slots[0],firstId);
assert(!$('recList').innerHTML.includes('data-rec="'+firstId+'"'));
const stage=JSON.stringify(state);
for(const id of ['coach','practice','profile','learning38','performance37','counters','settings','overall','trend34','meta','notes','plan34','build','mapNav','health']){
 $(id).onclick();assert(modal.open,id);closePanel();assert.equal(JSON.stringify(state),stage,id)
}
$('undo').onclick();assert(!state.slots[0]);
role='Saved';shortlist=[firstId];grid();assert.equal($('total').textContent,1);
$('quick').onclick();assert.equal($('total').textContent,10);
$('quick').onclick();assert($('total').textContent>100);
assert.equal(sourceBadge({rows:[],extra:true,primary:true}).includes('2 sources'),true);
console.log('Quick selection, undo, 15 panel routes and Saved filter passed');
`,ctx)