"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[2323],{8754:function(G,S,r){r.d(S,{d4:function(){return y}});var P=r(64271);const o=(0,P.oc)(),M={CREATE:["Alt+Ctrl+N","Alt+Meta+N"],CLEAR:["Alt+Ctrl+K","Alt+Meta+K"],RIGHT:["Ctrl+RIGHT","Meta+RIGHT"],SAVE:["Ctrl+S","Meta+S"],SUBMIT:["Enter","Enter"],ENTER:["Enter","Enter"],SHIFT:["Shift","Shift"],CTRL:["Ctrl","Meta"],OPTION:["Alt","Option"],SAVEAS:["Alt+Ctrl+S","Alt+Meta+S"],OPEN:["Alt+Ctrl+O","Alt+Meta+O"],UNDO:["Ctrl+Z","Meta+Z"],CANCEL:["Ctrl+W","Meta+W"],DELETE:["delete"],COPY:["Ctrl+C","Meta+C"],REFRESH:["Ctrl+R","Meta+R"],EDIT:["Ctrl+E","Meta+E"],SEARCH:["Ctrl+K","Meta+K"],RESET:["Alt+Ctrl+R","Alt+Meta+R"],INPUT:["Ctrl+K","Meta+K"],NEW1:["Ctrl+1","Meta+1"],NEW2:["Ctrl+2","Meta+2"],NEW3:["Ctrl+3","Meta+3"],NEW4:["Ctrl+4","Meta+4"],FOCUS:["/","/"],ADD:["Alt+Ctrl+Enter","Alt+Meta+Enter"],RUN:["Ctrl+Enter","Meta+Enter"],ESC:["Esc","Esc"]},y=Object.entries(M).map(([v,A])=>{const C=o.isMac&&A[1]||A[0];return{keybinding:C,command:v,textKeybinding:o.isMac?C.replace("Meta","Cmd").replace("Alt","Option"):C.replace("Ctrl","Ctrl"),iconKeybinding:o.isMac?C.replace("Meta","\u2318").replace("Alt","\u2325"):C.replace("Ctrl","Ctrl")}}).reduce((v,A)=>(v[A.command]=A,v),{});S.ZP=M},74674:function(G,S,r){r.d(S,{A:function(){return o},V:function(){return P}});const P="MindIE-Motor";function o(M,I){return I!=="router"?M:M==="sgl-router"?"SGLang Router":M===P?"MindIE-Motor Coordinator":M}},10005:function(G,S,r){r.d(S,{$s:function(){return $},BP:function(){return h},EJ:function(){return _e},J3:function(){return U},Kj:function(){return ee},MD:function(){return F},NY:function(){return u},OW:function(){return he},PP:function(){return b},PS:function(){return t},PU:function(){return q},Pe:function(){return ae},Pf:function(){return ue},Pi:function(){return s},QB:function(){return T},Tt:function(){return fe},U$:function(){return le},Y3:function(){return Y},YZ:function(){return se},Yx:function(){return i},Z$:function(){return R},Z7:function(){return K},aV:function(){return X},dA:function(){return de},fZ:function(){return ne},gi:function(){return B},hs:function(){return g},ht:function(){return D},iI:function(){return d},jb:function(){return me},kS:function(){return pe},l4:function(){return L},lu:function(){return ge},nb:function(){return e},qX:function(){return ce},v8:function(){return N},vx:function(){return ie},w0:function(){return Z},x_:function(){return l},xc:function(){return a}});var P=r(59050),o=r(95936),M=r(81764),I=r.n(M),y=r(10613),v=r(28567),A=r(62569),C=r(28512);const a="/models",t="/model-instances",f="/model-evaluations",p="/inference-backends/list",i="/my-models",n="/draft-models",m="/model-sets",w="/models/adapters",_="/pd-modes",O=c=>`/proxy?url=${encodeURIComponent(c)}`;async function h(c,E){return(0,o.request)(t,{params:c,method:"GET",cancelToken:E==null?void 0:E.token})}async function e(c,E){return(0,o.request)(`${a}?${y.Z.stringify(c)}`,{method:"GET",...E})}async function s(c,E){return(0,o.request)("/gpu-devices",{method:"GET",params:c,signal:E==null?void 0:E.signal})}async function u(c,E){return(0,C.wQ)(c.data),(0,o.request)(`${a}`,{method:"POST",data:c.data,...E})}async function $(c,E){return(0,o.request)(`${a}/${c}`,{method:"DELETE",getResponse:!0,...E})}async function d(c,E){return(0,o.request)(`${a}/spanning-roles`,{method:"POST",data:c,cancelToken:E==null?void 0:E.token,skipErrorHandler:!0})}async function T(c,E){const{replicaStateOnly:x,expectedUpdatedAt:H,...J}=E??{};return x||(0,C.wQ)(c.data),(0,o.request)(`${a}/${c.id}`,{method:"PUT",data:c.data,...J,...H&&{headers:{...J.headers,"X-GPUStack-Expected-Updated-At":H}}})}async function L(c,E){return(0,o.request)(`${a}/${c}/restart`,{method:"POST",skipErrorHandler:!0,...E})}async function D(c,E){return(0,o.request)(`${a}/${c}`,{method:"GET",...E})}async function U(c,E){const x=await D(c);return(E==="start"?(0,A.$E)(x):(0,A.kB)(x))?T({id:c,data:{...(0,M.omit)(x,["id","ready_replicas","created_at","updated_at","rowIndex"]),...E==="start"?(0,A.JL)(x):(0,A.xo)(x)}},{replicaStateOnly:!0}):null}async function b(c,E){return(0,o.request)(`${w}`,{params:c,cancelToken:E==null?void 0:E.token,method:"GET"})}async function g(c,E){return(0,o.request)(`${a}/${c.id}/instances`,{method:"GET",params:c,cancelToken:E==null?void 0:E.token,signal:E==null?void 0:E.signal,timeout:E==null?void 0:E.timeout,skipErrorHandler:E==null?void 0:E.skipErrorHandler})}async function l(c,E,x){return(0,o.request)(`${a}/${c}/cache-metrics`,{method:"GET",params:E,cancelToken:x==null?void 0:x.token,skipErrorHandler:!0})}async function k(c){return request(`${t}`,{method:"POST",data:c.data})}async function R(c){return(0,o.request)(`${t}/${c}`,{method:"DELETE"})}async function j(c){return request(`${t}/${c.id}`,{method:"PUT",data:c.data})}async function F(c,E){return(0,o.request)(`${t}/${c}`,{method:"GET",...E})}async function W(c,E,x){return request(`${t}/${c}/logs`,{method:"GET",params:E,...x})}async function Z(c,E){return(0,o.request)(`${t}/${c}/log-options`,{method:"GET",...E})}async function B(c,E){return(0,o.request)(`${t}/${c}/logs/download`,{method:"GET",responseType:"blob",getResponse:!0,skipErrorHandler:!0,params:E==null?void 0:E.params,signal:E==null?void 0:E.signal,onDownloadProgress:E==null?void 0:E.onDownloadProgress})}async function N(c,E){return(0,o.request)(`${a}/export`,{method:"POST",data:c,responseType:"blob",getResponse:!0,skipErrorHandler:!0,signal:E==null?void 0:E.signal})}async function K(c,E){return c.dry_run||(0,C.kE)(c.content,c.versioned_pd?c.pd_plan_commits:void 0,c.versioned_pd?E==null?void 0:E.unchangedNames:void 0),(0,o.request)(`${a}/import`,{method:"POST",data:c,signal:E==null?void 0:E.signal,skipErrorHandler:!0})}const Q="https://www.modelscope.cn/api/v1/dolphin/models",z="https://modelscope.cn/api/v1/models/";async function Y(c,E){const x=`https://huggingface.co/api/models/${c.repo}`;return(0,o.request)(O(x),{method:"GET",cancelToken:E==null?void 0:E.token})}async function q(c,E){var x,H;const J=(x=c.tags)==null?void 0:x.map(re=>({category:"tags",predicate:"contains",values:[re]})),V=(H=c.tasks)==null?void 0:H.map(re=>({category:"tasks",predicate:"contains",values:[re]})),te=J!=null&&J.length||V!=null&&V.length?{Criterion:[...J||[],...V||[]]}:{},oe=await fetch(O(`${Q}`),{method:"PUT",signal:E==null?void 0:E.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({PageSize:10,PageNumber:1,...c,...te,Name:`${c.Name}`})});if(!oe.ok)throw new Error("Network response was not ok");return oe.json()}async function ee(c,E){return(0,o.request)(O(`${z}${c.name}`),{method:"GET",cancelToken:E==null?void 0:E.token})}async function X(c,E){const x=`${z}${c.name}/repo/files?${y.Z.stringify({Revision:c.revision,Recursive:!0,Root:""})}`,H=await fetch(O(x),{method:"GET",signal:E==null?void 0:E.signal,body:null});if(!H.ok)throw new Error("Network response was not ok");return H.json()}async function ne(c,E){const x=[];for await(const H of(0,P.h1)({...c,...E,limit:c.limit||500,additionalFields:["sha","tags"],fetch(J,V){const te=c.search.sort?`${J}&sort=${c.search.sort}`:J;try{return fetch(O(te),{...V,signal:E.signal})}catch{return[]}}}))x.push(H);return x}async function se(c,E){const x=[];for await(const H of(0,P.C7)({...c,recursive:!0,fetch(J,V){try{return fetch(O(J),{...V,signal:E==null?void 0:E.signal})}catch{return[]}}}))x.push(H);return x}async function ae(c,E){var x;const{repo:H,revision:J,path:V}=c;return await((x=await(0,P.Sv)({repo:H,revision:J,path:V,fetch(oe,re){return fetch(O(oe),{...re,signal:E==null?void 0:E.signal})}}))==null?void 0:x.text())}async function Ee(c,E){const x=`${z}${c.name}/resolve/master/config.json`,H=await fetch(O(x),{method:"GET",signal:E==null?void 0:E.signal});if(!H.ok)throw new Error("Network response was not ok");return H.json()}async function ie(c,E){return(0,o.request)(`${m}`,{method:"GET",params:{...c,include_recipes:!0},cancelToken:E==null?void 0:E.token})}async function ce(c,E){return(0,o.request)(`${m}/${c.id}/specs`,{method:"GET",...E,params:c})}async function le(c,E={}){const x=await(0,o.request)(`${f}`,{method:"POST",data:c,cancelToken:E.token,signal:E.signal,skipErrorHandler:E.skipErrorHandler});return{results:((x==null?void 0:x.results)||[]).map(J=>{var V,te;return{...J,cluster_id:((te=(V=c.model_specs)==null?void 0:V[0])==null?void 0:te.cluster_id)||void 0}})}}async function ue(c){return(0,o.request)(p,{method:"GET",params:c})}async function de(c){return(0,o.request)(`${v.IT}/${c}/access`,{method:"GET"})}async function fe(c){return(0,o.request)(`${v.IT}/${c.id}/access`,{method:"POST",data:c.data})}async function pe(c){return(0,o.request)(`${i}?${y.Z.stringify(c)}`,{method:"GET"})}async function ye(c){return request(`${i}/${c}`,{method:"GET"})}async function me(c){return(0,o.request)(n,{method:"GET",params:c})}async function _e(c){return(0,o.request)(`${a}/context-length`,{method:"POST",data:c})}async function he(){return(0,o.request)(_,{method:"GET"})}async function ge(c){return(0,o.request)(`${_}/resolve`,{method:"GET",params:c})}},24178:function(G,S,r){r.d(S,{Z:function(){return W}});var P=r(3742),o=r(29734),M=r(75370),I=r(8831),y=r(2924),v=r(76473),A=r(95936),C=r(74330),a=r(59362),t=r(11129),f=r(81764),p=r.n(f),i=r(75271),n=r(56965),m=r(54119),w=r(80433),_=r(54249),O=r(85262),h=r(39568),e=r(34572),s=r(48290),u=r(32514),$=r(78744),d=r(7056),T=r(75271);const L={[m.Us.embedding]:{api:o.d8,parameters:{query:"",documents:[]},generateCurlCode:O.N},[m.Us.llm]:{api:o.qt,parameters:{messages:[]},generateCurlCode:e.O},[m.Us.image]:{api:o.U$,parameters:{n:1,size:"512x512",response_format:"b64_json"},generateCurlCode:h.t},[m.Us.video]:{api:o.pw,parameters:{prompt:"A cinematic view of a mountain lake",seconds:4,size:"1280x720"},generateCurlCode:u.E},[m.Us.text_to_speech]:{api:o.Qe,parameters:{response_format:"mp3",input:""},generateCurlCode:w.bC},[m.Us.speech_to_text]:{api:o.Or,parameters:{language:"auto"},generateCurlCode:w.bx},[m.Us.reranker]:{api:o.Y,parameters:{messages:[]},generateCurlCode:s.N},[m.Us.decision]:{api:o.cx,parameters:{state:"",questions:{}},generateCurlCode:_.D}};var U=()=>{const[Z,B]=(0,i.useState)({codeValue:""}),K=[{label:(0,A.useIntl)().formatMessage({id:"common.title.example"}),value:"bash"}],Q=q=>{for(const[ee,X]of Object.entries(L))if(q.includes(ee))return{category:ee,api:`${o.kW}${X.api}`,parameters:X.parameters,generateCurlCode:X.generateCurlCode};return{category:m.Us.llm,api:o.qt,parameters:{messages:[]},generateCurlCode:e.O}},z=(0,d.Z)(q=>{const{api:ee,generateCurlCode:X,parameters:ne}=Q((q==null?void 0:q.categories)||[]);B({codeValue:X({api:ee,modelProxy:!0,routeID:(q==null?void 0:q.id)||"",parameters:{model:(q==null?void 0:q.name)||"",...ne}})})});return{GenericProxyCommandCode:T.createElement($.Z,{showTitle:!0,code:Z.codeValue,copyText:Z.codeValue,options:K,defaultValue:"bash",height:200}),openProxyModal:z,setModalStatus:B}},b=r(75271);const g={[m.Us.embedding]:{api:o.d8},[m.Us.llm]:{api:o.qt},[m.Us.image]:{api:o.U$},[m.Us.text_to_speech]:{api:o.Qe},[m.Us.speech_to_text]:{api:o.Or},[m.Us.reranker]:{api:o.Y},[m.Us.decision]:{api:o.cx}},l=n.ZP.div`
  display: grid;
  grid-template-columns: max-content 1fr max-content;
  gap: 8px 0px;
  justify-items: start;
  align-items: center;
  .label {
    font-weight: 500;
  }
  .value {
    margin-left: 20px;
    display: flex;
    align-items: center;
    color: var(--ant-color-text-secondary);
  }
  .copy-btn {
    margin-left: 8px;
  }
`,k=n.ZP.div`
  color: var(--ant-color-text-secondary);
  font-size: var(--font-size-base);
  .tips {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }
  dd {
    margin-bottom: 0;
  }
`,R=(0,n.ZP)(C.Z)`
  border-radius: 12px;
  margin: 0;
  width: fit-content;
  margin-left: 8px;
`,j=(0,n.ZP)(a.ZP)`
  padding-inline: 0;
`;var W=({open:Z,data:B,onClose:N})=>{const K=(0,A.useIntl)(),Q=(0,A.useNavigate)(),{GenericProxyCommandCode:z,openProxyModal:Y}=U(),q=(0,i.useMemo)(()=>B.generic_proxy?`${window.location.origin}${o.kW}/${B.id}/<YOUR_API_PATH>`:`${window.location.origin}/${P.Mo}`,[B]),ee=(0,i.useMemo)(()=>p().includes(B.categories,m.Us.reranker),[B]),X=(0,i.useMemo)(()=>p().includes(B.categories,m.Us.llm),[B]),ne=()=>{N()},se=()=>b.createElement(k,null,b.createElement("dl",{className:"tips"},b.createElement("dd",{dangerouslySetInnerHTML:{__html:K.formatMessage({id:"models.table.button.apiAccessInfo.tips"})}})));return(0,i.useEffect)(()=>{Z&&B.generic_proxy&&Y(B)},[Z,B,Y]),b.createElement(M.Z,{open:Z,style:{top:"20%"},title:b.createElement("span",{style:{marginBottom:8}},K.formatMessage({id:"models.table.button.apiAccessInfo"})),width:660,destroyOnHidden:!0,closable:!0,mask:{closable:!1},onOk:ne,onCancel:ne,footer:null},se(),b.createElement(l,null,b.createElement("span",{className:"label"},K.formatMessage({id:"models.table.apiAccessInfo.endpoint"})),b.createElement(t.Z,{align:"center",wrap:!0},b.createElement("span",{className:"value",style:{display:"flex",flex:1,minWidth:0}},b.createElement(I.Z,{ghost:!0,maxWidth:"100%"},q)),!B.generic_proxy&&b.createElement(b.Fragment,null,b.createElement(R,{color:"geekblue"},ee?K.formatMessage({id:"models.table.apiAccessInfo.jinaCompatible"}):K.formatMessage({id:"models.table.apiAccessInfo.openaiCompatible"})),X&&b.createElement(R,{color:"geekblue"},K.formatMessage({id:"models.table.apiAccessInfo.anthropicCompatible"})))),b.createElement("span",{className:"copy-btn"},b.createElement(y.Z,{text:q,type:"link",size:"small"})),b.createElement("span",{className:"label"},K.formatMessage({id:"models.table.apiAccessInfo.modelName"})),b.createElement(t.Z,{align:"center"},b.createElement("span",{className:"value"},b.createElement(I.Z,{ghost:!0,maxWidth:300},B.name))),b.createElement("span",{className:"copy-btn"},b.createElement(y.Z,{text:B.name,type:"link",size:"small"})),b.createElement("span",{className:"label"},K.formatMessage({id:"models.table.apiAccessInfo.apikey"})),b.createElement(t.Z,{align:"center"},b.createElement("span",{className:"value"},b.createElement(j,{type:"link",size:"small",onClick:()=>Q("/access-control/api-keys")},K.formatMessage({id:"models.table.apiAccessInfo.gotoCreate"}),b.createElement(v.Z,{type:"icon-external-link",className:"font-size-14"}))))),B.generic_proxy&&b.createElement("div",{style:{marginTop:12}},z))}},10391:function(G,S,r){r.d(S,{C1:function(){return t},D3:function(){return i},JD:function(){return f},JV:function(){return p},NQ:function(){return v},YB:function(){return a},qL:function(){return C},ui:function(){return A}});var P=r(8754),o=r(64472),M=r(76473),I=r(75271),y=r(54119);const v={[y.bI.huggingface_value]:{show:!0,width:"calc(100vw - 220px)",source:y.bI.huggingface_value},[y.bI.modelscope_value]:{show:!0,width:"calc(100vw - 220px)",source:y.bI.modelscope_value},[y.bI.local_path_value]:{show:!0,width:600,source:y.bI.local_path_value}},A=[{label:"common.button.start",key:"start",icon:o.Z.Play},{label:"common.button.stop",key:"stop",icon:o.Z.Stop},{label:"models.button.exportYaml",key:"export",icon:o.Z.DownloadOutlined},{label:"common.button.delete",key:"delete",icon:o.Z.DeleteOutlined,props:{danger:!0}}],C=[{label:"Hugging Face",locale:!1,value:y.bI.huggingface_value,key:y.bI.huggingface_value,icon:o.Z.HF},{label:"ModelScope",locale:!1,value:y.bI.modelscope_value,key:y.bI.modelscope_value,icon:o.Z.ModelScope},{label:"models.form.localPath",locale:!0,value:y.bI.local_path_value,key:y.bI.local_path_value,icon:o.Z.LocalPath}],a=[{label:"menu.models.modelCatalog",locale:!0,value:"catalog",key:"catalog",icon:o.Z.Catalog},...C,{label:"models.form.yamlFile",locale:!0,value:"import_yaml",key:"import_yaml",icon:o.Z.Yaml}],t=m=>m.source===y.bI.modelscope_value?`${y.bI.modelScope}/${m.model_scope_model_id}`:m.source===y.bI.huggingface_value?`${y.bI.huggingface}/${m.huggingface_repo_id}`:m.source===y.bI.local_path_value?`${m.local_path}`:m.source===y.bI.ollama_library_value?`${y.bI.ollama_library}/${m.ollama_library_model_name}`:"",f=[{label:"common.button.deploy",key:"deploy",icon:o.Z.Deployment},{label:"resources.modelfiles.retry.download",key:"retry",icon:o.Z.DownloadOutlined},{label:"common.button.delete",key:"delete",props:{danger:!0},icon:o.Z.DeleteOutlined}],p={[y.Us.llm]:"/playground/chat",[y.Us.image]:"/playground/text-to-image",[y.Us.video]:"/playground/video",[y.Us.text_to_speech]:"/playground/speech?type=tts",[y.Us.speech_to_text]:"/playground/speech?type=stt",[y.Us.reranker]:"/playground/rerank",[y.Us.embedding]:"/playground/embedding",[y.Us.decision]:"/playground/decision"},i=[{key:"playground",label:"models.openinplayground",locale:!0,order:10,icon:I.createElement(M.Z,{type:"icon-experiment"}),show:m=>m.status===y.WA.Ready}],n=[{keys:P.ZP.NEW1,width:"calc(100vw - 220px)",source:y.bI.huggingface_value},{keys:P.ZP.NEW3,width:"calc(100vw - 220px)",source:y.bI.modelscope_value},{keys:P.ZP.NEW2,width:600,source:y.bI.ollama_library_value},{keys:P.ZP.NEW4,width:600,source:y.bI.local_path_value}]},62569:function(G,S,r){r.d(S,{$E:function(){return M},JL:function(){return v},aV:function(){return y},gV:function(){return C},jD:function(){return P},kB:function(){return I},tP:function(){return o},xo:function(){return A}});const P=a=>{var t;return!!((t=a.scaling_schedule)!=null&&t.enabled)&&!!a.scaling_schedule.paused},o=a=>{var t;return!!((t=a.scaling_schedule)!=null&&t.enabled)&&!P(a)&&a.replicas===0},M=a=>{var t;return P(a)||a.replicas===0&&!((t=a.scaling_schedule)!=null&&t.enabled)},I=a=>{var t;return!P(a)&&(a.replicas>0||!!((t=a.scaling_schedule)!=null&&t.enabled))},y=a=>{var t;return(t=a==null?void 0:a.scaling_schedule)!=null&&t.enabled?a.scaling_schedule.baseline_replicas??a.replicas??1:(a==null?void 0:a.replicas)??1},v=a=>{var t;return(t=a.scaling_schedule)!=null&&t.enabled?{scaling_schedule:{...a.scaling_schedule,paused:!1}}:{replicas:a.replicas>0?a.replicas:1}},A=a=>{var t;return(t=a.scaling_schedule)!=null&&t.enabled?{replicas:0,scaling_schedule:{...a.scaling_schedule,paused:!0}}:{replicas:0}},C=a=>!!a&&("pd_revision_state"in a||"disaggregation"in a||"stale"in a)},28512:function(G,S,r){r.d(S,{Hf:function(){return y},_b:function(){return v},af:function(){return A},d$:function(){return f},hW:function(){return a},jt:function(){return p},kE:function(){return i},qM:function(){return I},wQ:function(){return t}});var P=r(24962),o=r(74674);const M=new Set(["vLLM Router","SGLang Router","sgl-router","SGLang Model Gateway",o.V]);function I(n){return JSON.stringify(n,(m,w)=>w&&typeof w=="object"&&!Array.isArray(w)?Object.fromEntries(Object.keys(w).sort().map(_=>[_,w[_]])):w)}function y(n){if(!(n!=null&&n.preview_token))return!1;const m=Number(n.preview_token.split(".",1)[0]);return m>0&&m*1e3<=Date.now()}function v(n){var m;if(n===null||typeof n!="object")return!1;const{disaggregation:w,roles:_}=n;return(w==null?void 0:w.topology)==="epd"||!!((m=w==null?void 0:w.features)!=null&&m.length)||Array.isArray(_)&&_.some(O=>(O==null?void 0:O.name)==="kv-conductor"||(O==null?void 0:O.default_suppressions)!=null||(O==null?void 0:O.name)==="router"&&M.has(O.backend||""))}class A extends Error{constructor(){super("Saving these PD settings requires resolved-plan binding."),this.name="PDBindingRequiredError"}}function C(n){if(v(n))throw new A}function a(n){const m=(n==null?void 0:n.can_commit)===!0||(n==null?void 0:n.status)==="satisfied"&&n.can_commit!==!1;if(!(!n||!m||!n.plan||!n.preview_token||!n.commit_context))return{...n.commit_context,preview_token:n.preview_token}}function t(n){var m;(m=n.pd_plan_commit)!=null&&m.preview_token||C(n)}function f(n){const m=new Map;for(const w of n){if(w.action==="unchanged")continue;if(!w.pd_preview){if(v(w.desired)||v(w.raw))return null;continue}const _=a(w.pd_preview);if(!w.name||!_)return null;m.set(w.name,_)}return Object.fromEntries(m)}function p(n){try{return P.ZP.loadAll(n).flat().some(v)}catch{return!1}}function i(n,m,w=[]){var _;const O=P.ZP.loadAll(n);for(const h of O.flat()){if(!v(h))continue;const{name:e}=h;if(!(e&&w.includes(e))&&(!e||!Object.prototype.hasOwnProperty.call(m??{},e)||!((_=m==null?void 0:m[e])!=null&&_.preview_token)))throw new A}}},28567:function(G,S,r){r.d(S,{Dv:function(){return I},Fv:function(){return t},IT:function(){return o},ZC:function(){return y},ck:function(){return M},iQ:function(){return p},nb:function(){return C},o1:function(){return v},qw:function(){return a},sW:function(){return A}});var P=r(95936);const o="/model-routes",M="/model-route-targets";async function I(i,n){return(0,P.request)(o,{params:i,method:"GET",cancelToken:n==null?void 0:n.token})}async function y(i){return(0,P.request)(`${o}/${i}`,{method:"GET"})}async function v(i){return(0,P.request)(`${o}`,{method:"POST",data:i.data})}async function A(i){return(0,P.request)(`${o}/${i.id}`,{method:"PUT",data:i.data})}async function C(i){return(0,P.request)(`${o}/${i}`,{method:"DELETE"})}async function a(i,n){return(0,P.request)(`${M}`,{method:"GET",params:{route_id:i.id,page:-1},cancelToken:n==null?void 0:n.token})}async function t(i){return(0,P.request)(`${M}/${i}`,{method:"DELETE"})}async function f(i){return request(`${M}/${i.id}`,{method:"PUT",data:i.data})}async function p(i){return(0,P.request)(`${M}/${i.id}/set-fallback`,{method:"POST",data:i.data})}},29734:function(G,S,r){r.d(S,{$B:function(){return O},AA:function(){return _},Bi:function(){return u},Mo:function(){return P.Mo},N5:function(){return T},OE:function(){return s},Or:function(){return i},Qe:function(){return p},Ty:function(){return $},U$:function(){return v},Xb:function(){return L},Y:function(){return t},cx:function(){return f},d8:function(){return C},d9:function(){return A},jQ:function(){return D},kW:function(){return n},nb:function(){return w},om:function(){return d},pw:function(){return y},qt:function(){return I},wE:function(){return U},xO:function(){return h}});var P=r(3742),o=r(21135),M=r(95936);const I=`/${P.Mo}/chat/completions`,y=`/${P.Mo}/videos`,v=`/${P.Mo}/images/generations`,A=`/${P.Mo}/images/edits`,C=`/${P.Mo}/embeddings`,a=`/${P.Mo}/models`,t=`/${P.Mo}/rerank`,f=`/${P.Mo}/systemone`,p=`/${P.Mo}/audio/speech`,i=`/${P.Mo}/audio/transcriptions`,n="/model/proxy";async function m(g){return request(`${I}`,{method:"POST",data:g})}const w=async g=>(0,M.request)(`${a}`,{method:"GET",params:g}),_=async(g,l)=>(0,M.request)(`${t}`,{method:"POST",data:g,cancelToken:l==null?void 0:l.cancelToken,skipErrorHandler:(l==null?void 0:l.skipErrorHandler)??!0}),O=async(g,l)=>(0,M.request)(`${f}`,{method:"POST",data:g,cancelToken:l==null?void 0:l.cancelToken,headers:l==null?void 0:l.headers,skipErrorHandler:(l==null?void 0:l.skipErrorHandler)??!0}),h=async(g,l)=>(0,M.request)(`${C}`,{method:"POST",data:g,cancelToken:l==null?void 0:l.cancelToken,skipErrorHandler:(l==null?void 0:l.skipErrorHandler)??!0}),e=async(g,l)=>{const k=await fetch(`${v}`,{method:"POST",body:JSON.stringify(g),signal:l.signal,headers:{"Content-Type":"application/json"}});return k.ok?k.json():{error:!0,data:await k.json()}},s=async g=>{const l=await fetch(A,{method:"POST",body:(0,o.ki)(g.data),signal:g.signal});return l.ok?l.json():await(0,o.Po)(l)},u=async g=>{const l=await fetch(v,{method:"POST",body:JSON.stringify(g.data),signal:g.signal,headers:{"Content-Type":"application/json"}});return l.ok?l.json():await(0,o.Po)(l)},$=g=>(0,M.request)(y,{method:"POST",data:(0,o.ki)(g.data),signal:g.signal,skipErrorHandler:!0}),d=async(g,l,k)=>{try{return await(0,M.request)(`${y}/${encodeURIComponent(g)}`,{method:"GET",signal:l,timeout:k,skipErrorHandler:!0})}catch(R){const j=R==null?void 0:R.response,F=j==null?void 0:j.data;if((j==null?void 0:j.status)!==404&&(F==null?void 0:F.id)===g&&["failed","cancelled","expired"].includes(F.status))return F;throw R}},T=(g,l)=>(0,M.request)(`${y}/${encodeURIComponent(g)}/content`,{method:"GET",signal:l,responseType:"blob",skipErrorHandler:!0}),L=(g,l)=>(0,M.request)(`${y}/${encodeURIComponent(g)}`,{method:"DELETE",signal:l,skipErrorHandler:!0}),D=async(g,l)=>{const k=await fetch(p,{method:"POST",body:JSON.stringify(g.data),headers:{"Content-Type":"application/json"},signal:g.signal});return k.ok?{audioBlob:await k.blob()}:await k.json()},U=async(g,l)=>(0,M.request)(i,{method:"POST",data:g.data,cancelToken:l==null?void 0:l.cancelToken,headers:{"Content-Type":"multipart/form-data"}}),b=async g=>request("/voices",{method:"GET",params:g,skipErrorHandler:!0})},14457:function(G,S,r){r.d(S,{G3:function(){return _},I2:function(){return p},Kc:function(){return y},L3:function(){return v},Vj:function(){return m},ZP:function(){return C},aX:function(){return M},gU:function(){return a},kL:function(){return w},le:function(){return f},nz:function(){return i},o1:function(){return A},yU:function(){return n}});const P=/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/,o=120,M=1,I=M*1024*1024,y=["image/png","image/jpg","image/jpeg","image/webp"],v="PNG, JPG, JPEG, WEBP",A=(h,e=I)=>!h.type||!y.includes(h.type)?"format":h.size>e?"size":null,C=h=>{var e,s;return!!((e=h.content)!=null&&e.trim()||(s=h.imgs)!=null&&s.length)},a=h=>{const e=h.trim();if(!e)return!1;if(/^data:image\/[a-zA-Z0-9.+-]+;base64,/i.test(e))return!0;try{const s=new URL(e);return s.protocol==="http:"||s.protocol==="https:"}catch{return!1}},t=h=>{var e,s;const u=[];if((e=h.imgs)!=null&&e.length)for(const $ of h.imgs)$!=null&&$.dataUrl&&u.push({type:"image_url",image_url:{url:$.dataUrl}});return(s=h.content)!=null&&s.trim()&&u.push({type:"text",text:h.content}),u},f=h=>{const e=h.filter(C);if(!e.some($=>{var d;return!!((d=$.imgs)!=null&&d.length)}))return{isMultimodal:!1,validItems:e,payload:{input:e.map($=>$.content||"")}};const u=e.map($=>[{role:$.role||"user",content:t($)}]);return{isMultimodal:!0,validItems:e,payload:{messages:u}}},p=(h,e)=>e!=null&&e.length?{content:t({content:h,imgs:e})}:h,i=h=>{const e=h.filter(C);if(!e.some($=>{var d;return!!((d=$.imgs)!=null&&d.length)}))return{isMultimodal:!1,validItems:e,documents:e.map($=>$.content||"")};const u=e.map($=>({content:t($)}));return{isMultimodal:!0,validItems:e,documents:u}},n=h=>{if(typeof h=="string"){if(h.length>o){const e=P.exec(h);if(e)return`data:${e[1]};base64,<BASE64_IMAGE_DATA>`}return h}if(Array.isArray(h))return h.map(e=>n(e));if(h&&typeof h=="object"){const e={};for(const[s,u]of Object.entries(h))e[s]=n(u);return e}return h},m=(h,e)=>{const u=h.filter($=>$==null?void 0:$.dataUrl).at(-1);return u?[e?{...u,width:e.width,height:e.height}:u]:[]},w=h=>{const e=h==null?void 0:h.items;if(!e)return[];const s=[];for(let u=0;u<e.length;u++){const $=e[u];if($.kind==="file"&&$.type.startsWith("image/")){const d=$.getAsFile();d&&s.push(d)}}return s},_=async(h,e)=>(await Promise.all(h.map((u,$)=>new Promise(d=>{const T=new FileReader;T.onload=L=>{var D;const U=(D=L.target)==null?void 0:D.result;d(typeof U=="string"&&U?{uid:e($),dataUrl:U}:null)},T.onerror=()=>d(null),T.readAsDataURL(u)})))).filter(u=>!!u),O=(h,e)=>{var s,u;const $=(s=h.content)==null?void 0:s.trim(),d=((u=h.imgs)==null?void 0:u.length)||0;return d&&$?`${d>1?`[${d} Images]`:"[Image]"} ${$}`:d?d>1?`Image #${e+1} (${d})`:`Image #${e+1}`:$||""}},3642:function(G,S,r){r.d(S,{i:function(){return h},t:function(){return O}});var P=r(36379).lW;const o=[["21:9",[21,9]],["16:9",[16,9]],["4:3",[4,3]],["1:1",[1,1]],["3:4",[3,4]],["9:16",[9,16]]],M=["input_reference","input_references","reference_url","image_reference","video_reference","audio_reference"],I=["task","target","conditions","aspect_ratio","duration","duration_seconds"],y={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",gif:"image/gif",mp4:"video/mp4",mov:"video/quicktime",webm:"video/webm",wav:"audio/wav",mp3:"audio/mpeg",ogg:"audio/ogg",flac:"audio/flac",m4a:"audio/mp4",aac:"audio/aac"},v=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&!(e instanceof Blob),A=(e,s)=>{if(e==null||e==="")return{};let u=e;if(typeof u=="string")try{u=JSON.parse(u)}catch{throw new Error(`${s} must be a JSON object`)}if(!v(u))throw new Error(`${s} must be a JSON object`);return{...u}},C=(e,s)=>JSON.stringify(e)===JSON.stringify(s),a=e=>{const s=/^([1-9]\d*)x([1-9]\d*)$/.exec(String(e??""));if(!s)throw new Error("size must use positive WIDTHxHEIGHT dimensions");const u=Number(s[1]),$=Number(s[2]);let d=o[0],T=1/0;for(const b of o){const[g,l]=b[1],k=Math.abs(u/$-g/l);k<T&&(T=k,d=b)}const[L,[D,U]]=d;if(Math.min(Math.abs(u-$*D/U),Math.abs($-u*U/D))>32)throw new Error("MiniMax H3 size must use a supported aspect ratio");return{shortEdge:Math.min(u,$),ratio:L}},t=e=>{if(typeof e=="boolean"||e===""||e===null)throw new Error("seconds must be between 4 and 15 for MiniMax H3");const s=Number(e);if(!Number.isFinite(s))throw new Error("seconds must be between 4 and 15 for MiniMax H3");if(s<4||s>15||!Number.isInteger(s))throw new Error("seconds must be between 4 and 15 in whole seconds for MiniMax H3");return s},f=e=>{const s=A(e.extra_body,"extra_body");delete e.extra_body;const u=A(e.extra_params,"extra_params");delete e.extra_params;for(const d of Object.keys(s))if(Object.hasOwn(u,d)&&!C(s[d],u[d]))throw new Error(`Conflicting video parameter: ${d}`);const $={...s,...u};if(Object.hasOwn($,"model")||Object.hasOwn($,"prompt"))throw new Error("model and prompt must be top-level video parameters");for(const d of I){if(!Object.hasOwn(e,d))continue;let T=e[d];if(delete e[d],(d==="target"||d==="conditions")&&typeof T=="string")try{T=JSON.parse(T)}catch{throw new Error(`${d} must be valid JSON`)}if(Object.hasOwn($,d)&&!C($[d],T))throw new Error(`Conflicting video parameter: ${d}`);$[d]=T}return $},p=e=>{var s;if(e.type&&e.type!=="application/octet-stream")return e.type;const u=((s=e.name.split(".").pop())==null?void 0:s.toLowerCase())||"";return y[u]||""},i=e=>{if(typeof P<"u")return P.from(e).toString("base64");let s="";const u=32768;for(let $=0;$<e.length;$+=u)s+=String.fromCharCode(...e.subarray($,$+u));return btoa(s)},n=async(e,s)=>{const u=p(e),$=new Uint8Array(await e.arrayBuffer());if(!$.length||!u||!u.startsWith(`${s}/`))throw new Error("Invalid reference content type or empty upload");return`data:${u};base64,${i($)}`},m=e=>{if(typeof e=="string")try{const s=new URL(e);if((s.protocol==="http:"||s.protocol==="https:")&&s.hostname&&!s.username&&!s.password)return e}catch{}throw new Error("Reference URLs must use HTTP(S) without credentials")},w=e=>(e==null?void 0:e.request_profile)==="sglang_h3"||(e==null?void 0:e.request_profile)==="vllm_omni_h3",_=(e,s,u)=>{var $;const d={...e},T=f(d);for(const l of[d,T])for(const k of M){const R=l[k];(R==null||typeof R=="string"&&!R.trim())&&delete l[k]}const L=Object.hasOwn(d,"media_inputs");if(L){let l=d.media_inputs;if(delete d.media_inputs,typeof l=="string")try{l=JSON.parse(l)}catch{throw new Error("media_inputs must be a JSON array")}const k=T.task!==void 0?T.task:s.default_task,R=typeof k=="string"?($=s.media_inputs)==null?void 0:$[k]:void 0;if(!R||!Array.isArray(l)||l.length===0||R.max_items!=null&&l.length>R.max_items)throw new Error("Provide compatible reference inputs for this video task");if(!!T.conditions||M.some(N=>d[N]!==void 0||T[N]!==void 0))throw new Error("Do not combine media_inputs with native reference parameters");const F=[],W=[],Z={image:0,video:0,audio:0},B=new Set;for(const N of l){if(!v(N))throw new Error("Invalid reference media entry");const K=N.type,Q=N.role;if(K!=="image"&&K!=="video"&&K!=="audio")throw new Error("Unsupported reference media type");const z={type:K,role:Q};if(Z[K]+=1,R.keyframes){const Y=N.frame_index;if(K!=="image"||Q!=="keyframe"||typeof Y!="number"||!Number.isInteger(Y)||Y!==0&&Y!==-1)throw new Error("FL2VA requires first/last image keyframes");z.frame_index=Y,W.push(Y)}else if(Q!=="reference"||Z[K]>(R[K]||0))throw new Error("Unsupported reference media role or count");if(Object.hasOwn(N,"upload_field")){const Y=N.upload_field,q=typeof Y=="string"?d[Y]:void 0;if(typeof Y!="string"||!(q instanceof File)||B.has(Y)||N.uri!=null)throw new Error("Each reference must identify a distinct nonempty upload");B.add(Y),z.uri=u(q,K,Y)}else z.uri=m(N.uri);F.push(z)}if(R.keyframes&&!(W.length===1&&(W[0]===0||W[0]===-1)||W.length===2&&W[0]===0&&W[1]===-1))throw new Error("Keyframes must be ordered first, last without duplicates");if(R.requires_visual&&!Z.image&&!Z.video)throw new Error("Provide at least one reference image or video");for(const N of B)delete d[N];if(T.task=k,s.request_profile==="sglang_h3")T.conditions=F;else{for(const N of["image","video","audio"])Z[N]&&(d[`${N}_reference`]=F.filter(K=>K.type===N).map(K=>({[`${N}_url`]:K.uri})));if(W.length){if(Object.hasOwn(T,"frame_indices"))throw new Error("Do not combine media_inputs with frame_indices");T.frame_indices=W}}}let D=T.task;const U=M.some(l=>d[l]!==void 0||T[l]!==void 0)||!!T.conditions;if(D===void 0&&U){if(s.request_profile==="vllm_omni_h3")return{...d,extra_params:T};throw new Error("MiniMax H3 references require an explicit task and model-specific reference parameters")}D=D===void 0?s.default_task:D;const b=s.tasks||[];if(typeof D!="string"||!b.includes(D))throw new Error(`MiniMax H3 task must be one of ${JSON.stringify(b)}`);if(D==="t2va"&&U)throw new Error("MiniMax H3 t2va accepts text only; remove reference inputs");if(T.task=D,D!=="t2va"&&!L)return s.request_profile==="sglang_h3"?{...T,...d}:{...d,extra_params:T};if(s.request_profile==="sglang_h3"){const l=A(T.target,"target");if(!Object.hasOwn(l,"short_edge")||!Object.hasOwn(l,"aspect_ratio")){const{shortEdge:k,ratio:R}=a(d.size||s.default_size);Object.hasOwn(l,"short_edge")||(l.short_edge=k),Object.hasOwn(l,"aspect_ratio")||(l.aspect_ratio=T.task==="fl2va"&&!d.size?"auto":R)}return Object.hasOwn(l,"duration_seconds")||(l.duration_seconds=t(d.seconds??4)),T.target=l,T.task==="t2va"&&!Object.hasOwn(T,"conditions")&&(T.conditions=[]),{...T,...d}}const g=A(T.target,"target");if(!g.aspect_ratio&&!Object.hasOwn(T,"aspect_ratio")){const{ratio:l}=a(d.size||s.default_size);T.aspect_ratio=l}return!Object.hasOwn(T,"duration")&&!Object.hasOwn(T,"duration_seconds")&&!Object.hasOwn(g,"duration_seconds")&&(d.seconds!==void 0||d.num_frames===void 0)&&(T.duration=t(d.seconds??4)),{...d,extra_params:T}},O=async(e,s)=>{if(!w(s))return e;const u=[],$=new Map,d=_(e,s,(D,U,b)=>{const g=`__GPUSTACK_PENDING_${b}__`;return u.push({field:b,file:D,kind:U}),$.set(b,g),g});if(!u.length)return d;const T=new Map;await Promise.all(u.map(async({field:D,file:U,kind:b})=>{T.set($.get(D),await n(U,b))}));const L=D=>typeof D=="string"?T.get(D)??D:Array.isArray(D)?D.map(L):v(D)?Object.fromEntries(Object.entries(D).map(([U,b])=>[U,L(b)])):D;return L(d)},h=(e,s)=>{if(!w(s))return{parameters:e,inlineMedia:[]};const u=[];try{return{parameters:_(e,s,(d,T,L)=>{const D=`${L.toUpperCase()}_PATH`,U=p(d)||`${T}/octet-stream`,b=`__GPUSTACK_DATA_URI_${D}__`;return u.push({field:L,env:D,mime:U,placeholder:b}),b}),inlineMedia:u}}catch{return{parameters:e,inlineMedia:[]}}}},80433:function(G,S,r){r.d(S,{A3:function(){return v},Jc:function(){return C},bC:function(){return A},bx:function(){return y}});var P=r(81764),o=r.n(P),M=r(29734),I=r(47873);const y=({api:a,modelProxy:t,routeID:f,parameters:p})=>{const i=window.location.origin,n=t?`${M.kW}/${f}/\${YOUR_API_PATH}`:a;return`
curl ${i}${n} \\
-H "Content-Type: multipart/form-data" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
-F model="${p.model}" \\
-F file="@/path/to/file/audio.mp3;type=audio/mpeg" \\
${(0,I.Yy)(o().omit(p,"model"),!0)}`.trim().replace(/\\$/g,"")},v=({api:a,parameters:t})=>{const f=window.location.origin,p=y({api:a,parameters:t}),i=`
from openai import OpenAI

audio_file = open("audio.mp3", "rb")
client = OpenAI(
  base_url="${f}/${M.Mo}", 
  api_key="YOUR_GPUSTACK_API_KEY"
)

response = client.audio.transcriptions.create(
${(0,I.G4)({...t,file:"audio_file"}).replace(/"audio_file"/,"audio_file")})

print('response:', response.text)`.trim(),m=(0,I.GT)({...t,file:"fs.createReadStream(audio.mp3)"}).replace(/"fs.createReadStream\(audio.mp3\)"/g,'fs.createReadStream("audio.mp3")'),w=`
const fs = require("fs")
const OpenAI = require("openai");

const openai = new OpenAI({
  "apiKey": "YOUR_GPUSTACK_API_KEY",
  "baseURL": "${f}/${M.Mo}"
});

async function main() {
  const params = ${m}; 
  const response = await openai.audio.transcriptions.create(params);
  console.log(response.text);
}

main();`.trim();return{curlCode:p,pythonCode:i,nodeJsCode:w}},A=({api:a,modelProxy:t,routeID:f,parameters:p})=>{const i=window.location.origin,n=t?`${M.kW}/${f}/\${YOUR_API_PATH}`:a;return`
curl ${i}${n} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
${(0,I.Yy)(p,!1)} \\
--output output.${p.response_format}`.trim()},C=({api:a,parameters:t})=>{const f=window.location.origin,p=A({api:a,parameters:t}),i=o().pickBy(t,(O,h)=>!["model","response_format","input","voice"].includes(h)&&O!==""&&O!==void 0),n={...o().pick(t,["model","response_format","input","voice"]),extra_body:Object.keys(i).length>0?i:void 0},m=`
from pathlib import Path
from openai import OpenAI

output_file_path = Path(__file__).parent / "output.mp3"
client = OpenAI(
  base_url="${f}/${M.Mo}", 
  api_key="YOUR_GPUSTACK_API_KEY"
)

response = client.audio.speech.create(
${(0,I.G4)(n)})

with open(output_file_path, "wb") as f:
    for chunk in response.iter_bytes(): 
        f.write(chunk)

print(f"Audio saved to {output_file_path}")`.trim(),w=(0,I.GT)({...t}),_=`
const fs = require("fs");
const path = require("path");
const OpenAI = require("openai");

const ouptFile = path.resolve("./output.mp3");

const openai = new OpenAI({
  "apiKey": "YOUR_GPUSTACK_API_KEY",
  "baseURL": "${f}/${M.Mo}"
});

async function main() {
  const params = ${w}; 
  const response = await openai.audio.speech.create(params);
  console.log(ouptFile);
  const buffer = Buffer.from(await response.arrayBuffer());
  await fs.promises.writeFile(ouptFile, buffer);
}
main();`.trim();return{curlCode:p,pythonCode:m,nodeJsCode:_}}},54249:function(G,S,r){r.d(S,{D:function(){return M},i:function(){return I}});var P=r(29734),o=r(47873);const M=({api:y,modelProxy:v,routeID:A,parameters:C,headers:a=[]})=>{const t=window.location.origin,f=v?`${P.kW}/${A}/\${YOUR_API_PATH}`:y,p=a.map(([n,m])=>`-H "${n}: ${m}" \\`).join(`
`);return`
curl ${t}${f} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
${p?`${p}
`:""}${(0,o.Yy)(C,!1)}`.trim()},I=({api:y,parameters:v,headers:A=[]})=>{const C=window.location.origin,a=M({api:y,parameters:v,headers:A}),t=[["Content-type","application/json"],["Authorization","Bearer ${YOUR_GPUSTACK_API_KEY}"],...A],f=`
import requests
url="${C}${y}"
headers = {
${t.map(([i,n])=>`  "${i}": "${n}",`).join(`
`)}
}
data = ${(0,o.Uk)(v)}
response = requests.post(url, headers=headers, json=data)
print(response.json())`.trim(),p=`
const axios = require('axios');

const url = "${C}${y}";
const headers = {
${t.map(([i,n])=>`  "${i}": "${n}",`).join(`
`)}
};
const data = ${JSON.stringify(v,null,2)};

axios.post(url, data, { headers }).then((response) => {
  console.log(response.data);
});`.trim();return{curlCode:a,pythonCode:f,nodeJsCode:p}}},85262:function(G,S,r){r.d(S,{N:function(){return I},X:function(){return y}});var P=r(29734),o=r(14457),M=r(47873);const I=({api:v,modelProxy:A,routeID:C,parameters:a})=>{const t=window.location.origin,f=A?`${P.kW}/${C}/\${YOUR_API_PATH}`:v,p=(0,o.yU)(a);return`
curl ${t}${f} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
${(0,M.Yy)(p,!1)}`.trim()},y=({api:v,parameters:A})=>{const C=window.location.origin,a=(0,o.yU)(A),t=!!(a!=null&&a.messages),f=I({api:v,parameters:a}),p=t?`
import requests

url = "${C}${v}"
headers = {
  "Content-Type": "application/json",
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
}
data = ${(0,M.Uk)(a)}

response = requests.post(url, headers=headers, json=data)
print(response.json()["data"][0]["embedding"])`.trim():`
from openai import OpenAI

client = OpenAI(
  base_url="${C}/${P.Mo}", 
  api_key="YOUR_GPUSTACK_API_KEY"
)

response = client.embeddings.create(
${(0,M.G4)({...a})})

print(response.data[0].embedding)`.trim(),i=(0,M.GT)({...a}),n=t?`
const axios = require("axios");

const url = "${C}${v}";
const headers = {
  "Content-Type": "application/json",
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
};
const data = ${JSON.stringify(a,null,2)};

axios.post(url, data, { headers }).then((response) => {
  console.log(response.data.data[0].embedding);
});`.trim():`
const OpenAI = require("openai");

const openai = new OpenAI({
  "apiKey": "YOUR_GPUSTACK_API_KEY",
  "baseURL": "${C}/${P.Mo}"
});

async function main() {
  const params = ${i}; 
  const response = await openai.embeddings.create(params);
  console.log(response.data[0].embedding);
}
main();`.trim();return{curlCode:f,pythonCode:p,nodeJsCode:n}}},39568:function(G,S,r){r.d(S,{o:function(){return v},t:function(){return y}});var P=r(81764),o=r.n(P),M=r(29734),I=r(47873);const y=({api:A,parameters:C,modelProxy:a,routeID:t,isFormdata:f=!1,edit:p=!1})=>{const i=window.location.origin,n=a?`${M.kW}/${t}/\${YOUR_API_PATH}`:A;let m=`
curl ${i}${n} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
${(0,I.Yy)(C,f)}`.trim();return p&&(m=`
curl ${i}${n} \\
-H "Content-Type: multipart/form-data" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
-F image="@image.png" \\
-F mask="@mask.png" \\
${(0,I.Yy)(o().omit(C,["mask","image"]),f)}`.trim().replace(/\\$/,"")),m},v=({api:A,parameters:C,isFormdata:a=!1,edit:t=!1})=>{const f=window.location.origin,p=A,i=y({api:A,parameters:C,isFormdata:a,edit:t});let n=`
import requests

url="${f}${p}"
headers = {
  "Content-type": "application/json",
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
}
data = ${JSON.stringify(C,null,2).replace(/null/g,"None")}

response = requests.post(url, headers=headers, json=data)
print(response.json()['data'][0]['b64_json'])`.trim();if(t){const w={image:"open(image.png, 'rb')",mask:"open(mask.png, 'rb')"};n=`
import requests

url="${f}${p}"
headers = {
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
}
data = ${JSON.stringify(o().omit(C,["mask","image"]),null,2).replace(/null/g,"None")}
files = ${JSON.stringify(w,null,2).replace(/null/g,"None")}

response = requests.post(url, headers=headers, json=data, files=files)
print(response.json()['data'][0]['b64_json'])`.trim()}let m=`
const axios = require('axios');

const url = "${f}${p}";
const headers = {
  "Content-type": "application/json",
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
};
const data = ${(0,I.GT)(C)};

axios.post(url, data, { headers }).then((response) => {
  console.log(response.data.data[0].b64_json);
});`.trim();return t&&(m=`
const axios = require('axios');
const fs = require('fs');

const url = "${f}${p}";
const headers = {
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
};
const data = ${(0,I.GT)(o().omit(C,["image","mask"]))};
data.image = fs.createReadStream("image.png");
// Optional mask for inpainting.
// data.mask = fs.createReadStream("mask.png");

axios.postForm(url, data, { headers }).then((response) => {
  console.log(response.data.data[0].b64_json);
});`.trim()),{curlCode:i,pythonCode:n,nodeJsCode:m}}},34572:function(G,S,r){r.d(S,{F:function(){return I},O:function(){return M}});var P=r(29734),o=r(47873);const M=({api:y,modelProxy:v,routeID:A,parameters:C})=>{const a=window.location.origin,t=v?`${P.kW}/${A}/\${YOUR_API_PATH}`:y;return`
curl ${a}${t} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
${(0,o.Yy)(C,!1)}`.trim()},I=({api:y,parameters:v})=>{const A=window.location.origin,C=Array.isArray(v==null?void 0:v.tools)&&v.tools.length>0,a=M({api:y,parameters:v}),t=C?"print(response.choices[0].message.tool_calls or response.choices[0].message.content)":"print(response.choices[0].message.content)",f=`
from openai import OpenAI

client = OpenAI(
  base_url="${A}/${P.Mo}", 
  api_key="YOUR_GPUSTACK_API_KEY"
)

response = client.chat.completions.create(
${(0,o.G4)({...v})})

${t}`.trim(),p=(0,o.GT)({...v}),i=C?"console.log(response.choices[0].message.tool_calls || response.choices[0].message.content);":"console.log(response.choices[0].message.content);",n=`
const OpenAI = require("openai");

const openai = new OpenAI({
  "apiKey": "YOUR_GPUSTACK_API_KEY",
  "baseURL": "${A}/${P.Mo}"
});

async function main() {
  const params = ${p}; 
  const response = await openai.chat.completions.create(params);
  ${i}
}
main();`.trim();return{curlCode:a,pythonCode:f,nodeJsCode:n}}},48290:function(G,S,r){r.d(S,{N:function(){return I},j:function(){return y}});var P=r(29734),o=r(14457),M=r(47873);const I=({api:v,modelProxy:A,routeID:C,parameters:a})=>{const t=window.location.origin,f=A?`${P.kW}/${C}/\${YOUR_API_PATH}`:v,p=(0,o.yU)(a);return`
curl ${t}${f} \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
${(0,M.Yy)(p,!1)}`.trim()},y=({api:v,parameters:A})=>{const C=window.location.origin,a=(0,o.yU)(A),t=I({api:v,parameters:a}),f=`
import requests

url="${C}${v}"
headers = {
  "Content-type": "application/json",
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
}
data = ${(0,M.Uk)(a)}

response = requests.post(url, headers=headers, json=data)
print(response.json())`.trim(),p=`
const axios = require('axios');

const url = "${C}${v}";
const headers = {
  "Content-type": "application/json",
  "Authorization": "Bearer \${YOUR_GPUSTACK_API_KEY}"
};
const data = ${JSON.stringify(a,null,2)};

axios.post(url, data, { headers }).then((response) => {
  console.log(response.data);
});`.trim();return{curlCode:t,pythonCode:f,nodeJsCode:p}}},47873:function(G,S,r){r.d(S,{G4:function(){return A},GT:function(){return a},Uk:function(){return C},Yy:function(){return y}});var P=r(81764),o=r.n(P);function M(t){const f=JSON.stringify(t,null,2);return`${f==null?void 0:f.replace(/'/g,"'\\''")}`}function I(t){var f;return(f=JSON.stringify(t,null,2))==null?void 0:f.replace(/'/g,"'\\''")}const y=(t,f)=>f?o().keys(t).reduce((p,i)=>{const n=t[i],m=typeof n=="object"?M(n):`${I(n)}`;return p+`-F ${i}="${m}" \\
`},""):`-d '${M(t)}'`,v=(t,f=2,p=0)=>{if(t===null||typeof t=="number"&&!Number.isFinite(t))return"None";if(typeof t=="boolean")return t?"True":"False";if(typeof t=="string")return JSON.stringify(t);if(Array.isArray(t)){if(t.length===0)return"[]";const i=" ".repeat((p+1)*f),n=" ".repeat(p*f);return`[
${t.map(w=>`${i}${v(w,f,p+1)}`).join(`,
`)}
${n}]`}if(typeof t=="object"){const i=Object.keys(t);if(i.length===0)return"{}";const n=" ".repeat((p+1)*f),m=" ".repeat(p*f);return`{
${i.map(_=>`${n}${JSON.stringify(_)}: ${v(t[_],f,p+1)}`).join(`,
`)}
${m}}`}return String(t)},A=t=>o().keys(t).reduce((f,p)=>t[p]===null||t[p]===void 0?f:f+`  ${p}=${v(t[p],2,1)},
`,""),C=t=>v(t),a=t=>JSON.stringify({...t},null,4)},32514:function(G,S,r){r.d(S,{E:function(){return y},b:function(){return v}});var P=r(21135),o=r(29734),M=r(3642),I=r(47873);const y=({api:A,parameters:C,modelProxy:a,videoMeta:t})=>v({api:a?o.pw:A,parameters:C,videoMeta:t}).curlCode,v=({api:A,parameters:C,videoMeta:a})=>{const t=window.location.origin+A,{parameters:f,inlineMedia:p}=(0,M.i)(C,a),i=Array.from((0,P.ki)(f).entries()),n=i.filter(g=>g[1]instanceof File).map(([g,l])=>({key:g,file:l,env:`${g.toUpperCase()}_PATH`})),m=p.length>0,w=n.length>0||m,_=i.filter(g=>typeof g[1]=="string"),O=[];for(const g of p)O.push(`${g.field}_uri="data:${g.mime};base64,$(base64 < "\${${g.env}}" | tr -d '\\n')"`);const h=_.map(([g,l])=>{const k=p.filter(j=>l.includes(j.placeholder));if(k.length>0){const j=`field_${g.replace(/[^a-zA-Z0-9_]/g,"_")}`,F=l.replace(/'/g,"'\\''");O.push(`${j}='${F}'`);for(const W of k)O.push(`${j}="\${${j}//${W.placeholder}/$${W.field}_uri}"`);return`  --form-string "${g}=\${${j}}"`}return`  --form-string '${`${g}=${l}`.replace(/'/g,"'\\''")}'`});for(const g of n)h.push(`  --form "${g.key}=@\\"\${${g.env}}\\""`);const e=[`curl --fail "${t}"`,'  -H "Authorization: Bearer ${YOUR_GPUSTACK_API_KEY}"',...h].join(` \\
`),u=`
${O.length?`${O.join(`
`)}
`:""}job=$(${e})
video_id=$(printf '%s' "$job" | jq -er '.id')
job_status=$(printf '%s' "$job" | jq -r '.status')
while [ "$job_status" != "completed" ]; do
  case "$job_status" in
    queued|in_progress) sleep 5 ;;
    *) printf '%s\\n' "$job" >&2; exit 1 ;;
  esac
  job=$(curl --fail "${t}/$video_id" \\
    -H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}")
  job_status=$(printf '%s' "$job" | jq -r '.status')
done
curl --fail -L "${t}/$video_id/content" \\
  -H "Authorization: Bearer \${YOUR_GPUSTACK_API_KEY}" \\
  --output output.mp4`.trim(),$=p.map(g=>`${g.field}_uri = ${JSON.stringify(`data:${g.mime};base64,`)} + base64.b64encode(Path(os.environ[${JSON.stringify(g.env)}]).read_bytes()).decode("ascii")
params = {key: value.replace(${JSON.stringify(g.placeholder)}, ${g.field}_uri) for key, value in params.items()}
`).join(""),d=n.map((g,l)=>`upload_${l} = Path(os.environ[${JSON.stringify(g.env)}])
files[${JSON.stringify(g.key)}] = (upload_${l}.name, upload_${l}.read_bytes(), ${JSON.stringify(g.file.type||"application/octet-stream")})
`).join(""),T=`
${m?`import base64
`:""}import os
import time
from pathlib import Path

import requests

params = ${(0,I.Uk)(Object.fromEntries(_))}
${$}headers = {"Authorization": "Bearer " + os.environ["YOUR_GPUSTACK_API_KEY"]}
files = {key: (None, value) for key, value in params.items()}
${d}response = requests.post(
    "${t}",
    headers=headers,
    files=files,
)
response.raise_for_status()
job = response.json()
video_id = job["id"]
while job["status"] in ("queued", "in_progress"):
    time.sleep(5)
    response = requests.get("${t}/" + video_id, headers=headers)
    response.raise_for_status()
    job = response.json()
    print(job["status"], job.get("progress"))
if job["status"] != "completed":
    raise RuntimeError(job.get("error") or job["status"])
response = requests.get("${t}/" + video_id + "/content", headers=headers)
response.raise_for_status()
Path("output.mp4").write_bytes(response.content)`.trim(),L=p.map((g,l)=>`  const inlineMedia${l} = ${JSON.stringify(`data:${g.mime};base64,`)} + (await readFile(process.env.${g.env})).toString("base64");
`).join(""),D=p.map((g,l)=>`    value = value.replaceAll(${JSON.stringify(g.placeholder)}, inlineMedia${l});
`).join(""),U=n.map((g,l)=>`  const referencePath${l} = process.env.${g.env};
  const media${l} = new Blob([await readFile(referencePath${l})], { type: ${JSON.stringify(g.file.type||"application/octet-stream")} });
  form.append(${JSON.stringify(g.key)}, media${l}, basename(referencePath${l}));
`).join(""),b=`
const { ${w?"readFile, ":""}writeFile } = require("node:fs/promises");
const { setTimeout: delay } = require("node:timers/promises");
${n.length>0?`const { basename } = require("node:path");
`:""}

async function main() {
  const params = ${JSON.stringify(_,null,2)};
${L}  const form = new FormData();
  for (let [key, value] of params) {
${D}    form.append(key, value);
  }
${U}
  const headers = { Authorization: "Bearer " + process.env.YOUR_GPUSTACK_API_KEY };
  let response = await fetch("${t}", {
    method: "POST",
    headers,
    body: form
  });
  if (!response.ok) throw new Error(await response.text());
  let job = await response.json();
  const id = encodeURIComponent(job.id);
  while (["queued", "in_progress"].includes(job.status)) {
    await delay(5000);
    response = await fetch("${t}/" + id, { headers });
    if (!response.ok) throw new Error(await response.text());
    job = await response.json();
    console.log(job.status, job.progress);
  }
  if (job.status !== "completed") {
    throw new Error(JSON.stringify(job.error || job.status));
  }
  response = await fetch("${t}/" + id + "/content", { headers });
  if (!response.ok) throw new Error(await response.text());
  await writeFile("output.mp4", Buffer.from(await response.arrayBuffer()));
}

main();`.trim();return{curlCode:u,pythonCode:T,nodeJsCode:b}}},21135:function(G,S,r){r.d(S,{HH:function(){return p},LN:function(){return n},Po:function(){return a},U3:function(){return t},ki:function(){return f}});var P=r(81764),o=r.n(P),M=r(10613),I=Object.defineProperty,y=(_,O,h)=>O in _?I(_,O,{enumerable:!0,configurable:!0,writable:!0,value:h}):_[O]=h,v=(_,O,h)=>y(_,typeof O!="symbol"?O+"":O,h);const A=_=>{try{return JSON.parse(_)}catch{return}},C=_=>{const O=[];let h=!1;for(const u of _.split(`
`)){const $=u.indexOf(":"),d=$<0?u:u.slice(0,$),T=$<0?"":u.slice($+1).replace(/^ /,"");d==="event"?h=T==="error":(d==="data"||d==="error")&&(O.push(T),d==="error"&&(h=!0))}const e=O.join(`
`).trim();if(!e||e==="[DONE]")return;const s=A(e);return s===void 0?h?{error:e}:void 0:h?{error:s}:s},a=async _=>{try{return{error:!0,data:await _.json()}}catch{return{error:!0,message:_.statusText}}},t=async _=>{var O;const h=_.method||"POST";let e=_.url;_.params&&(e=`${e}?${M.Z.stringify(_.params)}`);const s=await fetch(e,{method:h,body:h==="POST"?JSON.stringify(_.data):null,signal:_.signal,headers:{"Content-Type":"application/json",..._.headers||{}}});if(!s.ok)return await a(s);const u=(O=s==null?void 0:s.body)==null?void 0:O.getReader(),$=new TextDecoder("utf-8",{fatal:!0});return{reader:u,decoder:$}},f=_=>{const O=new FormData,h=(e,s)=>{s instanceof File?O.append(e,s):typeof s=="object"&&s!==null?O.append(e,JSON.stringify(s)):s!=null&&O.append(e,s)};for(const e in _)Object.prototype.hasOwnProperty.call(_,e)&&h(e,_[e]);return O},p=async _=>{var O;const{url:h}=_,e=await fetch(h,{method:"POST",body:f(_.data),signal:_.signal,headers:{..._.headers||{}}});if(!e.ok)return await a(e);const s=(O=e==null?void 0:e.body)==null?void 0:O.getReader(),u=new TextDecoder("utf-8",{fatal:!0});return{reader:s,decoder:u}},i=(_,O)=>O!=null&&O.aborted?!0:!_||typeof _!="object"?!1:_.name==="AbortError",n=async(_,O,h,e=200,s)=>{const u=[];let $=!1,d;const T=(l=!0)=>{var k;for(const R of u.splice(0)){if($)return;try{h(R)}catch(j){$=!0,d=j,L.cancel(),l&&((k=_.cancel)==null||k.call(_,j).catch(()=>{}));return}}},L=(0,P.throttle)(()=>T(!0),e),D=l=>{const k=C(l);k!==void 0&&u.push(k)};let U="",b=!1,g;try{for(;;){const{done:l,value:k}=await _.read();if($)throw d;const R=O.decode(k,{stream:!l});if(g===void 0){const j=R.trimStart()[0];j&&(g=j==="{"||j==="["||j==='"')}if(g){if(U+=R,/[}\]"]\s*$/.test(R)){const j=A(U);j!==void 0&&(u.push({error:j}),U="",g=void 0)}}else if(R){const j=Math.max(0,U.length-1),F=b&&R[0]===`
`?R.slice(1):R;b=R.endsWith("\r"),U+=F.replace(/\r\n?/g,`
`);let W=U.indexOf(`

`,j);for(;W!==-1;)D(U.slice(0,W)),U=U.slice(W+2),W=U.indexOf(`

`)}if(l){if(U){const j=A(U);j!==void 0?u.push({error:j}):g||D(U)}if(L.cancel(),T(!1),$)throw d;break}if(u.length&&(L(),$))throw d}}catch(l){throw L.cancel(),$?d:(i(l,s)||T(!1),l)}finally{L.cancel()}},m=async(_,O,h)=>{if(!_)return;const e=_.split(`
`);for(const s of e){const u=s.trim();if(u.startsWith("data: ")){const $=u.slice(6).trim();try{if($!=="[DONE]"){const d=JSON.parse($);O(d,h)}}catch{}}else if(u.startsWith("error:")){const $=u.slice(7).trim();try{const d=JSON.parse($);O({error:d,done:h})}catch{}}}},w=async(_,O,h,e=200)=>{var s;let u="";class ${constructor(U){v(this,"buffer",[]),v(this,"failed",!1),v(this,"isFlushing",!1),v(this,"callback"),this.callback=U}add(U){this.buffer.push(U)}async flush(U){if(this.buffer.length===0&&U){this.callback({},U);return}if(!(this.buffer.length===0||this.isFlushing)){for(this.failed=!1,this.isFlushing=!0;this.buffer.length>0;){const b=this.buffer.shift();try{m(b,this.callback,U)}catch{this.failed=!0,this.buffer.unshift(b);break}}U&&this.callback({},U),this.isFlushing=!1}}getBuffer(){return this.buffer}}const d=new $(h),T=throttle(async()=>{d.flush()},e);let L=!0;for(;;){const{done:D,value:U}=await((s=_==null?void 0:_.read)==null?void 0:s.call(_));if(D){L=!1,u&&d.add(u),d.flush(D);break}try{u+=O.decode(U,{stream:!0});const b=u.split(`
`);u=b.pop()||"";for(const g of b)d.add(g);T()}catch{}}}},58:function(G,S,r){r.d(S,{Fr:function(){return a},K1:function(){return v},KJ:function(){return t},bw:function(){return y}});var P=r(24265),o=r(81764),M=r.n(o);const I=f=>(f.collection||[]).filter(p=>(p==null?void 0:p.id)!=null);function y(f,p,i){if(f){for(const n of p)if(n.type===P._W.DELETE&&i.includes("DELETE"))for(const m of n.ids||[])f.set(m,null);else if(n.type===P._W.CREATE&&i.includes("CREATE")||n.type===P._W.UPDATE&&i.includes("UPDATE"))for(const m of I(n))f.set(m.id,m)}}function v(f,p){return f.flatMap(i=>{const n=p.has(i.id)?p.get(i.id):i;return n==null?[]:[n]})}const A=(f,p)=>{var i,n;return p==="gpus"?(n=(i=f.status)==null?void 0:i.gpu_devices)==null?void 0:n.length:M().get(f,p)},C=(f,p)=>{const i=p==="gpus"?"status":p.split(".")[0];if(!Object.hasOwn(f,i))return!1;const n=f[i];return i===p||!Array.isArray(n)||n.length!==2?!0:!M().isEqual(A({[i]:n[0]},p),A({[i]:n[1]},p))};function a(f,p,i){let n=!1;const m=[],w=(i.sortBy||"-created_at").split(",").map(_=>_.replace(/^[-+]/,""));for(const _ of p)if(_.type===P._W.DELETE&&i.events.includes("DELETE")){const O=new Set(_.ids||[]);f=f.filter(h=>!O.has(h.id)),m.push(...O),n||(n=O.size>0)}else if(_.type===P._W.CREATE&&i.events.includes("CREATE")||_.type===P._W.UPDATE&&i.events.includes("UPDATE")){const O=new Map(f.map(e=>[e.id,e])),h=new Map;for(const e of I(_)){const s=O.get(e.id);h.set(e.id,e),s?n||(n=w.some(u=>!M().isEqual(A(s,u),A(e,u)))):n||(n=_.type===P._W.CREATE||!_.changed_fields||Object.keys(_.changed_fields).length===0||w.some(u=>C(_.changed_fields,u)))}f.some(e=>h.has(e.id))&&(f=f.map(e=>h.get(e.id)||e))}return{dataList:f,needsRefresh:n,deletedIds:m}}function t(f,p){let i=0,n="",m=!1;return{contentType:"text",beforeReconnect(){i=0,n="",m=!0},handler(w){var _;m&&(m=!1,p());const O=(n+w.slice(i)).split(`
`);i=w.length,n=O.pop()||"";const h=[];for(const e of O)if(e.trim())try{const s=JSON.parse(e);if(!s||typeof s!="object")continue;h.push({...s,collection:s.data?[s.data]:[],ids:s.type===P._W.DELETE&&((_=s.data)==null?void 0:_.id)!=null?[s.data.id]:[]})}catch{}h.length&&f(h)}}}}}]);
