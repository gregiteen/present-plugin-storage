const style=`
:host{
 --st-bg:var(--ph-bg,var(--color-background,#ffffff));
 --st-surface:var(--ph-surface,var(--color-surface,#f5f8f8));
 --st-text:var(--ph-ink,var(--color-text,#101719));
 --st-muted:var(--ph-muted,var(--color-muted,#4b6163));
 --st-border:var(--ph-border,var(--color-border,#cbd8da));
 --st-primary:var(--ph-accent,var(--color-primary,#0f766e));
 --st-on-primary:var(--color-on-primary,#ffffff);
 display:block;background:var(--st-bg);color:var(--st-text);font:14px/1.5 system-ui;padding:16px;overscroll-behavior:contain
}
:host([data-theme="dark"]){
 --st-bg:var(--ph-bg,var(--color-background,#101719));
 --st-surface:var(--ph-surface,var(--color-surface,#192327));
 --st-text:var(--ph-ink,var(--color-text,#edf5f4));
 --st-muted:var(--ph-muted,var(--color-muted,#a4b9ba));
 --st-border:var(--ph-border,var(--color-border,#344449));
 --st-primary:var(--ph-accent,var(--color-primary,#67d4c0));
 --st-on-primary:var(--color-on-primary,#102323)
}
*{box-sizing:border-box}h1{font-size:22px;margin:0}h2{font-size:16px;margin:20px 0 8px}p{margin:6px 0;color:var(--st-muted)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px}.metric{border:1px solid var(--st-border);border-radius:8px;background:var(--st-surface);padding:12px;overflow-wrap:anywhere}
.metric strong{font-size:20px;display:block}.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}button,input{font:inherit;min-height:44px;border-radius:8px;padding:8px 12px}button{background:var(--st-primary);color:var(--st-on-primary);border:0;cursor:pointer;font-weight:600}button:disabled{opacity:.5}input{background:var(--st-surface);color:inherit;border:1px solid var(--st-border);max-width:100%}button:focus-visible,input:focus-visible{outline:2px solid var(--st-primary);outline-offset:2px}
table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:8px;border-bottom:1px solid var(--st-border);overflow-wrap:anywhere}th{color:var(--st-muted)}.scroll{overflow-x:auto;overscroll-behavior:contain}section{margin:12px 0;padding:12px;border:1px solid var(--st-border);border-radius:12px;background:var(--st-surface)}section h2{margin-top:0}.metric strong{font-size:clamp(15px,2vw,20px)}@media(max-width:480px){:host{padding:8px}.row input,.row button{width:100%}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}th,td{padding:6px}}progress{width:100%;accent-color:var(--st-primary)}pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:260px;overflow:auto}
`;
const scopedStyle=`
:host{--st-ink:var(--ph-obj-ink,#384746);--st-mild:var(--ph-muted,#546968);--st-material:var(--ph-obj-bg,rgba(242,249,246,.78));--st-stroke:var(--ph-obj-border,rgba(70,110,105,.2));--st-accent:#157e74;display:block;color:var(--st-ink);font:14px/1.45 system-ui;padding:clamp(12px,3vw,24px);overscroll-behavior:contain}
:host([data-theme=dark]){--st-ink:var(--ph-obj-ink,#e1efeb);--st-mild:var(--ph-muted,#b5c7c4);--st-material:var(--ph-obj-bg,rgba(60,74,74,.82));--st-stroke:var(--ph-obj-border,rgba(171,207,200,.22));--st-accent:#66d4be}
*{box-sizing:border-box}main{max-width:620px;margin:auto}.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}h1{font-size:clamp(24px,5vw,34px);font-weight:650;letter-spacing:-.05em;margin:0}.title{display:flex;align-items:center;gap:10px}.brand{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:#157e74;color:#fff;font-size:23px}button{display:grid;place-items:center;min-width:48px;min-height:48px;border-radius:var(--ph-radius,14px);border:1px solid var(--st-stroke);background:var(--st-material);color:var(--st-ink);font-size:24px;cursor:pointer;touch-action:manipulation;transition:transform .15s ease,background .15s ease}button:active{transform:scale(.96)}button:focus-visible{outline:3px solid var(--st-accent);outline-offset:3px}button:disabled{opacity:.48}.card{border:1px solid var(--st-stroke);border-radius:var(--ph-radius,20px);padding:20px;background:var(--st-material);box-shadow:0 10px 25px rgba(37,65,64,.08);backdrop-filter:blur(16px);margin:0 0 12px}small,p{color:var(--st-mild);margin:4px 0}strong{display:block;font-size:clamp(26px,6vw,40px);letter-spacing:-.045em;line-height:1.18;margin:6px 0;overflow-wrap:anywhere}progress{display:block;width:100%;height:13px;margin:18px 0 8px;accent-color:var(--st-accent)}.details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.details b{display:block;overflow-wrap:anywhere}.muted{font-size:12px}.scope{font-size:13px}h2{font-size:15px;margin:0 0 4px} @media(prefers-reduced-motion:reduce){button{transition:none}}
`;
const el=(tag,text,children=[])=>{const n=document.createElement(tag);if(text!==null&&text!==undefined)n.textContent=String(text);n.append(...children);return n;};
export const gb=n=>{
 const valid=(Number.isSafeInteger(n)&&n>=0)||(typeof n==="string"&&/^\d+$/.test(n)&&n.length<=40);
 if(!valid)return "Unavailable";
 const b=BigInt(n),unit=b>=1000000000000n?1000000000000n:b>=1000000000n?1000000000n:b>=1000000n?1000000n:b>=1000n?1000n:1n;
 if(unit===1n)return b.toLocaleString()+" B";
 const rounded=(b*100n+unit/2n)/unit;
 return (rounded/100n).toLocaleString()+"."+(rounded%100n).toString().padStart(2,"0")+" "+({1000:"kB",1000000:"MB",1000000000:"GB",1000000000000:"TB"})[String(unit)]+" · "+b.toLocaleString()+" B";
};
const READS=new Set(["pressure","inventory","mounts","backup-health","cleanup-plan","placement-plan","drive-browse","shared-drives","drive-scan"]);
const fields={
 pressure:["externalCandidates"],inventory:["disks","providers"],mounts:["nodes"],"backup-health":["jobs"],"cleanup-plan":["candidates"],"placement-plan":["candidates","excluded"],"drive-browse":["files"],"shared-drives":["drives"],"drive-scan":["largest"]
};
const isRecord=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
function checkedResponse(operation,response){
 if(!isRecord(response)||response.ok===false||response.error||(response.exitCode!=null&&response.exitCode!==0))throw Error("Host request failed");
 const output=response.output??response,parsed=typeof output==="string"?JSON.parse(output):output;
 if(!isRecord(parsed)||parsed.ok===false||parsed.error||!fields[operation].every(k=>parsed[k]===undefined||(Array.isArray(parsed[k])&&parsed[k].every(isRecord))))throw Error("Invalid owner output");
 if(operation==="mounts"&&parsed.nodes?.some(n=>n.mounts!==undefined&&(!Array.isArray(n.mounts)||!n.mounts.every(isRecord))))throw Error("Invalid mount output");
 return parsed;
}
export function backupView(d){
 const jobs=Array.isArray(d?.jobs)?d.jobs.filter(isRecord):[];
 const labels={"failed":"Failed","reported-success":"Reported success","unobserved":"No recorded outcome","unverified-outcome":"Unverified outcome","conflicting-evidence":"Conflicting evidence"};
 const rows=jobs.map(j=>{
  const outcome=Object.hasOwn(labels,j.outcome)?j.outcome:j.lastRun?.state==="failed"?"failed":!j.lastRun?"unobserved":"unverified-outcome";
  const age=Number.isSafeInteger(j.lastRunAgeMs)&&j.lastRunAgeMs>=0?Math.floor(j.lastRunAgeMs/3600000)+"h at observation":"Unknown";
  return {name:j.name??"Unnamed backup",outcome,label:labels[outcome],at:j.lastRun?.at??"Unknown",age,restore:"Not verified"};
 });
 const observed=d?.coverage==="local-automation-metadata-only"&&Array.isArray(d.jobs)&&d.jobs.every(isRecord);
 return {observed,complete:observed&&d.sourceComplete===true,rows,failed:observed?rows.filter(j=>j.outcome==="failed").length:null,unobserved:observed?rows.filter(j=>j.outcome==="unobserved").length:null,reportedSuccess:observed?rows.filter(j=>j.outcome==="reported-success").length:null,uncertain:observed?rows.filter(j=>["unverified-outcome","conflicting-evidence"].includes(j.outcome)).length:null};
}
const table=(headers,rows)=>{const wrapper=el("div");wrapper.className="scroll";wrapper.append(el("table",null,[el("thead",null,[el("tr",null,headers.map(h=>el("th",h)))]),el("tbody",null,rows.map(r=>el("tr",null,r.map(x=>el("td",x??"Unavailable")))))]));return wrapper;};
export class StorageHome extends HTMLElement{
 constructor(){super();this._host=null;this._unsubTheme=null;this.data={};this.busy=new Set();this.requests=new Map();this.sequence=0;this.account="";this.folder="";this.drive="";this.pages="2";this.target="40GB";this.copySize="10GB";this.reserve="5GiB";this.sourceMount="/";this.cursorScope=null;this._unsubScope=null;this._nativeSeq=0;this._nativeData=null;this._nativeBusy=false;}
 _applyTheme(t){this.setAttribute("data-theme",t==="dark"||t?.darkMode===true?"dark":"light");}
 connectedCallback(){if(!this.shadowRoot)this.attachShadow({mode:"open"});if(!this.hasAttribute("data-theme")){const dark=typeof globalThis.matchMedia==="function"&&globalThis.matchMedia("(prefers-color-scheme: dark)").matches;this._applyTheme(this._host?.surface?.theme?.()||(dark?"dark":"light"));}this.setAttribute("data-loaded","");if(this.isScoped()&&!this._unsubScope&&typeof this.host.onScopeChange==="function")this._unsubScope=this.host.onScopeChange(()=>{this._nativeSeq++;this._nativeData=null;this._nativeBusy=false;this.render();if(this.isConnected)this.refreshScoped();});this.render();if(this.host?.run){if(this.isScoped())this.refreshScoped();else this.refresh();}}
 disconnectedCallback(){this._nativeSeq++;this._nativeData=null;this._nativeBusy=false;if(typeof this._unsubScope==="function"){this._unsubScope();this._unsubScope=null;}if(typeof this._unsubTheme==="function"){try{this._unsubTheme();}catch{}this._unsubTheme=null;}this.invalidate([...READS]);}
 set host(value){
  if(value===this._host)return;
  if(typeof this._unsubTheme==="function"){try{this._unsubTheme();}catch{}this._unsubTheme=null;}
  if(typeof this._unsubScope==="function"){this._unsubScope();this._unsubScope=null;}
  this._nativeSeq++;this._nativeData=null;this._nativeBusy=false;
  this._host=value;
  if(this.isScoped()&&typeof value.onScopeChange==="function")this._unsubScope=value.onScopeChange(()=>{this._nativeSeq++;this._nativeData=null;this._nativeBusy=false;this.render();if(this.isConnected)this.refreshScoped();});
  const initTheme=value?.surface?.theme?.();if(initTheme)this._applyTheme(initTheme);
  if(typeof value?.surface?.onThemeChange==="function")this._unsubTheme=value.surface.onThemeChange(next=>this._applyTheme(next));
  this.invalidate([...READS]);this.render();
  if(this.isConnected&&value?.run){if(this.isScoped())this.refreshScoped();else this.refresh();}
 }
 get host(){return this._host;}
 // The manifest requires an object host. Its resolved scope distinguishes native
 // Present Home from the existing standalone owner frame.
 isScoped(){return !!this.host&&('scope' in this.host);}
 async refreshScoped(){
  if(!this.isScoped()||this.host.scope?.status!=="ready"||this._nativeBusy)return;
  const host=this.host,key=host.scope.key,seq=++this._nativeSeq;this._nativeBusy=true;this.render();
  try{const d=await host.run("home-summary",["--json"]);if(seq===this._nativeSeq&&this.host===host&&host.scope?.status==="ready"&&host.scope.key===key){
   const bytes=n=>Number.isSafeInteger(n)&&n>=0;
   if(d?.coverage!=="selected-node-capacity-only"||!["observed","unavailable"].includes(d.state))throw Error("Invalid summary");
   if(d.state==="observed"&&(!bytes(d.availableBytes)||!bytes(d.totalBytes)||!bytes(d.usedBytes)||d.totalBytes<=0||d.usedBytes+d.availableBytes!==d.totalBytes||!Number.isFinite(Date.parse(d.observedAt))))throw Error("Invalid capacity");
   this._nativeData=d;
  }}catch{if(seq===this._nativeSeq)this._nativeData={state:"unavailable"};}
  finally{if(seq===this._nativeSeq){this._nativeBusy=false;this.render();}}
 }
 renderScoped(){
  const root=el("main"),brand=el("span","▤");brand.className="brand";brand.setAttribute("aria-hidden","true");
  const title=el("div",null,[brand,el("h1","Storage")]);title.className="title";
  const refresh=el("button","↻");refresh.type="button";refresh.setAttribute("aria-label","Refresh capacity");refresh.disabled=this._nativeBusy||this.host.scope?.status!=="ready";refresh.addEventListener("click",()=>this.refreshScoped());
  const top=el("header",null,[title,refresh]);top.className="top";root.append(top);
  const d=this._nativeData,card=el("section");card.className="card";card.setAttribute("aria-live","polite");card.setAttribute("aria-busy",String(this._nativeBusy));
  card.append(el("small","Selected device"));
  if(this.host.scope?.status!=="ready")card.append(el("strong","Not available"),el("p","Select an available device."));
  else if(this._nativeBusy)card.append(el("strong","Reading…"));
  else if(d?.state==="observed"){
   const short=n=>gb(n).split(" · ")[0],remaining=el("strong",short(d.availableBytes));remaining.title=gb(d.availableBytes);card.append(remaining,el("p","Free of "+short(d.totalBytes)));
   const meter=el("progress");meter.value=d.usedBytes;meter.max=d.totalBytes;meter.setAttribute("aria-label","Used capacity");card.append(meter);
   const details=el("div",null,[el("div",null,[el("small","Used"),el("b",gb(d.usedBytes))]),el("div",null,[el("small","Observed"),el("b",new Date(d.observedAt).toLocaleTimeString())])]);details.className="details";card.append(details);
  }else card.append(el("strong","Not observed"),el("p","Refresh to check capacity."));
  root.append(card);const recovery=el("section",null,[el("h2","Recovery"),el("p","Not verified in this view.")]);recovery.className="card";root.append(recovery);
  const footer=el("p","Read-only · Selected device only");footer.className="muted";root.append(footer);this.shadowRoot.replaceChildren(el("style",scopedStyle),root);
 }
 scope(operation){
  if(["drive-browse","drive-scan"].includes(operation))return JSON.stringify([this.driveArgs(),...(operation==="drive-scan"?[this.pages]:[])]);
  if(operation==="shared-drives")return this.account.trim();
  if(operation==="pressure")return this.target.trim();
  if(operation==="placement-plan")return JSON.stringify([this.copySize.trim(),this.reserve.trim(),this.sourceMount.trim()]);
  return "";
 }
 invalidate(operations){
  for(const op of operations){this.requests.delete(op);this.busy.delete(op);delete this.data[op];}
  if(operations.includes("drive-browse"))this.cursorScope=null;
 }
 async run(operation,args=[]){
  if(this.isScoped()||!READS.has(operation))return;
  const host=this.host,scope=this.scope(operation),id=++this.sequence;
  if(this.busy.has(operation)&&this.requests.get(operation)?.scope===scope)return;
  const request={id,scope,host};
  this.requests.set(operation,request);this.busy.add(operation);delete this.data[operation];this.render();
  const current=()=>this.requests.get(operation)===request&&this.host===host&&this.scope(operation)===scope;
  try{
   if(!host?.run)throw Error("No host");
   const result=checkedResponse(operation,await host.run(operation,[...args,"--json"]));
   if(current())this.data[operation]=result;
  }catch{if(current())this.data[operation]={unavailable:true};}
  finally{if(this.requests.get(operation)===request){this.requests.delete(operation);this.busy.delete(operation);this.render();}}
 }
 refresh(){return Promise.all([this.refreshPressure(),...["inventory","mounts","backup-health"].map(op=>this.run(op))]);}
 refreshPressure(){return this.run("pressure",["--target",this.target.trim()]);}
 previewPlacement(){return this.run("placement-plan",["--size",this.copySize.trim(),"--reserve",this.reserve.trim(),"--source-mount",this.sourceMount.trim()]);}
 button(label,op,fn=()=>this.run(op),disabled=false){const b=el("button",this.busy.has(op)?"Reading…":label);b.type="button";b.disabled=disabled||this.busy.has(op);b.addEventListener("click",fn);return b;}
 section(title,op,draw){const s=el("section",null,[el("h2",title)]),d=this.data[op];s.setAttribute("aria-live","polite");s.setAttribute("aria-busy",String(this.busy.has(op)));if(this.busy.has(op))s.append(el("p","Reading…"));else if(d?.unavailable)s.append(el("p","Unavailable — owner operation failed."));else if(d){try{s.append(draw(d));}catch{s.append(el("p","Unavailable — invalid owner response."));}}else s.append(el("p","Not read yet."));return s;}
 metric(label,value){const m=el("div",null,[el("p",label),el("strong",value)]);m.className="metric";return m;}
 input(label,key){const n=el("input");n.setAttribute("aria-label",label);n.placeholder=label;n.value=this[key];n.dataset.key=key;n.addEventListener("input",()=>{this[key]=n.value;const affected=({account:["drive-browse","drive-scan","shared-drives"],folder:["drive-browse","drive-scan"],drive:["drive-browse","drive-scan"],pages:["drive-scan"],target:["pressure"],copySize:["placement-plan"],reserve:["placement-plan"],sourceMount:["placement-plan"]})[key]??[];this.invalidate(affected);this.render();});return n;}
 driveArgs(){return ["--account",this.account.trim(),...(this.folder.trim()?["--folder-id",this.folder.trim()]:[]),...(this.drive.trim()?["--drive-id",this.drive.trim()]:[])];}
 browse(next=false){const scope=JSON.stringify(this.driveArgs()),token=this.data["drive-browse"]?.nextPageToken;if(next&&(!token||this.cursorScope!==scope))return;this.cursorScope=scope;return this.run("drive-browse",[...this.driveArgs(),...(next?["--page-token",token]:[])]);}
 render(){
  if(!this.shadowRoot)return;if(this.isScoped()){this.renderScoped();return;}const focused=this.shadowRoot.activeElement,focusKey=focused?.dataset?.key,selection=focusKey?[focused.selectionStart,focused.selectionEnd]:null;const css=el("style",style);const root=el("main",null,[el("h1","Storage"),el("p","Mesh and cloud inventory · recovery evidence · safe previews")]);
  const controls=el("div",null,[this.input("Target (GB or GiB)","target"),this.button("Refresh pressure","pressure",()=>this.refreshPressure()),this.button("Refresh inventory","inventory"),this.button("Refresh mounts","mounts"),this.button("Check backup health","backup-health")]);controls.className="row";root.append(controls);
  root.append(this.section("Disk pressure","pressure",d=>{const g=el("div",null,[this.metric("Free",gb(d.freeBytes)),this.metric("Target",gb(d.targetBytes)),this.metric("Shortfall",gb(d.shortfallBytes)),this.metric("24h sampled low",gb(d.history?.lowestFreeBytes)),this.metric("Sampled peak swap",gb(d.history?.peakSwapBytes))]);g.className="grid";const n=el("div",null,[el("p",d.state),g]);if(Number.isFinite(d.freeBytes)&&d.totalBytes>0){const meter=el("progress");meter.max=d.totalBytes;meter.value=d.totalBytes-d.freeBytes;meter.setAttribute("aria-label","Used disk capacity");n.append(meter);}n.append(el("p","Capacity source: "+(d.source??"unavailable")+" · sample "+(d.sampleAt??"Unavailable")),el("p","History: "+(d.history?.coverage??"unavailable")+(d.history?.lastAt?" · last sample "+d.history.lastAt:"")),el("p",d.cachePreviewState==="blocked"?"Cache preview blocked: process ownership unavailable.":"Cache preview: "+(d.cachePreviewState??"unread")),table(["External destination","Shared free pool","Access"],(d.externalCandidates??[]).map(x=>[x.path,gb(x.sharedAvailableBytes),x.state])));return n;}));
  const placement=el("div",null,[this.input("Copy size (GB or GiB)","copySize"),this.input("Reserve (GB or GiB)","reserve"),this.input("Source mount","sourceMount"),this.button("Preview placement","placement-plan",()=>this.previewPlacement())]);placement.className="row";root.append(el("h2","Storage placement"),placement,this.section("Capacity matches — not authorized destinations","placement-plan",d=>el("div",null,[el("p",d.state+" · required "+gb(d.requiredBytes)+" · source activity "+d.sourceActivity),table(["Mount","Available","Headroom after reserve","State"],(d.candidates??[]).map(x=>[x.path,gb(x.availableBytes),gb(x.headroomAfterReserveBytes),x.state])),table(["Excluded mount","Reason"],(d.excluded??[]).map(x=>[x.path,x.reason])),el("p","No transfer or reclamation is authorized by this preview.")])));
  root.append(this.section("Mesh and cloud","inventory",d=>el("div",null,[table(["Node","State","Free"],(d.disks??[]).map(x=>[x.hostname,x.state,gb(x.availableBytes)])),table(["Provider","State","Available"],(d.providers??[]).map(x=>[x.provider,x.state,gb(x.availableBytes)])),el("p","Quota is not physical disk capacity; coverage is "+d.coverage)])));
  root.append(this.section("Mounts and shared pools","mounts",d=>table(["Node / mount","Protection","Free (not additive)"],(d.nodes??[]).flatMap(n=>(n.mounts??[]).map(m=>[n.hostname+" · "+m.path,m.protection,gb(m.availableBytes)])))));
  root.append(this.section("Backup health","backup-health",d=>{
   const v=backupView(d),count=n=>n===null?"Unknown":String(n);
   const g=el("div",null,[this.metric("Recorded failures",count(v.failed)),this.metric("Reported successes",count(v.reportedSuccess)),this.metric("No run observed",count(v.unobserved)),this.metric("Uncertain outcomes",count(v.uncertain))]);g.className="grid";
   return el("div",null,[el("p","Schedule outcome does not establish recoverability."),el("p","Automation metadata: "+(v.complete?"Complete for observed source":v.observed?"Partial or conflicting":"Unavailable")+" · observed "+(d.observedAt??"unknown")),g,el("p","Production restore evidence: not verified"),table(["Backup","Outcome","Last run","Age","Restore evidence"],v.rows.map(j=>[j.name,j.label,j.at,j.age,j.restore])),el("p",v.rows.length?"Review failed or unverified jobs before any storage mutation.":"No backup metadata observed; recovery remains unverified.")]);
  }));
  root.append(this.button("Preview safe caches","cleanup-plan"),this.section("Reclamation preview","cleanup-plan",d=>el("div",null,[el("p",d.state==="blocked"?"Preview blocked: process ownership unavailable. No cleanup performed.":"Preview: "+d.state),el("p","Estimated "+gb(d.estimatedReclaimableBytes)+" · actually reclaimed "+gb(d.actualReclaimedBytes)),table(["Cache","Estimate"],(d.candidates??[]).map(x=>[x.path,gb(x.estimatedBytes)]))])));
  const browse=el("div",null,[this.input("Google account","account"),this.input("Folder ID (optional)","folder"),this.input("Shared drive ID (optional)","drive"),this.input("Scan page budget","pages"),this.button("Browse","drive-browse",()=>this.browse()),this.button("Next page","drive-browse",()=>this.browse(true),!this.data["drive-browse"]?.nextPageToken||this.cursorScope!==JSON.stringify(this.driveArgs())),this.button("Shared drives","shared-drives",()=>this.run("shared-drives",["--account",this.account.trim()])),this.button("Scan metadata","drive-scan",()=>this.run("drive-scan",[...this.driveArgs(),"--max-pages",this.pages]))]);browse.className="row";root.append(el("h2","Drive metadata"),browse);
  root.append(this.section("Folder listing","drive-browse",d=>el("div",null,[el("p",d.coverage),table(["Name","ID","Size"],(d.files??[]).map(f=>[f.name,f.id,gb(f.sizeBytes)]))])),this.section("Shared drives","shared-drives",d=>table(["Name","ID"],(d.drives??[]).map(x=>[x.name,x.id]))),this.section("Scan summary","drive-scan",d=>el("div",null,[el("p",d.coverage+" · "+d.files+" files · "+gb(d.knownBytes)+" known bytes · "+d.pendingScopes+" pending scopes"),table(["Largest file","Size"],(d.largest??[]).map(x=>[x.name,gb(x.sizeBytes)])),el("p",(d.partialReasons??[]).join(", "))])));
  root.append(el("p","Read-only Home. Production writes, transfer execution and verified production restore are not yet enabled."));this.shadowRoot.replaceChildren(css,root);if(focusKey){const next=[...this.shadowRoot.querySelectorAll("input")].find(n=>n.dataset.key===focusKey);if(next){next.focus({preventScroll:true});if(selection?.every(Number.isInteger))next.setSelectionRange(...selection);}}
 }
}
if(!customElements.get("tr-storage-home"))customElements.define("tr-storage-home",StorageHome);
