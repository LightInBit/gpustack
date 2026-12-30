"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[305,8288],{44557:function(J,A,e){var y=e(19486),p=e(75271);const t=({name:k,context:C,...d})=>{var c,o;const m=(o=(c=(0,y.DA)())==null?void 0:c.components)==null?void 0:o[k];return m?p.createElement(m,{context:C,...d}):null};A.Z=t},80848:function(J,A,e){e.d(A,{Z:function(){return P},N:function(){return m}});var y=e(82536),p=e(64975),t=e(98922),k=e(63115),C=e(59362),d=e(60798),c=e(75271);const o=({intl:h})=>{const[z]=(0,d.KO)(p.jr),[N]=(0,d.KO)(p.LF),[q]=(0,d.KO)(p.yR),{version:K,git_commit:w,isProd:B,isDev:W}=z,{sidebarLogo:ae}=(0,k.u)(),{is_admin:ne}=N||{},{latest_version:L}=q,U=document.documentElement.getAttribute("data-version");return c.createElement("div",{className:"version-box"},c.createElement("div",{className:"img"},c.createElement("img",{src:ae||y,alt:"logo"})),c.createElement("div",{className:"ver"},B&&c.createElement("span",{className:"label"},h.formatMessage({id:"common.footer.version"})),B?c.createElement("span",{className:"val"},K||w):c.createElement("span",{className:"val dev"},c.createElement("span",{className:"item"},c.createElement("span",{className:"tl"}," ",h.formatMessage({id:"common.footer.version.server"})),W?w:K),c.createElement("span",{className:"item"},c.createElement("span",{className:"tl"},"UI"),U))),ne&&B&&c.createElement("div",{className:"upgrade-text"},c.createElement("span",{className:"m-l-5"},L&&L!==K&&!W?h.formatMessage({id:"users.version.update"},{version:L}):h.formatMessage({id:"users.version.islatest"},{version:K})),c.createElement(C.ZP,{type:"link",href:t.Z.release,target:"_blank",style:{paddingInline:0}},h.formatMessage({id:"common.text.changelog"}))))},m={icon:null,centered:!1,mask:{closable:!0},footer:null,style:{top:"30%"},width:400};var P=o},77045:function(J,A,e){e.d(A,{o:function(){return y}});const y={home:"",faq:"faq/",imageSelector:"image-selector/",resetPassword:"troubleshooting/?h=reset#reset-admin-password",audioPermission:"user-guide/playground/audio/#provide-audio-file"}},98922:function(J,A){const e={github:"https://github.com/gpustack/gpustack",discord:"https://discord.gg/VXYJzuaqwD",site:"https://gpustack.ai/",release:"https://github.com/gpustack/gpustack/releases",reportIssue:"https://github.com/gpustack/gpustack/issues/new/choose"};A.Z=e},63115:function(J,A,e){e.d(A,{u:function(){return C}});var y=e(82536),p=e(34959),t=e(63560),k=e(19486);const C=()=>{var d,c;const{isDarkTheme:o,userSettings:m}=(0,t.Z)(),P=(0,k.DA)(),h=((c=(d=P==null?void 0:P.branding)==null?void 0:d.resolveLogos)==null?void 0:c.call(d,m,o))??{};return{sidebarLogo:h.sidebarLogo||y,miniLogo:h.miniLogo||p}}},36751:function(J,A,e){e.d(A,{k:function(){return Se}});var y=e(64975),p=e(44557),t=e(80848),k=e(77045),C=e(98922),d=e(60668),c=e(19486),o=e(61221),m=e(25452),P=e(50253),h=e(73537),z=e(604),N=e(76473),q=e(80528),K=e(95936),w=e(26578),B=e(11418),W=e(46980),ae=e(59362),ne=e(60798),L=e(75271),U=e(56965),$=e(3742),re={assistantActionSlot:"assistantActionSlot___FkQch",actions:"actions___X4wm1",secondary:"secondary___MsV7H"},S=e(33534),E=e(96397),Z=e(14792),R=e(75271);const ee="gpustack/gpustack",G="gpustack:github-stars",de=24*60*60*1e3,ue=4e3,s=U.ZP.a`
  display: inline-flex;
  align-items: stretch;
  height: 24px;
  border-radius: var(--ant-border-radius);
  border: 1px solid var(--ant-color-border-secondary);
  background-color: var(--ant-color-bg-container);
  color: var(--ant-color-text-secondary);
  font-size: 12px;
  line-height: 1;
  overflow: hidden;
  transition:
    border-color 0.2s,
    color 0.2s;

  &:hover {
    border-color: var(--ant-color-border);
    color: var(--ant-color-text);
  }

  .seg {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0 8px;
  }

  .seg + .seg {
    border-left: 1px solid var(--ant-color-border-secondary);
    background-color: var(--ant-color-fill-quaternary);
  }

  .anticon {
    font-size: 13px;
  }

  .count {
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    min-width: 1.5em;
    text-align: center;
  }
`,O=ce=>{if(ce>=1e3){const te=ce/1e3;return te>=10?`${Math.round(te)}k`:`${te.toFixed(1)}k`}return String(ce)},u=()=>{try{const ce=E.TX.get(G);if(!ce)return null;const te=JSON.parse(ce);return typeof(te==null?void 0:te.value)!="number"||typeof(te==null?void 0:te.time)!="number"?null:te}catch{return null}},M=ce=>{try{E.TX.set(G,JSON.stringify({value:ce,time:Date.now()}))}catch{}};var Ie=()=>{const ce=(0,K.useIntl)(),[te,fe]=(0,L.useState)(()=>{var Ce;return((Ce=u())==null?void 0:Ce.value)??null});return(0,L.useEffect)(()=>{const Ce=u();if(Ce&&Date.now()-Ce.time<de)return;const ke=new AbortController,We=setTimeout(()=>ke.abort(),ue);return fetch(`https://api.github.com/repos/${ee}`,{signal:ke.signal}).then(oe=>oe.ok?oe.json():null).then(oe=>{!oe||typeof oe.stargazers_count!="number"||(fe(oe.stargazers_count),M(oe.stargazers_count))}).catch(()=>{}).finally(()=>clearTimeout(We)),()=>{clearTimeout(We),ke.abort()}},[]),R.createElement(Z.Z,{title:ce.formatMessage({id:"common.github.star.tooltip"})},R.createElement(s,{href:C.Z.github,target:"_blank",rel:"noreferrer"},R.createElement("span",{className:"seg"},R.createElement(S.Z,null)),R.createElement("span",{className:"seg"},R.createElement("span",{className:"count"},te!=null?O(te):"Star"))))},g=e(75271);const Y=U.ZP.span`
  display: inline-flex;
  align-items: center;
  height: 16px;
  margin-left: 4px;
  padding-inline: 6px;
  border-radius: 8px;
  font-size: 10px;
  color: var(--color-status-warning-text);
  background-color: var(--color-status-warning-bg);

  .text {
    line-height: 1;
  }
`,De=U.ZP.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--border-radius-lg);
  background-color: transparent;
  color: var(--ant-color-text-secondary);
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--ant-control-item-bg-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: 2px;
  }
`,Oe=U.ZP.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 32px;
`,be=U.ZP.div`
  min-width: 160px;
  box-shadow: var(--ant-box-shadow-secondary);
  background-color: var(--ant-color-bg-elevated);
  border-radius: var(--ant-border-radius-lg);
  padding: var(--ant-padding-xs);

  html[data-theme='realDark'] & {
    border: 1px solid var(--color-border-overlay);

    .ant-dropdown-menu {
      border: none;
    }
  }

  .ant-dropdown-menu {
    padding: 0;
    box-shadow: none;
    background-color: transparent;
    border-radius: 0;
    a {
      color: var(--ant-color-text);
    }
  }
`,Ee=U.ZP.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  justify-content: flex-start;
  padding: 0 var(--ant-padding-xs);
  border: none;
  border-radius: var(--border-radius-base);
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: -2px;
  }

  &.user-info {
    cursor: default;
    justify-content: space-between;
    .user-name {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      max-width: 100px;
    }
  }
  &:not(.user-info):hover {
    background-color: var(--ant-control-item-bg-hover);
  }
  background-color: var(--ant-color-bg-elevated);
`,Se=({isDarkTheme:ce,assistantActionRef:te})=>{var fe,Ce,we,ke,We,oe;const Ke=(0,c.DA)(),{saveScrollHeight:He,restoreScrollHeight:ze}=(0,z.Z)(),[$e,xe]=w.Z.useModal(),[Re]=(0,ne.KO)(y.jr),[Ue]=(0,ne.KO)(y.yR),X=(0,K.useIntl)(),je=(0,m.t)("@@initialState")||{initialState:void 0,loading:!1,setInitialState:null},{initialState:me}=je,_e=(0,K.useNavigate)(),Ye=$.W5.login,Xe=(0,L.useMemo)(()=>{var pe;return((pe=me==null?void 0:me.currentUser)==null?void 0:pe.is_admin)&&Ue.latest_version&&Ue.latest_version!==(Re==null?void 0:Re.version)&&(Re==null?void 0:Re.isProd)},[Ue.latest_version,Re.version,Re.isProd,(fe=me==null?void 0:me.currentUser)==null?void 0:fe.is_admin]),Ge=g.createElement(N.Z,{type:"icon-user-filled",className:"font-size-20"}),Ve=(Ce=me==null?void 0:me.currentUser)==null?void 0:Ce.avatar_url,Fe=()=>Ve?g.createElement(B.Z,{size:24,src:Ve,icon:Ge}):Ge,Je=()=>{He(),$e.info({...t.N,width:460,content:g.createElement(t.Z,{intl:X}),onCancel:ze})},Qe=async()=>{await(0,d.kS)(),_e(Ye)},qe={items:[{key:"site",icon:g.createElement(N.Z,{type:"icon-home"}),label:"GPUStack",url:C.Z.site},{key:"github",icon:g.createElement(P.Z,null),label:X.formatMessage({id:"common.issue.report"}),url:C.Z.reportIssue},{key:"faq",icon:g.createElement(N.Z,{type:"icon-fankuifaqs"}),label:X.formatMessage({id:"common.button.faq"}),url:(0,o.o)(k.o.faq,X.locale)},{key:"Discord",icon:g.createElement(h.Z,null),label:"Discord",url:C.Z.discord},{key:"docs",icon:g.createElement(N.Z,{type:"icon-docs"}),label:X.formatMessage({id:"common.button.docs"}),url:(0,o.o)(k.o.home,X.locale)},{key:"imageSelector",icon:g.createElement(N.Z,{type:"icon-docker"}),label:X.formatMessage({id:"common.button.imageSelector"}),url:(0,o.o)(k.o.imageSelector,X.locale)}].map(pe=>({key:pe.key,label:g.createElement("a",{className:"flex flex-center gap-8",href:pe.url,target:"_blank",rel:"noopener noreferrer"},pe.icon,pe.label)}))},et={items:[{key:"settings",label:g.createElement("span",{className:"flex flex-center"},g.createElement(N.Z,{type:"icon-preferences"}),g.createElement("span",{className:"m-l-8",style:{marginLeft:8}},(we=X==null?void 0:X.formatMessage)==null?void 0:we.call(X,{id:"common.preferences"}))),onClick:()=>{K.history.push("/preferences")}}]},tt=pe=>{var ve,Le;return g.createElement(be,null,g.createElement(Ee,{className:"user-info border-bottom"},g.createElement("span",{className:"flex-center gap-8"},Fe(),g.createElement("span",{className:"user-name"},(ve=me==null?void 0:me.currentUser)==null?void 0:ve.username))),g.createElement(W.Z,{style:{marginBlock:4}}),pe,g.createElement(W.Z,{style:{marginBlock:4}}),g.createElement(Ee,{as:"button",type:"button",onClick:Qe,className:"border-top"},g.createElement(N.Z,{type:"icon-logout",style:{fontSize:17}}),g.createElement("span",null,(Le=X==null?void 0:X.formatMessage)==null?void 0:Le.call(X,{id:"common.button.logout"}))))},se=pe=>g.createElement(be,null,pe);return g.createElement(Oe,{className:re.actions},xe,te&&g.createElement("span",{ref:te,className:re.assistantActionSlot}),g.createElement(p.Z,{name:"OrgSwitcher",isDarkTheme:ce}),g.createElement(p.Z,{name:"HeaderExtra"}),!((ke=Ke==null?void 0:Ke.components)!=null&&ke.GlobalSettings)&&((We=me==null?void 0:me.currentUser)==null?void 0:We.is_admin)&&g.createElement(De,{type:"button","aria-label":X.formatMessage({id:"common.button.settings"}),onClick:()=>K.history.push("/settings")},g.createElement(N.Z,{type:"icon-settings-02",className:"font-size-16"})),g.createElement(p.Z,{name:"GlobalSettings"}),g.createElement(q.Z,{menu:{...et},popupRender:tt,trigger:["hover","click"]},g.createElement(De,{type:"button","aria-label":((oe=me==null?void 0:me.currentUser)==null?void 0:oe.username)||X.formatMessage({id:"menu.profile"})},Fe())))}},18288:function(J,A,e){e.d(A,{Qc:function(){return C.Qc},LI:function(){return C.LI},Rz:function(){return N},ZP:function(){return K},yh:function(){return C.yh}});var y=e(36751),p=e(28064),t=e(28789),k=e(41036),C=e(35798),d=e(46980),c=e(82187),o=e.n(c),m=e(75271),P={containerWrapper:"containerWrapper___I6mPo",contentWrapper:"contentWrapper___dmsnP",footerSlot:"footerSlot___K7b39",title:"title___AVA2L",left:"left___AwSO3",right:"right___m8Mwl",leftSlot:"leftSlot___E1wlk",rightSlot:"rightSlot___F9PtW",defaultTitle:"defaultTitle___Wm7VL",divider:"divider___Vywh2"},h=e(75271);const z=24,N=({children:w,styles:B,title:W,assistantActionRef:ae,...ne})=>{const{initialize:L}=(0,k.Z)({defer:!1}),U=(0,m.useContext)(p.X),$=(0,m.useRef)(null),[re,S]=(0,m.useState)(null),[E,Z]=(0,m.useState)(null),[R,ee]=(0,m.useState)(null),[G,de]=(0,m.useState)(null),[ue,s]=(0,m.useState)(void 0),O=(0,m.useCallback)(g=>{$.current=g,S(g)},[]);(0,m.useEffect)(()=>{if($.current){const g=L($.current);window.__GPUSTACK_BODY_SCROLLER__=g}},[L,$]);const u=(0,m.useCallback)(g=>(s(g),()=>s(void 0)),[]),M=(0,m.useRef)({left:0,right:0}),_=(0,m.useCallback)(g=>{const Y=M.current;return Y[g]+=1,()=>{Y[g]-=1}},[]),Ie=(0,m.useMemo)(()=>({leftEl:E,rightEl:R,footerEl:G,contentEl:re,setContentStyle:u,registerSlot:_}),[E,R,G,re,u,_]);return h.createElement(C.Cz.Provider,{value:Ie},h.createElement("div",{className:P.containerWrapper},h.createElement(t._z,{...ne,fixedHeader:!1,title:!1,pageHeaderRender:!1,style:{flex:1},token:{paddingInlinePageContainerContent:z}},h.createElement("div",{className:P.title},h.createElement("div",{className:P.left},h.createElement("div",{ref:Z,className:P.leftSlot}),h.createElement("span",{className:P.defaultTitle},U.title)),h.createElement("div",{className:P.right},h.createElement("div",{ref:ee,className:P.rightSlot}),h.createElement(d.Z,{className:P.divider,orientation:"vertical",style:{margin:"0 16px"}}),h.createElement(y.k,{assistantActionRef:ae}))),h.createElement("div",{className:o()(P.contentWrapper),style:{...B==null?void 0:B.containerWrapper,...ue},ref:O},w),h.createElement("div",{ref:de,className:P.footerSlot}))))};var K=({children:w,style:B})=>h.createElement("div",{style:B},w)},57051:function(J,A,e){e.d(A,{Z:function(){return ht}});var y=e(56142),p=e(95936),t=e(75271),k=e(56965),C=e(16494);const d=(0,t.createContext)({summary:new Map}),c=()=>{const r=(0,t.useContext)(d);if(!r)throw new Error("useAddWorkerContext must be used within an AddWorkerContext.Provider");return r};var o=e(54754),m=e(58230),P=e(52234),h=e(18180),z=e(34837);const N=`kubectl get nodes -o jsonpath='{.items[*].status.conditions[?(@.type=="Ready")].status}' 2>/dev/null | grep -q "True" && echo "Ready nodes found. You are registering a CPU-only cluster." || (echo "No ready nodes found"; exit 1)`;var K=({provider:r="",currentGPU:n,currentGPUs:l})=>{const i=t.useMemo(()=>{const a=h.Jq.all,v=l&&l.length>0?l:n?[n]:[];return!v.length&&r===C.dC.Kubernetes?N:v.length?v.map(b=>{var f;return(f=a.checkEnvCommand(b))==null?void 0:f[r||""]}).filter(b=>!!b).join(`
`):""},[r,n,l]);return t.createElement(z.Z,{theme:"dark",code:i,copyValue:i,lang:"bash"})},w=e(5506);const B=k.ZP.div`
  font-weight: 500;
`,W=k.ZP.div`
  padding: 12px 16px;
  margin-bottom: 16px;
  border: 1px solid var(--ant-color-split);
  border-radius: var(--ant-border-radius);
  background-color: var(--ant-color-fill-tertiary);
  background: var(--ant-color-info-bg);
  border: var(--ant-line-width) var(--ant-line-type)
    var(--ant-color-info-border);
  .config-content {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    .label {
      color: var(--ant-color-text);
    }
  }
`,ae=k.ZP.div`
  display: flex;
  flex-direction: column;
  border-radius: 4px;
  border: 1px solid var(--ant-color-border);
  padding: 12px;
  gap: 8px;
  .tips {
    color: var(--ant-color-text-secondary);
  }
  .button {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`,ne=k.ZP.div`
  margin-top: 0px;
  color: var(--ant-color-text-tertiary);
`,L=k.ZP.ol`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-weight: 400;
  margin: 0 !important;
  padding: 0 !important;
  line-height: 1.25;
  li {
    margin-left: 0px !important;
  }
`,U=k.ZP.div`
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  .command-info {
    margin-bottom: 8px;
  }
`,$=k.ZP.div`
  margin-top: 16px;
`;var re=e(41250),S=e(59362);const E=k.ZP.div`
  border-radius: 4px;
  overflow: hidden;
  &.step-collapse-open > .ant-card {
    border-color: var(--ant-color-primary);
  }
  &:not(.step-collapse-open):hover {
    .ant-card-head {
      background-color: var(--ant-color-fill-tertiary) !important;
      transition: background-color 0.3s;
    }
  }
`,Z=k.ZP.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
  width: 100%;
`;var ee=({title:r,children:n,name:l="",disabled:i=!1,nextDisabled:a=!1,beforeNext:v=async()=>!0,...x})=>{const b=(0,p.useIntl)(),{collapseKey:f,onToggle:D,stepList:T,actionSource:V,onCancel:F}=c(),le=async()=>{if(!await(v==null?void 0:v()))return;const Te=T[T.indexOf(l)+1];D(!0,Te)},j=()=>{const ge=T[T.indexOf(l)-1];D(!0,ge)},ie=T.indexOf(l)===T.length-1,ye=T.indexOf(l)===0;return t.createElement(E,{className:f!=null&&f.has(l)?"step-collapse-open":"step-collapse"},t.createElement(re.Z,{collapsible:!0,open:f==null?void 0:f.has(l),iconPlacement:"right",styles:{body:f!=null&&f.has(l)?{padding:16}:{},content:{paddingTop:0},header:{backgroundColor:"unset"}},title:r,disabled:i,onToggle:ge=>D==null?void 0:D(ge,l||""),...x},n,t.createElement(Z,null,!ye&&t.createElement(S.ZP,{onClick:j},b.formatMessage({id:"common.button.prev"})),!ie&&t.createElement(S.ZP,{type:"primary",onClick:le,disabled:i||a},b.formatMessage({id:"common.button.next"})),ie&&V==="modal"&&t.createElement(S.ZP,{type:"primary",onClick:F,style:{minWidth:88}},b.formatMessage({id:"common.button.done"})))))},G=e(75271),ue=({disabled:r})=>{const{stepList:n,summary:l,provider:i}=c(),a=(0,p.useIntl)(),v=l.get("currentGPU"),x=l.get("selectedGPUs")||[],b=l.get("workerCommand")||{label:"",link:"",notes:[]},f=n.indexOf(w.wh.CheckEnv)+1,T=i===C.dC.Kubernetes&&!v&&x.length===0;return G.createElement(ee,{disabled:r,name:w.wh.CheckEnv,title:G.createElement(B,null,f,"."," ",a.formatMessage({id:"clusters.addworker.checkEnv"}))},T?G.createElement(m.default.Paragraph,{style:{marginBottom:8}},a.formatMessage({id:"clusters.addworker.checkEnv.cpuOnlyTips"})):G.createElement(G.Fragment,null,G.createElement(P.Z,{type:"info",showIcon:!0,icon:G.createElement(o.Z,null),style:{marginBottom:8},title:G.createElement("span",{dangerouslySetInnerHTML:{__html:a.formatMessage({id:"clusters.create.addworker.tips"},{label:b.label,link:b.link})}})}),G.createElement(m.default.Paragraph,{style:{marginBottom:8}},a.formatMessage({id:"cluster.create.checkEnv.tips"}))),G.createElement(K,{provider:i,currentGPU:v,currentGPUs:x}))},s=e(20891),u=({registrationInfo:r,advertisAddress:n,workerIP:l,modelDir:i,cacheDir:a,currentGPU:v,containerName:x,gpustackDataVolume:b,dtkVersion:f,kvTransferIfname:D})=>{const T=t.useMemo(()=>{var V;const F=h.Jq.all;return(V=F==null?void 0:F.registerWorker({registrationInfo:r,gpu:v||"",server:r.server_url||origin,tag:"",advertisAddress:n,workerIP:l,modelDir:i,cacheDir:a,containerName:x,gpustackDataVolume:b,dtkVersion:f,kvTransferIfname:D,image:r.image,token:r.token||"${token}"}))==null?void 0:V.trim().replace(/\s+$/gm,"").replace(/\\+$/,"")},[r,v,l,i,a,x,b,n,f,D]);return t.createElement(z.Z,{theme:"dark",code:T,copyValue:T,lang:"bash",xScrollable:!0})},M=e(38795),_=e(80935),Ie=e(9812);const g=k.ZP.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  .label {
    color: var(--ant-color-text);
  }
  .value {
    display: flex;
    align-items: center;
  }
`,Y=({enable:r,value:n,required:l,label:i,tips:a})=>t.createElement(g,null,t.createElement("span",{className:"label"},i,":"),t.createElement("span",{className:"value"},t.createElement("span",null,r&&n?n:""),a,(!n||!r)&&!l&&t.createElement(M.Z,{style:{color:"var(--ant-color-text-tertiary)"}}),(r&&n||l&&!r)&&t.createElement(_.Z,{style:{color:"var(--ant-color-success)",marginLeft:4}}),r&&!n&&l&&t.createElement(t.Fragment,null,t.createElement(Ie.Z,{style:{color:"var(--ant-color-warning)",marginLeft:4}}))));var Oe=()=>{const r=(0,p.useIntl)(),{summary:n,stepList:l}=c(),i=n.get("clusterName")||"",a=n.get("workerCommand")||{label:"",link:"",notes:[]},v=n.get("workerIPConfig")||{enable:!1,ip:""},x=n.get("modelDirConfig")||{enable:!1,path:""},b=n.get("cacheDirConfig")||{enable:!1,path:""},f=n.get("externalWorkerIPConfig")||{enable:!1,ip:""};return t.createElement(W,null,t.createElement(B,null,r.formatMessage({id:"clusters.addworker.configSummary"})),t.createElement("div",{className:"config-content"},l.includes(w.wh.SelectCluster)&&t.createElement(Y,{value:i,enable:!0,label:r.formatMessage({id:"clusters.title"})}),t.createElement(Y,{label:r.formatMessage({id:"clusters.addworker.gpuVendor"}),enable:!0,value:a.label}),t.createElement(Y,{label:t.createElement("span",null,r.formatMessage({id:"clusters.addworker.workerIP"})),tips:v.enable?v.ip?"":r.formatMessage({id:"clusters.addworker.notSpecified"}):r.formatMessage({id:"clusters.addworker.autoDetect"}),enable:v.enable,value:v.ip,required:!0}),t.createElement(Y,{label:t.createElement("span",null,r.formatMessage({id:"clusters.addworker.workerExternalIP"})),tips:f.enable?f.ip?"":r.formatMessage({id:"clusters.addworker.notSpecified"}):r.formatMessage({id:"clusters.addworker.autoDetect"}),enable:f.enable,value:f.ip,required:!0}),t.createElement(Y,{label:r.formatMessage({id:"clusters.addworker.extraVolume"}),enable:x.enable,value:x.path}),t.createElement(Y,{label:r.formatMessage({id:"clusters.addworker.cacheVolume"}),enable:b.enable,value:b.path})))},be=e(52745),Ee=e(50601),Se=e(75271),te=()=>{var r;const n=(0,p.useIntl)(),{summary:l}=c(),i=l.get("workerCommand")||{label:"",notes:[]};return Se.createElement(Ee.Z,{maxHeight:200,title:n.formatMessage({id:"clusters.addworker.vendorNotes.title"},{vendor:i.label}),style:{marginBottom:8},type:"warning",contentStyle:{paddingLeft:16},icon:Se.createElement(be.Z,null),message:((r=i.notes)==null?void 0:r.length)>0?Se.createElement(L,null,i.notes.map((a,v)=>Se.createElement("li",{key:v,dangerouslySetInnerHTML:{__html:n.formatMessage({id:a})}}))):null})},fe=e(75271),we=({disabled:r})=>{const n=(0,p.useIntl)(),{registrationInfo:l,stepList:i,summary:a}=c(),v=a.get("workerIPConfig")||{enable:!1,ip:"",required:!1},x=a.get("externalWorkerIPConfig")||{enable:!1,ip:"",required:!1},b=a.get("modelDirConfig")||{enable:!1,path:"",required:!1},f=a.get("cacheDirConfig")||{enable:!1,path:""},D=a.get("containerNameConfig")||{enable:!1,name:""},T=a.get("gpustackDataVolumeConfig")||{enable:!1,path:""},V=a.get("currentGPU")||"",F=a.get("dtkVersion")||"25.04",le=a.get("kvTransferIfnameConfig"),j=(le==null?void 0:le.value)??"",ie=V===s.Pb.NVIDIA&&!!(le!=null&&le.enable),ye=ie&&!j.trim(),ge=i.indexOf(w.wh.RunCommand)+1;return fe.createElement(ee,{disabled:r||ye,name:w.wh.RunCommand,title:fe.createElement(B,null,ge,"."," ",n.formatMessage({id:"clusters.addworker.runCommand"}))},fe.createElement(Oe,null),fe.createElement(te,null),fe.createElement(m.default.Paragraph,{style:{marginBottom:8}},n.formatMessage({id:"clusters.create.addCommand.tips"})),fe.createElement(u,{registrationInfo:l,advertisAddress:x.enable?x.ip:"",workerIP:v.enable?v.ip:"",modelDir:b.enable?b.path:"",cacheDir:f.enable?f.path:"",containerName:D.enable?D.name:"",gpustackDataVolume:T.enable?T.path:"",currentGPU:V,dtkVersion:F,kvTransferIfname:ie&&!ye?j:void 0}))},We=({registrationInfo:r,currentGPU:n,currentGPUs:l,disableCpuWorker:i,copyable:a=!0})=>{const v=(0,t.useMemo)(()=>(0,C.V)({server:(r==null?void 0:r.server_url)||window.location.origin,clusterId:r==null?void 0:r.cluster_id,registrationToken:r==null?void 0:r.token,currentGPU:n,currentGPUs:l,disableCpuWorker:i}),[r,n,l,i]);return t.createElement("div",null,t.createElement(z.Z,{theme:"dark",code:v.replace(/\\/g,""),copyValue:v,copyable:a,lang:"bash"}))},oe=e(75271),He=({disabled:r})=>{const{registrationInfo:n,stepList:l,summary:i}=c(),a=(0,p.useIntl)(),v=l.indexOf(w.wh.RunCommand)+1,x=i.get("currentGPU")||"",b=i.get("selectedGPUs")||[],f=i.get("disableCpuWorker")===!0,D=b.length>0?b:x?[x]:[],T=(0,C.wp)({disableCpuWorker:f,selectedGPUs:D});return oe.createElement(ee,{disabled:r,name:w.wh.RunCommand,title:oe.createElement(B,null,v,"."," ",a.formatMessage({id:"clusters.addworker.runCommand"}))},oe.createElement(m.default.Paragraph,{style:{marginBottom:8}},a.formatMessage({id:"clusters.create.addCommand.k8s.tips"})),oe.createElement(Ee.Z,{type:"warning",style:{marginBottom:8},icon:oe.createElement(be.Z,null),message:a.formatMessage({id:"clusters.create.addCommand.k8s.version.warning"})}),oe.createElement(We,{registrationInfo:n,currentGPU:x,currentGPUs:b,disableCpuWorker:f,copyable:!T}))},ze=e(43526),$e=e(62067),xe=e(75271),Ue=({disabled:r})=>{const{clusterList:n,clusterLoading:l,registrationInfo:i,stepList:a,summary:v,onClusterChange:x,registerField:b,updateField:f}=c(),D=(0,p.useIntl)(),[T,V]=(0,t.useState)(v.get("cluster_id")),F=a.indexOf(w.wh.SelectCluster)+1,le=(j,ie)=>{V(j),x==null||x(j,ie)};return(0,t.useEffect)(()=>{const j=b("cluster_id");return()=>{j()}},[]),(0,t.useEffect)(()=>{f("cluster_id",i.cluster_id),V(i.cluster_id);const j=n==null?void 0:n.find(ie=>ie.value===i.cluster_id);f("clusterName",(j==null?void 0:j.label)||"")},[i.cluster_id]),xe.createElement(ee,{disabled:r,name:w.wh.SelectCluster,title:xe.createElement("div",null,xe.createElement(B,null,F,"."," ",D.formatMessage({id:"clusters.addworker.selectCluster"})),xe.createElement(m.default.Paragraph,{type:"secondary",style:{marginBottom:0,whiteSpace:"pre-wrap",lineHeight:1.2,paddingBlock:4},ellipsis:{rows:2}},xe.createElement("span",{dangerouslySetInnerHTML:{__html:D.formatMessage({id:"clusters.addworker.selectCluster.tips"})}})))},xe.createElement($e.Z,{spinning:l,size:"middle"},xe.createElement(ze.Z,{defaultValue:i.cluster_id,options:n,value:T,onChange:le,style:{width:"100%"}}),!l&&!(n!=null&&n.length)&&xe.createElement(m.default.Text,{type:"danger"},D.formatMessage({id:"clusters.addworker.noClusters"}))))},X=e(10885),je=e(77659),me=e(16263),_e=e(2470),Ye=e(72414),Xe=e(36677),Ge=e(96353),Ve=e(1678),Fe=e(59951),Je=e(97614),Qe=e(97646),rt=e(63560),qe=e(61221),et=e(76473),tt=e(67739),se=e(75271);const pe=k.ZP.div`
  .template-card-wrapper {
    position: relative;
    justify-content: center;
    background-color: rgba(255, 255, 255, 0.1);
    &.active {
      background-color: var(--ant-color-fill-tertiary);
      border-color: var(--ant-color-primary);
    }
    .template-card-icon {
      margin-right: 0;
    }
    .template-card-inner {
      line-height: 1;
      flex-direction: row;
      height: auto;
      width: 0;
      overflow: visible;
      .template-card-content {
        font-size: 13px;
      }
    }
    .extra {
      position: absolute;
      right: 2px;
      top: 2px;
      padding: 2px;
      border-radius: 2px;
      font-size: 10px;
      font-weight: 400;
      background-color: var(--ant-blue-1);
    }
  }
  /* Vertical rule drawn in the grid gap to the left of the CPU card, splitting
     it off from the GPU vendors. The class sits on CardBox, which clips by
     default — hence overflow: visible. */
  .has-divider {
    overflow: visible;
    &::before {
      content: '';
      position: absolute;
      /* 2px centred in the 16px grid gap: the gap spans -16..0, so its middle
         is -8, and a 2px rule starts 1px before that. */
      left: -9px;
      top: 0;
      bottom: 0;
      width: 2px;
      border-radius: 1px;
      /* Not colorSplit (~6% black, lost next to the cards' own borders) and
         not colorBorder (a fixed grey that goes dim on the dark theme).
         colorTextQuaternary is 25% of the text colour, so it inverts with the
         theme and stays legible in both. */
      background-color: var(--ant-color-text-quaternary);
    }
  }
  &.dark-theme {
    .template-card-wrapper {
      background-color: rgba(255, 255, 255, 0.05);
      &:hover {
        background-color: var(--ant-color-bg-solid);
      }
      &.active {
        background-color: var(--ant-color-bg-solid);
        border-color: var(--ant-color-primary);
      }
    }
    /* The CPU card is a text label rather than a logo, so it takes the theme's
       text colour — near-white here — and would vanish once the rule above
       flips the card to colorBgSolid, which the dark algorithm resolves to
       rgba(255,255,255,0.95). Only the label needs fixing: colorBgSolid is
       derived from colorTextBase, so colorBgBase is its paired on-top colour,
       and the light surface stays as it is for the vendor cards, whose
       dark-on-transparent logos depend on it. */
    .has-divider .template-card-wrapper.active,
    .has-divider .template-card-wrapper:hover {
      color: var(--ant-color-bg-base);
    }
  }
`,ve=({src:r,height:n})=>se.createElement("img",{src:r,style:{height:n||20,maxWidth:"100%",objectFit:"contain"}}),Le="cpu",at=()=>{const r=(0,p.useIntl)();return[{label:"NVIDIA",hiddenTitle:!0,value:s.Pb.NVIDIA,description:"",key:s.Pb.NVIDIA,locale:!1,notes:s.F[s.Pb.NVIDIA],link:"installation/requirements/#nvidia-gpu",icon:se.createElement(ve,{src:Fe,height:18})},{label:"AMD ",hiddenTitle:!0,description:"",value:s.Pb.AMD,key:s.Pb.AMD,locale:!1,notes:s.F[s.Pb.AMD],link:"installation/requirements/#amd-gpu",icon:se.createElement(et.Z,{type:"icon-amd-logo",style:{fontSize:64,color:"#000"}})},{label:r.formatMessage({id:"vendor.ascend"}),hiddenTitle:!0,description:"",value:s.Pb.ASCEND,key:s.Pb.ASCEND,locale:!1,notes:s.F[s.Pb.ASCEND],link:"installation/requirements/#ascend-npu",icon:se.createElement(ve,{src:X,height:30})},{label:r.formatMessage({id:"vendor.hygon"}),hiddenTitle:!0,description:"",value:s.Pb.HYGON,key:s.Pb.HYGON,locale:!1,notes:s.F[s.Pb.HYGON],link:"installation/requirements/#hygon-dcu",icon:se.createElement(ve,{src:_e,height:18})},{label:r.formatMessage({id:"vendor.thead"}),hiddenTitle:!0,value:s.Pb.THEAD,key:s.Pb.THEAD,locale:!1,link:"installation/requirements/#t-head-ppu",notes:s.F[s.Pb.THEAD],icon:se.createElement(ve,{src:(r==null?void 0:r.locale)==="zh-CN"?Qe:Je,height:22})},{label:r.formatMessage({id:"vendor.metax"}),hiddenTitle:!0,value:s.Pb.METAX,key:s.Pb.METAX,locale:!1,link:"installation/requirements/#metax-gpu",notes:s.F[s.Pb.METAX],icon:se.createElement(ve,{src:Ge,height:20})},{label:r.formatMessage({id:"vendor.moorthreads"}),hiddenTitle:!0,extra:r.formatMessage({id:"common.tag.experimental"}),value:s.Pb.MOORE_THREADS,key:s.Pb.MOORE_THREADS,locale:!1,notes:s.F[s.Pb.MOORE_THREADS],link:"installation/requirements/#mthreads-gpu",icon:se.createElement(ve,{src:Ve,height:24})},{label:r.formatMessage({id:"vendor.iluvatar"}),hiddenTitle:!0,extra:r.formatMessage({id:"common.tag.experimental"}),value:s.Pb.ILUVATAR,key:s.Pb.ILUVATAR,locale:!1,notes:s.F[s.Pb.ILUVATAR],link:"installation/requirements/#iluvatar-gpu",icon:se.createElement(ve,{src:Ye,height:24})},{label:r.formatMessage({id:"vendor.cambricon"}),hiddenTitle:!0,extra:r.formatMessage({id:"common.tag.experimental"}),value:s.Pb.CAMBRICON,key:s.Pb.CAMBRICON,locale:!1,notes:s.F[s.Pb.CAMBRICON],link:"installation/requirements/#cambricon-mlu",icon:se.createElement(ve,{src:je,height:24})},{label:r.formatMessage({id:"vendor.intel"}),hiddenTitle:!0,extra:r.formatMessage({id:"common.tag.experimental"}),value:s.Pb.INTEL,key:s.Pb.INTEL,locale:!1,notes:s.F[s.Pb.INTEL],link:"installation/requirements/#intel-gpu",icon:se.createElement(ve,{src:Xe,height:24})},{label:r.formatMessage({id:"vendor.denglin"}),hiddenTitle:!0,extra:r.formatMessage({id:"common.tag.experimental"}),value:s.Pb.DENGLIN,key:s.Pb.DENGLIN,locale:!1,notes:s.F[s.Pb.DENGLIN],link:"installation/requirements/#denglin-gpu",icon:se.createElement(ve,{src:me,height:18})}].map(n=>({...n,link:(0,qe.o)(n.link,r.locale)}))};var lt=({onSelect:r,clickable:n,current:l,availableKeys:i,includeCPU:a})=>{const v=(0,p.useIntl)(),{userSettings:x}=(0,rt.Z)(),b=at(),f=i?b.map(V=>({...V,disabled:!i.has(V.value)})):b,D=5,T=a?[...f,{label:"CPU Node",hiddenTitle:!0,value:Le,key:Le,locale:!1,dividerBefore:f.length%D!==0,tooltip:v.formatMessage({id:"clusters.addworker.cpuNode.tips"}),icon:se.createElement("span",{style:{fontSize:15,fontWeight:600}},"CPU Node")}]:f;return se.createElement(pe,{className:(x==null?void 0:x.theme)==="realDark"?"dark-theme":""},se.createElement(tt.Z,{onSelect:r,height:60,current:l,dataList:T,clickable:n,showTooltip:!0,cols:D}))};const ct=(r,n)=>{var l;return{label:(n==null?void 0:n.label)||((l=s.Hr[r])==null?void 0:l.label)||r,link:(n==null?void 0:n.link)||"",notes:s.F[r]||[]}};var it=({disabled:r})=>{const{stepList:n,registerField:l,updateField:i,provider:a,registeredGPUs:v}=c(),x=(0,p.useIntl)(),b=at(),f=n.indexOf(w.wh.SelectGPU)+1,D=a===C.dC.Kubernetes,[T,V]=(0,t.useState)([]),[F,le]=(0,t.useState)(!1),j=void 0,ie=b.reduce((H,Q)=>(H[Q.value]={label:Q.label,link:Q.link},H),{});(0,t.useEffect)(()=>{const H=l("currentGPU"),Q=l("workerCommand"),he=l("selectedGPUs"),Me=l("disableCpuWorker");return()=>{H(),Q(),he(),Me()}},[]);const ye=H=>{const Q=[...T];return Q.includes(H)?Q.filter(Me=>Me!==H):D?[...Q,H]:[H]},ge=(H,Q)=>{const he=H[0]||"";i("currentGPU",he),i("selectedGPUs",H),D&&i("disableCpuWorker",!Q),i("workerCommand",he?ct(he,ie[he]):null),V(H),le(Q)},Te=H=>{if(H===Le){ge(T,!F);return}ge(ye(H),F)};(0,t.useEffect)(()=>{const H=v!=null&&v.length?D?v:v.slice(0,1):[s.Pb.NVIDIA];ge(H,!1)},[v]);const Pe=D&&(0,C.wp)({disableCpuWorker:!F,selectedGPUs:T});return t.createElement(ee,{disabled:r,nextDisabled:Pe,name:w.wh.SelectGPU,title:t.createElement(B,null,f,"."," ",x.formatMessage({id:D?"clusters.addworker.selectHardware":"clusters.addworker.selectGPU"}),D&&t.createElement("span",{style:{marginLeft:8,fontWeight:400,fontSize:13,color:"var(--ant-color-text-secondary)"}},x.formatMessage({id:"clusters.addworker.selectHardware.subtitle"})))},t.createElement(lt,{onSelect:Te,current:D&&F?[...T,Le]:T,availableKeys:j,includeCPU:D,clickable:!0}),Pe&&t.createElement(Ee.Z,{type:"danger",ellipsis:!1,style:{marginTop:16},icon:t.createElement(be.Z,null),message:x.formatMessage({id:"clusters.addworker.noWorkerSelected.error"})}))},dt=e(2400),ut=e(2609),mt=e(77772),nt=e(19593);const gt=k.ZP.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,ot="grep -lw ACTIVE /sys/class/infiniband/*/ports/*/state 2>/dev/null | sed 's|.*/infiniband/||; s|/ports/|:|; s|/state||' | paste -sd, -",Ze=({showSwitch:r=!0,label:n,checked:l,onChange:i,value:a,placeholder:v,tips:x,extra:b,errorMessage:f,onInputChange:D,inputRequired:T})=>{const V=typeof n=="string"?n:void 0;return t.createElement(ae,null,t.createElement(gt,null,t.createElement("span",{style:{color:"var(--ant-color-text)",fontWeight:500}},t.createElement("span",null,n),T&&l&&t.createElement(m.default.Text,{type:"danger","aria-hidden":"true"}," *")),r&&t.createElement(ut.Z,{"aria-label":V,checked:l,onChange:i})),x&&t.createElement(m.default.Text,{type:"secondary"},t.createElement("div",{dangerouslySetInnerHTML:{__html:x}})),l&&t.createElement("div",null,t.createElement(mt.default,{style:{width:"100%"},value:a,placeholder:v,"aria-label":V,"aria-required":T,status:f?"error":void 0,onChange:F=>D==null?void 0:D(F.target.value)}),f&&t.createElement(m.default.Text,{type:"danger"},f)),b)};var ft=({disabled:r})=>{const n=(0,p.useIntl)(),{stepList:l,summary:i,updateField:a,registerField:v}=c(),x=l.indexOf(w.wh.SpecifyArgs)+1,b=i.get("workerIPConfig")||{enable:!1,ip:"",required:!1},f=i.get("externalWorkerIPConfig")||{enable:!1,ip:"",required:!1},D=i.get("modelDirConfig")||{enable:!1,path:""},T=i.get("cacheDirConfig")||{enable:!1,path:""},V=i.get("containerNameConfig")||{enable:!0,name:"gpustack-worker"},F=i.get("gpustackDataVolumeConfig")||{enable:!0,path:"gpustack-data"},le=i.get("kvTransferIfnameConfig")||{enable:!1,value:""},j=le.value??"",ie=i.get("selectedGPUs")||[],ye=i.get("dtkVersion")||"25.04",ge=ie.includes(s.Pb.HYGON),Te=ie.includes(s.Pb.NVIDIA),Pe=Te&&!!le.enable,H=Pe&&!j.trim(),Q=I=>{a("workerIPConfig",{...b,...I})},he=I=>{a("modelDirConfig",{...D,...I})},Me=I=>{a("cacheDirConfig",{...T,...I})},st=async()=>b.enable&&!b.ip?(Q({...b,required:!0}),!1):f.enable&&!f.ip?(a("externalWorkerIPConfig",{...f,required:!0}),!1):!0;return(0,t.useEffect)(()=>{const I=v("workerIPConfig"),Ne=v("modelDirConfig"),Ae=v("cacheDirConfig"),Be=v("containerNameConfig"),Et=v("gpustackDataVolumeConfig"),Ct=v("dtkVersion"),bt=v("kvTransferIfnameConfig");return()=>{bt(),I(),Ne(),Ae(),Be(),Et(),Ct()}},[]),(0,t.useEffect)(()=>{a("workerIPConfig",{enable:!0,ip:"",required:!1}),a("modelDirConfig",{enable:!1,path:""}),a("cacheDirConfig",{enable:!1,path:""}),a("containerNameConfig",{enable:!0,name:"gpustack-worker"}),a("gpustackDataVolumeConfig",{enable:!0,path:"gpustack-data"}),a("externalWorkerIPConfig",{enable:!1,ip:"",required:!1}),a("dtkVersion","25.04")},[]),t.createElement(ee,{disabled:r,nextDisabled:H,beforeNext:st,name:w.wh.SpecifyArgs,title:t.createElement(B,null,x,"."," ",n.formatMessage({id:"clusters.addworker.specifyArgs"}))},t.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"12px",marginBottom:8}},ge&&t.createElement(dt.Z,{label:n.formatMessage({id:"clusters.addworker.dtkVersion"}),defaultValue:!0,showSwitch:!1,styles:{wrapper:{borderRadius:4}}},t.createElement(nt.ZP.Group,{defaultValue:ye,value:ye,onChange:I=>a("dtkVersion",I.target.value),style:{marginTop:8,display:"flex",gap:12}},t.createElement(nt.ZP,{value:"25.04"},"25.04"),t.createElement(nt.ZP,{value:"26.04"},"26.04+"))),t.createElement(Ze,{label:t.createElement("span",{dangerouslySetInnerHTML:{__html:b.enable?n.formatMessage({id:"clusters.addworker.specifyWorkerIP"}):n.formatMessage({id:"clusters.addworker.detectWorkerIP"})}}),placeholder:n.formatMessage({id:"clusters.addworker.enterWorkerIP"}),value:b.ip,checked:b.enable,errorMessage:b.required&&!b.ip&&n.formatMessage({id:"clusters.addworker.enterWorkerIP.error"}),onChange:I=>Q({...b,enable:I,required:!1}),onInputChange:I=>Q({...b,ip:I}),extra:!b.enable&&t.createElement(Ee.Z,{maxHeight:200,contentStyle:{paddingLeft:0},type:"warning",icon:t.createElement(be.Z,null),message:t.createElement(L,null,t.createElement("li",{style:{marginLeft:"0 !important",listStyleType:"none"},dangerouslySetInnerHTML:{__html:n.formatMessage({id:"clusters.addworker.nvidiaNotes-01"})}}))})}),t.createElement(Ze,{label:t.createElement("span",{dangerouslySetInnerHTML:{__html:f.enable?n.formatMessage({id:"clusters.addworker.specifyWorkerAddress"}):n.formatMessage({id:"clusters.addworker.detectWorkerAddress"})}}),tips:n.formatMessage({id:"clusters.addworker.detectWorkerAddress.tips"}),placeholder:n.formatMessage({id:"clusters.addworker.enterWorkerAddress"}),value:f.ip,checked:f.enable,errorMessage:f.required&&!f.ip&&n.formatMessage({id:"clusters.addworker.enterWorkerAddress.error"}),onChange:I=>a("externalWorkerIPConfig",{...f,enable:I,required:!1}),onInputChange:I=>a("externalWorkerIPConfig",{...f,ip:I}),extra:f.enable&&t.createElement(Ee.Z,{maxHeight:200,contentStyle:{paddingLeft:0},type:"warning",icon:t.createElement(be.Z,null),message:t.createElement(L,null,t.createElement("li",{style:{marginLeft:"0 !important",listStyleType:"none"}},n.formatMessage({id:"clusters.addworker.externalIP.tips"})))})}),t.createElement(Ze,{label:n.formatMessage({id:"clusters.addworker.cacheVolume"}),tips:n.formatMessage({id:"clusters.addworker.cacheVolume.tips"}),placeholder:n.formatMessage({id:"clusters.addworker.cacheVolume.holder"}),checked:T.enable,value:T.path,onChange:I=>Me({...T,enable:I}),onInputChange:I=>Me({...T,path:I})}),t.createElement(Ze,{label:n.formatMessage({id:"clusters.addworker.extraVolume"}),tips:n.formatMessage({id:"clusters.addworker.nvidiaNotes-02"}),placeholder:n.formatMessage({id:"clusters.addworker.extraVolume.holder"}),checked:D.enable,value:D.path,onChange:I=>he({...D,enable:I}),onInputChange:I=>he({...D,path:I})}),Te&&t.createElement(Ze,{label:n.formatMessage({id:"resources.worker.kvTransferInterface"}),tips:n.formatMessage({id:"clusters.addworker.kvTransferInterface.tips"}),placeholder:n.formatMessage({id:"resources.worker.kvTransferInterface.placeholder"}),checked:Pe,value:j,inputRequired:!0,onChange:I=>a("kvTransferIfnameConfig",{...le,enable:I}),onInputChange:I=>a("kvTransferIfnameConfig",{...le,value:I}),extra:Pe&&t.createElement("details",null,t.createElement("summary",null,n.formatMessage({id:"clusters.addworker.findRdmaPorts"})),t.createElement(m.default.Paragraph,{type:"secondary"},n.formatMessage({id:"clusters.addworker.rdmaPorts.tips"})),t.createElement(z.Z,{theme:"dark",code:ot,copyValue:ot,lang:"bash",xScrollable:!0}))}),t.createElement(Ze,{showSwitch:!1,label:n.formatMessage({id:"clusters.addworker.dataVolume"}),placeholder:n.formatMessage({id:"common.help.default"},{content:"gpustack-data"}),checked:F.enable,value:F.path,onChange:I=>a("gpustackDataVolumeConfig",{...F,enable:I}),onInputChange:I=>a("gpustackDataVolumeConfig",{...F,path:I})}),t.createElement(Ze,{showSwitch:!1,label:n.formatMessage({id:"clusters.addworker.containerName"}),placeholder:n.formatMessage({id:"common.help.default"},{content:"gpustack-worker"}),checked:V.enable,value:V.name,onChange:I=>a("containerNameConfig",{...V,enable:I}),onInputChange:I=>a("containerNameConfig",{...V,name:I})})))},pt=()=>{const r=(0,t.useRef)(new Map),[,n]=(0,t.useState)({}),l=(0,t.useCallback)(a=>()=>{r.current.delete(a),n({})},[]),i=(0,t.useCallback)((a,v)=>{r.current.get(a)!==v&&(r.current.set(a,v),n({}))},[]);return{summary:r.current,register:l,update:i}};const vt=k.ZP.div`
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  .command-info {
    margin-bottom: 8px;
  }
`;var ht=r=>{const{actionSource:n,registrationInfo:l,provider:i,clusterList:a,clusterLoading:v,stepList:x=[],onCancel:b,onClusterChange:f,registeredGPUs:D}=r||{},T=(0,p.useIntl)(),[V,F]=t.useState(new Set([x[0]])),{update:le,summary:j,register:ie}=pt(),{createModelsChunkRequest:ye}=(0,y.Z)(),ge=(Ae,Be)=>{F(Ae?new Set([Be]):new Set)},Te=(Ae,Be)=>{f==null||f(Ae,Be)};t.useEffect(()=>{F(new Set([x[0]]))},[x]),t.useEffect(()=>{n==="page"&&(l!=null&&l.cluster_id)&&ye({cluster_id:l==null?void 0:l.cluster_id})},[n,l==null?void 0:l.cluster_id]);const Pe=(0,t.useMemo)(()=>x.includes(w.wh.SelectCluster)&&!(a!=null&&a.length),[a,x,w.wh]),H=j.get("selectedGPUs")||[],Q=j.get("currentGPU")||"",he=!Q&&H.length===0,Me=i===C.dC.Kubernetes,I=Me&&(0,C.wp)({disableCpuWorker:j.get("disableCpuWorker")===!0,selectedGPUs:H.length>0?H:Q?[Q]:[]})||he&&!Me,Ne=Pe||I;return t.useEffect(()=>{I&&F(Ae=>Ae.has(w.wh.SelectGPU)?Ae:new Set([w.wh.SelectGPU]))},[I]),t.createElement(d.Provider,{value:{clusterList:a,clusterLoading:v,provider:i,stepList:x,collapseKey:V,actionSource:n,onToggle:ge,onCancel:b,onClusterChange:Te,registrationInfo:l,registeredGPUs:D,summary:j,registerField:ie,updateField:le}},t.createElement(vt,null,x.includes(w.wh.SelectCluster)&&t.createElement(Ue,{disabled:Pe}),(a&&a.length>0||!x.includes(w.wh.SelectCluster))&&t.createElement(t.Fragment,null,t.createElement(it,{disabled:Pe}),(Me||!he)&&t.createElement(ue,{disabled:Ne}),i===C.dC.Kubernetes&&t.createElement(He,{disabled:Ne}),i===C.dC.Docker&&t.createElement(t.Fragment,null,t.createElement(ft,{disabled:Ne}),t.createElement(we,{disabled:Ne})))))}},5506:function(J,A,e){e.d(A,{Mi:function(){return t},bc:function(){return p},fU:function(){return k},wh:function(){return y}});const y={SelectCluster:"SelectCluster",SelectGPU:"SelectGPU",CheckEnv:"CheckEnv",SpecifyArgs:"SpecifyArgs",RunCommand:"RunCommand"},p=[y.SelectGPU,y.CheckEnv,y.SpecifyArgs,y.RunCommand],t=[y.SelectCluster,y.SelectGPU,y.CheckEnv,y.SpecifyArgs,y.RunCommand],k=[y.SelectGPU,y.CheckEnv,y.RunCommand]},67739:function(J,A,e){var y=e(83924),p=e(76473),t=e(94824),k=e(95936),C=e(14792),d=e(75271),c=e(56965);const o=c.ZP.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(${K=>K.$cols||3}, 1fr);
  gap: 16px;
  .template-card-wrapper {
    padding: 10px 16px;
  }
  .template-card-inner {
    justify-content: center;
  }
`,m=c.ZP.div`
  display: flex;
  margin: 0 auto;
  flex-direction: column;
  gap: 24px;
`,P=c.ZP.span`
  display: flex;
  gap: 8px;
  align-items: center;
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 16px;
  .icon {
    color: var(--ant-color-text-secondary);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    background-color: var(--ant-color-fill-tertiary);
  }
`,h=c.ZP.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  .title {
    font-weight: 500;
  }
  .description {
    font-size: 13px;
    font-weight: 400;
    color: var(--ant-color-text-tertiary);
  }
`,z=c.ZP.div`
  display: flex;
  overflow: hidden;
  position: relative;
  background-color: var(--ant-color-bg-container);
  border-radius: var(--ant-border-radius-lg);
`,N=c.ZP.div`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 20px;
  height: 20px;
  background-color: var(--ant-color-primary);
  clip-path: path('M 20 0 L 20 15 Q 20 20 15 20 L 0 20 Z');
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  pointer-events: none;

  .anticon {
    color: #fff;
    font-size: 10px;
    margin-right: 2px;
    margin-bottom: 2px;
  }
`,q=({onSelect:K,groupIcons:w,cols:B=3,dataList:W,clickable:ae,height:ne,current:L,showTooltip:U=!1})=>{const $=(0,k.useIntl)(),re=(0,d.useMemo)(()=>W?W==null?void 0:W.reduce((E,Z)=>{var R;return(E[R=Z.group||"default"]??(E[R]=[])).push(Z),E},{}):{},[W]),S=E=>E.hiddenTitle?d.createElement(d.Fragment,null,E.extra&&d.createElement("span",{className:"extra"},E.extra)):d.createElement(h,null,d.createElement("span",{className:"title"},E.locale?$.formatMessage({id:E.label}):E.label),E.description&&d.createElement("span",{className:"description"},$.formatMessage({id:E.description})),E.extra&&d.createElement("span",{className:"extra"},E.extra));return d.createElement(m,null,Object.entries(re).map(([E,Z])=>d.createElement("div",{key:E},E!=="default"&&d.createElement(P,null,w&&w[E]&&d.createElement("span",{className:"icon"},d.createElement(p.Z,{type:w[E]})),d.createElement("span",null,$.formatMessage({id:E}))),d.createElement(o,{$cols:B},Z==null?void 0:Z.map(R=>d.createElement(C.Z,{title:R.tooltip??(U?R.label:!1),key:R.key},d.createElement(z,{className:R.dividerBefore?"has-divider":void 0},d.createElement(t.Z,{height:ne,onClick:()=>K==null?void 0:K(R.key,R),active:Array.isArray(L)?L.includes(R.key):L===R.key,disabled:R.disabled,clickable:ae,header:S(R),icon:R.icon}),(Array.isArray(L)?L.includes(R.key):L===R.key)&&d.createElement(N,null,d.createElement(y.Z,null)))))))))};A.Z=q},56142:function(J,A,e){e.d(A,{Z:function(){return z}});var y=e(3114),p=e(86028),t=e(5390),k=e(2977),C=e(95521),d=e(60798),c=e(81764),o=e.n(c),m=e(10613),P=e(75271),h=e(26482);function z(){const N=(0,P.useRef)(null),q=(0,P.useRef)([]),[K,w]=(0,P.useState)(0),B=(0,P.useRef)(null),W=(0,P.useRef)(0),ae=(0,P.useRef)(null),ne=(0,P.useRef)(new Set),L=(0,P.useRef)(!1),[,U]=(0,d.KO)(y.ax),{fetchData:$,cancelRequest:re}=(0,p.Z)(),S=u=>(u==null?void 0:u.id)==null||ne.current.has(u.id)?!1:(ne.current.add(u.id),L.current),E=u=>{w(u),U(u)},Z=()=>{if(q.current.length>0){const u=q.current.length;E(u)}},{setChunkRequest:R}=(0,t.ZP)(),{updateChunkedList:ee}=(0,k.Z)({events:["CREATE","INSERT"],dataList:[],isNewItem:S,onCreate:u=>{W.current&&(q.current=q.current.concat(u),Z())},onUpdate:u=>{W.current&&(q.current=q.current.concat(u),Z())}}),G=u=>{o().each(u,M=>{ee(M)}),L.current=!0},de=async u=>{try{const M=await $({...u,page:-1});return(M||[]).forEach(_=>{(_==null?void 0:_.id)!=null&&ne.current.add(_.id)}),L.current=!0,M||[]}catch{return[]}},ue=()=>{var u,M,_;E(0),(_=(M=(u=N.current)==null?void 0:u.current)==null?void 0:M.cancel)==null||_.call(M),ae.current=null,q.current=[],W.current=0,ne.current=new Set,L.current=!1,re(),clearTimeout(B.current)},s=u=>{try{N.current=R({url:`${h.JI}?${m.Z.stringify(o().pickBy(u,M=>!!M))}`,handler:G})}catch{}},O=async(u={})=>{ue();const M=await de(u);return ae.current=u,s(u),W.current=Date.now(),M};return(0,C.Z)({onHidden:()=>{var u,M,_;(_=(M=(u=N.current)==null?void 0:u.current)==null?void 0:M.cancel)==null||_.call(M)},onVisible:()=>{ae.current&&s(ae.current)}}),(0,P.useEffect)(()=>()=>{ue()},[]),{addedCount:K,chunkRequestRef:N,reset:ue,createModelsChunkRequest:O}}},8070:function(J,A,e){e.d(A,{Z:function(){return ne}});var y=e(56142),p=e(20891),t=e(5390),k=e(85775),C=e(51830),d=e(95936),c=e(52234),o=e(75271),m=e(56965),P=e(46733),h=e(57051);const z=m.ZP.div`
  position: relative;
  display: flex;
  gap: 12px;
  justify-content: center;
  align-items: center;
  padding-top: 12px;
  .tips {
    position: absolute;
    left: 0px;
  }
`,N={token:"",image:"",server_url:"",cluster_id:null};var K=L=>{const{open:U,onCancel:$,provider:re,cluster_id:S,title:E,clusterList:Z,clusterLoading:R,stepList:ee=[]}=L||{},G=(0,d.useIntl)(),{addedCount:de,createModelsChunkRequest:ue,reset:s}=(0,y.Z)(),O=o.useRef(!0),u=o.useRef(null),[M,_]=o.useState({registrationInfo:N,registeredGPUs:[]}),Ie=async(Y,De)=>{var Oe,be;(be=(Oe=u.current)==null?void 0:Oe.cancel)==null||be.call(Oe);const Ee=(0,t.$i)();u.current=Ee;const[Se,ce]=await Promise.allSettled([(0,P.zc)({id:Y},{token:Ee.token}),ue({cluster_id:Y})]);if(u.current!==Ee)return;O.current=!1;const te=ce.status==="fulfilled"?ce.value||[]:[];_({registrationInfo:Se.status==="fulfilled"?{...Se.value,cluster_id:Y}:N,registeredGPUs:(0,p.RP)(te.flatMap(fe=>{var Ce,we;return((we=(Ce=fe.status)==null?void 0:Ce.gpu_devices)==null?void 0:we.map(ke=>ke==null?void 0:ke.vendor))||[]}))})};(0,o.useEffect)(()=>{var Y,De;U&&S&&O.current&&Ie(S),U||(s(),(De=(Y=u.current)==null?void 0:Y.cancel)==null||De.call(Y),u.current=null,O.current=!0,_({registrationInfo:N,registeredGPUs:[]}))},[U,S]);const g=Y=>Y===1?G.formatMessage({id:"clusters.addworker.message.success_single"},{count:de}):G.formatMessage({id:"clusters.addworker.message.success_multiple"},{count:de});return o.createElement(k.Z,{title:E,open:U,onClose:$,destroyOnHidden:!0,closeIcon:!1,mask:{closable:!1},keyboard:!1,styles:{body:{paddingBlock:0},wrapper:{width:710}},footer:!1},o.createElement(C.Z,{styles:{container:{paddingBlock:16}},footer:o.createElement(z,{style:{paddingInline:24,paddingBottom:24}},de>0&&o.createElement(c.Z,{style:{textAlign:"left",borderColor:"var(--ant-color-success)",width:"100%"},type:"success",title:g(de),closable:!0}))},o.createElement(h.Z,{onCancel:$,actionSource:"modal",stepList:ee,provider:re,clusterList:Z,clusterLoading:R,onClusterChange:Ie,registrationInfo:M.registrationInfo,registeredGPUs:M.registeredGPUs})))},w=e(74330),B=e(36685),W=e(16494),ne=L=>{const U=(0,d.useIntl)(),{clusterList:$,clusterLoading:re}=L||{},[S,E]=(0,o.useState)([]),[Z,R]=(0,o.useState)({open:!1,provider:null,title:"",cluster_id:null}),ee=async(O,u=!1)=>{try{if(!(O!=null&&O.id))return;let M=O.provider===W.dC.Docker?U.formatMessage({id:"resources.button.create"}):U.formatMessage({id:"clusters.button.register"}),_=[W.dC.Docker,W.dC.Kubernetes].includes(O.provider)?O.id:null;u&&(M=U.formatMessage({id:"resources.button.create"})),u&&O.provider===W.dC.Kubernetes&&(_=null),R({open:!0,title:o.createElement("span",null,M,O.name&&o.createElement(w.Z,{variant:"outlined",style:{fontSize:12,fontWeight:400,marginLeft:8,borderRadius:4,borderColor:"var(--ant-color-border-secondary)",color:"var(--ant-color-text-secondary)"}},U.formatMessage({id:"clusters.title"}),": ",O.name)),provider:O.provider,cluster_id:_})}catch(M){B.ZP.error((M==null?void 0:M.message)||"Failed to fetch cluster token")}},G=async(O,u)=>{ee(u)},de=(0,o.useMemo)(()=>$==null?void 0:$.map(O=>({...O,disabled:O.state!==W.Ur.Ready||O.provider!==W.dC.Docker})).filter(O=>O.state===W.Ur.Ready&&O.provider===W.dC.Docker),[$]),ue=O=>{let u=O.find(M=>M.is_default&&M.state===W.Ur.Ready&&M.provider===W.dC.Docker);return u||(u=O.find(M=>M.provider===W.dC.Docker&&M.state===W.Ur.Ready)),u||(u=O.find(M=>M.state===W.Ur.Ready)),u||(u=O[0]),u||null},s=o.createElement(K,{title:Z.title,stepList:S||[],open:Z.open,provider:Z.provider,clusterList:de,clusterLoading:re,cluster_id:Z.cluster_id,onClusterChange:G,onCancel:()=>R({open:!1,provider:null,title:"",cluster_id:null})});return{handleAddWorker:ee,checkDefaultCluster:ue,AddWorkerModal:s,setStepList:E}}},90578:function(J,A,e){var y=e(37181),p=e(3742),t=e(89556),k=e(95936),C=e(59362),d=e(60798),c=e(75271);const o=m=>{const P=(0,k.useIntl)(),h=(0,d.Dv)(y.K1),z=(h==null?void 0:h.grafana_url)||"grafana",N=S=>{window.open(`/${p.qk}/models/${S.id}/dashboard`,"_blank")},q=(S,E)=>{const Z=new URLSearchParams({role:E.role});E.start!=null&&E.end!=null?(Z.set("start",String(E.start)),Z.set("end",String(E.end))):Z.set("window",E.window),E.instanceIds.length&&Z.set("instance_ids",E.instanceIds.join(",")),window.open(`/${p.qk}/models/${S.id}/dashboard?${Z}`,"_blank")},K=S=>{window.open(`/${p.qk}/workers/${S.id}/dashboard`,"_blank")},w=(S,E)=>{const Z=new URLSearchParams;if(E){const{restart_count:ee,worker_id:G,dp_rank:de,component:ue,attempt:s}=E;Object.entries({restart_count:ee,worker_id:G,dp_rank:de,component:ue,attempt:s}).forEach(([O,u])=>{u!==void 0&&Z.set(O,String(u))})}const R=Z.toString();window.open(`/${p.qk}/model-instances/${S.id}/dashboard${R?`?${R}`:""}`,"_blank")},B=S=>{window.open(`/${p.qk}/clusters/${S.id}/dashboard`,"_blank")},W=S=>{window.open(`/${p.qk}/cache-services/${S.id}/dashboard`,"_blank")},ae=(S,E)=>{m.type==="model"?N(S):m.type==="worker"?K(S):m.type==="instance"?w(S,E):m.type==="cluster"?B(S):m.type==="cache-service"&&W(S)},ne=()=>{const S=h==null?void 0:h.grafana_model_dashboard_uid;window.open(`${z}/d/${S}/gpustack-model`,"_blank")},L=()=>{const S=h==null?void 0:h.grafana_worker_dashboard_uid;window.open(`${z}/d/${S}/gpustack-worker`,"_blank")},U=()=>{const S=h==null?void 0:h.grafana_cache_service_dashboard_uid;window.open(`${z}/d/${S}/gpustack-cache-service`,"_blank")},$=()=>{m.type==="model"?ne():m.type==="worker"||m.type==="cluster"?L():m.type==="cache-service"&&U()},re=()=>h!=null&&h.showMonitoring?c.createElement(C.ZP,{onClick:$,icon:c.createElement(t.Z,{style:{width:16,height:16}})},P.formatMessage({id:"resources.metrics.details"})):null;return{goToGrafana:ae,goToModelMonitoringGrafana:q,showMonitoring:!!(h!=null&&h.showMonitoring),ActionButton:re}};A.Z=o},86028:function(J,A,e){e.d(A,{I:function(){return t}});var y=e(85624),p=e(26482);const t=k=>{const{dataList:C,loading:d,fetchData:c,cancelRequest:o}=(0,y.h)({key:"workerList",fetchList:p.Sw});return{dataList:C,loading:d,fetchData:c,cancelRequest:o}};A.Z=t},68675:function(J,A,e){e.d(A,{g6:function(){return d},tt:function(){return k},v8:function(){return C},wS:function(){return c}});var y=e(81764),p=e.n(y);const t=o=>typeof o=="number"&&Number.isFinite(o),k=(o,m=0)=>t(o)?p().round(o,m):null,C=(o,m,P=0)=>!t(o)||!t(m)||m<=0?0:p().round(o/m*100,P),d=o=>o?t(o.utilization_rate)?p().round(o.utilization_rate,0):t(o.used)?C(o.used,o.total,0):null:null,c=o=>!t(o==null?void 0:o.allocated)||!t(o.total)||o.total<=0?null:C(o.allocated,o.total,0)},76438:function(J,A,e){e.d(A,{u:function(){return k}});var y=e(75271),p=e(19486);const t=C=>{var d;const c=(d=(0,p.DA)())==null?void 0:d.listExtraColumns;return c==null?void 0:c[C]},k=C=>{const d=t(C),c=typeof d=="function"?d():null,o=(0,y.useRef)(null),m=(0,y.useMemo)(()=>{if(!c)return null;const P=o.current;return P&&P.length===c.length&&P.every((h,z)=>h===c[z])?P:(o.current=c,c)},[c]);return(0,y.useMemo)(()=>d?typeof d=="function"?m??[]:d:[],[d,m])}},61221:function(J,A,e){e.d(A,{o:function(){return p}});const y=new Map([["en-US","en"],["zh-CN","zh"],["ja-JP","ja"],["ru-RU","ru"],["tr-TR","tr"]]),p=(t="",k="en-US")=>{const C=y.get(k)??"en";return`/help/${C==="en"?"":`${C}/`}${t}`}},82536:function(J,A,e){J.exports=e.p+"static/gpustack-logo.170e4fba.png"},34959:function(J,A,e){J.exports=e.p+"static/small-logo-200x200.cf14a378.png"}}]);
