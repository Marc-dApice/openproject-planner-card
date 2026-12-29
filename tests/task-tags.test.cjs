
const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm'), path=require('node:path');
class El {
 constructor(tag='root'){this.tag=tag;this.children=[];this.value='';this.textContent='';this.dataset={};this.isConnected=true;}
 append(...els){this.children.push(...els);}
 replaceChildren(...els){this.children=els;}
 attachShadow(){this.shadowRoot=new El();}
 querySelector(){return null;}
 setAttribute(k,v){this[k]=v;}
 addEventListener(){}
 showModal(){}
 focus(){}
 close(){}
}
const reg=new Map(), ctx=vm.createContext({document:{createElement:t=>new El(t)},HTMLElement:El,window:{},customElements:{get:k=>reg.get(k),define:(k,v)=>reg.set(k,v)},crypto:require('node:crypto').webcrypto,Intl,setTimeout,clearTimeout,setInterval:()=>1,clearInterval:()=>{}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','dist','openproject-planner.js'),'utf8'),ctx);
const find=(n,f)=>f(n)?n:n.children.map(c=>find(c,f)).find(Boolean);
const text=n=>n.textContent+' '+n.children.map(text).join(' ');
const cls=reg.get('openproject-planner-card');assert(cls);
async function scenario(supports,hardware=false){
 const rows=[],commands=[];
 const card=new cls(); card.setConfig({mode:'todo'});
 card.hass={user:{id:'test'},connection:{},callWS:async m=>{
   if(m.type.endsWith('/tasks'))return {state:'ok',tasks:rows,...(supports?{task_tags:true,task_tag_hardware:hardware}:{})};
   const c=JSON.parse(m.command);commands.push(c);
   rows.push({id:1,subject:c.description,project:'intake',status:'New',priority:'Normal',due_date:'2099-01-01',tags:c.tags});
   return {state:'saved',nonce:c.nonce,task:1,project:'intake'};
 }};
 await new Promise(r=>setImmediate(r));await card._load();
 const filter=()=>find(card.shadowRoot,n=>n.id==='task-tag-filter');
 assert.equal(Boolean(filter()),supports);
 let m;
 card._modal=()=>{let d=new El('dialog');d.close=()=>{card._dialog=null;};card._dialog=d;return (m={d,f:new El('form'),msg:new El('p')});};card._capture();
 const desc=find(m.f,n=>n.id==='op-planner-intake');desc.value='Synthetic shared task';
 const save=find(m.f,n=>n.tag==='button'&&n.textContent==='Save');
 if(supports){
   assert.equal(filter().value,'All');
   await save.onclick();assert.equal(commands.length,0);assert.equal(find(m.f,n=>n.tag==='fieldset')['aria-invalid'],'true');
   assert.equal(Boolean(find(m.f,n=>n.tag==='input'&&n.value==='Hardware')),hardware);
   for(const name of ['Groceries','School',...(hardware?['Hardware']:[])]){const box=find(m.f,n=>n.tag==='input'&&n.value===name);assert(!box.checked);box.checked=true;box.onchange();}
 }
 await save.onclick();
 await new Promise(r=>setImmediate(r)); assert.equal(commands.length,1);assert.equal(Object.hasOwn(commands[0],'tags'),supports);
 if(supports){
   assert.deepEqual(commands[0].tags,['Groceries','School',...(hardware?['Hardware']:[])]);
   for(const tag of ['Groceries','School','Work',...(hardware?['Hardware']:[])]){const el=filter();el.value=tag;el.onchange();assert.equal(text(card.shadowRoot).includes('Synthetic shared task'),tag!=='Work');}
 }
}
(async()=>{await scenario(true,true);await scenario(true);await scenario(false);console.log('PASS: existing card type, multi-tag validation and filtering, legacy companion fallback');})().catch(e=>{console.error(e);process.exitCode=1;});
