"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[8288],{44557:function(b,l,e){var d=e(19486),i=e(75271);const f=({name:m,context:s,...g})=>{var o,v;const a=(v=(o=(0,d.DA)())==null?void 0:o.components)==null?void 0:v[m];return a?i.createElement(a,{context:s,...g}):null};l.Z=f},80848:function(b,l,e){e.d(l,{Z:function(){return c},N:function(){return a}});var d=e(82536),i=e(64975),f=e(98922),m=e(63115),s=e(59362),g=e(60798),o=e(75271);const v=({intl:n})=>{const[I]=(0,g.KO)(i.jr),[p]=(0,g.KO)(i.LF),[T]=(0,g.KO)(i.yR),{version:h,git_commit:M,isProd:S,isDev:R}=I,{sidebarLogo:W}=(0,m.u)(),{is_admin:D}=p||{},{latest_version:N}=T,C=document.documentElement.getAttribute("data-version");return o.createElement("div",{className:"version-box"},o.createElement("div",{className:"img"},o.createElement("img",{src:W||d,alt:"logo"})),o.createElement("div",{className:"ver"},S&&o.createElement("span",{className:"label"},n.formatMessage({id:"common.footer.version"})),S?o.createElement("span",{className:"val"},h||M):o.createElement("span",{className:"val dev"},o.createElement("span",{className:"item"},o.createElement("span",{className:"tl"}," ",n.formatMessage({id:"common.footer.version.server"})),R?M:h),o.createElement("span",{className:"item"},o.createElement("span",{className:"tl"},"UI"),C))),D&&S&&o.createElement("div",{className:"upgrade-text"},o.createElement("span",{className:"m-l-5"},N&&N!==h&&!R?n.formatMessage({id:"users.version.update"},{version:N}):n.formatMessage({id:"users.version.islatest"},{version:h})),o.createElement(s.ZP,{type:"link",href:f.Z.release,target:"_blank",style:{paddingInline:0}},n.formatMessage({id:"common.text.changelog"}))))},a={icon:null,centered:!1,mask:{closable:!0},footer:null,style:{top:"30%"},width:400};var c=v},77045:function(b,l,e){e.d(l,{o:function(){return d}});const d={home:"",faq:"faq/",imageSelector:"image-selector/",resetPassword:"troubleshooting/?h=reset#reset-admin-password",audioPermission:"user-guide/playground/audio/#provide-audio-file"}},98922:function(b,l){const e={github:"https://github.com/gpustack/gpustack",discord:"https://discord.gg/VXYJzuaqwD",site:"https://gpustack.ai/",release:"https://github.com/gpustack/gpustack/releases",reportIssue:"https://github.com/gpustack/gpustack/issues/new/choose"};l.Z=e},63115:function(b,l,e){e.d(l,{u:function(){return s}});var d=e(82536),i=e(34959),f=e(63560),m=e(19486);const s=()=>{var g,o;const{isDarkTheme:v,userSettings:a}=(0,f.Z)(),c=(0,m.DA)(),n=((o=(g=c==null?void 0:c.branding)==null?void 0:g.resolveLogos)==null?void 0:o.call(g,a,v))??{};return{sidebarLogo:n.sidebarLogo||d,miniLogo:n.miniLogo||i}}},36751:function(b,l,e){e.d(l,{k:function(){return me}});var d=e(64975),i=e(44557),f=e(80848),m=e(77045),s=e(98922),g=e(60668),o=e(19486),v=e(61221),a=e(25452),c=e(50253),n=e(73537),I=e(604),p=e(76473),T=e(80528),h=e(95936),M=e(26578),S=e(11418),R=e(46980),W=e(59362),D=e(60798),N=e(75271),C=e(56965),L=e(3742),A={assistantActionSlot:"assistantActionSlot___FkQch",actions:"actions___X4wm1",secondary:"secondary___MsV7H"},j=e(33534),z=e(96397),F=e(14792),Z=e(75271);const $="gpustack/gpustack",K="gpustack:github-stars",X=24*60*60*1e3,J=4e3,w=C.ZP.a`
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
`,Q=E=>{if(E>=1e3){const u=E/1e3;return u>=10?`${Math.round(u)}k`:`${u.toFixed(1)}k`}return String(E)},G=()=>{try{const E=z.TX.get(K);if(!E)return null;const u=JSON.parse(E);return typeof(u==null?void 0:u.value)!="number"||typeof(u==null?void 0:u.time)!="number"?null:u}catch{return null}},Y=E=>{try{z.TX.set(K,JSON.stringify({value:E,time:Date.now()}))}catch{}};var q=()=>{const E=(0,h.useIntl)(),[u,H]=(0,N.useState)(()=>{var k;return((k=G())==null?void 0:k.value)??null});return(0,N.useEffect)(()=>{const k=G();if(k&&Date.now()-k.time<X)return;const U=new AbortController,V=setTimeout(()=>U.abort(),J);return fetch(`https://api.github.com/repos/${$}`,{signal:U.signal}).then(P=>P.ok?P.json():null).then(P=>{!P||typeof P.stargazers_count!="number"||(H(P.stargazers_count),Y(P.stargazers_count))}).catch(()=>{}).finally(()=>clearTimeout(V)),()=>{clearTimeout(V),U.abort()}},[]),Z.createElement(F.Z,{title:E.formatMessage({id:"common.github.star.tooltip"})},Z.createElement(w,{href:s.Z.github,target:"_blank",rel:"noreferrer"},Z.createElement("span",{className:"seg"},Z.createElement(j.Z,null)),Z.createElement("span",{className:"seg"},Z.createElement("span",{className:"count"},u!=null?Q(u):"Star"))))},t=e(75271);const B=C.ZP.span`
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
`,ee=C.ZP.button`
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
`,de=C.ZP.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 32px;
`,ae=C.ZP.div`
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
`,re=C.ZP.div`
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
`,me=({isDarkTheme:E,assistantActionRef:u})=>{var H,k,te,U,V,P;const ne=(0,o.DA)(),{saveScrollHeight:ge,restoreScrollHeight:ve}=(0,I.Z)(),[pe,fe]=M.Z.useModal(),[O]=(0,D.KO)(d.jr),[oe]=(0,D.KO)(d.yR),r=(0,h.useIntl)(),he=(0,a.t)("@@initialState")||{initialState:void 0,loading:!1,setInitialState:null},{initialState:x}=he,Ee=(0,h.useNavigate)(),xe=L.W5.login,be=(0,N.useMemo)(()=>{var y;return((y=x==null?void 0:x.currentUser)==null?void 0:y.is_admin)&&oe.latest_version&&oe.latest_version!==(O==null?void 0:O.version)&&(O==null?void 0:O.isProd)},[oe.latest_version,O.version,O.isProd,(H=x==null?void 0:x.currentUser)==null?void 0:H.is_admin]),se=t.createElement(p.Z,{type:"icon-user-filled",className:"font-size-20"}),le=(k=x==null?void 0:x.currentUser)==null?void 0:k.avatar_url,ce=()=>le?t.createElement(S.Z,{size:24,src:le,icon:se}):se,ye=()=>{ge(),pe.info({...f.N,width:460,content:t.createElement(f.Z,{intl:r}),onCancel:ve})},Se=async()=>{await(0,g.kS)(),Ee(xe)},Ne={items:[{key:"site",icon:t.createElement(p.Z,{type:"icon-home"}),label:"GPUStack",url:s.Z.site},{key:"github",icon:t.createElement(c.Z,null),label:r.formatMessage({id:"common.issue.report"}),url:s.Z.reportIssue},{key:"faq",icon:t.createElement(p.Z,{type:"icon-fankuifaqs"}),label:r.formatMessage({id:"common.button.faq"}),url:(0,v.o)(m.o.faq,r.locale)},{key:"Discord",icon:t.createElement(n.Z,null),label:"Discord",url:s.Z.discord},{key:"docs",icon:t.createElement(p.Z,{type:"icon-docs"}),label:r.formatMessage({id:"common.button.docs"}),url:(0,v.o)(m.o.home,r.locale)},{key:"imageSelector",icon:t.createElement(p.Z,{type:"icon-docker"}),label:r.formatMessage({id:"common.button.imageSelector"}),url:(0,v.o)(m.o.imageSelector,r.locale)}].map(y=>({key:y.key,label:t.createElement("a",{className:"flex flex-center gap-8",href:y.url,target:"_blank",rel:"noopener noreferrer"},y.icon,y.label)}))},Ce={items:[{key:"settings",label:t.createElement("span",{className:"flex flex-center"},t.createElement(p.Z,{type:"icon-preferences"}),t.createElement("span",{className:"m-l-8",style:{marginLeft:8}},(te=r==null?void 0:r.formatMessage)==null?void 0:te.call(r,{id:"common.preferences"}))),onClick:()=>{h.history.push("/preferences")}}]},Pe=y=>{var ie,ue;return t.createElement(ae,null,t.createElement(re,{className:"user-info border-bottom"},t.createElement("span",{className:"flex-center gap-8"},ce(),t.createElement("span",{className:"user-name"},(ie=x==null?void 0:x.currentUser)==null?void 0:ie.username))),t.createElement(R.Z,{style:{marginBlock:4}}),y,t.createElement(R.Z,{style:{marginBlock:4}}),t.createElement(re,{as:"button",type:"button",onClick:Se,className:"border-top"},t.createElement(p.Z,{type:"icon-logout",style:{fontSize:17}}),t.createElement("span",null,(ue=r==null?void 0:r.formatMessage)==null?void 0:ue.call(r,{id:"common.button.logout"}))))},Ze=y=>t.createElement(ae,null,y);return t.createElement(de,{className:A.actions},fe,u&&t.createElement("span",{ref:u,className:A.assistantActionSlot}),t.createElement(i.Z,{name:"OrgSwitcher",isDarkTheme:E}),t.createElement(i.Z,{name:"HeaderExtra"}),!((U=ne==null?void 0:ne.components)!=null&&U.GlobalSettings)&&((V=x==null?void 0:x.currentUser)==null?void 0:V.is_admin)&&t.createElement(ee,{type:"button","aria-label":r.formatMessage({id:"common.button.settings"}),onClick:()=>h.history.push("/settings")},t.createElement(p.Z,{type:"icon-settings-02",className:"font-size-16"})),t.createElement(i.Z,{name:"GlobalSettings"}),t.createElement(T.Z,{menu:{...Ce},popupRender:Pe,trigger:["hover","click"]},t.createElement(ee,{type:"button","aria-label":((P=x==null?void 0:x.currentUser)==null?void 0:P.username)||r.formatMessage({id:"menu.profile"})},ce())))}},18288:function(b,l,e){e.d(l,{Qc:function(){return s.Qc},LI:function(){return s.LI},Rz:function(){return p},ZP:function(){return h},yh:function(){return s.yh}});var d=e(36751),i=e(28064),f=e(28789),m=e(41036),s=e(35798),g=e(46980),o=e(82187),v=e.n(o),a=e(75271),c={containerWrapper:"containerWrapper___I6mPo",contentWrapper:"contentWrapper___dmsnP",footerSlot:"footerSlot___K7b39",title:"title___AVA2L",left:"left___AwSO3",right:"right___m8Mwl",leftSlot:"leftSlot___E1wlk",rightSlot:"rightSlot___F9PtW",defaultTitle:"defaultTitle___Wm7VL",divider:"divider___Vywh2"},n=e(75271);const I=24,p=({children:M,styles:S,title:R,assistantActionRef:W,...D})=>{const{initialize:N}=(0,m.Z)({defer:!1}),C=(0,a.useContext)(i.X),L=(0,a.useRef)(null),[A,j]=(0,a.useState)(null),[z,F]=(0,a.useState)(null),[Z,$]=(0,a.useState)(null),[K,X]=(0,a.useState)(null),[J,w]=(0,a.useState)(void 0),Q=(0,a.useCallback)(t=>{L.current=t,j(t)},[]);(0,a.useEffect)(()=>{if(L.current){const t=N(L.current);window.__GPUSTACK_BODY_SCROLLER__=t}},[N,L]);const G=(0,a.useCallback)(t=>(w(t),()=>w(void 0)),[]),Y=(0,a.useRef)({left:0,right:0}),_=(0,a.useCallback)(t=>{const B=Y.current;return B[t]+=1,()=>{B[t]-=1}},[]),q=(0,a.useMemo)(()=>({leftEl:z,rightEl:Z,footerEl:K,contentEl:A,setContentStyle:G,registerSlot:_}),[z,Z,K,A,G,_]);return n.createElement(s.Cz.Provider,{value:q},n.createElement("div",{className:c.containerWrapper},n.createElement(f._z,{...D,fixedHeader:!1,title:!1,pageHeaderRender:!1,style:{flex:1},token:{paddingInlinePageContainerContent:I}},n.createElement("div",{className:c.title},n.createElement("div",{className:c.left},n.createElement("div",{ref:F,className:c.leftSlot}),n.createElement("span",{className:c.defaultTitle},C.title)),n.createElement("div",{className:c.right},n.createElement("div",{ref:$,className:c.rightSlot}),n.createElement(g.Z,{className:c.divider,orientation:"vertical",style:{margin:"0 16px"}}),n.createElement(d.k,{assistantActionRef:W}))),n.createElement("div",{className:v()(c.contentWrapper),style:{...S==null?void 0:S.containerWrapper,...J},ref:Q},M),n.createElement("div",{ref:X,className:c.footerSlot}))))};var h=({children:M,style:S})=>n.createElement("div",{style:S},M)},61221:function(b,l,e){e.d(l,{o:function(){return i}});const d=new Map([["en-US","en"],["zh-CN","zh"],["ja-JP","ja"],["ru-RU","ru"],["tr-TR","tr"]]),i=(f="",m="en-US")=>{const s=d.get(m)??"en";return`/help/${s==="en"?"":`${s}/`}${f}`}},82536:function(b,l,e){b.exports=e.p+"static/gpustack-logo.170e4fba.png"},34959:function(b,l,e){b.exports=e.p+"static/small-logo-200x200.cf14a378.png"}}]);
