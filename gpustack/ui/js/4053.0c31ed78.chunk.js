"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[4053,8288],{44557:function(x,g,e){var v=e(19486),h=e(75271);const p=({name:b,context:u,...t})=>{var o,s;const i=(s=(o=(0,v.DA)())==null?void 0:o.components)==null?void 0:s[b];return i?h.createElement(i,{context:u,...t}):null};g.Z=p},80848:function(x,g,e){e.d(g,{Z:function(){return d},N:function(){return i}});var v=e(82536),h=e(64975),p=e(98922),b=e(63115),u=e(59362),t=e(60798),o=e(75271);const s=({intl:c})=>{const[Z]=(0,t.KO)(h.jr),[C]=(0,t.KO)(h.LF),[r]=(0,t.KO)(h.yR),{version:A,git_commit:B,isProd:k,isDev:_}=Z,{sidebarLogo:U}=(0,b.u)(),{is_admin:J}=C||{},{latest_version:O}=r,R=document.documentElement.getAttribute("data-version");return o.createElement("div",{className:"version-box"},o.createElement("div",{className:"img"},o.createElement("img",{src:U||v,alt:"logo"})),o.createElement("div",{className:"ver"},k&&o.createElement("span",{className:"label"},c.formatMessage({id:"common.footer.version"})),k?o.createElement("span",{className:"val"},A||B):o.createElement("span",{className:"val dev"},o.createElement("span",{className:"item"},o.createElement("span",{className:"tl"}," ",c.formatMessage({id:"common.footer.version.server"})),_?B:A),o.createElement("span",{className:"item"},o.createElement("span",{className:"tl"},"UI"),R))),J&&k&&o.createElement("div",{className:"upgrade-text"},o.createElement("span",{className:"m-l-5"},O&&O!==A&&!_?c.formatMessage({id:"users.version.update"},{version:O}):c.formatMessage({id:"users.version.islatest"},{version:A})),o.createElement(u.ZP,{type:"link",href:p.Z.release,target:"_blank",style:{paddingInline:0}},c.formatMessage({id:"common.text.changelog"}))))},i={icon:null,centered:!1,mask:{closable:!0},footer:null,style:{top:"30%"},width:400};var d=s},77045:function(x,g,e){e.d(g,{o:function(){return v}});const v={home:"",faq:"faq/",imageSelector:"image-selector/",resetPassword:"troubleshooting/?h=reset#reset-admin-password",audioPermission:"user-guide/playground/audio/#provide-audio-file"}},98922:function(x,g){const e={github:"https://github.com/gpustack/gpustack",discord:"https://discord.gg/VXYJzuaqwD",site:"https://gpustack.ai/",release:"https://github.com/gpustack/gpustack/releases",reportIssue:"https://github.com/gpustack/gpustack/issues/new/choose"};g.Z=e},63115:function(x,g,e){e.d(g,{u:function(){return u}});var v=e(82536),h=e(34959),p=e(63560),b=e(19486);const u=()=>{var t,o;const{isDarkTheme:s,userSettings:i}=(0,p.Z)(),d=(0,b.DA)(),c=((o=(t=d==null?void 0:d.branding)==null?void 0:t.resolveLogos)==null?void 0:o.call(t,i,s))??{};return{sidebarLogo:c.sidebarLogo||v,miniLogo:c.miniLogo||h}}},95852:function(x,g,e){e.d(g,{J:function(){return o}});var v=e(96397),h=e(96995),p=e(90357);const b=(0,p.O4)("paginationStatus",{},v.mp,{getOnInit:!0}),u=s=>s?(0,h.K7)().get(b)[s]||{}:{};var t=e(60798);const o=s=>{const[i,d]=(0,t.KO)(b);return{pagination:i[s]||{},getPaginationStatus:u,setPagination:A=>{s&&d(B=>({...B,[s]:{...B[s],...A}}))},getPagination:()=>i[s]||{},clearPagination:()=>{if(!s)return;const A={...i};delete A[s],d(A)}}}},40580:function(x,g,e){e.d(g,{Z:function(){return _}});var v=e(3742),h=e(64271),p=e(58),b=e(13528),u=e(20395),t=e(5390),o=e(2977),s=e(95521),i=e(29095),d=e(7056),c=e(81764),Z=e.n(c),C=e(10613),r=e(75271),A=e(95852);const B=5e3,k=U=>U!=null&&U!=="";function _(U){const{fetchAPI:J,deleteAPI:O,afterDelete:R,contentForDelete:Q,API:z,polling:$=!1,watch:w,defaultData:se=[],events:T=["UPDATE","DELETE"],defaultQueryParams:le={},isInfiniteScroll:ee=!1,updateManually:E,pauseOnHidden:N=!0}=U,y=(0,r.useRef)(null),W=(0,r.useRef)(null),X=(0,r.useRef)(null),te=(0,b.Z)(),{sortOrder:Ee,handleMultiSortChange:he}=(0,u.W)(),n=(0,r.useRef)(null),ne=(0,r.useRef)(null),de=(0,r.useRef)(!1),me=(0,r.useRef)(!0),ce=(0,r.useRef)(0),ae=(0,r.useRef)(null),ie=(0,r.useRef)(0),{pagination:D,setPagination:L}=(0,A.J)(U.key||""),[ge,q]=(0,r.useState)({firstLoad:!0}),[V,Y]=(0,r.useState)({dataList:[...se],loading:!1,loadend:!1,total:0,totalPage:0}),[F,S]=(0,r.useState)({page:1,perPage:10,search:"",sort_by:"",...D,...le}),P=(0,r.useRef)(F),{setChunkRequest:Oe}=(0,t.ZP)(),{run:Re}=(0,i.Z)(q,{wait:3e3});(0,r.useEffect)(()=>{P.current=F},[F]);const H=(0,d.Z)(async(a,l=!1)=>{var f,I;const G=++ce.current,K=new Map;ae.current=E?K:null;const ue=()=>me.current&&G===ce.current;l||Y(oe=>(oe.loading=!0,{...oe}));const{query:pe,loadmore:we}=a||{};try{const oe={...Z().pickBy(pe||P.current,k)};(I=(f=n.current)==null?void 0:f.cancel)==null||I.call(f,"CANCEL_PREVIOUS_REQUEST");const Ue=(0,t.$i)();n.current=Ue;const re=await J(oe,{token:Ue.token});if(!ue()||(V.loadend||await new Promise(xe=>{setTimeout(xe,200)}),!ue()))return!1;if(!re.items.length&&oe.page>re.pagination.totalPage&&re.pagination.totalPage>0){const xe={...oe,page:re.pagination.totalPage},Ie=await J(xe,{token:Ue.token});if(!ue())return!1;const Fe=(0,p.K1)(we?[...m.current,...Ie.items||[]]:Ie.items||[],K);return m.current=Fe,Y({dataList:Fe,loading:!1,loadend:!0,total:Ie.pagination.total,totalPage:Ie.pagination.totalPage}),P.current=xe,S(xe),!0}const Ye=(0,p.K1)(we?[...m.current,...re.items||[]]:re.items||[],K);return m.current=Ye,Y({dataList:Ye,loading:!1,loadend:!0,total:re.pagination.total,totalPage:re.pagination.totalPage}),ee&&(pe!=null&&pe.page)&&(P.current={...P.current,...pe},S(P.current)),!0}catch(oe){return ue()&&oe.message!=="CANCEL_PREVIOUS_REQUEST"&&(m.current=[],Y({dataList:[],loading:!1,loadend:!0,total:V.total,totalPage:V.totalPage})),!1}finally{ue()&&(ae.current=null,Re({firstLoad:!1}))}}),{run:Pe,cancel:j}=(0,i.Z)(()=>H({query:{...P.current}},!0),{wait:1e3,maxWait:3e3}),{updateChunkedList:Ae,cacheDataListRef:m}=(0,o.Z)({limit:F.perPage,events:T,dataList:V.dataList,setDataList(a,l){Y(f=>({total:f.total,totalPage:f.totalPage,loading:!1,loadend:!0,dataList:a,deletedIds:(l==null?void 0:l.deletedIds)||[]}))}}),De=(0,d.Z)(a=>{if(!E){a.forEach(Ae);return}(0,p.bw)(ae.current,a,T);const{dataList:l,needsRefresh:f,deletedIds:I}=(0,p.Fr)(m.current,a,{events:T,sortBy:P.current.sort_by});l!==m.current&&(m.current=l,Y(G=>({...G,dataList:l,deletedIds:I}))),f&&Pe()}),M=()=>{var a,l,f;ie.current+=1,j(),clearTimeout(ne.current),(f=(l=(a=W.current)==null?void 0:a.current)==null?void 0:l.cancel)==null||f.call(l)},fe=async a=>{if(!z||!w)return;M();const l=ie.current;try{const f=a||P.current,I=Z().omit(f,["page","perPage","sort_by"]),G=()=>me.current&&l===ie.current,K=pe=>{G()&&De(pe)},ue=E?(0,p.KJ)(K,()=>{G()&&(j(),H({query:{...P.current}},!0))}):{handler:K};W.current=Oe({url:`${z}?${C.Z.stringify(Z().pickBy(I,k))}`,...ue})}catch{}},ye=(0,d.Z)(()=>{var a,l;ce.current+=1,ae.current=null,(l=(a=n.current)==null?void 0:a.cancel)==null||l.call(a),w&&(M(),m.current=[]),y.current&&(clearInterval(y.current),y.current=null)}),Ce=(0,d.Z)(async()=>{await H({query:{...P.current}},!0)&&(w?fe(P.current):be(P.current))}),be=async a=>{!$||w||!J||(y.current&&clearInterval(y.current),y.current=setInterval(async()=>{H({query:a},!0)},5e3))},ve=async(a,l)=>{j(),l!=null&&l.paginate||M();const f=ie.current,I={...P.current,...a};P.current=I,S(I);const G=await H({query:I});w&&!(l!=null&&l.paginate)&&G&&f===ie.current&&fe(I)},Me=(a,l)=>{ve({page:a,perPage:l||10},{paginate:!0}),L({perPage:l||10})},Le=(a,l,f,I)=>{if(I.action==="sort"){const G=he(f),K={...P.current,page:1,sort_by:G.join(",")};j(),P.current=K,S(K),H({query:K})}},Se=()=>{H()},ke=Z().debounce(a=>{ve({page:1,search:a.target.value})},350),Te=(a,l)=>{var f;(f=X.current)==null||f.show({content:Q,operation:"common.delete.single.confirm",name:a.name,...l,async onOk(){var I;await(O==null?void 0:O(a.id,{...(I=X.current)==null?void 0:I.configuration})),te.removeSelectedKeys([a.id]),R==null||R(a.id),E||H()}})},Ne=(a={})=>{var l;(l=X.current)==null||l.show({content:Q,operation:"common.delete.confirm",selection:!0,...a,async onOk(){if(!O)return;const f=[],I=await(0,h.D6)(te.selectedRowKeys,async G=>{var K;await O(G,{...(K=X.current)==null?void 0:K.configuration}),f.push(G)});return R==null||R(f),te.removeSelectedKeys(f),H(),I}})},Be=a=>{H({query:{...F,page:a},loadmore:!0})};return(0,s.Z)({enabled:N&&(!!w||!!$),onHidden:ye,onVisible:Ce}),(0,r.useEffect)(()=>(V.loadend&&be(F),()=>{y.current&&clearInterval(y.current)}),[V.loadend,F]),(0,r.useEffect)(()=>{(async()=>{de.current||(de.current=!0,!await H({query:{...P.current,...D}}))||(ne.current=setTimeout(()=>{me.current&&fe()},200))})()},[D==null?void 0:D.perPage]),(0,r.useEffect)(()=>()=>{var a,l;me.current=!1,clearTimeout(ne.current),ce.current+=1,ae.current=null,M(),(l=(a=n.current)==null?void 0:a.cancel)==null||l.call(a),m.current=[]},[]),{dataSource:V,rowSelection:te,sortOrder:Ee,queryParams:F,modalRef:X,extraStatus:ge,TABLE_SORT_DIRECTIONS:v.gM,debounceFetchData:Pe,setDataSource:Y,setQueryParams:S,handleDelete:Te,handleDeleteBatch:Ne,fetchData:H,handlePageChange:Me,handleTableChange:Le,handleSearch:Se,handleQueryChange:ve,loadMore:Be,cancelChunkRequest:M,createTableListChunkRequest:fe,cancelRequestsOnPageInactive:ye,resumeRequestsOnPageActive:Ce,handleNameChange:ke}}},36751:function(x,g,e){e.d(g,{k:function(){return ie}});var v=e(64975),h=e(44557),p=e(80848),b=e(77045),u=e(98922),t=e(60668),o=e(19486),s=e(61221),i=e(25452),d=e(50253),c=e(73537),Z=e(604),C=e(76473),r=e(80528),A=e(95936),B=e(26578),k=e(11418),_=e(46980),U=e(59362),J=e(60798),O=e(75271),R=e(56965),Q=e(3742),z={assistantActionSlot:"assistantActionSlot___FkQch",actions:"actions___X4wm1",secondary:"secondary___MsV7H"},$=e(33534),w=e(96397),se=e(14792),T=e(75271);const le="gpustack/gpustack",ee="gpustack:github-stars",E=24*60*60*1e3,N=4e3,y=R.ZP.a`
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
`,W=D=>{if(D>=1e3){const L=D/1e3;return L>=10?`${Math.round(L)}k`:`${L.toFixed(1)}k`}return String(D)},X=()=>{try{const D=w.TX.get(ee);if(!D)return null;const L=JSON.parse(D);return typeof(L==null?void 0:L.value)!="number"||typeof(L==null?void 0:L.time)!="number"?null:L}catch{return null}},te=D=>{try{w.TX.set(ee,JSON.stringify({value:D,time:Date.now()}))}catch{}};var he=()=>{const D=(0,A.useIntl)(),[L,ge]=(0,O.useState)(()=>{var q;return((q=X())==null?void 0:q.value)??null});return(0,O.useEffect)(()=>{const q=X();if(q&&Date.now()-q.time<E)return;const Y=new AbortController,F=setTimeout(()=>Y.abort(),N);return fetch(`https://api.github.com/repos/${le}`,{signal:Y.signal}).then(S=>S.ok?S.json():null).then(S=>{!S||typeof S.stargazers_count!="number"||(ge(S.stargazers_count),te(S.stargazers_count))}).catch(()=>{}).finally(()=>clearTimeout(F)),()=>{clearTimeout(F),Y.abort()}},[]),T.createElement(se.Z,{title:D.formatMessage({id:"common.github.star.tooltip"})},T.createElement(y,{href:u.Z.github,target:"_blank",rel:"noreferrer"},T.createElement("span",{className:"seg"},T.createElement($.Z,null)),T.createElement("span",{className:"seg"},T.createElement("span",{className:"count"},L!=null?W(L):"Star"))))},n=e(75271);const ne=R.ZP.span`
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
`,de=R.ZP.button`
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
`,me=R.ZP.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 32px;
`,ce=R.ZP.div`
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
`,ae=R.ZP.div`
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
`,ie=({isDarkTheme:D,assistantActionRef:L})=>{var ge,q,V,Y,F,S;const P=(0,o.DA)(),{saveScrollHeight:Oe,restoreScrollHeight:Re}=(0,Z.Z)(),[H,Pe]=B.Z.useModal(),[j]=(0,J.KO)(v.jr),[Ae]=(0,J.KO)(v.yR),m=(0,A.useIntl)(),De=(0,i.t)("@@initialState")||{initialState:void 0,loading:!1,setInitialState:null},{initialState:M}=De,fe=(0,A.useNavigate)(),ye=Q.W5.login,Ce=(0,O.useMemo)(()=>{var a;return((a=M==null?void 0:M.currentUser)==null?void 0:a.is_admin)&&Ae.latest_version&&Ae.latest_version!==(j==null?void 0:j.version)&&(j==null?void 0:j.isProd)},[Ae.latest_version,j.version,j.isProd,(ge=M==null?void 0:M.currentUser)==null?void 0:ge.is_admin]),be=n.createElement(C.Z,{type:"icon-user-filled",className:"font-size-20"}),ve=(q=M==null?void 0:M.currentUser)==null?void 0:q.avatar_url,Me=()=>ve?n.createElement(k.Z,{size:24,src:ve,icon:be}):be,Le=()=>{Oe(),H.info({...p.N,width:460,content:n.createElement(p.Z,{intl:m}),onCancel:Re})},Se=async()=>{await(0,t.kS)(),fe(ye)},ke={items:[{key:"site",icon:n.createElement(C.Z,{type:"icon-home"}),label:"GPUStack",url:u.Z.site},{key:"github",icon:n.createElement(d.Z,null),label:m.formatMessage({id:"common.issue.report"}),url:u.Z.reportIssue},{key:"faq",icon:n.createElement(C.Z,{type:"icon-fankuifaqs"}),label:m.formatMessage({id:"common.button.faq"}),url:(0,s.o)(b.o.faq,m.locale)},{key:"Discord",icon:n.createElement(c.Z,null),label:"Discord",url:u.Z.discord},{key:"docs",icon:n.createElement(C.Z,{type:"icon-docs"}),label:m.formatMessage({id:"common.button.docs"}),url:(0,s.o)(b.o.home,m.locale)},{key:"imageSelector",icon:n.createElement(C.Z,{type:"icon-docker"}),label:m.formatMessage({id:"common.button.imageSelector"}),url:(0,s.o)(b.o.imageSelector,m.locale)}].map(a=>({key:a.key,label:n.createElement("a",{className:"flex flex-center gap-8",href:a.url,target:"_blank",rel:"noopener noreferrer"},a.icon,a.label)}))},Te={items:[{key:"settings",label:n.createElement("span",{className:"flex flex-center"},n.createElement(C.Z,{type:"icon-preferences"}),n.createElement("span",{className:"m-l-8",style:{marginLeft:8}},(V=m==null?void 0:m.formatMessage)==null?void 0:V.call(m,{id:"common.preferences"}))),onClick:()=>{A.history.push("/preferences")}}]},Ne=a=>{var l,f;return n.createElement(ce,null,n.createElement(ae,{className:"user-info border-bottom"},n.createElement("span",{className:"flex-center gap-8"},Me(),n.createElement("span",{className:"user-name"},(l=M==null?void 0:M.currentUser)==null?void 0:l.username))),n.createElement(_.Z,{style:{marginBlock:4}}),a,n.createElement(_.Z,{style:{marginBlock:4}}),n.createElement(ae,{as:"button",type:"button",onClick:Se,className:"border-top"},n.createElement(C.Z,{type:"icon-logout",style:{fontSize:17}}),n.createElement("span",null,(f=m==null?void 0:m.formatMessage)==null?void 0:f.call(m,{id:"common.button.logout"}))))},Be=a=>n.createElement(ce,null,a);return n.createElement(me,{className:z.actions},Pe,L&&n.createElement("span",{ref:L,className:z.assistantActionSlot}),n.createElement(h.Z,{name:"OrgSwitcher",isDarkTheme:D}),n.createElement(h.Z,{name:"HeaderExtra"}),!((Y=P==null?void 0:P.components)!=null&&Y.GlobalSettings)&&((F=M==null?void 0:M.currentUser)==null?void 0:F.is_admin)&&n.createElement(de,{type:"button","aria-label":m.formatMessage({id:"common.button.settings"}),onClick:()=>A.history.push("/settings")},n.createElement(C.Z,{type:"icon-settings-02",className:"font-size-16"})),n.createElement(h.Z,{name:"GlobalSettings"}),n.createElement(r.Z,{menu:{...Te},popupRender:Ne,trigger:["hover","click"]},n.createElement(de,{type:"button","aria-label":((S=M==null?void 0:M.currentUser)==null?void 0:S.username)||m.formatMessage({id:"menu.profile"})},Me())))}},18288:function(x,g,e){e.d(g,{Qc:function(){return u.Qc},LI:function(){return u.LI},Rz:function(){return C},ZP:function(){return A},yh:function(){return u.yh}});var v=e(36751),h=e(28064),p=e(28789),b=e(41036),u=e(35798),t=e(46980),o=e(82187),s=e.n(o),i=e(75271),d={containerWrapper:"containerWrapper___I6mPo",contentWrapper:"contentWrapper___dmsnP",footerSlot:"footerSlot___K7b39",title:"title___AVA2L",left:"left___AwSO3",right:"right___m8Mwl",leftSlot:"leftSlot___E1wlk",rightSlot:"rightSlot___F9PtW",defaultTitle:"defaultTitle___Wm7VL",divider:"divider___Vywh2"},c=e(75271);const Z=24,C=({children:B,styles:k,title:_,assistantActionRef:U,...J})=>{const{initialize:O}=(0,b.Z)({defer:!1}),R=(0,i.useContext)(h.X),Q=(0,i.useRef)(null),[z,$]=(0,i.useState)(null),[w,se]=(0,i.useState)(null),[T,le]=(0,i.useState)(null),[ee,E]=(0,i.useState)(null),[N,y]=(0,i.useState)(void 0),W=(0,i.useCallback)(n=>{Q.current=n,$(n)},[]);(0,i.useEffect)(()=>{if(Q.current){const n=O(Q.current);window.__GPUSTACK_BODY_SCROLLER__=n}},[O,Q]);const X=(0,i.useCallback)(n=>(y(n),()=>y(void 0)),[]),te=(0,i.useRef)({left:0,right:0}),Ee=(0,i.useCallback)(n=>{const ne=te.current;return ne[n]+=1,()=>{ne[n]-=1}},[]),he=(0,i.useMemo)(()=>({leftEl:w,rightEl:T,footerEl:ee,contentEl:z,setContentStyle:X,registerSlot:Ee}),[w,T,ee,z,X,Ee]);return c.createElement(u.Cz.Provider,{value:he},c.createElement("div",{className:d.containerWrapper},c.createElement(p._z,{...J,fixedHeader:!1,title:!1,pageHeaderRender:!1,style:{flex:1},token:{paddingInlinePageContainerContent:Z}},c.createElement("div",{className:d.title},c.createElement("div",{className:d.left},c.createElement("div",{ref:se,className:d.leftSlot}),c.createElement("span",{className:d.defaultTitle},R.title)),c.createElement("div",{className:d.right},c.createElement("div",{ref:le,className:d.rightSlot}),c.createElement(t.Z,{className:d.divider,orientation:"vertical",style:{margin:"0 16px"}}),c.createElement(v.k,{assistantActionRef:U}))),c.createElement("div",{className:s()(d.contentWrapper),style:{...k==null?void 0:k.containerWrapper,...N},ref:W},B),c.createElement("div",{ref:E,className:d.footerSlot}))))};var A=({children:B,style:k})=>c.createElement("div",{style:k},B)},46554:function(x,g,e){e.d(g,{j:function(){return v},p:function(){return h}});const v={BUILTIN:"builtin",OFFICIAL:"official",FILE:"file",URL:"url"},h=p=>p===v.FILE||p===v.URL},2695:function(x,g,e){e.d(g,{IN:function(){return A},O5:function(){return r},qF:function(){return B},RI:function(){return _},hi:function(){return C},$e:function(){return k},GD:function(){return R},Ij:function(){return se},WJ:function(){return Z},$x:function(){return w},h1:function(){return O},gP:function(){return $},Ec:function(){return T},G7:function(){return z},CR:function(){return U},eN:function(){return J},ET:function(){return le}});var v=e(10885),h=e(62758),p=e(28724),b=e.p+"static/voxbox.e5139272.png",u=e(65058),t=e(20891),o=e(64472),s=e(24962),i=e(81764);const d=new s.ZP.Type("!seal",{kind:"sequence",construct(E){return E.map(function(N){return`seal${N}`})}}),c=s.ZP.DEFAULT_SCHEMA.extend([d]),Z={[u.sk.SGLang]:h,[u.sk.vllm]:p,[u.sk.ascendMindie]:v,[u.sk.voxBox]:b},C=[{label:"common.options.none",value:"",locale:!0},{label:u.sk.vllm,value:u.sk.vllm},{label:u.sk.SGLang,value:u.sk.SGLang}],r={CUSTOM:"custom",BUILTIN:"built_in",COMMUNITY:"community",USER_DEFINED:"user_defined"},A={[r.CUSTOM]:"backend.custom",[r.BUILTIN]:"backend.builtin",[r.COMMUNITY]:"backend.community",[r.USER_DEFINED]:"models.form.backend.custom"},B={[r.CUSTOM]:"purple",[r.BUILTIN]:"geekblue",[r.COMMUNITY]:"cyan"},k=[{label:A[r.BUILTIN],value:r.BUILTIN,locale:!0},{label:A[r.COMMUNITY],value:r.COMMUNITY,locale:!0},{label:A[r.CUSTOM],value:r.CUSTOM,locale:!0}],_=[{label:"common.button.edit",value:"edit",key:"edit",locale:!0,icon:o.Z.EditOutlined},{label:"backend.export.yaml",value:"yaml",key:"export",locale:!0,icon:o.Z.Yaml},{label:"common.button.delete",value:"delete",key:"delete",icon:o.Z.DeleteOutlined,locale:!0,danger:!0,show:E=>!E.is_built_in||E.owner_principal_id!=null}],U=E=>{try{return!E||!Object.keys(E).length?"":s.ZP.dump(JSON.parse(JSON.stringify(E)))}catch{return""}},J=E=>{try{const N=(0,i.trim)(E),y=s.ZP.load(N,{schema:c});if(typeof y!="object"||y===null)return{};const W=JSON.stringify(y);return JSON.parse(W)}catch{return{}}},O=["geekblue","purple","cyan","blue","magenta","lime"],R=(E,N)=>{if(!E||N<=0)return 0;let y=0;for(let W=0;W<E.length;W++)y=y*31+E.charCodeAt(W)|0;return Math.abs(y)%N},Q={cann:"orange",cuda:"green",rocm:"volcano",dtk:"magenta",musa:"cyan",corex:"purple",maca:"geekblue",neuware:"gold"},z=E=>E&&Q[E]||"default",$=["\u2211","\u220F","\u222B","\u2202","\u221E","\u03C0","\u03B8","\u2206","\u2207","\u2264","\u2265"],w=["backend_family","description","default_entrypoint","health_check_path","default_run_command","version_configs","default_backend_param","parameter_format","common_parameters","default_env"],se=["description","default_entrypoint","health_check_path","default_run_command","version_configs","default_backend_param","parameter_format","common_parameters","default_env"],T=[{label:"CUDA",value:t.Pb.NVIDIA,tips:t.Ho[t.Pb.NVIDIA],locale:!1},{label:"ROCm",value:t.Pb.AMD,tips:t.Ho[t.Pb.AMD],locale:!1},{label:"CANN",value:t.Pb.ASCEND,tips:t.Ho[t.Pb.ASCEND],tipLocale:!0},{label:"DTK",value:t.Pb.HYGON,tips:t.Ho[t.Pb.HYGON],tipLocale:!0},{label:"MACA",value:t.Pb.METAX,tips:t.Ho[t.Pb.METAX],tipLocale:!0},{label:"CoreX",value:t.Pb.ILUVATAR,tips:t.Ho[t.Pb.ILUVATAR],tipLocale:!0},{label:"MUSA",value:t.Pb.MOORE_THREADS,tips:t.Ho[t.Pb.MOORE_THREADS],tipLocale:!0},{label:"Neuware",value:t.Pb.CAMBRICON,tips:t.Ho[t.Pb.CAMBRICON],tipLocale:!0},{label:"HGGC",value:t.Pb.THEAD,tips:t.Ho[t.Pb.THEAD],tipLocale:!0},{label:"oneAPI",value:t.Pb.INTEL,tips:t.Ho[t.Pb.INTEL],tipLocale:!0},{label:"DL",value:t.Pb.DENGLIN,tips:t.Ho[t.Pb.DENGLIN],tipLocale:!0},{label:"CPU",value:"cpu"}],le=`# ----------------------------------------
# custom backend configuration template
# ----------------------------------------
# backend_name: 
#   - required
#   - must be endwith '-custom'
# backend_family:
#   - optional: vLLM or SGLang for compatible engines, null to clear
# version_configs:
#   - image_name: required
#   - run_command: optional
#   - entrypoint: optional
#   - custom_framework:
#       - required
#       - choose from: ${Object.values(t.Pb).join(", ")}, cpu
#   - env: optional, map of env key and value

backend_name: vllm-custom
# backend_family: vLLM
description: this is my custom vllm backend
default_version: v0.11.0
health_check_path: /v1/models
default_backend_param:
  - --host
parameter_format: space
common_parameters:
  - --max-model-len
  - --gpu-memory-utilization
default_run_command: "{{model_path}} --port {{port}} --host {{worker_ip}} --served-model-name {{model_name}}"
default_env:
version_configs:
  v0.11.0:
    image_name: lm/vllm:latest
    run_command: "{{model_path}} --port {{port}} --host {{worker_ip}} --served-model-name {{model_name}}"
    entrypoint: "/bin/sh -c"
    custom_framework: cuda
    env:
  v0.10.0:
    image_name: lm/vllm:test
    entrypoint: 
    run_command:
    custom_framework: rocm
    env:
  `,ee=null},61221:function(x,g,e){e.d(g,{o:function(){return h}});const v=new Map([["en-US","en"],["zh-CN","zh"],["ja-JP","ja"],["ru-RU","ru"],["tr-TR","tr"]]),h=(p="",b="en-US")=>{const u=v.get(b)??"en";return`/help/${u==="en"?"":`${u}/`}${p}`}},75816:function(x,g,e){e.d(g,{Oe:function(){return u},Sv:function(){return p},dX:function(){return b}});var v=e(11227),h=e.n(v);const p=(t,o)=>{(0,v.saveAs)(t,o)},b=t=>{if(!t)return"";const o=t.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);if(o)try{return decodeURIComponent(o[1].trim())}catch{}const s=t.match(/filename\s*=\s*(?:"([^"]*)"|([^;]+))/i);return((s==null?void 0:s[1])??(s==null?void 0:s[2])??"").trim()},u=async t=>{var o,s;const i=(o=t==null?void 0:t.response)==null?void 0:o.data;try{const d=i instanceof Blob?await i.text():void 0,c=d?JSON.parse(d):i;return(c==null?void 0:c.detail)||((s=c==null?void 0:c.error)==null?void 0:s.message)||(c==null?void 0:c.message)||""}catch{return""}}},82536:function(x,g,e){x.exports=e.p+"static/gpustack-logo.170e4fba.png"},34959:function(x,g,e){x.exports=e.p+"static/small-logo-200x200.cf14a378.png"},10885:function(x){x.exports="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVAAAACACAYAAABdoTFCAAAQAElEQVR4AexdC5LkqBWkJnwM27EXmfDUyXbmZF2OvciEd4/hcDmTBo1KAgQIVPrkhF4j8XkvSSCbklQ9X4z+iQExIAbEQBUDEtAq2tRIDIgBMWCMBFSzQAyIATFQycAqAa2MqWZiQAyIgVMwIAE9xTCqE2JADLyDAQnoO1hXTDEgBk7BwPsE9BT0qRNiQAxcmQEJaKfR/+Pvv3374x+/fVj752/f/4B1CiW3YkAMvIkBCWgH4q1Y3swHXH+z9jS/GxjF1OifGBADp2HgoAK6X/6teEIsIwjtrjRSpmwxIAYOxoAEtOGALYinj/SNH+/9hVIxIAaOy4AEtNHYZYrnZ7Qvhh/tjf6JATFwbAauKKDNR6xIPJtHl0MxIAbexYAEdCXz9uN4/J7nSu9qLgbEwJ4ZkICuGB0rnp9P21d4UVMxIAaOyoAEtHDkfHWJp2dCqRi4LgMS0Nqx186zljm1EwOnYUACWjGUeiG+gjQ1EQMnZEACWjioTjzrXkMqjKXqYkAM7JsBCWjB+Eg8C8hSVTFwAQYkoJmDbN/1NEY7T6N/YkAMeAYkoJ6JRGrFs+W7nk/zr0S4SJGyxYAY2BsDEtCFEWkungvxVCwGxMBxGJCAJsZK4pkgR0ViQAzof+WMzYGTiWesm8oXA2JgBQPagQbIs98yannPMxBDWWJADByfAQnoZAyteOpbRhNWdCkGxECIAQnolBWJ55QRowwxIAbCDEhAR7y4F+VHOToVA2JADMQZkIA6bpx46kV5x4cSMSAGlhmQgIIj+8Rd3zICEx0OuRQDJ2bg8gJqxVNP3E88xdU1MdCPgUsLqMSz38SSZzFwBQYuK6ASzyNMb2EUA/tm4JICat/11Mf2fc9MoRMDB2DgcgJqxVPveh5gagqiGNg/A5cTUCPx3P+sbINQXsRAdwYuJaDuXc/upCqAGBAD12DgMgLqxFMvyl9jXquXYmATBi4hoPaJu16U32RCnSWI+iEGchg4vYBa8dQT95y5oDpiQAwUMnBqAd2peD7M0/woHKfNq//NmO+w58i+bQ5CAcXABgxgjnOuzywn9JecSkess0PxfEA471///Hn/+tfPxwE4/X2CcXo9KdblwIBODsMAxJMbA87tkC3245QCat/1fBoSskhA5wpeNG8HEk6DSfU9wAsnWiBbWWLgugycTkCteL7/XU8vnEfZbU5XQPCXD4RVIjplSteXZuB0AmreK55HF87Y7tMvkqCw+kKlLRiQjyMxcCoBde96voP/wwtnJmnftAvNZErVLsHAaQTUief2HzFv5seR7m9mzOqlXeZSeUYIVRED52DgFAJqn7hv/6L8A8J5+/qfn6EHLoecHdhd5vRl+19Sh2TzLaAVdGMGDi+gVjy3feI+fFzfeKy2CJe1u4TQSkS3GA3F2D0DhxbQzcXzfB/XhwkKUczZffr6WULrKysVA2dl4LACurF4fu46T/RxPTCh/xXIi2XpYVKMmQPnC3o5A4cUUPuu51Yf20+86/TTBbtPfiSn+aycVLvQHJY61uG4eesYZveuHQcfSGnjrx/7c+bzq5qlc3yx74cTUCue27zreYVdp58gNROrpo2Pt5hiMdhdLlJOfC4Ab7z21hXDIsgNK4AHzwd5sMKA8B/eUG7zkFpukN/1QBziYSziiRnLS24NZWN28Rn3iUbkgXOBhsvZwXz+wrf10bYZpsMJ6CYvyl9g1zmZYpxckyx7yT96crdngR+YiJyYgZK6LPqD2UkOD1wUNGJjHG+89mbrok2zBYG4Lwd8e6Fg/KEM+VYcXPpSNlRqcAL/jE8evC3FstygHQXVYmwAY3ABv/TpRYuxiOeb+XwLZnrO8t/RxmIZnKw8gT+ON/lgvBpvHlNt+yHmoQTUves5gO9y8jT3M72atMSRm4zBav815jvsESz8zOQC+Txb+dPhqF0UfkFwYa1EYvhtLCtawDQVirFv3jNm/2ldhBzxyQft2zhwwTmxkZvVvAALOSEf9FkAYahKHKuEtAGGAYw7Ibe1/bEuvtifB/hhHxp9/pbrhfZhKJ7H+EtJLTmITSDuPn2cmIhyUdUubuvbLYoPXMRwoCj74CKtFosRFuKp6RfjW5GArxY4ajCEyBpwhQqX8lxfyMlS1ZxyYinmBhjIRSsMY5z0O74uOj+EgFrxfJoWCyxMzs2c7dtE4X5OcjEpcyfyWEwnXlaPCxfFqkk8AVS7QMlFKyycq7U4yEUrHBNqTDEmN0fYn6mvNdfEwT46H+nEYciun/bWtnT3ArqJeJ779aSqGYOP7hQU2xbnD5zQkMwOLvhZZk6GWxg5VUvrcIFm43I4WosEMRPHwCMzUgYcxFwqFLFxiYXKxuTw9OCF2PjpZZGbAgzk4Q7Hd8zXmzdew1IbABTXH7sW0M7i+TD8yH5t8YwtjqIJ5yZ50SxEGy6eWHzvi4uCZhcGMpkSGw2XyWPJt22cicPWrfyRLVjw/wFbOgY+nEhYwUCjIm5cv9EseVDQUxWIhcbYY+P40FJtWZYzRkt1bHxwQR4eSHlN39Z4DeO9/BsycjChWv6xWwHtLZ5fG/5leL5aRbx8yOXsiTRlOQslfxQraqYWECdcwGVq8i1N8oC7xawfwMFFQbMLA9dMuRgovlywKSdLi58Pi+gnBzsXJW2IByyMT05oQ37kZFFEU+PhfDI+uaCRB167ImOAh3mWG5zniAUxRTlyeFLcxManCAfiRNcCyjg+UYzoPDFYPnC+eIAX+uO4LdbNrbBLAaUgYXeYGrzc/s3r3T7vd84L8nOIDwL54expX616GuLlYNPynb2vJvGGogcFAZPvgco0JLODH8dK+x2LT+dcGJzsPA+aw3MPFrpMLMAoJpTRfwoDvRAHPw4GFykwNBGsDCzEEcRAkCEjNuQHxxL5/ljqv683TYmF/E3zZ9cZOKJjBGcpfNkY4Gc4gIdzODlvhsoZJ7sTUIqTFaQM8MVVbhDPyo/sxPUimJ9vBKQGvxjeVg3cgq0Jl1qQqcleFAuTPHdxcjEU+R5V5mtIo8uXU/otWqAO8x1e2BZJ8KjhiOKZxcc04gjTtMhfp37xxbAST6qP3veQOhzRuYP5OFtHyEv1uRjDAAYnwEP8UTyokn3sTkD3Jp5eOB2u2UBnM72vilHxwOSKTlyUceLFelLKTdQXFk+Jr6ifGFD4Zx9jMfgRlOJZ7Jf8wCiiscUZE6yYWPGjObHGurKYDzzsRwwP289ig58YN9V4gKO0HzNcBAujeJb6QrPXw+F5vOaWX+1KQLnDK+9CRouKh0UnFU7e9+PioIWISy00X58L0p+/pKmF91Jx+SK2eEItiZmiNTMskhjW6C8QBKA/JPUH4nKBz/DAI/OQ/DrAGev+yng9W42F7hyeGBcxUWfTqcV8TOvFrmPtX+YjOHm5jjlrkL+a390IKB/CgJD2xFE8C16O30Q4b+bf6Ou7jijHbqEt4UpNulLhi8XiorYvpMcq+Hxg5o4xaL5OII1xwN1NbJEH3MSzCnDFxJx9SolrPHi4pMW4bTVvY+PTlBOOUZiq/NxdCKgVz6d9CJOPPKdmgXhuIpw5mPvXiYncA7/5+T3npAFebHKjyFD4UuWsY81N3oe9iP/gk2IKKc3iilfNK2EfYzWBqaVgxcJM82N8NRUr9I1c06bxt7zO7VPsl0pu+5I+1XOCKF9gbz12IZ7//O27uRm+ThGbzG/lqFXwlHggBvtOcc0xVI8ebB8tnBSkdkWTqoZ+mwvqKEgJllGz+lOMBzkPOoDgfR8XsG7MxvX8OeraXzjj1JcF0iiOQN13Zq0Sux7A3yqgncTzYTJ3nsOu82m4OHvwuzefW/QzezFCJB4gqFa42BcvqFYs4CvniO1uctr2qMP+T212rxSB2d8PpCFD9q8DoskxYP2pMf9Xxf2eBXG6+dIa9apd7dsEtJd45r4gb+NfYNfpZxsW1cuOxuf3SBEruABCsbAoiIuCQREJVcnJs0KBuPaj/kIDLhjGejGHY6Fp22LEtPf0kPr3SX3KXyxtgy14A3fZY7bg6mjFq7iuF9AVNHHnZ56Gk36Fl1nTB8VzlhvIsOLZPn4g0mWzisYWAmKFBGxR1JCsOrgrpSgHnSCWF6mXNFhZmVdgYNUvjs0F1Irn586v5eBki6cN+jR7+xhnYXX+USRqK7FkP0wax3Hixq8hrt6RYkcVFdFxTJ2LgTUMbC6g7mHNGsyztrk7T9/Q1X/467OnC2JCHmotRV21YENI7Y4U6VhMS3enyZ1oCvhWZRgX/qLhH2Oe2tXFn/NxNgzka5b55oxNBfTXi/INe40HRlXenqZ0QVaF2UmjqJhBpPitmypD37hTRBI8Vn008h6Bz4spP3Lze+kUVY5dcJH5di6d9RuLkGLFe6VTa4LXxS1JGHdqFH/mDX7AA8fI9h/nL+lQ6fWEHGUbfObw+RrhHFerPo1uJqD2vqMxL5PCrP0H8fxa8JL8OJxtdzu/iEIwUrsZLrAxLUXnbtFFFx5itx1vhw5xKaZ3XBJ/ND7K/TeveLpkM7FdarC2HP1IYa/mjn5h5CjbJn2pjj3xU3vJB32htj3GaFVfNxFQK55P07bzK8TTj4z9v49upxfR1G/Yh+diRUoRizUPjjmE1b52FEpjjkL5TiTuKEv1Y4ohhReuNj9i2FPjtjnIjQPGOOEtj1WCN+4H59/4uua8u4B2EE9jbuaH3UGa9f+siBoTGzBz5H+YIJxstGA3IEC9+x2b8BS1mAWxLmS2EEViTe3WFyA0Lyae6Ng1j7YjhwvzkvOmFdrVvroKaDfxrPyTdDHW3UOlWPGR81MLsIXo8K/zUIRpMZ6KJqkT/ZivWH6qny9lbnHG8M7uPcYCLuWzH7DgTnvSNjUOH5O6V7qM8cJfLKt/0XFsWpDZTUCPIp4DibglMJyf5yQqXhCS1ZNwRFNssrPKi4AxAxYTMBQ1P0KxUnijnOUic4uT4kdfU3txg3EgPtpLvr+AL/rxl9Up/ITGodpf74bgJTU/V/2ic1xwXFZ3o4uA2nc9n43vefJje4OdZ4wxe0sAMWLlR8vHJElNwJSAFHcVk/2RagQsJYu3ZmIXtVnAu2qHg76S9ygexGb5lK7UeKzCw0AOE98+aCLG9LmRpXhhf0Jc5kBrxkNzAbXi2fpFeQibu1eZQ051HRsDsaod7KthdBF3gpkS0SmW1MKgYGRPcIjDUt3YE917ggfucPiaU7bwA4fHPe3rOEyw3xBVckcb1x2fezxFghHA5DGOfe/2HLywv0u8sE5WHxwfz6zKmZWaCyge8CxN6ExortoND4w67jxdlCGxItr7odL/TGpSmLX/MFGSk8pNzLVhpu2D4uAqceEOYoT47D/NFc8S1qeARfuBPrIO59rgd+YFGYgV9IF8xqehVvSwuxzECvpgK5QRB8uXsNj3WdkmYin+fBMKqb+vGuy3w0NMxEOb1vNl3ufe0yVeyImdK+g7x+GlP8hjf2nkgvZSRt27CgAABjFJREFUvvaiqYB2eFH+4QRtbT/L2j9NeNDKvOy1dpe+ZQjSdGeWg8MvDi4Qipk37iI+QPBUHJD1ciRjAPMdtZdElLg9Dh/fpx4H68BV8ljCQhzEk3SCQsaiEQN5eTGUkxdaihsvKKi+7wNjRF6S3LkekBM/TgMnKCMXtBQfqFZ3NBNQ+9Co7Yvyj3c9Hbf3Q4/9UImTqW5GrGuVmugvE7hgYXhEbO/N56VS/nX52Y5k2gA4KFpcpNOi0LWP79NQnVAev0W0GANYWCfFYch3bV7s1katv27twAvHcSteivrRRECteD7bPjR6l3h69qyI3o63E8VHFk42341Z6ibjLH+LDGCj8AyhHJYeC2Pp4/KAgSfAcUfaCwe/dvmA/6wDWDh+xJNVv6ISsVDQGaei+XuaOF66jNGaHq0W0B7iaXay+7O3D26tRHTNMBW1Te0+e0zAARwmORcnbcibnMywoQ0Xcktc3HneJ3EXLzvgoIgX4yBQYGFb/51/ZrUyyw39t3K4pR/g5ldTW/LCeUer7sYqAe0lnnb3V92ltg2tiPZ+qNQIMnZ4FKOoN07AaGG7gtSE5L23l10owxIXbO3CoHCv2lkBQ4sF6nFUiSf58NYID915TMn5wYpHMPICnJxnNJwWH834qBbQLuJ5wxP3yj8OUkxhSYPnYXahqe9P1062Eqb8N5NSbWa7UF+ZCwPmhXQJLxcBjaLJj8lMee3dVafAMBbSFA7G88b4TXH4DhTg8U2Iibi7YfKB3pU6TsbjxD6n4LC8OR9VAmrf9Xya6EJI9SJaRvHc8HWlKI5Agd0Rv/e2QgBVMMsuGpTcA/ZA3lZHKL7PI8YkjvHiwDlFiaJq2/trpFwMtG79QgwuUJrFgOspDsb31g2HJwvxiYX2ggf5w7U7JybWq8IEH9ypWr4Re5xW+YMPe/T0C9/ss+UBwQbMyLd5SFk+w498e7sEqa83pPCzeBQLqBXPg74ov8hGooIV0du+d6KYBJwMUUt0r2lRDxzeZ1OgFc72gsNDJx5/3jKl35CtjRHyyby1fsft6c/bOL/HebGAmguKpyf+SPdDPWalYkAM9GOgSECbvyiPHZ0TpX49bOzZvV41+yjQOExTd3ImBsRAHwayBdQ+NGr9ovxO73kuUn2ch0qLXVEFMSAG6hnIElArns+mD43e9i2jeqp+tbT3Q4/xUOkXaJ2JATHQnIFFAe0gnsacYAdnRRS3IJqPyN4cCo8YEANRBpIC2kk871Z8opCOU+Du3z5KEZ+l/6X9Vn0xcDYGogLaRTyxYzubeOih0tmWhPojBvIZCAqofdfzaX7Pd5NRk+J51IdGS90ruSUBHpbcnadcPRED52YgKKBXftezZrjtrjpPGB/uY39NGLURA2JgZwzMBNR+dG8JEsJyBdGwfURfE9Q93Mf9RBUViQExcCQGZgJqWn50h6BYYTkSIyuwsq8QyRt28Py+9wOuPu1p7si/41pHPgOqKQZ2z8CLgNp7n+0gPygo7dwdxxP7TcEcbI9/Yeo4dAqpGNgtAy8C2hDlg+LR0J9ciQExIAZ2x0AXAZV47m6cLwdIHRYDWzDQXkBxv28L4IohBsSAGHg3Ay8Cal/HWfPfV0A8nY9390vxxYAYEAPdGXgRUBvtZur+u9Ob+SHxtAzqx9EZEH4xkMnATED5BBlt+foNksyD4nnWbxllUqBqYkAMXI+BmYCSAvcQKE9EJZ6kTCYGxMAFGQgKKHmwIgpx5HnEHob3PLXzjNCj7GsyoF5fiYGogJIEfpyHkH5+s4ZiSoNoWuH88+dp/iwd+yoTA2JADJQykBRQ78wKKXaaNv3r50MPizwzSsWAGLgyA1kCemWC1HcxsCEDCnUwBiSgBxswwRUDYmA/DEhA9zMWQiIGxMDBGJCAHmzABFcMxBhQ/vYMSEC351wRxYAYOAkDEtCTDKS6IQbEwPYMSEC351wRxcD+GBCiKgYkoFW0qZEYEANiwBgJqGaBGBADYqCSAQloJXFqJgbEgGfguqkE9Lpjr56LATGwkgEJ6EoC1VwMiIHrMiABve7Yq+diYA8MHBqDBPTQwyfwYkAMvJMBCeg72VdsMSAGDs2ABPTQwyfwYuDaDLy79/8HAAD//zx6tKkAAAAGSURBVAMABPm+WwXqvywAAAAASUVORK5CYII="},62758:function(x,g,e){x.exports=e.p+"static/sglang.b6bdf611.png"},28724:function(x,g,e){x.exports=e.p+"static/vllm.33a8b885.png"}}]);
