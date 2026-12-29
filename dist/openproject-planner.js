
(() => {
  "use strict";
  const tag = "openproject-planner-card", namespace = "openproject_planner";
  if (customElements.get(tag)) return;
  const labels = { bau: "Day-to-day", ede: "Build project", intake: "Untriaged" };
  const legacyTagChoices=["All",...["Groceries","Appointments","Home","Work","School","Other"]];
  const states = ["New", "In progress", "Closed"];
  const iso = x => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : "";
  const date = x => iso(x) ? x.split("-").reverse().join("/") : "Not set";
  const stamp = new Intl.DateTimeFormat("en-AU", { dateStyle: "short", timeStyle: "short", timeZone: "Australia/Sydney" });
  const dateKey = new Intl.DateTimeFormat("en-CA", { year:"numeric", month:"2-digit", day:"2-digit", timeZone: "Australia/Sydney"});
  const dateInSydney = (at) => { const v = Object.fromEntries(dateKey.formatToParts(at).map(p => [p.type,p.value])); return [v.year,v.month,v.day].join("-"); };
  const today=()=>dateInSydney(new Date());
  const closedToday=(value,day)=>typeof value==="string"&&Number.isFinite(Date.parse(value))&&dateInSydney(new Date(value))===day;
  const nextStatus={New:"In progress","In progress":"Closed"};
  const displayStatus=status=>status==="Closed"?"Complete":status||"Unknown";
  const text = (t, value, className) => { const el=document.createElement(t); if(value != null) el.textContent=String(value); if(className) el.className=className; return el; };
  const button = (label, click, className) => { const el=text("button",label,className); el.type="button"; el.onclick=click; return el; };
  const option = (value,name) => { const el=text("option",name??value); el.value=value; return el; };
  const isRow = t => t && Object.hasOwn(labels,t.project) && Number.isInteger(t.id) && t.id>0 && typeof t.subject==="string";
  const key = t => t.project+":"+t.id;
  const nonce = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
  const css = "ha-card{padding:16px}h2,h3,p{margin:0 0 12px}.hint,small{color:var(--secondary-text-color)}.toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}.list,.lane{display:grid;gap:8px}.lanes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px}.tile,button,textarea,select{color:var(--primary-text-color);font:inherit;background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:10px}.tile,button,select{min-height:44px;padding:8px 12px}.tile{text-align:left;display:flex;flex-direction:column;gap:4px}.tile strong{overflow-wrap:anywhere}.primary{background:var(--primary-color);color:var(--text-primary-color);font-weight:600}button:disabled{opacity:.55}button:focus-visible,textarea:focus-visible,select:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}dialog{box-sizing:border-box;background:var(--card-background-color);color:var(--primary-text-color);border:1px solid var(--divider-color);padding:0;border-radius:12px;width:min(100%,640px);max-height:92dvh;overflow:auto}dialog::backdrop{background:#0009}form{padding:18px}.fields{display:grid;gap:10px}.footer{display:flex;gap:8px;position:sticky;bottom:0;background:var(--card-background-color);padding:12px 0;flex-wrap:wrap}textarea{box-sizing:border-box;padding:10px;width:100%;min-height:80px;resize:vertical}label{font-weight:600}.notes li{margin:0 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}.body{white-space:pre-wrap;overflow-wrap:anywhere}.message{min-height:1.4em}@media(max-width:600px){dialog{width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;border-radius:0;margin:0}form{min-height:100%;box-sizing:border-box}.footer{padding-bottom:calc(12px + env(safe-area-inset-bottom))}}";
  const shoppingCss=".tag-pick{min-width:0;border:1px solid var(--divider-color);border-radius:10px;padding:8px;margin:0}.tag-pick legend{font-weight:700}.tag-options{display:flex;flex-wrap:wrap;gap:6px}.tag-chip{display:inline-flex;align-items:center;gap:6px;box-sizing:border-box;min-height:44px;border:1px solid var(--divider-color);border-radius:10px;padding:5px 9px;cursor:pointer}.tag-chip input{width:18px;height:18px;accent-color:var(--primary-color)}.tag-pick[aria-invalid=true]{border-color:var(--error-color,#b3261e)}.tag-pick[aria-invalid=true] legend,.tag-error{color:var(--error-color,#b3261e);font-weight:700}.tag-error{margin:6px 0 0}.tag-error[hidden]{display:none}.tag-filter{display:flex;align-items:center;gap:10px;margin:4px 0 14px}.tag-filter select{flex:1;max-width:240px}.task-area{display:grid;gap:12px;border:1px solid var(--divider-color);border-radius:16px;padding:12px;min-width:0}.task-area>h3{margin:0}.task-area.other-area{margin-top:20px;border-top:3px solid var(--divider-color);padding-top:14px}.today-group:nth-of-type(2){--group-color:var(--warning-color,#d08a00)}.today-group:nth-of-type(3){--group-color:var(--success-color,#388e3c)}.tag-caption{font-weight:600}.task-shell{position:relative;min-width:0}.task-shell .tile{width:100%;box-sizing:border-box;padding-right:56px}.task-shell .shopping-status{align-self:flex-end;font-size:clamp(18px,5vw,23px);line-height:1.2;font-weight:750;color:var(--primary-text-color);text-align:right;overflow-wrap:anywhere;margin:4px -44px 0 0}.advance{position:absolute;inset:2px 2px auto auto;display:grid;place-items:center;width:46px;height:46px;padding:0;cursor:pointer}.advance input{width:23px;height:23px;accent-color:var(--primary-color);cursor:inherit}.advance:focus-within{outline:2px solid var(--primary-color);outline-offset:1px}.today-group{display:grid;gap:8px;border:1px solid var(--divider-color);border-radius:12px;padding:12px;margin:0;min-width:0;border-inline-start:4px solid var(--group-color,var(--primary-color));background:var(--secondary-background-color,var(--card-background-color))}.today-group h3{margin:0}.today-group .hint{margin-bottom:0}";
  class Planner extends HTMLElement {
    constructor(){ super(); this.attachShadow({mode:"open"}); this._token=0; this._rows=[]; this._tag="All"; this._supportsTaskTags=false;this._tagChoices=legacyTagChoices; this._advancing=new Set();this._recentClosed=new Map(); this._msg="Connecting to OpenProject…"; }
    static getStubConfig(){return {mode:"todo"};}
    getCardSize(){return 5;}
    setConfig(config){
      const mode=config?.mode||"todo";
      if(!["todo","kanban","timeline"].includes(mode)) throw Error("Choose todo, kanban or timeline");
      this._mode=mode; this._labels={...labels}; for(const k of Object.keys(labels)){const v=config?.project_labels?.[k]; if(typeof v==="string"&&v.trim()&&v.length<=60)this._labels[k]=v.trim();} this._render();
    }
    connectedCallback(){this._render();this._start();}
    disconnectedCallback(){this._stop();this._clear();}
    set hass(hass){
      const user=hass?.user?.id, connection=hass?.connection;
      if(this._user!==user||this._connection!==connection){this._stop();this._clear();this._user=user;this._connection=connection;}
      this._hass=hass; if(this.isConnected) this._start();
    }
    _start(){
      if(this._timer||!this._user||!this._hass?.callWS)return;
      this._timer=setInterval(()=>{if(!document.hidden&&!this._dialog)this._load();},15000);
      this._load();
    }
    _stop(){if(this._timer){clearInterval(this._timer);this._timer=null;}}
    _clear(){
      this._token++;this._supportsTaskTags=false;this._tagChoices=legacyTagChoices;this._tag="All";this._advancing.clear();this._recentClosed.clear();this._quickMessage="";this._request=null;this._rows=[];this._seen=null;this._msg="Connecting to OpenProject…";
      this._dialog?.remove();this._dialog=null;this._render();
    }
    async _ws(action, detail={}){
      const hass=this._hass;
      if(!hass?.callWS||!this._user)throw Error("OpenProject is unavailable");
      let timeout;
      try{return await Promise.race([hass.callWS({type:namespace+"/"+action,...detail}),new Promise((_,reject)=>{timeout=setTimeout(()=>reject(Error("No confirmation")),12000);})]);}
      finally{clearTimeout(timeout);}
    }
    async _load(){
      if(this._request||!this.isConnected)return;
      const token=this._token, req={};this._request=req;
      try{
        const r=await this._ws("tasks");
        if(token!==this._token||!this.isConnected)return;
        if(r?.state!=="ok"||!Array.isArray(r.tasks))throw Error("Unavailable");
        this._supportsTaskTags=r.task_tags===true; this._tagChoices=this._supportsTaskTags&&r.task_tag_hardware===true?[...legacyTagChoices,"Hardware"]:legacyTagChoices; if(!this._supportsTaskTags||!this._tagChoices.includes(this._tag))this._tag="All";
        this._rows=r.tasks.filter(isRow);this._seen=new Date();this._msg="";
      } catch {
        if(token!==this._token||!this.isConnected)return;
        this._rows=[];this._seen=null;this._msg="OpenProject is unavailable for this sign-in. Try Refresh, or ask the administrator to check the connection.";
      } finally{if(this._request===req)this._request=null;}
      if(token===this._token&&this.isConnected)this._render();
    }
    _tile(row){
      const el=button("",()=>this._details(row,el),"tile");el.dataset.task=key(row);
      const shopping=this._mode==="todo";
      el.append(text("strong",row.subject),text("small",[this._labels[row.project],row.priority,shopping?null:row.status].filter(Boolean).join(" · ")),text("small",this._mode==="timeline"&&iso(row.start_date)?"Start "+date(row.start_date)+" · Due "+date(row.due_date):"Due "+date(row.due_date)));
      if(!shopping)return el;
      const shownTags=Array.isArray(row.tags)?row.tags.filter(x=>this._tagChoices.slice(1).includes(x)):[];
      if(shownTags.length)el.append(text("small",shownTags.join(" / "),"tag-caption"));
      el.append(text("span",displayStatus(row.status),"shopping-status"));
      const shell=text("div",null,"task-shell");shell.append(el);
      if((row.editable===true&&Object.hasOwn(nextStatus,row.status))||row.status==="Closed"){
        const label=text("label",null,"advance"), box=text("input");
        box.type="checkbox";box.checked=row.status==="Closed";box.disabled=this._advancing.has(key(row))||box.checked;
        const action=box.checked?"Complete":nextStatus[row.status]==="Closed"?"Complete":"Start";
        box.setAttribute("aria-label",action+" "+row.subject);label.title=action;
        box.onchange=()=>{box.checked=false;this._advance(row);};label.append(box);shell.append(label);
      }
      return shell;
    }
    async _advance(row){
      const k=key(row), target=Object.hasOwn(nextStatus,row.status)?nextStatus[row.status]:null;
      if(!target||this._advancing.has(k)||row.editable!==true)return;
      const generation=this._token;
      const active=()=>this.isConnected&&this._token===generation;
      this._advancing.add(k);this._quickMessage="Saving task status…";this._render();
      try{
        const r=await this._ws("task",{project:row.project,task:row.id});
        if(!active())return;
        const task=r?.task;
        if(r?.state!=="ok"||!isRow(task)||key(task)!==k||task.editable!==true||!Number.isInteger(task.lock)||task.status!==row.status)throw Error("conflict");
        const id=nonce(), change={nonce:id,op:"move",project:row.project,task:row.id,lock:task.lock,status:target};
        const result=await this._ws("command",{command:JSON.stringify(change)});
        if(!active())return;
        if(result?.state!=="saved"||result.nonce!==id||result.task!==row.id||result.project!==row.project)throw Error(result?.state==="conflict"?"conflict":"unconfirmed");
        if(target==="Closed")this._recentClosed.set(k,{at:new Date().toISOString(),lock:task.lock+1});
        this._rows=this._rows.map(t=>key(t)===k?{...t,status:target,lock:task.lock+1}:t);
        this._quickMessage=displayStatus(target);
      }catch(error){
        if(active())this._quickMessage=error.message==="conflict"?"Task unavailable or changed. Check the refreshed list before retrying.":"Save not confirmed. Check the refreshed list before retrying.";
      }finally{
        if(active()){this._advancing.delete(k);this._render();this._load();}
      }
    }
    _render(){
      const card=text("ha-card"), title=text("h2",{todo:"To-Do",kanban:"Kanban",timeline:"Timeline"}[this._mode]||"OpenProject"), bar=text("div",null,"toolbar");
      const updated=text("small",this._seen?"Last sync: "+stamp.format(this._seen)+" Sydney":"Last sync: not verified");
      bar.append(updated,button("Refresh",()=>this._load()));
      if(this._mode==="todo"&&this._seen)bar.append(button("New",()=>this._capture(),"primary"));
      card.append(title,bar);
      if(this._mode==="todo"&&this._seen){
        const feedback=text("p",this._quickMessage||"","hint");feedback.setAttribute("role","status");card.append(feedback);
        const wrap=text("div",null,"tag-filter"), label=text("label","Task tag"), picker=text("select");
        picker.id="task-tag-filter";label.htmlFor=picker.id;for(const name of this._tagChoices)picker.append(option(name));picker.value=this._tag;
        picker.onchange=()=>{this._tag=picker.value;this._render();this.shadowRoot.querySelector("#task-tag-filter")?.focus();}; wrap.append(label,picker);if(this._supportsTaskTags)card.append(wrap);
      }
      const msg=text("p",this._msg,"hint");msg.setAttribute("role","status");if(this._msg)card.append(msg);
      if(this._seen){
        if(this._mode==="kanban"){
          const lanes=text("div",null,"lanes");
          for(const name of [...states,"Other"]){
            const lane=text("section",null,"lane"), rows=this._rows.filter(t=>name==="Other"?!states.includes(t.status):t.status===name);
            if(name==="Other"&&!rows.length)continue;
            lane.append(text("h3",name==="New"?"To Do":name),...rows.map(t=>this._tile(t)));
            if(!rows.length)lane.append(text("small","No tasks"));lanes.append(lane);
          }
          card.append(lanes);
        }else{
          const list=text("div",null,"list");
          const sorted=this._rows.filter(t=>this._mode!=="todo"||this._tag==="All"||Array.isArray(t.tags)&&t.tags.includes(this._tag)).sort((a,b)=>(iso(a.due_date)||"9999").localeCompare(iso(b.due_date)||"9999")||a.id-b.id);
          if(this._mode==="todo"){
            const todayArea=text("section",null,"task-area");todayArea.setAttribute("aria-label","Today");list.append(todayArea);
            const day=today(), due=sorted.filter(t=>t.due_date===day&&t.status!=="Closed");
            const closed=sorted.filter(t=>{
              if(t.status!=="Closed")return false;
              const seen=this._recentClosed.get(key(t));
              return closedToday(t.closed_at??(seen&&t.lock===seen.lock?seen.at:null),day);
            });
            const group=(label,rows)=>{
              const section=text("section",null,"today-group");section.setAttribute("aria-label",label);
              section.append(text("h3",label),...(rows.length?rows.map(t=>this._tile(t)):[text("small","No tasks","hint")]));
              todayArea.append(section);
            };
            todayArea.append(text("h3","Today"));
            group("New",due.filter(t=>t.status==="New"));
            group("In progress",due.filter(t=>t.status==="In progress"));
            group("Completed today",closed);
            const exceptional=due.filter(t=>t.status!=="New"&&t.status!=="In progress");
            if(exceptional.length)group("Other statuses today",exceptional);
            const other=sorted.filter(t=>t.due_date!==day&&t.status!=="Closed");
            const otherArea=text("section",null,"task-area other-area");otherArea.setAttribute("aria-label","Other open tasks");otherArea.append(text("h3","Other open tasks"),...(other.length?other.map(t=>this._tile(t)):[text("small","No tasks","hint")]));list.append(otherArea);
          }else{
            list.append(...sorted.map(t=>this._tile(t)));
            if(!sorted.length)list.append(text("p","No tasks"));
          }
          card.append(list);
        }
      }
      const current=this.shadowRoot.querySelector("ha-card");
      if(this._dialog&&current){current.replaceWith(card);}
      else this.shadowRoot.replaceChildren(text("style",css+shoppingCss),card);
    }
    _modal(title, restore){
      if(this._dialog)return null;
      const d=text("dialog"),f=text("form"),h=text("h2",title),msg=text("p","","message");
      h.id="op-planner-modal";d.setAttribute("aria-labelledby",h.id);msg.setAttribute("role","status");
      f.onsubmit=e=>e.preventDefault();
      d.append(f);f.append(h);this._dialog=d;this.shadowRoot.append(d);
      d.addEventListener("close",()=>{
        if(this._dialog!==d)return; this._dialog=null;d.remove();restore?.();
      },{once:true});
      return {d,f,msg};
    }
    async _details(row, opener){
      const m=this._modal(row.subject,()=>{ if(opener.isConnected)opener.focus(); else Array.from(this.shadowRoot.querySelectorAll(".tile")).find(x=>x.dataset.task===key(row))?.focus();});
      if(!m)return;
      const {d,f,msg}=m, token=this._token;
      const live=()=>token===this._token&&this._dialog===d&&this.isConnected;
      const body=text("div",null,"fields"),meta=text("p","","hint"),desc=text("p","","body"), select=text("select"), note=text("textarea"), list=text("ol",null,"notes"), footer=text("div",null,"footer");
      select.id="op-planner-status";note.id="op-planner-note";note.maxLength=180;note.rows=3;
      for(const status of states)select.append(option(status));
      const lab=(id,title)=>{const el=text("label",title);el.htmlFor=id;return el;};
      let task, pending=false, uncertain=false;
      const refreshButtons=()=>{
        const editable=task?.editable===true&&!uncertain;
        const canNote=!uncertain&&(row.project==="intake"?task?.note_editable===true:task?.note_editable!==false&&editable);
        select.disabled=!editable||pending; note.disabled=!canNote||pending; save.disabled=pending||!(editable&&select.value!==task?.status||canNote&&!!note.value.trim());
        post.disabled=!canNote||pending||!note.value.trim(); cancel.disabled=pending;
      };
      const show = detail =>{
        task=detail;meta.textContent=[this._labels[task.project],"Due "+date(task.due_date),"Priority: "+(task.priority||"Not set")].join(" · ");
        desc.textContent=typeof task.description==="string"?task.description:"";desc.hidden=!desc.textContent;
        if(!Array.from(select.options).some(o=>o.value===task.status)){const extra=option(task.status,task.status);extra.disabled=true;select.append(extra);}
        list.replaceChildren();
        const notes=(Array.isArray(task.journal)?task.journal:[]).filter(j=>j&&Number.isFinite(Date.parse(j.saved_at))&&typeof j.note==="string"&&j.note);
        notes.sort((a,b)=>Date.parse(b.saved_at)-Date.parse(a.saved_at)||(Number(b.id)||0)-(Number(a.id)||0));
        for(const j of notes){
          const t=Date.parse(j.saved_at);
          if(!Number.isFinite(t)||typeof j.note!=="string"||!j.note)continue;
          const li=text("li");li.append(text("small",stamp.format(new Date(t))+" Sydney"),text("div",j.note));list.append(li);
        }
        if(!list.children.length)list.append(text("li","No work notes"));
        if(row.project==="intake"&&!task.editable&&task.note_editable===true)msg.textContent="You can post work notes here. Change status in OpenProject.";
        else if(!task.editable)msg.textContent="Read-only here. Edit this task directly in OpenProject.";
      };
      const read=async()=>{
        const r=await this._ws("task",{project:row.project,task:row.id});
        if(r?.state!=="ok"||!isRow(r.task)||key(r.task)!==key(row)||!Number.isInteger(r.task.lock))throw Error("Task unavailable");
        return r.task;
      };
      const submit=async action=>{
        if((action==="save"?save:post).disabled||!task)return;
        const draft=select.value, baseline=task.status, draftNote=note.value.trim();
        const willMove=action==="save"&&task.editable===true&&draft!==baseline;
        let moved=false, posting=false, posted=false;
        const send=async(op,value)=>{
          const id=nonce(), change={nonce:id,op,project:row.project,task:row.id,lock:task.lock,[op==="move"?"status":"note"]:value};
          const result=await this._ws("command",{command:JSON.stringify(change)});
          if(result?.state!=="saved"||result.nonce!==id||result.task!==row.id||result.project!==row.project){
            throw Error(result?.state==="conflict"?"conflict":"unconfirmed");
          }
        };
        pending=true;msg.textContent="Waiting for OpenProject to confirm.";refreshButtons();
        try{
          if(willMove){
            await send("move",draft); moved=true;
            if(!live())return;
          }
          if(draftNote){
            if(moved){
              const fresh=await read(); if(!live())return;
              if(fresh.status!==draft||fresh.lock!==task.lock+1)throw Error("after_move");
              show(fresh);
            }
            posting=true; await send("note",draftNote); posted=true;
            if(!live())return;
            note.value="";
          }
          if(action==="save"){d.close();this._load();return;}
          msg.textContent="Work note posted.";
          const fresh=await read();if(!live())return;
          show(fresh);select.value=draft===baseline?task.status:draft;msg.textContent="Work note posted.";
        }catch(error){
          if(!live())return;
          uncertain=true;
          if(posted)msg.textContent="Work note posted. Reopen the task to see its latest details.";
          else if(moved)msg.textContent=!posting?"Status saved. The draft note was not posted. Reopen to review the task.":"Status saved. The note was not confirmed. Check Activity before posting again.";
          else msg.textContent=error.message==="conflict"?"The task changed in OpenProject. Reopen it before trying again.":"No save confirmed. Check the task in OpenProject before trying again.";
        }finally{if(live()){pending=false;refreshButtons();}}
      };
      const post=button("Post note",()=>submit("note")), save=button("Save",()=>submit("save"),"primary"), cancel=button("Cancel",()=>{if(pending)return;d.close();if(uncertain)this._load();});
      d.addEventListener("cancel",e=>{if(pending)e.preventDefault();});
      footer.append(save,cancel);
      body.append(meta,desc,lab(select.id,"Status"),select,lab(note.id,"New work note"),note,post,text("small","Save applies the status and posts your draft note. Post note only posts the note."),msg,text("h3","Activity"),list,footer);
      f.append(body);note.oninput=select.onchange=refreshButtons;
      msg.textContent="Loading task…";refreshButtons();d.showModal();cancel.focus();
      try{const detail=await read();if(!live())return;msg.textContent="";show(detail);select.value=task.status;refreshButtons();}
      catch{if(live())msg.textContent="Couldn’t load this task. Close and try again.";}
    }
    _capture(){
      const m=this._modal("New task");if(!m)return;
      const {d,f,msg}=m, token=this._token, live=()=>token===this._token&&this._dialog===d&&this.isConnected;
      const n=text("textarea"),l=text("label","Description"),footer=text("div",null,"footer");
      const tags=text("fieldset",null,"tag-pick"), legend=text("legend","Task tags (required)"), choices=text("div",null,"tag-options"), tagError=text("p","Choose at least one tag.","tag-error");
      tagError.id="op-planner-tag-error";tagError.hidden=true;tagError.setAttribute("role","alert");tags.setAttribute("aria-describedby",tagError.id);
      const boxes=this._tagChoices.slice(1).map(name=>{
        const chip=text("label",null,"tag-chip"), box=text("input");
        box.type="checkbox";box.value=name;chip.append(box,text("span",name));choices.append(chip);return box;
      });
      tags.append(legend,choices,tagError);
      const selected=()=>boxes.filter(box=>box.checked).map(box=>box.value);
      const withTags=this._supportsTaskTags;
      let attempted=false;
      const paintTagError=()=>{const bad=withTags&&attempted&&!selected().length;tagError.hidden=!bad;tags.setAttribute("aria-invalid",String(bad));return bad;};
      n.id="op-planner-intake";n.maxLength=160;l.htmlFor=n.id;
      let pending=false, uncertain=false;
      const refresh=()=>{ save.disabled=pending||uncertain; n.disabled=pending; for(const box of boxes)box.disabled=pending; };
      const save=button("Save",async()=>{
        if(save.disabled)return;
        attempted=true;const picked=selected();const invalidTag=paintTagError();
        if(invalidTag){boxes[0].focus();return;}
        if(!n.value.trim()){msg.textContent="Enter a description.";n.focus();return;}
        const id=nonce();
        pending=true;msg.textContent="Waiting for OpenProject to confirm…";refresh();
        try{
          const r=await this._ws("command",{command:JSON.stringify({nonce:id,op:"create",description:n.value.trim(),...(withTags?{tags:picked}:{})})});
          if(!live())return;
          if(r?.state==="saved"&&r.nonce===id&&Number.isInteger(r.task)&&r.project==="intake"){d.close();this._load();return;}
          uncertain=true;msg.textContent="No save confirmed. Check Today or OpenProject before adding it again.";
        }catch{if(live()){uncertain=true;msg.textContent="No save confirmed. Check Today or OpenProject before adding it again.";}}
        finally{if(live()){pending=false;refresh();}}
      },"primary");
      footer.append(save,button("Cancel",()=>{d.close();if(pending||uncertain)this._load();}));
      f.append(text("p","Adds a task to Untriaged, due today.", "hint"),l,n,...(withTags?[tags]:[]),msg,footer);
      n.oninput=()=>{if(n.value.trim()&&msg.textContent==="Enter a description.")msg.textContent="";};for(const box of boxes)box.onchange=paintTagError;
      f.onsubmit=e=>{e.preventDefault();save.click();};refresh();d.showModal();n.focus();
    }
  }
  customElements.define(tag, Planner);
  window.customCards ??= [];
  window.customCards.push({type:tag,name:"OpenProject Planner",version:"0.2.3",description:"Authorized OpenProject task views and quick capture."});
})();
