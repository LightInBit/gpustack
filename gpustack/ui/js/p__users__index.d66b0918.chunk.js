"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[8882],{99499:function(me,$,e){e.d($,{Z:function(){return O}});var m=e(75271),v={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"}},{tag:"path",attrs:{d:"M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z"}}]},name:"info-circle",theme:"outlined"},E=v,l=e(93102);function D(){return D=Object.assign?Object.assign.bind():function(W){for(var I=1;I<arguments.length;I++){var u=arguments[I];for(var a in u)Object.prototype.hasOwnProperty.call(u,a)&&(W[a]=u[a])}return W},D.apply(this,arguments)}const i=(W,I)=>m.createElement(l.Z,D({},W,{ref:I,icon:E}));var O=m.forwardRef(i)},95852:function(me,$,e){e.d($,{J:function(){return X}});var m=e(96397),v=e(96995),E=e(90357);const l=(0,E.O4)("paginationStatus",{},m.mp,{getOnInit:!0}),D=O=>O?(0,v.K7)().get(l)[O]||{}:{};var i=e(60798);const X=O=>{const[W,I]=(0,i.KO)(l);return{pagination:W[O]||{},getPaginationStatus:D,setPagination:g=>{O&&I(F=>({...F,[O]:{...F[O],...g}}))},getPagination:()=>W[O]||{},clearPagination:()=>{if(!O)return;const g={...W};delete g[O],I(g)}}}},90693:function(me,$,e){e.d($,{Ej:function(){return W},PG:function(){return D.PG},Zk:function(){return O},eg:function(){return u},md:function(){return I}});var m=e(85624),v=e(95936),E=e(7056),l=e(75271),D=e(15057);const i="/request-priority-classes";async function X(a){return(0,v.request)(i,{method:"GET",params:a})}const O={DECREASE_ONLY:"DECREASE_ONLY",CEILING:"CEILING",FIXED:"FIXED"},W=[{label:"requestPriority.policy.decrease_only",value:O.DECREASE_ONLY},{label:"requestPriority.policy.ceiling",value:O.CEILING},{label:"requestPriority.policy.fixed",value:O.FIXED}],I=(a,f)=>{if(!f)return[];if(f.request_priority_policy===O.FIXED)return[];const s=f.request_priority;return s==null?[]:a.filter(g=>g.value<=s)},u=()=>{const{dataList:a,loading:f,fetchData:s}=(0,m.h)({key:"requestPriorityClasses",fetchList:X,getValue:M=>M.value}),g=(0,E.Z)(()=>s({page:1,perPage:200}));(0,l.useEffect)(()=>{g().catch(()=>{})},[g]);const F=(0,l.useMemo)(()=>[...a??[]].sort((M,A)=>A.value-M.value),[a]),p=(0,l.useMemo)(()=>new Map(F.map(M=>[M.id,M])),[F]),h=(0,l.useMemo)(()=>new Map(F.map(M=>[M.name,M])),[F]);return{classes:F,byId:p,byName:h,loading:f}}},40580:function(me,$,e){e.d($,{Z:function(){return h}});var m=e(3742),v=e(64271),E=e(58),l=e(13528),D=e(20395),i=e(5390),X=e(2977),O=e(95521),W=e(29095),I=e(7056),u=e(81764),a=e.n(u),f=e(10613),s=e(75271),g=e(95852);const F=5e3,p=M=>M!=null&&M!=="";function h(M){const{fetchAPI:A,deleteAPI:j,afterDelete:K,contentForDelete:se,API:V,polling:q=!1,watch:c,defaultData:y=[],events:ge=["UPDATE","DELETE"],defaultQueryParams:ne={},isInfiniteScroll:fe=!1,updateManually:n,pauseOnHidden:t=!0}=M,r=(0,s.useRef)(null),S=(0,s.useRef)(null),z=(0,s.useRef)(null),Z=(0,l.Z)(),{sortOrder:J,handleMultiSortChange:b}=(0,D.W)(),P=(0,s.useRef)(null),o=(0,s.useRef)(null),R=(0,s.useRef)(!1),L=(0,s.useRef)(!0),ee=(0,s.useRef)(0),te=(0,s.useRef)(null),Ce=(0,s.useRef)(0),{pagination:Ee,setPagination:Pe}=(0,g.J)(M.key||""),[Q,ce]=(0,s.useState)({firstLoad:!0}),[ae,_]=(0,s.useState)({dataList:[...y],loading:!1,loadend:!1,total:0,totalPage:0}),[B,re]=(0,s.useState)({page:1,perPage:10,search:"",sort_by:"",...Ee,...ne}),U=(0,s.useRef)(B),{setChunkRequest:Ie}=(0,i.ZP)(),{run:H}=(0,W.Z)(ce,{wait:3e3});(0,s.useEffect)(()=>{U.current=B},[B]);const d=(0,I.Z)(async(x,T=!1)=>{var k,ie;const ve=++ee.current,_e=new Map;te.current=n?_e:null;const Re=()=>L.current&&ve===ee.current;T||_(Oe=>(Oe.loading=!0,{...Oe}));const{query:be,loadmore:Ke}=x||{};try{const Oe={...a().pickBy(be||U.current,p)};(ie=(k=P.current)==null?void 0:k.cancel)==null||ie.call(k,"CANCEL_PREVIOUS_REQUEST");const $e=(0,i.$i)();P.current=$e;const Se=await A(Oe,{token:$e.token});if(!Re()||(ae.loadend||await new Promise(Ze=>{setTimeout(Ze,200)}),!Re()))return!1;if(!Se.items.length&&Oe.page>Se.pagination.totalPage&&Se.pagination.totalPage>0){const Ze={...Oe,page:Se.pagination.totalPage},Ue=await A(Ze,{token:$e.token});if(!Re())return!1;const je=(0,E.K1)(Ke?[...Y.current,...Ue.items||[]]:Ue.items||[],_e);return Y.current=je,_({dataList:je,loading:!1,loadend:!0,total:Ue.pagination.total,totalPage:Ue.pagination.totalPage}),U.current=Ze,re(Ze),!0}const Be=(0,E.K1)(Ke?[...Y.current,...Se.items||[]]:Se.items||[],_e);return Y.current=Be,_({dataList:Be,loading:!1,loadend:!0,total:Se.pagination.total,totalPage:Se.pagination.totalPage}),fe&&(be!=null&&be.page)&&(U.current={...U.current,...be},re(U.current)),!0}catch(Oe){return Re()&&Oe.message!=="CANCEL_PREVIOUS_REQUEST"&&(Y.current=[],_({dataList:[],loading:!1,loadend:!0,total:ae.total,totalPage:ae.totalPage})),!1}finally{Re()&&(te.current=null,H({firstLoad:!1}))}}),{run:G,cancel:w}=(0,W.Z)(()=>d({query:{...U.current}},!0),{wait:1e3,maxWait:3e3}),{updateChunkedList:pe,cacheDataListRef:Y}=(0,X.Z)({limit:B.perPage,events:ge,dataList:ae.dataList,setDataList(x,T){_(k=>({total:k.total,totalPage:k.totalPage,loading:!1,loadend:!0,dataList:x,deletedIds:(T==null?void 0:T.deletedIds)||[]}))}}),oe=(0,I.Z)(x=>{if(!n){x.forEach(pe);return}(0,E.bw)(te.current,x,ge);const{dataList:T,needsRefresh:k,deletedIds:ie}=(0,E.Fr)(Y.current,x,{events:ge,sortBy:U.current.sort_by});T!==Y.current&&(Y.current=T,_(ve=>({...ve,dataList:T,deletedIds:ie}))),k&&G()}),de=()=>{var x,T,k;Ce.current+=1,w(),clearTimeout(o.current),(k=(T=(x=S.current)==null?void 0:x.current)==null?void 0:T.cancel)==null||k.call(T)},ue=async x=>{if(!V||!c)return;de();const T=Ce.current;try{const k=x||U.current,ie=a().omit(k,["page","perPage","sort_by"]),ve=()=>L.current&&T===Ce.current,_e=be=>{ve()&&oe(be)},Re=n?(0,E.KJ)(_e,()=>{ve()&&(w(),d({query:{...U.current}},!0))}):{handler:_e};S.current=Ie({url:`${V}?${f.Z.stringify(a().pickBy(ie,p))}`,...Re})}catch{}},xe=(0,I.Z)(()=>{var x,T;ee.current+=1,te.current=null,(T=(x=P.current)==null?void 0:x.cancel)==null||T.call(x),c&&(de(),Y.current=[]),r.current&&(clearInterval(r.current),r.current=null)}),Me=(0,I.Z)(async()=>{await d({query:{...U.current}},!0)&&(c?ue(U.current):N(U.current))}),N=async x=>{!q||c||!A||(r.current&&clearInterval(r.current),r.current=setInterval(async()=>{d({query:x},!0)},5e3))},le=async(x,T)=>{w(),T!=null&&T.paginate||de();const k=Ce.current,ie={...U.current,...x};U.current=ie,re(ie);const ve=await d({query:ie});c&&!(T!=null&&T.paginate)&&ve&&k===Ce.current&&ue(ie)},ye=(x,T)=>{le({page:x,perPage:T||10},{paginate:!0}),Pe({perPage:T||10})},De=(x,T,k,ie)=>{if(ie.action==="sort"){const ve=b(k),_e={...U.current,page:1,sort_by:ve.join(",")};w(),U.current=_e,re(_e),d({query:_e})}},Ae=()=>{d()},Te=a().debounce(x=>{le({page:1,search:x.target.value})},350),C=(x,T)=>{var k;(k=z.current)==null||k.show({content:se,operation:"common.delete.single.confirm",name:x.name,...T,async onOk(){var ie;await(j==null?void 0:j(x.id,{...(ie=z.current)==null?void 0:ie.configuration})),Z.removeSelectedKeys([x.id]),K==null||K(x.id),n||d()}})},he=(x={})=>{var T;(T=z.current)==null||T.show({content:se,operation:"common.delete.confirm",selection:!0,...x,async onOk(){if(!j)return;const k=[],ie=await(0,v.D6)(Z.selectedRowKeys,async ve=>{var _e;await j(ve,{...(_e=z.current)==null?void 0:_e.configuration}),k.push(ve)});return K==null||K(k),Z.removeSelectedKeys(k),d(),ie}})},We=x=>{d({query:{...B,page:x},loadmore:!0})};return(0,O.Z)({enabled:t&&(!!c||!!q),onHidden:xe,onVisible:Me}),(0,s.useEffect)(()=>(ae.loadend&&N(B),()=>{r.current&&clearInterval(r.current)}),[ae.loadend,B]),(0,s.useEffect)(()=>{(async()=>{R.current||(R.current=!0,!await d({query:{...U.current,...Ee}}))||(o.current=setTimeout(()=>{L.current&&ue()},200))})()},[Ee==null?void 0:Ee.perPage]),(0,s.useEffect)(()=>()=>{var x,T;L.current=!1,clearTimeout(o.current),ee.current+=1,te.current=null,de(),(T=(x=P.current)==null?void 0:x.cancel)==null||T.call(x),Y.current=[]},[]),{dataSource:ae,rowSelection:Z,sortOrder:J,queryParams:B,modalRef:z,extraStatus:Q,TABLE_SORT_DIRECTIONS:m.gM,debounceFetchData:G,setDataSource:_,setQueryParams:re,handleDelete:C,handleDeleteBatch:he,fetchData:d,handlePageChange:ye,handleTableChange:De,handleSearch:Ae,handleQueryChange:le,loadMore:We,cancelChunkRequest:de,createTableListChunkRequest:ue,cancelRequestsOnPageInactive:xe,resumeRequestsOnPageActive:Me,handleNameChange:Te}}},41229:function(me,$,e){var m=e(34006),v=e(94232),E=e(14792),l=e(75271);const D=({title:i,tip:X})=>l.createElement(v.Z,{size:4},l.createElement("span",null,i),l.createElement(E.Z,{title:X,placement:"top"},l.createElement(m.Z,{style:{color:"var(--ant-color-text-tertiary)"}})));$.Z=D},15057:function(me,$,e){e.d($,{PG:function(){return m},v6:function(){return E}});const m=l=>l&&l.charAt(0).toUpperCase()+l.slice(1),v={urgent:"gateway.priorityClasses.builtin.urgent",elevated:"gateway.priorityClasses.builtin.elevated",baseline:"gateway.priorityClasses.builtin.baseline",deferred:"gateway.priorityClasses.builtin.deferred"},E=l=>v[l]},39232:function(me,$,e){e.d($,{Eg:function(){return E},Yx:function(){return m},az:function(){return D},vX:function(){return v},xn:function(){return l}});const m=i=>i>20?"red":i>0?"gold":"green",v={ADMIN:"admin",USER:"user"},E=[{label:"users.form.admin",value:v.ADMIN},{label:"users.form.user",value:v.USER}],l={LOCAL:"Local",OIDC:"OIDC",SAML:"SAML",CAS:"CAS"},D=[{label:"users.form.source.local",value:l.LOCAL,locale:!0},{label:l.OIDC,value:l.OIDC},{label:l.SAML,value:l.SAML},{label:l.CAS,value:l.CAS}]},67994:function(me,$,e){e.r($),e.d($,{default:function(){return Ee}});var m=e(44557),v=e(24265),E=e(3742),l=e(40580),D=e(62873),i=e(76473),X=e(67308),O=e(51559),W=e(77345),I=e(95936),u=e(7056),a=e(36685),f=e(81764),s=e.n(f),g=e(75271),F=e(18288),p=e(79909),h=e(90693),M=e(37772),A=e(92882),j=e(84801),K=e(8815),se=e(33764),V=e(68195),q=e(89426),c=e(39232),y=e(75271),ne=({title:Pe,action:Q,open:ce,onOk:ae,data:_,onCancel:B})=>{var re,U,Ie,H;const{initialState:d}=(0,I.useModel)("@@initialState")||{},[G]=V.Z.useForm(),w=(0,I.useIntl)(),{loading:pe,guard:Y,run:oe,release:de}=(0,M.Z)(),{classes:ue}=(0,h.eg)(),xe=(re=ue.find(C=>C.is_default))==null?void 0:re.id,Me=V.Z.useWatch("source",G)??c.xn.LOCAL,N=(_==null?void 0:_.source)??c.xn.LOCAL,le=Me===c.xn.LOCAL,ye=le&&(Q===v.Kd.CREATE||N!==c.xn.LOCAL),De=Q===v.Kd.EDIT&&Me!==N?Me===c.xn.LOCAL?"users.form.source.tip.switchToLocal":"users.form.source.tip.switchToExternal":null,Ae=()=>{Q===v.Kd.EDIT&&ce?G.setFieldsValue({..._,is_admin:_!=null&&_.is_admin?c.vX.ADMIN:c.vX.USER,is_active:!!(_!=null&&_.is_active),source:(_==null?void 0:_.source)||c.xn.LOCAL,request_priority_policy:(_==null?void 0:_.request_priority_policy)??h.Zk.DECREASE_ONLY}):Q===v.Kd.CREATE&&ce&&G.setFieldsValue({is_admin:c.vX.USER,is_active:!0,source:c.xn.LOCAL,request_priority_class_id:xe??null,request_priority_policy:h.Zk.DECREASE_ONLY})},Le=()=>{Y(()=>G.submit())},Te=async C=>{await oe(()=>ae(C))};return(0,g.useEffect)(()=>{ce?G.isFieldsTouched()||Ae():G.resetFields()},[ce,xe]),y.createElement(A.Z,{title:Pe,open:ce,onCancel:B,onSubmit:Le,loading:pe},y.createElement(V.Z,{name:"addUserForm",form:G,onFinish:Te,onFinishFailed:de,preserve:!1},y.createElement(V.Z.Item,{name:"username",rules:[{required:!0,message:w.formatMessage({id:"common.form.rule.input"},{name:w.formatMessage({id:"common.table.name"})})}]},y.createElement(j.Z.Input,{autoComplete:"off",label:w.formatMessage({id:"common.table.name"}),required:!0})),y.createElement(V.Z.Item,{name:"full_name",rules:[{required:!1}]},y.createElement(j.Z.Input,{trim:!1,label:w.formatMessage({id:"users.form.fullname"})})),y.createElement("div",{style:{display:"flex",gap:"16px"}},y.createElement("div",{style:{flex:1}},y.createElement(V.Z.Item,{name:"is_admin",rules:[{required:!1}]},y.createElement(K.Z,{label:w.formatMessage({id:"users.table.role"}),disabled:(_==null?void 0:_.id)===((U=d==null?void 0:d.currentUser)==null?void 0:U.id)&&Q===v.Kd.EDIT},c.Eg.map(C=>y.createElement(q.default.Option,{value:C.value,key:C.value},C.value===c.vX.ADMIN?y.createElement(i.Z,{type:"icon-manage_user",className:"size-16"}):y.createElement(i.Z,{type:"icon-user",className:"size-16"}),y.createElement("span",{className:"m-l-5"},w.formatMessage({id:C.label}))))))),((_==null?void 0:_.id)!==((Ie=d==null?void 0:d.currentUser)==null?void 0:Ie.id)||Q===v.Kd.CREATE)&&y.createElement("div",{style:{flex:1}},y.createElement(V.Z.Item,{name:"is_active",rules:[{required:!1}],valuePropName:"checked"},y.createElement(se.Z,{label:w.formatMessage({id:"users.form.active"}),description:w.formatMessage({id:"users.form.active.description"})})))),y.createElement(V.Z.Item,{name:"request_priority_class_id"},y.createElement(K.Z,{allowClear:!0,showSearch:!0,optionLabelProp:"label",optionFilterProp:"label",label:w.formatMessage({id:"users.form.requestPriority"}),description:w.formatMessage({id:"users.form.requestPriority.description"})},ue.map(C=>y.createElement(q.default.Option,{value:C.id,key:C.id,label:`${(0,h.PG)(C.name)} (${C.value})`},(0,h.PG)(C.name)," (",C.value,")")))),y.createElement(V.Z.Item,{name:"request_priority_policy"},y.createElement(K.Z,{label:w.formatMessage({id:"users.form.requestPriorityPolicy"}),description:w.formatMessage({id:"users.form.requestPriorityPolicy.description"})},h.Ej.map(C=>y.createElement(q.default.Option,{value:C.value,key:C.value},w.formatMessage({id:C.label}))))),y.createElement(V.Z.Item,{name:"source",rules:[{required:!1}],extra:De?w.formatMessage({id:De}):void 0},y.createElement(K.Z,{label:w.formatMessage({id:"users.form.source"}),disabled:!!(_!=null&&_.id)&&_.id===((H=d==null?void 0:d.currentUser)==null?void 0:H.id)&&Q===v.Kd.EDIT,options:c.az})),le&&y.createElement(V.Z.Item,{name:"password",rules:[{required:ye,pattern:v.tb,message:w.formatMessage({id:"users.form.rule.password"})}]},y.createElement(j.Z.Password,{autoComplete:"new-password",label:w.formatMessage({id:"common.form.password"}),required:ye,onPressEnter:Le}))))},fe=e(41229),n=e(19486),t=e(64472),r=e(8831),S=e(73501),z=e(61621),Z=e(98977),J=e(77551),b=e(51218),P=e.n(b),o=e(75271);const R=[{label:"common.button.edit",key:"edit",icon:t.Z.EditOutlined},{label:"users.status.activate",key:"active",icon:t.Z.LockOpen},{label:"users.status.deactivate",key:"inactive",icon:t.Z.LockPerson},{label:"common.button.delete",key:"delete",icon:t.Z.DeleteOutlined,props:{danger:!0}}];var ee=({handleSelect:Pe,sortOrder:Q})=>{var ce,ae;const _=(0,I.useIntl)(),{initialState:B}=(0,I.useModel)("@@initialState")||{},re=((ae=(ce=(0,n.DA)())==null?void 0:ce.users)==null?void 0:ae.rowActions)??[],U=(0,u.Z)(H=>{const d=R.filter(N=>{var le,ye,De;return N.key==="delete"?((le=B==null?void 0:B.currentUser)==null?void 0:le.id)!==H.id:N.key==="active"?!H.is_active&&((ye=B==null?void 0:B.currentUser)==null?void 0:ye.id)!==H.id:N.key==="inactive"?H.is_active&&((De=B==null?void 0:B.currentUser)==null?void 0:De.id)!==H.id:!0}),G=re.filter(N=>N.show?N.show(H):!0),w=N=>({label:N.labelId,key:N.key,icon:N.icon,props:N.danger?{danger:!0}:void 0}),pe=G.filter(N=>N.placement==="after-edit").map(w),Y=G.filter(N=>(N.placement??"before-danger")==="before-danger").map(w),oe=d.findIndex(N=>N.key==="edit"),ue=[...oe>=0?[...d.slice(0,oe+1),...pe,...d.slice(oe+1)]:[...pe,...d],...Y],xe=ue.filter(N=>{var le;return!((le=N.props)!=null&&le.danger)}),Me=ue.filter(N=>{var le;return(le=N.props)==null?void 0:le.danger});return[...xe,...Me]}),Ie=(0,u.Z)((H,d)=>{const G=re.find(w=>w.key===H);if(G){G.onClick(d);return}Pe(H,d)});return(0,g.useMemo)(()=>[{title:_.formatMessage({id:"common.table.name"}),dataIndex:"username",key:"username",hideable:!1,minWidth:140,sorter:(0,E.Gi)(1),render:(H,d)=>o.createElement(r.Z,{ghost:!0,title:d.username},o.createElement("span",{className:"text-primary"},d.username))},{title:_.formatMessage({id:"users.table.role"}),dataIndex:"is_admin",key:"is_admin",minWidth:110,sorter:(0,E.Gi)(6),render:(H,d)=>d.is_admin?o.createElement(r.Z,{ghost:!0,minWidth:50},o.createElement(i.Z,{type:"icon-manage_user",className:"size-16"}),o.createElement("span",{className:"m-l-5"},_.formatMessage({id:"users.form.admin"}))):o.createElement(r.Z,{ghost:!0,minWidth:50},o.createElement(i.Z,{type:"icon-user",className:"size-16"}),o.createElement("span",{className:"m-l-5"},_.formatMessage({id:"users.form.user"})))},{title:_.formatMessage({id:"users.form.fullname"}),dataIndex:"full_name",key:"full_name",minWidth:120,render:H=>o.createElement(r.Z,{ghost:!0,minWidth:20},H)},{title:_.formatMessage({id:"users.form.source"}),dataIndex:"source",key:"source",minWidth:110,sorter:(0,E.Gi)(3),render:H=>o.createElement(r.Z,{ghost:!0,minWidth:20},H)},{title:o.createElement(fe.Z,{title:_.formatMessage({id:"users.table.requestPriority"}),tip:_.formatMessage({id:"users.table.requestPriority.tips"})}),dataIndex:"request_priority_class_name",key:"request_priority_class_name",minWidth:166,render:(H,d)=>d.request_priority==null||!d.request_priority_class_name?o.createElement(o.Fragment,null,"-"):o.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:6}},o.createElement(S.Z,{color:(0,c.Yx)(d.request_priority),style:{marginInlineEnd:0}},(0,h.PG)(d.request_priority_class_name)," (",d.request_priority,")"),d.request_priority_policy&&o.createElement(z.Z,null,_.formatMessage({id:`requestPriority.policy.${d.request_priority_policy.toLowerCase()}`})))},{title:_.formatMessage({id:"users.table.status"}),dataIndex:"is_active",key:"is_active",minWidth:110,sorter:(0,E.Gi)(4),render:(H,d)=>o.createElement(Z.Z,{variant:"outlined",statusValue:{status:d.is_active?v.iE.success:v.iE.inactive,text:_.formatMessage({id:d.is_active?"users.status.active":"users.status.inactive"})}})},{title:_.formatMessage({id:"common.table.createTime"}),dataIndex:"created_at",key:"created_at",minWidth:180,sorter:(0,E.Gi)(5),render:H=>o.createElement(r.Z,{ghost:!0},P()(H).format("YYYY-MM-DD HH:mm:ss"))},{title:_.formatMessage({id:"common.table.operation"}),key:"operation",dataIndex:"operation",hideable:!1,resizable:!1,width:150,render:(H,d)=>o.createElement(J.Z,{items:U(d),onSelect:G=>Ie(G,d)})}],[Q,_,U,Ie])},te=e(75271),Ee=()=>{var Pe;const{dataSource:Q,rowSelection:ce,queryParams:ae,sortOrder:_,modalRef:B,handleDelete:re,handleDeleteBatch:U,fetchData:Ie,handlePageChange:H,handleTableChange:d,handleSearch:G,handleNameChange:w}=(0,l.Z)({key:E.ue.Users,fetchAPI:p.YX,deleteAPI:p.h8,contentForDelete:"users.table.user"}),{initialState:pe}=(0,I.useModel)("@@initialState")||{},Y=(0,I.useIntl)(),[oe,de]=(0,g.useState)({action:v.Kd.CREATE,title:"",open:!1,currentData:null}),ue=()=>{de({action:v.Kd.CREATE,title:Y.formatMessage({id:"users.form.create"}),open:!0,currentData:null})},xe=async C=>{var he;const We={...oe.currentData,...C,is_admin:C.is_admin==="admin",request_priority_class_id:C.request_priority_class_id??null,request_priority:void 0,request_priority_class_name:void 0};try{oe.action===v.Kd.EDIT?await(0,p.Nq)({data:{...We,id:(he=oe.currentData)==null?void 0:he.id}}):await(0,p.r4)({data:We}),Ie(),de({...oe,open:!1}),a.ZP.success(Y.formatMessage({id:"common.message.success"}))}catch{}},Me=()=>{de({...oe,open:!1,currentData:null})},N=C=>{de({title:Y.formatMessage({id:"users.form.edit"}),action:v.Kd.EDIT,open:!0,currentData:C})},le=async(C,he)=>{try{await(0,p.OL)({id:he.id,data:{is_active:C}}),G(),a.ZP.success(Y.formatMessage({id:"common.message.success"}))}catch{}},ye=(0,u.Z)((C,he)=>{C==="edit"?N(he):C==="delete"?re({...he,name:he.username}):(C==="active"||C==="inactive")&&le(C==="active",he)}),De=C=>{d({},{},C,{action:"sort"})},Ae=()=>te.createElement(D.Z,{minHeight:"calc(100vh - 300px)",loading:Q.loading,loadend:Q.loadend,dataSource:Q.dataList,image:te.createElement(i.Z,{type:"icon-users"}),filters:s().omit(ae,["sort_by"]),noFoundText:Y.formatMessage({id:"noresult.users.nofound"}),title:Y.formatMessage({id:"noresult.users.title"}),subTitle:Y.formatMessage({id:"noresult.users.subTitle"}),onClick:ue,buttonText:Y.formatMessage({id:"noresult.button.add"})}),Le=ee({handleSelect:ye,sortOrder:_}),Te=(0,g.useMemo)(()=>Q.dataList.map(C=>{var he;return{...C,disabled:((he=pe==null?void 0:pe.currentUser)==null?void 0:he.id)===C.id}}),[Q.dataList,(Pe=pe==null?void 0:pe.currentUser)==null?void 0:Pe.id]);return te.createElement(te.Fragment,null,te.createElement(F.ZP,null,te.createElement(X.f8,{buttonText:Y.formatMessage({id:"users.button.create"}),handleSearch:G,handleDeleteByBatch:U,handleClickPrimary:ue,handleInputChange:w,rowSelection:ce,widths:{input:300}}),te.createElement(O.Z,{tableName:E.ue.Users,columns:Le,dataSource:Te,rowSelection:ce,loading:Q.loading,loadend:Q.loadend,sortDirections:E.gM,showSorterTooltip:!1,rowKey:"id",scroll:{x:!0},onTableSort:De,empty:Ae(),emptyMinHeight:"calc(100vh - 300px)",pagination:{size:"middle",showSizeChanger:!0,pageSize:ae.perPage,current:ae.page,total:Q.total,hideOnSinglePage:ae.perPage===10,onChange:H}})),te.createElement(ne,{open:oe.open,action:oe.action,title:oe.title,data:oe.currentData,onCancel:Me,onOk:xe}),te.createElement(W.Z,{ref:B}),te.createElement(m.Z,{name:"UsersPageGlobal"}))}},58:function(me,$,e){e.d($,{Fr:function(){return W},K1:function(){return i},KJ:function(){return I},bw:function(){return D}});var m=e(24265),v=e(81764),E=e.n(v);const l=u=>(u.collection||[]).filter(a=>(a==null?void 0:a.id)!=null);function D(u,a,f){if(u){for(const s of a)if(s.type===m._W.DELETE&&f.includes("DELETE"))for(const g of s.ids||[])u.set(g,null);else if(s.type===m._W.CREATE&&f.includes("CREATE")||s.type===m._W.UPDATE&&f.includes("UPDATE"))for(const g of l(s))u.set(g.id,g)}}function i(u,a){return u.flatMap(f=>{const s=a.has(f.id)?a.get(f.id):f;return s==null?[]:[s]})}const X=(u,a)=>{var f,s;return a==="gpus"?(s=(f=u.status)==null?void 0:f.gpu_devices)==null?void 0:s.length:E().get(u,a)},O=(u,a)=>{const f=a==="gpus"?"status":a.split(".")[0];if(!Object.hasOwn(u,f))return!1;const s=u[f];return f===a||!Array.isArray(s)||s.length!==2?!0:!E().isEqual(X({[f]:s[0]},a),X({[f]:s[1]},a))};function W(u,a,f){let s=!1;const g=[],F=(f.sortBy||"-created_at").split(",").map(p=>p.replace(/^[-+]/,""));for(const p of a)if(p.type===m._W.DELETE&&f.events.includes("DELETE")){const h=new Set(p.ids||[]);u=u.filter(M=>!h.has(M.id)),g.push(...h),s||(s=h.size>0)}else if(p.type===m._W.CREATE&&f.events.includes("CREATE")||p.type===m._W.UPDATE&&f.events.includes("UPDATE")){const h=new Map(u.map(A=>[A.id,A])),M=new Map;for(const A of l(p)){const j=h.get(A.id);M.set(A.id,A),j?s||(s=F.some(K=>!E().isEqual(X(j,K),X(A,K)))):s||(s=p.type===m._W.CREATE||!p.changed_fields||Object.keys(p.changed_fields).length===0||F.some(K=>O(p.changed_fields,K)))}u.some(A=>M.has(A.id))&&(u=u.map(A=>M.get(A.id)||A))}return{dataList:u,needsRefresh:s,deletedIds:g}}function I(u,a){let f=0,s="",g=!1;return{contentType:"text",beforeReconnect(){f=0,s="",g=!0},handler(F){var p;g&&(g=!1,a());const h=(s+F.slice(f)).split(`
`);f=F.length,s=h.pop()||"";const M=[];for(const A of h)if(A.trim())try{const j=JSON.parse(A);if(!j||typeof j!="object")continue;M.push({...j,collection:j.data?[j.data]:[],ids:j.type===m._W.DELETE&&((p=j.data)==null?void 0:p.id)!=null?[j.data.id]:[]})}catch{}M.length&&u(M)}}}},2609:function(me,$,e){e.d($,{Z:function(){return fe}});var m=e(75271),v=e(76756),E=e(4814),l=e(57650),D=e(6483);function i(){return i=Object.assign?Object.assign.bind():function(n){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var S in r)Object.prototype.hasOwnProperty.call(r,S)&&(n[S]=r[S])}return n},i.apply(this,arguments)}const X=m.forwardRef(({prefixCls:n="rc-switch",className:t,checked:r,defaultChecked:S,disabled:z,loadingIcon:Z,checkedChildren:J,unCheckedChildren:b,onClick:P,onChange:o,onKeyDown:R,styles:L,classNames:ee,...te},Ce)=>{const[Ee,Pe]=(0,l.Z)(S??!1,r);function Q(B,re){let U=Ee;return z||(U=B,Pe(U),o==null||o(U,re)),U}function ce(B){B.which===D.default.LEFT?Q(!1,B):B.which===D.default.RIGHT&&Q(!0,B),R==null||R(B)}function ae(B){const re=Q(!Ee,B);P==null||P(re,B)}const _=(0,E.W)(n,t,{[`${n}-checked`]:Ee,[`${n}-disabled`]:z});return m.createElement("button",i({},te,{type:"button",role:"switch","aria-checked":Ee,disabled:z,className:_,ref:Ce,onKeyDown:ce,onClick:ae}),Z,m.createElement("span",{className:`${n}-inner`},m.createElement("span",{className:(0,E.W)(`${n}-inner-checked`,ee==null?void 0:ee.content),style:L==null?void 0:L.content},J),m.createElement("span",{className:(0,E.W)(`${n}-inner-unchecked`,ee==null?void 0:ee.content),style:L==null?void 0:L.content},b)))});X.displayName="Switch";var O=X,W=e(87117),I=e(28674),u=e(99425),a=e(46882),f=e(51241),s=e(8437),g=e(22449),F=e(79027),p=e(27618),h=e(29059),M=e(30697),A=e(67902);const j=n=>{const{componentCls:t,trackHeightSM:r,trackPadding:S,trackMinWidthSM:z,innerMinMarginSM:Z,innerMaxMarginSM:J,handleSizeSM:b,calc:P}=n,o=`${t}-inner`,R=(0,g.bf)(P(b).add(P(S).mul(2)).equal()),L=(0,g.bf)(P(J).mul(2).equal());return{[t]:{[`&${t}-small`]:{minWidth:z,height:r,lineHeight:(0,g.bf)(r),[`${t}-inner`]:{paddingInlineStart:J,paddingInlineEnd:Z,[`${o}-checked, ${o}-unchecked`]:{minHeight:r},[`${o}-checked`]:{marginInlineStart:`calc(-100% + ${R} - ${L})`,marginInlineEnd:`calc(100% - ${R} + ${L})`},[`${o}-unchecked`]:{marginTop:P(r).mul(-1).equal(),marginInlineStart:0,marginInlineEnd:0}},[`${t}-handle`]:{width:b,height:b},[`${t}-loading-icon`]:{top:P(P(b).sub(n.switchLoadingIconSize)).div(2).equal(),fontSize:n.switchLoadingIconSize},[`&${t}-checked`]:{[`${t}-inner`]:{paddingInlineStart:Z,paddingInlineEnd:J,[`${o}-checked`]:{marginInlineStart:0,marginInlineEnd:0},[`${o}-unchecked`]:{marginInlineStart:`calc(100% - ${R} + ${L})`,marginInlineEnd:`calc(-100% + ${R} - ${L})`}},[`${t}-handle`]:{insetInlineStart:`calc(100% - ${(0,g.bf)(P(b).add(S).equal())})`}},[`&:not(${t}-disabled):active`]:{[`&:not(${t}-checked) ${o}`]:{[`${o}-unchecked`]:{marginInlineStart:P(n.marginXXS).div(2).equal(),marginInlineEnd:P(n.marginXXS).mul(-1).div(2).equal()}},[`&${t}-checked ${o}`]:{[`${o}-checked`]:{marginInlineStart:P(n.marginXXS).mul(-1).div(2).equal(),marginInlineEnd:P(n.marginXXS).div(2).equal()}}}}}}},K=n=>{const{componentCls:t,handleSize:r,calc:S}=n;return{[t]:{[`${t}-loading-icon${n.iconCls}`]:{position:"relative",top:S(S(r).sub(n.fontSize)).div(2).equal(),color:n.switchLoadingIconColor,verticalAlign:"top"},[`&${t}-checked ${t}-loading-icon`]:{color:n.switchColor}}}},se=n=>{const{componentCls:t,trackPadding:r,handleBg:S,handleShadow:z,handleSize:Z,calc:J}=n,b=`${t}-handle`;return{[t]:{[b]:{position:"absolute",top:r,insetInlineStart:r,width:Z,height:Z,transition:`all ${n.switchDuration} ease-in-out`,...(0,h.o)(),"&::before":{position:"absolute",top:0,insetInlineEnd:0,bottom:0,insetInlineStart:0,backgroundColor:S,borderRadius:J(Z).div(2).equal(),boxShadow:z,transition:`all ${n.switchDuration} ease-in-out`,content:'""',...(0,h.o)()}},[`&${t}-checked ${b}`]:{insetInlineStart:`calc(100% - ${(0,g.bf)(J(Z).add(r).equal())})`},[`&:not(${t}-disabled):active`]:{[`${b}::before`]:{insetInlineEnd:n.switchHandleActiveInset,insetInlineStart:0},[`&${t}-checked ${b}::before`]:{insetInlineEnd:0,insetInlineStart:n.switchHandleActiveInset}}}}},V=n=>{const{componentCls:t,trackHeight:r,trackPadding:S,innerMinMargin:z,innerMaxMargin:Z,handleSize:J,switchDuration:b,calc:P}=n,o=`${t}-inner`,R=(0,g.bf)(P(J).add(P(S).mul(2)).equal()),L=(0,g.bf)(P(Z).mul(2).equal());return{[t]:{[o]:{display:"block",overflow:"hidden",borderRadius:100,height:"100%",paddingInlineStart:Z,paddingInlineEnd:z,transition:["padding-inline-start","padding-inline-end"].map(ee=>`${ee} ${b} ease-in-out`).join(", "),...(0,h.o)(),[`${o}-checked, ${o}-unchecked`]:{display:"block",color:n.colorTextLightSolid,fontSize:n.fontSizeSM,pointerEvents:"none",minHeight:r,transition:["margin-inline-start","margin-inline-end"].map(ee=>`${ee} ${b} ease-in-out`).join(", "),...(0,h.o)()},[`${o}-checked`]:{marginInlineStart:`calc(-100% + ${R} - ${L})`,marginInlineEnd:`calc(100% - ${R} + ${L})`},[`${o}-unchecked`]:{marginTop:P(r).mul(-1).equal(),marginInlineStart:0,marginInlineEnd:0}},[`&${t}-checked ${o}`]:{paddingInlineStart:z,paddingInlineEnd:Z,[`${o}-checked`]:{marginInlineStart:0,marginInlineEnd:0},[`${o}-unchecked`]:{marginInlineStart:`calc(100% - ${R} + ${L})`,marginInlineEnd:`calc(-100% + ${R} - ${L})`}},[`&:not(${t}-disabled):active`]:{[`&:not(${t}-checked) ${o}`]:{[`${o}-unchecked`]:{marginInlineStart:P(S).mul(2).equal(),marginInlineEnd:P(S).mul(-1).mul(2).equal()}},[`&${t}-checked ${o}`]:{[`${o}-checked`]:{marginInlineStart:P(S).mul(-1).mul(2).equal(),marginInlineEnd:P(S).mul(2).equal()}}}}}},q=n=>{const{componentCls:t,trackHeight:r,trackMinWidth:S}=n;return{[t]:{...(0,p.Wf)(n),position:"relative",display:"inline-block",boxSizing:"border-box",minWidth:S,height:r,lineHeight:(0,g.bf)(r),verticalAlign:"middle",background:n.colorTextQuaternary,border:"0",borderRadius:100,cursor:"pointer",transition:`all ${n.motionDurationMid}`,userSelect:"none",...(0,h.o)(),[`&:hover:not(${t}-disabled)`]:{background:n.colorTextTertiary},...(0,p.Qy)(n),[`&${t}-checked`]:{background:n.switchColor,[`&:hover:not(${t}-disabled)`]:{background:n.colorPrimaryHover}},[`&${t}-loading, &${t}-disabled`]:{cursor:"not-allowed",opacity:n.switchDisabledOpacity,"*":{boxShadow:"none",cursor:"not-allowed"}},[`&${t}-rtl`]:{direction:"rtl"}}}},c=n=>{const{fontSize:t,lineHeight:r,controlHeight:S,colorWhite:z}=n,Z=t*r,J=S/2,b=2,P=Z-b*2,o=J-b*2;return{trackHeight:Z,trackHeightSM:J,trackMinWidth:P*2+b*4,trackMinWidthSM:o*2+b*2,trackPadding:b,handleBg:z,handleSize:P,handleSizeSM:o,handleShadow:`0 2px 4px 0 ${new F.t("#00230b").setA(.2).toRgbString()}`,innerMinMargin:P/2,innerMaxMargin:P+b+b*2,innerMinMarginSM:o/2,innerMaxMarginSM:o+b+b*2}};var y=(0,M.I$)("Switch",n=>{const t=(0,A.IX)(n,{switchDuration:n.motionDurationMid,switchColor:n.colorPrimary,switchDisabledOpacity:n.opacityLoading,switchLoadingIconSize:n.calc(n.fontSizeIcon).mul(.75).equal(),switchLoadingIconColor:`rgba(0, 0, 0, ${n.opacityLoading})`,switchHandleActiveInset:"-30%"});return[q(t),V(t),se(t),K(t),j(t)]},c);const ne=m.forwardRef((n,t)=>{const{prefixCls:r,size:S,disabled:z,loading:Z,className:J,rootClassName:b,style:P,checked:o,value:R,defaultChecked:L,defaultValue:ee,onChange:te,styles:Ce,classNames:Ee,...Pe}=n,[Q,ce]=(0,W.zk)(L??ee??!1,o??R),{getPrefixCls:ae,direction:_,className:B,style:re,classNames:U,styles:Ie}=(0,a.dj)("switch"),H=m.useContext(f.Z),d=(z??H)||Z,G=ae("switch",r),[w,pe]=y(G),Y=(0,s.Z)(S),oe={...n,size:Y,disabled:d},[de,ue]=(0,I.MW)([U,Ee],[Ie,Ce],{props:oe}),xe=m.createElement("div",{className:(0,E.W)(`${G}-handle`,de.indicator),style:ue.indicator},Z&&m.createElement(v.Z,{className:`${G}-loading-icon`})),Me=(0,E.W)(B,{[`${G}-small`]:Y==="small",[`${G}-loading`]:Z,[`${G}-rtl`]:_==="rtl"},J,b,de.root,w,pe),N={...ue.root,...re,...P},le=(...ye)=>{ce(ye[0]),te==null||te(...ye)};return m.createElement(u.Z,{component:"Switch",disabled:d},m.createElement(O,{...Pe,classNames:de,styles:ue,checked:Q,onChange:le,prefixCls:G,className:Me,style:N,disabled:d,ref:t,loadingIcon:xe}))});ne.__ANT_SWITCH=!0;var fe=ne},2924:function(me,$,e){e.d($,{Z:function(){return I}});var m=e(31985),v=e(8831),E=e(75271),l=e(52676),D=e(36685),i=e(14792),X=e(59362),O=e(18216),W=e(26669),I=({children:u,btnText:a,tips:f,text:s,type:g="text",shape:F="default",fontSize:p="14px",style:h,btnStyle:M,placement:A,size:j="small"})=>{let K=(0,m.Z)(),[se,V]=(0,E.useState)(!1),q=(0,E.useRef)(),c=()=>{window.clearTimeout(q.current),q.current=window.setTimeout(()=>{V(!1)},3e3)},y=async n=>{var t;if(!((t=navigator.clipboard)!=null&&t.writeText)||typeof window.isSecureContext=="boolean"&&!window.isSecureContext)return!1;try{return document.hasFocus()||window.focus(),await navigator.clipboard.writeText(n),!0}catch{return!1}},ge=n=>{var J;let t=document.createElement("textarea");t.value=n,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:none;outline:none;box-shadow:none;background:transparent;opacity:0;pointer-events:none;",t.style.fontSize="12pt";let r=document.getSelection(),S=r&&r.rangeCount>0?r.getRangeAt(0):null,z=document.activeElement;document.body.appendChild(t);let Z=!1;try{let b=document.createRange();b.selectNodeContents(t),r==null||r.removeAllRanges(),r==null||r.addRange(b),t.setSelectionRange(0,n.length),t.focus(),Z=document.execCommand("copy")}catch{Z=!1}finally{document.body.removeChild(t);try{r&&(r.removeAllRanges(),S&&r.addRange(S)),(J=z==null?void 0:z.focus)==null||J.call(z)}catch{}}return Z},ne=async()=>{if(await y(s)){V(!0);return}if(ge(s)){V(!0);return}D.ZP.error(K.formatMessage({id:"common.copy.fail"}))},fe=(0,E.useMemo)(()=>se?K.formatMessage({id:"common.button.copied"}):f??K.formatMessage({id:"common.button.copy"}),[se,f,K]);return(0,E.useEffect)(()=>(c(),()=>{window.clearTimeout(q.current)}),[se]),(0,l.jsxs)("div",{className:"flex-center gap-4",style:{minWidth:16},children:[u&&(0,l.jsx)(v.Z,{minWidth:20,ghost:!0,children:u}),(0,l.jsx)(i.Z,{title:fe,placement:A,children:(0,l.jsx)("span",{children:(0,l.jsx)(X.ZP,{className:"copy-button",type:g,shape:F,size:j,onClick:ne,style:{...M},"aria-label":a||fe,icon:se?(0,l.jsx)(O.Z,{style:{color:"var(--ant-color-success)",fontSize:p}}):(0,l.jsx)(W.Z,{style:{fontSize:p,...h}}),children:a})})})]})}},92882:function(me,$,e){e.d($,{Z:function(){return O}});var m=e(51830),v=e(43493),E=e(85775),l=e(75271),D=e(52676),i=e(74330),X={padding:"16px 24px 8px",display:"flex",justifyContent:"flex-end"},O=({title:W,open:I,onCancel:u,onSubmit:a,children:f,width:s=600,subTitle:g,footer:F,loading:p,dismissible:h=!1})=>(0,D.jsx)(E.Z,{title:(0,D.jsxs)(D.Fragment,{children:[W,g&&(0,D.jsx)(i.Z,{variant:"outlined",style:{fontSize:12,fontWeight:400,marginLeft:8,borderRadius:4,borderColor:"var(--ant-color-border-secondary)",color:"var(--ant-color-text-secondary)"},children:g})]}),open:I,onClose:u,destroyOnHidden:!0,mask:{closable:h},keyboard:h,styles:{wrapper:{width:s}},footer:!1,children:(0,D.jsx)(m.Z,{styles:{container:{paddingBlock:0}},footer:F??(0,D.jsx)(v.Z,{onOk:a,onCancel:u,loading:p,style:X}),children:f})})},8815:function(me,$,e){e.d($,{Z:function(){return u}});var m=e(31985),v=e(87756),E=e(92029),l=e(52869),D=e(69300),i=e(43526),X=e(81764),O=e(75271),W=e(52676),I=e(68195),u=a=>{var b,P,o;let{label:f,placeholder:s,children:g,required:F,description:p,options:h,allowNull:M,isInFormItems:A=!0,notFoundContent:j=null,loading:K,footer:se,alwaysFocus:V=!1,styles:q,...c}=a,y=(0,m.Z)(),[ge,ne]=(0,O.useState)(!1),fe=(0,O.useRef)(null),n="",t=(o=(P=(b=I.Z)==null?void 0:b.Item)==null?void 0:P.useStatus)==null?void 0:o.call(P);n=a.status||(A?t==null?void 0:t.status:"")||"";let r=(0,O.useMemo)(()=>h!=null&&h.length?(0,X.cloneDeep)(h).map(R=>(R.locale&&(R.label=y.formatMessage({id:R.label})),R)):[],[h,y]);(0,O.useEffect)(()=>{((0,v.JL)(a.value)||M&&(a.value===null||a.value===void 0))&&ne(!0)},[a.value,M]);let S=()=>{var R,L;!a.disabled&&!ge&&((L=(R=fe.current)==null?void 0:R.focus)==null||L.call(R),ne(!0))},z=(R,L)=>{var ee;(0,v.JL)(R)||M&&R===null?ne(!0):ne(!1),(ee=a.onChange)==null||ee.call(a,R||null,L)},Z=R=>{var L;ne(!0),(L=a.onFocus)==null||L.call(a,R)},J=R=>{var L;M&&a.value===null?ne(!0):a.value||ne(!1),(L=a.onBlur)==null||L.call(a,R)};return(0,W.jsx)(D.Z,{children:(0,W.jsx)(l.Z,{className:"seal-select-wrapper",status:n,label:f,isFocus:V||ge,required:F,description:p,disabled:a.disabled,onClick:S,children:(0,W.jsx)(i.Z,{...c,styles:q,placeholder:s,footer:se,ref:fe,options:g?void 0:r,onFocus:Z,onBlur:J,onChange:z,notFoundContent:(0,W.jsx)(E.Z,{loading:K,notFoundContent:j}),children:g})})})}},33764:function(me,$,e){e.d($,{Z:function(){return W}});var m=e(16689),v=e(52869),E=e(75271),l=e(52676),D=e(68195),i=e(2609),X=e(56965),O=X.ZP.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-inline: 14px;
  .ant-switch {
    margin-top: 0 !important;
  }
`,W=I=>{var V,q,c;let{label:u,value:a,required:f,description:s,isInFormItems:g=!0,defaultValue:F,checkStatus:p,labelWidth:h,size:M="small",...A}=I,j="",K=(c=(q=(V=D.Z)==null?void 0:V.Item)==null?void 0:q.useStatus)==null?void 0:c.call(q);j=(g?K==null?void 0:K.status:"")||"";let se=(y,ge)=>{var ne;(ne=I.onChange)==null||ne.call(I,y,ge)};return(0,l.jsx)(v.Z,{required:f,status:p||j,className:"no-focus",disabled:I.disabled,children:(0,l.jsxs)(O,{children:[(0,l.jsx)(m.Z,{label:u,description:s}),(0,l.jsx)(i.Z,{...A,size:M,defaultValue:F,style:{marginBottom:0,marginTop:16,marginInline:0},value:a,onChange:se})]})})}},69300:function(me,$,e){e.d($,{Z:function(){return v}});var m=e(56965),v=m.ZP.div`
  flex: 1;
  .seal-select-wrapper {
    border: none;
    box-shadow: none;

    &.dropdown-visible {
      .__wrapper__ {
        .ant-cascader.ant-select.ant-select-outlined {
          border-color: var(--ant-input-active-border-color) !important;
          outline: 0;
          background-color: var(--ant-input-active-bg);
          border-bottom-color: transparent !important;
          border-radius: ${4}px ${4}px 0 0;
          transition: all 0.2s ease;
          box-shadow: none;

          &::before {
            content: '';
            position: absolute;
            height: 1px;
            margin-inline: 1px;
            bottom: 0;
            left: 0px;
            right: 0;
            background-color: var(--ant-color-split);
          }
        }

        .ant-select-dropdown {
          box-shadow: none;
          border-width: var(--ant-line-width);
          border-style: var(--ant-line-type);
          border-color: var(--ant-input-active-border-color);
          border-top: none;
        }

        &:hover {
          .ant-select-dropdown {
            border-color: var(--ant-input-active-border-color);
          }
        }

        &:focus-within {
          border-color: var(--ant-input-active-border-color) !important;
          outline: 0;
          background-color: var(--ant-input-active-bg);
        }
      }
    }

    &:focus-within {
      border: none;
      box-shadow: none;
    }
    .__wrapper__ {
      padding-block: 0;

      .label {
        left: ${15}px !important;
        top: 11px;

        &.isfoucs-has-value {
          top: 11px;
          transition: all 0.2s var(--seal-transition-func);
        }

        &.blur-no-value {
          top: 21px;
          transition: all 0.2s var(--seal-transition-func);
        }

        &.has-prefix {
          top: 11px !important;
        }
      }
      &.no-label {
        padding-block: 0;

        .ant-select-arrow {
          top: 50%;
        }

        .ant-select .ant-select-input {
          top: -1px !important;
        }
        .ant-select-placeholder {
          position: absolute;
          top: 1px;
          left: 0;
          right: 0;
        }
        .ant-select .ant-select-content {
          padding-block: 0px 0;
        }
        .ant-select-auto-complete {
          .ant-select-placeholder {
            top: 1px;
          }
        }
        .ant-select.ant-cascader {
          .ant-select-placeholder {
            top: 0px !important;
          }
          .ant-select-input {
            top: -6px !important;
          }
        }
      }
    }
    .ant-select-selection-overflow-item > span {
      display: flex;
      align-items: center;
    }
    .ant-select {
      display: flex;
      align-items: center;
      height: 54px;
      padding-inline: 14px !important;

      .ant-select-selection-wrap {
        height: 100%;
      }
      .ant-select-content-item-suffix {
        margin-inline-start: 0px;
      }

      &.ant-select-auto-complete {
        .ant-select-selection-search {
          padding-inline-start: ${14}px;
        }
        .ant-select-content-value {
          display: none;
        }
      }
      &.ant-select-multiple.ant-cascader .ant-select-selection-search {
        top: 0 !important;
      }

      .ant-select-content {
        padding-block: 20px 0;
        box-shadow: none !important;
      }
      &.ant-cascader {
        .ant-select-content-item-prefix + .ant-select-content-item-suffix {
          margin-inline-start: 0 !important;
        }
      }
      &.seal-cascader-small {
        height: var(--ant-control-height-lg, 40px);
      }

      .ant-select-input {
        top: 14px !important;
      }
      .ant-select-placeholder {
        > span {
          padding-inline: 0 !important;
        }
      }
    }

    .ant-select-multiple.ant-select-lg {
      .ant-select-selection-search {
        margin-inline-start: 0 !important;
        left: 0 !important;
      }
    }

    .ant-select-selection-item {
      height: ${32}px !important;
      padding-block: 5px !important;
      line-height: 22px !important;
      padding-inline-end: 0 !important;
    }

    .ant-select-arrow {
      top: 32px;
    }

    .ant-select-selection-search-input {
      height: ${32}px !important;
    }

    &.validate-status-error {
      .ant-select-dropdown {
        border-color: var(--ant-color-error) !important;
      }
      .__wrapper__ {
        .ant-cascader.ant-select.ant-select-outlined {
          border-color: var(--ant-color-error) !important;
        }
      }
    }
    &.seal-cascader-wrapper-small {
      height: var(--ant-control-height-lg, 40px);
      .cascader-popup-wrapper {
        top: calc(var(--ant-control-height-lg, 40px) - 1px) !important;
      }
      .ant-select-input {
        height: calc(var(--ant-control-height-lg, 40px) - 4px) !important;
      }
      .ant-select {
        padding-inline: 12px !important;
      }
      .__wrapper__.no-label .ant-select.ant-cascader .ant-select-placeholder {
        top: 50% !important;
      }
    }
  }
`},98977:function(me,$,e){e.d($,{Z:function(){return g}});var m=e(95283),v=e(46570),E=e(2924),l=e(81764),D=e(75271),i=e(52676),X=e(46980),O=e(14792),W=e(59362),I=e(99499),u=e(82187),a=e(56965),f=a.ZP.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,s=/<a (.*?)>(.*?)<\/a>/g,g=({style:F,statusValue:p,download:h,extra:M,actions:A=[],maxTooltipWidth:j=250,suffix:K,variant:se="outlined"})=>{let{text:V,status:q}=p,c=(0,D.useMemo)(()=>m.zK[q],[q]),y=(0,D.useMemo)(()=>se==="outlined"?(c==null?void 0:c.outline)??(c==null?void 0:c.text):c==null?void 0:c.text,[se,c]),ge=(0,D.useMemo)(()=>se==="outlined"?{backgroundColor:"transparent",border:`1px solid ${(c==null?void 0:c.border)||(c==null?void 0:c.outlineBorder)||y}`}:{backgroundColor:c==null?void 0:c.bg,border:c!=null&&c.border?`1px solid ${c.border}`:"none"},[se,c,y]),ne=(0,D.useMemo)(()=>p.message?s.test(p.message||""):!1,[p.message]),fe=(0,D.useMemo)(()=>{var r,S;return p.message?(r=p.message)!=null&&r.match(s)?(S=p.message)==null?void 0:S.replace(s,'<a $1 target="_blank">$2</a>'):p.message:""},[p.message]),n=()=>{let r=(h==null?void 0:h.percent)||0;return h&&r>0&&r<=100?(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("span",{className:"progress",children:[l.round(h==null?void 0:h.percent,0)||0,"%"]}),(0,i.jsx)("span",{className:"download",style:{width:`${l.round(r,0)}%`}})]}):(0,i.jsx)(f,{children:V})},t=(0,i.jsxs)("div",{className:"status-content-wrapper",children:[(0,i.jsxs)("div",{className:"copy-button-wrapper",children:[(0,i.jsx)(E.Z,{style:{color:"rgba(255,255,255,.8)"},text:fe||"",size:"small"}),A==null?void 0:A.map(r=>(0,i.jsxs)("div",{children:[(0,i.jsx)(X.Z,{style:{marginBlock:5,borderColor:"rgba(255,255,255,.5)"}}),(0,i.jsx)(O.Z,{title:r.label,placement:"right",children:(0,i.jsx)(W.ZP,{size:"small",type:"text",style:{color:"rgba(255,255,255,.8)",padding:1},onClick:r.onClick,children:(0,i.jsx)("span",{className:"font-size-14",children:r.icon})})},r.key)]},r.key))]}),(0,i.jsxs)("div",{style:{width:"max-content",maxWidth:j,whiteSpace:"pre-wrap",wordBreak:"break-word"},children:[ne?(0,i.jsx)("span",{dangerouslySetInnerHTML:{__html:fe}}):fe,M&&(0,i.jsx)("span",{className:"m-l-5",children:M})]})]});return(0,i.jsx)("span",{className:u("status-tag",{download:h==null?void 0:h.percent}),style:{color:y,...ge,...F},children:p.message?(0,i.jsx)(v.$,{title:t,scrollbars:{autoHide:"never"},toolTipProps:{destroyOnHidden:!0},children:(0,i.jsxs)("span",{className:"txt err",children:[(0,i.jsx)(I.Z,{}),n(),K&&(0,i.jsx)("span",{children:K})]})}):(0,i.jsxs)("span",{className:"txt",children:[n(),K&&(0,i.jsx)("span",{children:K})]})})}}}]);
