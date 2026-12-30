"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[2605],{61583:function(k,C,e){e.d(C,{Z:function(){return r}});var d=e(75271),i={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M456 231a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0z"}}]},name:"more",theme:"outlined"},o=i,n=e(93102);function c(){return c=Object.assign?Object.assign.bind():function(a){for(var f=1;f<arguments.length;f++){var g=arguments[f];for(var t in g)Object.prototype.hasOwnProperty.call(g,t)&&(a[t]=g[t])}return a},c.apply(this,arguments)}const l=(a,f)=>d.createElement(n.Z,c({},a,{ref:f,icon:o}));var r=d.forwardRef(l)},30584:function(k,C,e){var d=e(19486),i=e(8831),o=e(95936),n=e(75271),c=e(44601),l=e(75271);const p=({record:a})=>{const f=(0,c.Z)(!0,a.creator_id),g=a.creator_id??a.owner_principal_id,t=g!=null?f.get(g):void 0;return t?l.createElement(i.Z,{ghost:!0,maxWidth:240},t):l.createElement("span",null,"-")},r=a=>{var f,g;const t=(0,o.useIntl)(),j=(0,o.useAccess)(),h=!!((g=(f=(0,d.DA)())==null?void 0:f.listExtraColumns)!=null&&g[a]),P=!!j.canSeeAdmin&&!h;return(0,n.useMemo)(()=>P?[{title:t.formatMessage({id:"gpuservice.creator"}),key:"creator",dataIndex:"creator",minWidth:120,ellipsis:{showTitle:!1},render:(D,I)=>l.createElement(p,{record:I})}]:[],[P,t])};C.Z=r},48228:function(k,C,e){e.d(C,{$V:function(){return c},D9:function(){return i},EP:function(){return o},YT:function(){return n},wX:function(){return l}});var d=e(95936);const i="/gpu-instance-ssh-public-keys";async function o(p,r){return(0,d.request)(i,{method:"GET",params:p,cancelToken:r==null?void 0:r.token})}async function n(p){return(0,d.request)(i,{method:"POST",data:p.data})}async function c(p){return(0,d.request)(`${i}/${p.id}`,{method:"PUT",data:p.data})}async function l(p){return(0,d.request)(`${i}/${p}`,{method:"DELETE"})}},74061:function(k,C,e){e.d(C,{Z:function(){return h}});var d=e(24265),i=e(68195),o=e(75271),n=e(44557),c=e(4072),l=e(84801),p=e(75381),r=e(95936),a=e(75271),g=({action:P})=>{const D=(0,r.useIntl)(),{getRuleMessage:I}=(0,c.Z)();return a.createElement(a.Fragment,null,a.createElement(i.Z.Item,{name:"name",rules:[{required:!0,message:I("input","common.table.name")},{pattern:d.Bp,message:D.formatMessage({id:"gpuservice.form.rule.name"})}]},a.createElement(l.Z.Input,{disabled:P===d.Kd.EDIT,label:D.formatMessage({id:"common.table.name"}),required:!0})),a.createElement(i.Z.Item,{name:"displayName"},a.createElement(l.Z.Input,{trim:!1,label:D.formatMessage({id:"common.table.displayName"})})),a.createElement(n.Z,{name:"CreateOrgScopeField",context:{action:P}}),a.createElement(i.Z.Item,{name:["spec","data"],rules:[{required:!0,message:I("input","gpuservice.publicKey.label")}]},a.createElement(p.Z,{required:!0,alwaysFocus:!0,label:D.formatMessage({id:"gpuservice.publicKey.label"}),placeholder:D.formatMessage({id:"gpuservice.publicKey.placeholder"}),trim:!1,autoSize:{minRows:6,maxRows:12}})))},t=e(75271),h=(0,o.forwardRef)((P,D)=>{const{action:I,currentData:T,open:v,onFinish:E,onFinishFailed:S}=P,[m]=i.Z.useForm();return(0,o.useEffect)(()=>{var K;if(!v){m.resetFields();return}I===d.Kd.EDIT&&T&&m.setFieldsValue({name:T.name,displayName:T.displayName,description:T.description,spec:{data:((K=T.spec)==null?void 0:K.data)??""}})},[I,T,m,v]),(0,o.useImperativeHandle)(D,()=>({submit:()=>{m.submit()},resetFields:()=>{m.resetFields()}})),t.createElement(i.Z,{name:"gpuServicePublicKeyForm",form:m,onFinish:E,onFinishFailed:S,preserve:!1,initialValues:{}},t.createElement(g,{action:I}))})},31733:function(k,C,e){e.r(C),e.d(C,{default:function(){return Y}});var d=e(24265),i=e(3742),o=e(40580),n=e(62873),c=e(76473),l=e(67308),p=e(51559),r=e(77345),a=e(95936),f=e(7056),g=e(36685),t=e(81764),j=e.n(t),h=e(18288),P=e(48228),D=e(37772),I=e(92882),T=e(43493),v=e(75271),E=e(74061),S=e(75271),K=({title:B,action:F,open:H,onOk:$,data:J,onCancel:Q})=>{const w=(0,v.useRef)(null),{loading:V,guard:q,run:le,release:ie}=(0,D.Z)(),oe=()=>{q(()=>{var ee;return(ee=w.current)==null?void 0:ee.submit()})},se=()=>{var ee;(ee=w.current)==null||ee.resetFields(),Q()},de=async ee=>{await le(()=>$({...ee}))};return S.createElement(I.Z,{title:B,open:H,onCancel:se,onSubmit:oe,width:600,footer:S.createElement(T.Z,{onOk:oe,onCancel:se,loading:V,style:{padding:"16px 24px 8px",display:"flex",justifyContent:"flex-end"}})},S.createElement(E.Z,{ref:w,action:F,currentData:J,onFinish:de,onFinishFailed:ie,open:H}))},_=e(604),O=()=>{const{saveScrollHeight:B,restoreScrollHeight:F}=(0,_.Z)(),[H,$]=(0,v.useState)({open:!1,action:d.Kd.CREATE,currentData:null,title:""});return{openPublicKeyModalStatus:H,openPublicKeyModal:(w,V,q)=>{$({open:!0,title:V,action:w,currentData:q??null}),B()},closePublicKeyModal:()=>{$({open:!1,action:d.Kd.CREATE,currentData:null,title:""}),F()}}},A=e(30584),x=e(76438),M=e(64472),Z=e(8831),b=e(77551),L=e(51218),u=e.n(L),s=e(75271);const z=[{label:"common.button.edit",key:"edit",locale:!0,icon:M.Z.EditOutlined},{label:"common.button.delete",key:"delete",locale:!0,icon:M.Z.DeleteOutlined,props:{danger:!0}}];var ne=({handleSelect:B,sortOrder:F})=>{const H=(0,a.useIntl)(),$=(0,x.u)("gpuPublicKeys"),J=(0,A.Z)("gpuPublicKeys");return(0,v.useMemo)(()=>{const Q=$.map(w=>({title:H.formatMessage({id:w.titleId}),dataIndex:w.key,key:w.key,minWidth:120,render:(V,q)=>w.render(q)}));return[{title:H.formatMessage({id:"common.table.name"}),dataIndex:"name",key:"name",hideable:!1,minWidth:160,span:2,sorter:!0,render:(w,V)=>s.createElement(Z.Z,{ghost:!0,title:s.createElement("span",null,V.displayName||w)},s.createElement("span",{className:"text-primary"},V.displayName||w))},...Q,...J,{title:H.formatMessage({id:"common.table.createTime"}),dataIndex:"created_at",key:"created_at",minWidth:160,sorter:!1,render:w=>s.createElement(Z.Z,{ghost:!0},w?u()(w).format("YYYY-MM-DD HH:mm:ss"):"-")},{title:H.formatMessage({id:"common.table.operation"}),key:"operation",dataIndex:"operation",hideable:!1,resizable:!1,width:150,render:(w,V)=>s.createElement(b.Z,{items:z,onSelect:q=>B(q,V)})}]},[B,F,H,$,J])},X=e(75699),U=e(85624);function N(){const B=(0,v.useCallback)(Q=>(0,P.$V)({id:Q.id,data:Q.data}),[]),{detailData:F,loading:H,cancelRequest:$,fetchData:J}=(0,U.m)({fetchDetail:B,key:"updateSshkey"});return{detailData:F,loading:H,cancelRequest:$,fetchData:J}}var R=e(75271),Y=()=>{const B=(0,a.useIntl)(),{dataSource:F,rowSelection:H,queryParams:$,sortOrder:J,modalRef:Q,handleDelete:w,handleDeleteBatch:V,fetchData:q,handlePageChange:le,handleTableChange:ie,handleSearch:oe,handleNameChange:se}=(0,o.Z)({key:"PublicKeys",fetchAPI:P.EP,deleteAPI:P.wX,watch:!1,polling:!1,API:P.D9,contentForDelete:B.formatMessage({id:"gpuservice.publicKey"})}),{fetchData:de}=(0,X.Z)(),{fetchData:ee}=N(),{openPublicKeyModalStatus:ae,openPublicKeyModal:ue,closePublicKeyModal:ce}=O(),me=()=>{ue(d.Kd.CREATE,B.formatMessage({id:"gpuservice.publicKey.add"}))},pe=te=>{ue(d.Kd.EDIT,B.formatMessage({id:"gpuservice.publicKey.edit"}),te)},fe=async te=>{try{ae.action===d.Kd.EDIT?await ee({id:ae.currentData.id,data:te}):await de({data:te}),q(),ce(),g.ZP.success(B.formatMessage({id:"common.message.success"}))}catch{}},he=(0,f.Z)((te,re)=>{te==="edit"?pe(re):te==="delete"&&w({...re,name:re.name},{tips:B.formatMessage({id:"gpuservice.publicKey.delete.tips"})})}),ve=()=>{V({tips:B.formatMessage({id:"gpuservice.publicKey.delete.tips"})})},ge=te=>{ie({},{},te,{action:"sort"})},xe=()=>R.createElement(n.Z,{minHeight:"calc(100vh - 300px)",loading:F.loading,loadend:F.loadend,dataSource:F.dataList,image:R.createElement(c.Z,{type:"icon-ssh-outlined"}),filters:j().pick($,["search"]),noFoundText:B.formatMessage({id:"noresult.gpuservice.sshkey.nofound"}),title:B.formatMessage({id:"noresult.gpuservice.sshkey.title"}),subTitle:B.formatMessage({id:"noresult.gpuservice.sshkey.subTitle"}),onClick:me,buttonText:B.formatMessage({id:"noresult.button.add"})}),Ee=ne({handleSelect:he,sortOrder:J});return R.createElement(R.Fragment,null,R.createElement(h.ZP,null,R.createElement(l.f8,{showSelect:!1,inputHolder:B.formatMessage({id:"gpuservice.publicKey.filter.name"}),buttonText:B.formatMessage({id:"gpuservice.publicKey.add"}),handleSearch:oe,handleDeleteByBatch:ve,handleClickPrimary:me,handleInputChange:se,rowSelection:H,widths:{input:300}}),R.createElement(p.Z,{tableName:"PublicKeys",columns:Ee,dataSource:F.dataList,rowSelection:H,loading:F.loading,loadend:F.loadend,sortDirections:i.gM,showSorterTooltip:!1,rowKey:"id",scroll:{x:!0},onTableSort:ge,empty:xe(),emptyMinHeight:"calc(100vh - 300px)",pagination:{showSizeChanger:!0,pageSize:$.perPage,current:$.page,total:F.total,hideOnSinglePage:$.perPage===10,onChange:le}})),R.createElement(K,{open:ae.open,action:ae.action,title:ae.title,data:ae.currentData,onCancel:ce,onOk:fe}),R.createElement(r.Z,{ref:Q}))}},75699:function(k,C,e){e.d(C,{Z:function(){return n}});var d=e(85624),i=e(75271),o=e(48228);function n(){const c=(0,i.useCallback)(f=>(0,o.YT)({data:f.data}),[]),{detailData:l,loading:p,cancelRequest:r,fetchData:a}=(0,d.m)({fetchDetail:c,key:"createSshkey"});return{detailData:l,loading:p,cancelRequest:r,fetchData:a}}},51830:function(k,C,e){e.d(C,{Z:function(){return a}});var d=e(41036),i=e(61083),o=e(75271),n=e(52676),c=e(56965),l=c.ZP.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  width: 100%;
`,p=c.ZP.div`
  flex: 1;
  min-height: 0;
  position: relative;
  overflow-y: auto;
`,r=c.ZP.div`
  padding-block: 0;
  background-color: var(--ant-color-bg-elevated);
`,a=({children:f,footer:g,maxHeight:t,styles:j={}})=>{let h=o.useRef(null),P=o.useRef(null),D=o.useRef(null),[I,T]=o.useState(null),[v]=o.useState(()=>({initialized:A=>{var x,M;T(((M=(x=A==null?void 0:A.elements)==null?void 0:x.call(A))==null?void 0:M.viewport)??null)},destroyed:()=>{T(null)}})),{initialize:E,instance:S,scrollEventElement:m,scrollToBottom:K,scrollToTarget:_,getScrollElementScrollableHeight:W}=(0,d.Z)({options:{scrollbars:{autoHide:"move"}},events:v});o.useEffect(()=>{h.current&&E(h.current)},[]);let O=(0,o.useCallback)(A=>{D.current.style.paddingBottom=`${A}px`},[]);return(0,n.jsx)(i.C.Provider,{value:{scroller:h,osInstance:S,scrollEventElement:m,getScrollElementScrollableHeight:W,scrollToBottom:K,scrollToTarget:_,setSScrollContentPaddingBottom:O,viewportElement:I},children:(0,n.jsxs)(l,{style:{height:t||"100%",...j.wrapper},children:[(0,n.jsx)(p,{ref:h,style:{padding:"16px 24px",...j.container},children:(0,n.jsx)("div",{ref:D,children:f})}),g&&(0,n.jsx)(r,{ref:P,children:g})]})})}},61083:function(k,C,e){e.d(C,{C:function(){return i},f:function(){return o}});var d=e(75271),i=(0,d.createContext)({}),o=()=>{let n=(0,d.useContext)(i);if(!n)throw Error("useColumnWrapperContext must be used within a WrapperProvider");return n}},77345:function(k,C,e){e.d(C,{Z:function(){return T}});var d=e(31985),i=e(604),o=e(75271),n=e(52676),c=e(89334),l=e(36685),p=e(26578),r=e(94232),a=e(59362),f=e(83443),g=e(21379),t=e(14792),j=e(52745),h=e(1109),P=(0,h.kc)(({css:v})=>({"confirm-modal-content":v`
    display: flex;
    font-size: var(--font-size-base);
    /* The semantic warning colour, NOT --color-status-warning-text.
       That step is solved for 12px TEXT sitting on the warning TINT; this is a
       28px filled GRAPHIC on the modal's own surface, so the step was tuned for
       neither the size, the role, nor the background — it rendered a muddy
       #ad4e00 at 5.43:1 where a warning glyph wants to be vivid.
       It also disagreed with the rest of this very component, which already
       themes its buttons from token.colorWarning.
       3:1 does not bind here: the icon sits beside a title that states the
       action in words, so it reinforces rather than carries. Same call as
       StatusDot. */
    .anticon {
      font-size: 28px;
      margin-right: 12px;
      color: var(--ant-color-warning);
    }
    .title {
      display: flex;
      align-items: center;
      font-weight: var(--font-weight-medium);
      font-size: var(--font-size-large);
    }
  `,content:v`
    padding-top: 20px;
    color: var(--ant-color-text-secondary);
    white-space: pre-line;
    word-break: normal;
    overflow-wrap: break-word;
    hyphens: auto;
    > span {
      color: var(--ant-color-text);
      display: flex;
      margin-top: 16px;
      background-color: var(--ant-color-fill-tertiary);
      padding: 8px 12px;
      border-radius: var(--ant-border-radius);
    }
  `,checkboxWrapper:v`
    margin-top: 20px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .check-text {
      font-weight: 500;
      width: 100%;
    }
  `})),D=v=>(0,o.forwardRef)((E,S)=>{let m=(0,d.Z)(),{styles:K}=P(),{token:_}=c.default.useToken(),{saveScrollHeight:W,restoreScrollHeight:O}=(0,i.Z)(),[A,x]=(0,o.useState)(!1),[M,Z]=(0,o.useState)({checked:!1}),[b,L]=(0,o.useState)(!1),[u,s]=(0,o.useState)({}),z=U=>{var N;W(),s({...U,showSuccess:U.showSuccess??v.showSuccess,okButtonProps:{danger:v.danger,...U.okButtonProps}}),Z({checked:((N=U.checkConfig)==null?void 0:N.defautlChecked)||!1}),x(!0)},G=()=>{x(!1),O()},ne=()=>{var U;x(!1),(U=u.onCancel)==null||U.call(u),O()},X=async()=>{var U;try{L(!0);let N=await((U=u.onOk)==null?void 0:U.call(u)),R=!Array.isArray(N)||N.every(y=>(y==null?void 0:y.status)==="fulfilled");u.showSuccess&&R&&l.ZP.success(m.formatMessage({id:"common.message.success"}))}catch{}finally{x(!1),L(!1),O()}};return(0,o.useImperativeHandle)(S,()=>({show:z,hide:G,configuration:M})),(0,n.jsxs)(p.Z,{style:{top:"20%"},open:A,onOk:X,onCancel:ne,destroyOnHidden:!1,closeIcon:!1,mask:{closable:!1},keyboard:!1,width:460,styles:{container:{borderRadius:"var(--border-radius-modal)"},footer:{marginTop:"20px"}},footer:(0,n.jsxs)(r.Z,{size:16,children:[u.showCancel!==!1&&(0,n.jsx)(a.ZP,{style:{minWidth:88},...u.cancelButtonProps,onClick:ne,children:u.cancelText?m.formatMessage({id:u.cancelText}):m.formatMessage({id:"common.button.cancel"})}),u.showOk!==!1&&(0,n.jsx)(a.ZP,{type:"primary",style:{minWidth:88},...u.okButtonProps,onClick:X,loading:b,children:u.okText?m.formatMessage({id:u.okText}):m.formatMessage({id:v.okText})})]}),children:[(0,n.jsx)("div",{className:K["confirm-modal-content"],children:(0,n.jsxs)("span",{className:"title",children:[(0,n.jsx)(j.Z,{}),(0,n.jsx)("span",{children:u.title?m.formatMessage({id:u.title}):m.formatMessage({id:v.title})})]})}),(0,n.jsx)("div",{className:K.content,dangerouslySetInnerHTML:{__html:u.content?m.formatMessage({id:u.operation||""},{type:m.formatMessage({id:u.content}),name:u.name}):""}}),u.checkConfig&&(0,n.jsx)("div",{className:K.checkboxWrapper,children:(0,n.jsx)(f.ZP,{theme:{components:{Checkbox:{colorPrimary:_.colorWarning,colorPrimaryHover:_.colorWarningHover,colorPrimaryBorder:_.colorWarningBorder,colorWhite:_.colorText}}},children:(()=>{var N;let U=(0,n.jsx)(g.Z,{checked:M.checked,disabled:u.checkConfig.disabled,onChange:R=>{var y;(y=u.checkConfig)!=null&&y.disabled||Z({checked:R.target.checked})},children:(0,n.jsx)("span",{className:"check-text",children:m.formatMessage({id:(N=u.checkConfig)==null?void 0:N.checkText})})});return u.checkConfig.tooltip?(0,n.jsx)(t.Z,{title:m.formatMessage({id:u.checkConfig.tooltip}),children:(0,n.jsx)("span",{style:{display:"inline-flex"},children:U})}):U})()})}),u.tips&&(0,n.jsx)("div",{className:K.checkboxWrapper,children:(0,n.jsx)("span",{className:"check-text",children:u.tips})})]})}),I=D({title:"common.button.confirm",okText:"common.button.confirm",danger:!1,showSuccess:!1}),T=D({title:"common.title.delete.confirm",okText:"common.button.delete",danger:!0,showSuccess:!0})},77551:function(k,C,e){e.d(C,{Z:function(){return t}});var d=e(31985),i=e(46178),o={middle:"index-module__middle___pMpZ3"},n=e(81764),c=e(75271),l=e(52676),p=e(14792),r=e(59362),a=e(94232),f=e(35835),g=e(61583),t=({items:j,size:h="middle",trigger:P=["hover"],showText:D,disabled:I,variant:T,color:v,extra:E,onSelect:S})=>{var u;let m=(0,d.Z)(),K=(0,i.Z)(),_=(j??[]).filter(s=>s?s!=null&&s.access?K==null?void 0:K[s.access]:!0:!1),W=_.findIndex(s=>(s==null?void 0:s.type)!=="divider"),O=_[W],A=_.slice(W+1).reduce((s,z)=>{var G;return((z==null?void 0:z.type)!=="divider"||s.length>0&&((G=n.last(s))==null?void 0:G.type)!=="divider")&&s.push(z),s},[]);((u=n.last(A))==null?void 0:u.type)==="divider"&&A.pop();let x=s=>{let z=A.find(G=>G.type!=="divider"&&String(G.key)===String(s.key));z&&S(s.key,z)},M=()=>{S(O.key,O)},Z=s=>s!=null&&s.locale||(s==null?void 0:s.locale)===void 0?m.formatMessage({id:s==null?void 0:s.label}):s==null?void 0:s.label;if(!O)return(0,l.jsx)("span",{});let b=Z(O),L=typeof b=="string"?b:void 0;return(0,l.jsx)(l.Fragment,{children:A.length===0?(0,l.jsx)(p.Z,{title:b,children:(0,l.jsx)(r.ZP,{className:o[h],icon:O.icon,size:h,...O.props,onClick:M,"aria-label":L})}):(0,l.jsxs)(a.Z.Compact,{children:[(0,l.jsx)(l.Fragment,{children:D?(0,l.jsxs)(r.ZP,{...O.props,disabled:O.disabled||I,className:o[h],onClick:M,size:h,icon:O.icon,variant:T,color:v,children:[b,E]}):(0,l.jsx)(p.Z,{title:b,children:(0,l.jsx)(r.ZP,{...O.props,className:o[h],onClick:M,size:h,icon:O.icon,disabled:O.disabled,"aria-label":L})},"leftButton")}),(0,l.jsx)(f.Z,{disabled:I,trigger:P,placement:"bottomRight",styles:{root:{minWidth:160},itemIcon:{fontSize:14}},menu:{onClick:x,items:A.map(s=>s.type==="divider"?s:{...n.omit(s,["label","locale","onClick"]),...s.props,label:Z(s)})},children:(0,l.jsx)(r.ZP,{icon:(0,l.jsx)(g.Z,{}),size:h,variant:T,color:"default","aria-label":m.formatMessage({id:"common.button.more"}),className:o[h]},"menu")})]})})}},92882:function(k,C,e){e.d(C,{Z:function(){return r}});var d=e(51830),i=e(43493),o=e(85775),n=e(75271),c=e(52676),l=e(74330),p={padding:"16px 24px 8px",display:"flex",justifyContent:"flex-end"},r=({title:a,open:f,onCancel:g,onSubmit:t,children:j,width:h=600,subTitle:P,footer:D,loading:I,dismissible:T=!1})=>(0,c.jsx)(o.Z,{title:(0,c.jsxs)(c.Fragment,{children:[a,P&&(0,c.jsx)(l.Z,{variant:"outlined",style:{fontSize:12,fontWeight:400,marginLeft:8,borderRadius:4,borderColor:"var(--ant-color-border-secondary)",color:"var(--ant-color-text-secondary)"},children:P})]}),open:f,onClose:g,destroyOnHidden:!0,mask:{closable:T},keyboard:T,styles:{wrapper:{width:h}},footer:!1,children:(0,c.jsx)(d.Z,{styles:{container:{paddingBlock:0}},footer:D??(0,c.jsx)(i.Z,{onOk:t,onCancel:g,loading:I,style:p}),children:j})})},98058:function(k,C,e){e.d(C,{Z:function(){return r}});var d=e(87756),i=e(52869),o=e(16763),n=e(75271),c=e(52676),l=e(68195),p=e(8118),r=a=>{var A,x,M;let{label:f,placeholder:g,required:t,description:j,isInFormItems:h=!0,alwaysFocus:P=!1,...D}=a,[I,T]=(0,n.useState)(!1),v=(0,n.useRef)(null),E="",S=(M=(x=(A=l.Z)==null?void 0:A.Item)==null?void 0:x.useStatus)==null?void 0:M.call(x);E=a.status||(h?S==null?void 0:S.status:"")||"",(0,n.useEffect)(()=>{(0,d.JL)(a.value)&&T(!0)},[a.value]);let m=()=>{var Z,b;!a.disabled&&!I&&((b=(Z=v.current)==null?void 0:Z.focus)==null||b.call(Z,{cursor:"end"}),T(!0))},K=Z=>{var b;(b=a.onChange)==null||b.call(a,Z)},_=Z=>{var b;T(!0),(b=a.onFocus)==null||b.call(a,Z)},W=Z=>{var b,L;(b=v.current)!=null&&b.value||(T(!1),(L=a.onBlur)==null||L.call(a,Z))},O=Z=>{var b;(b=a.onInput)==null||b.call(a,Z)};return(0,c.jsx)(o.Z,{children:(0,c.jsx)(i.Z,{status:E,label:f,isFocus:P||I,required:t,description:j,disabled:a.disabled,onClick:m,className:"seal-input-number",children:(0,c.jsx)(p.Z,{...D,placeholder:g,ref:v,autoComplete:"off",onFocus:_,onBlur:W,onInput:O,onChange:K})})})}},84801:function(k,C,e){e.d(C,{Z:function(){return g}});var d=e(52869),i=e(16763),o=e(98058),n=e(75271),c=e(52676),l=e(68195),p=e(77772),r=t=>{var Z,b,L;let{label:j,placeholder:h,required:P,description:D,isInFormItems:I=!0,alwaysFocus:T=!1,...v}=t,[E,S]=(0,n.useState)(!1),m=(0,n.useRef)(null),K="",_=(L=(b=(Z=l.Z)==null?void 0:Z.Item)==null?void 0:b.useStatus)==null?void 0:L.call(b);K=t.status||(I?_==null?void 0:_.status:"")||"",(0,n.useEffect)(()=>{t.value&&S(!0)},[t.value]);let W=()=>{var u,s;!t.disabled&&!E&&((s=(u=m.current)==null?void 0:u.focus)==null||s.call(u),S(!0))},O=u=>{var s;(s=t.onChange)==null||s.call(t,u)},A=u=>{var s;S(!0),(s=t.onFocus)==null||s.call(t,u)},x=u=>{var s,z,G;(z=(s=m.current)==null?void 0:s.input)!=null&&z.value||(S(!1),(G=t.onBlur)==null||G.call(t,u))},M=(...u)=>{var s;(s=t.onSearch)==null||s.call(t,...u)};return(0,c.jsx)(i.Z,{children:(0,c.jsx)(d.Z,{status:K,label:j,isFocus:T||E,required:P,description:D,disabled:t.disabled,onClick:W,children:(0,c.jsx)(p.default.Search,{...v,ref:m,autoComplete:"off",onFocus:A,onBlur:x,onSearch:M,onChange:O})})})},a=e(26240),f=e(75381),g={TextArea:f.Z,Input:t=>{var X,U,N;let{label:j,placeholder:h,required:P,description:D,isInFormItems:I=!0,variant:T,addAfter:v,checkStatus:E,trim:S=!0,loading:m,labelExtra:K,style:_,alwaysFocus:W=!1,...O}=t,[A,x]=(0,n.useState)(!1),M=W||A,Z=(0,n.useRef)(null),b="",L=(N=(U=(X=l.Z)==null?void 0:X.Item)==null?void 0:U.useStatus)==null?void 0:N.call(U);b=t.status||(I?L==null?void 0:L.status:"")||"",(0,n.useEffect)(()=>{t.value&&x(!0)},[t.value]);let u=()=>{var R,y;!t.disabled&&!A&&((y=(R=Z.current)==null?void 0:R.focus)==null||y.call(R,{cursor:"end"}),x(!0))},s=R=>{var y,Y,B;S&&(R.target.value=(Y=(y=R.target.value)==null?void 0:y.trim)==null?void 0:Y.call(y)),(B=t.onChange)==null||B.call(t,R)},z=R=>{var y;x(!0),(y=t.onFocus)==null||y.call(t,R)},G=R=>{var y,Y,B,F,H,$;(Y=(y=Z.current)==null?void 0:y.input)!=null&&Y.value||x(!1),S||(R.target.value=(F=(B=R.target.value)==null?void 0:B.trim)==null?void 0:F.call(B),(H=t.onChange)==null||H.call(t,R)),($=t.onBlur)==null||$.call(t,R)},ne=R=>{var y;(y=t.onInput)==null||y.call(t,R)};return(0,c.jsx)(i.Z,{style:_,children:(0,c.jsx)(d.Z,{status:E||b,label:j,labelExtra:K,isFocus:M,required:P,description:D,disabled:t.disabled,addAfter:v,hasPrefix:!!t.prefix,onClick:u,children:(0,c.jsx)(p.default,{...O,autoComplete:O.autoComplete||"off",placeholder:M||!j?h:"",ref:Z,onInput:ne,onFocus:z,onBlur:G,onChange:s})})})},Password:a.Z,Number:o.Z,Search:r}},26240:function(k,C,e){e.d(C,{Z:function(){return p}});var d=e(52869),i=e(16763),o=e(75271),n=e(52676),c=e(68195),l=e(77772),p=r=>{var W,O,A;let{label:a,placeholder:f,required:g,description:t,isInFormItems:j=!0,alwaysFocus:h=!1,...P}=r,[D,I]=(0,o.useState)(!1),T=(0,o.useRef)(null),v="",E=(A=(O=(W=c.Z)==null?void 0:W.Item)==null?void 0:O.useStatus)==null?void 0:A.call(O);v=r.status||(j?E==null?void 0:E.status:"")||"",(0,o.useEffect)(()=>{r.value&&I(!0)},[r.value]);let S=()=>{var x,M;!r.disabled&&!D&&((M=(x=T.current)==null?void 0:x.focus)==null||M.call(x,{cursor:"all"}),I(!0))},m=x=>{var M,Z,b;x.target.value=(Z=(M=x.target.value)==null?void 0:M.trim)==null?void 0:Z.call(M),(b=r.onChange)==null||b.call(r,x)},K=x=>{var M;I(!0),(M=r.onFocus)==null||M.call(r,x)},_=x=>{var M,Z,b,L,u;x.target.value=(Z=(M=x.target.value)==null?void 0:M.trim)==null?void 0:Z.call(M),(L=(b=T.current)==null?void 0:b.input)!=null&&L.value||I(!1),(u=r.onBlur)==null||u.call(r,x)};return(0,n.jsx)(i.Z,{children:(0,n.jsx)(d.Z,{status:v,label:a,isFocus:h||D,required:g,description:t,disabled:r.disabled,labelExtra:r.labelExtra,hasPrefix:!!r.prefix,onClick:S,children:(0,n.jsx)(l.default.Password,{...P,autoComplete:P.autoComplete||"new-password",ref:T,className:"seal-input-password",onFocus:K,onBlur:_,onChange:m})})})}},75381:function(k,C,e){e.d(C,{Z:function(){return a}});var d=e(52869),i=e(16763),o=e(75271),n=e(52676),c=e(68195),l=e(77772),p=e(56965),r=p.ZP.div.attrs({className:"seal-textarea-label"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-bottom: 2px;
  background-color: var(--ant-color-bg-container);
`,a=f=>{var U,N,R;let{label:g,placeholder:t,onChange:j,onFocus:h,onBlur:P,onInput:D,style:I,required:T,isInFormItems:v=!0,description:E,variant:S,extra:m,addAfter:K,trim:_,scaleSize:W,alwaysFocus:O,...A}=f,[x,M]=(0,o.useState)(!1),Z=(0,o.useRef)(null),b="",L=(R=(N=(U=c.Z)==null?void 0:U.Item)==null?void 0:N.useStatus)==null?void 0:R.call(N);b=f.status||(v?L==null?void 0:L.status:"")||"",(0,o.useEffect)(()=>{f.value&&M(!0)},[f.value]);let u=(0,o.useMemo)(()=>{let y=f.autoSize||{minRows:2,maxRows:5};return W?x?y:{minRows:1,maxRows:1}:y},[f.autoSize,x,W]),s=()=>{var y,Y;!f.disabled&&!x&&((Y=(y=Z.current)==null?void 0:y.focus)==null||Y.call(y,{cursor:"all"}),M(!0))},z=y=>{j==null||j(y)},G=y=>{M(!0),h==null||h(y)},ne=y=>{var Y,B,F;(F=(B=(Y=Z.current)==null?void 0:Y.resizableTextArea)==null?void 0:B.textArea)!=null&&F.value||M(!1),P==null||P(y)},X=y=>{D==null||D(y)};return(0,n.jsx)(i.Z,{className:"textarea-input-wrapper",children:(0,n.jsx)(d.Z,{status:b,label:g&&(0,n.jsx)(r,{children:g}),isFocus:O||x,required:T,description:E,className:"seal-textarea-wrapper",extra:m,disabled:f.disabled,addAfter:K,onClick:s,children:(0,n.jsx)(l.default.TextArea,{...A,placeholder:t,spellCheck:A.spellCheck??!1,autoSize:u,ref:Z,style:{...I},className:"seal-textarea",onFocus:G,onBlur:ne,onInput:X,onChange:y=>z(y)})})})}},16763:function(k,C,e){e.d(C,{Z:function(){return o}});var d="transparent",i=e(56965),o=i.ZP.div`
  .seal-input-number {
    padding-right: 0;
    .isfoucs-has-value {
      top: 9px;
    }
  }

  // ============= input initial =============
  .ant-input-outlined.ant-input-status-error:not(.ant-input-disabled) {
    border: none;
    box-shadow: none;
  }

  .ant-input-outlined.ant-input-status-error:not(.ant-input-disabled):focus,
  .ant-input-outlined.ant-input-status-error:not(
      .ant-input-disabled
    ):focus-within {
    border: none;
    box-shadow: none;
  }

  .ant-input-number-outlined.ant-input-number-status-error:not(
      .ant-input-number-disabled
    ) {
    border: none;
    box-shadow: none;
  }

  .ant-input-number {
    &::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      height: 100%;
      right: 32px;
      left: 0;
    }
  }

  .ant-input-number-outlined.ant-input-number-status-error:not(
      .ant-input-number-disabled
    ):focus,
  .ant-input-number-outlined.ant-input-number-status-error:not(
      .ant-input-disabled
    ):focus-within {
    border: none;
    box-shadow: none;
  }
  // ============= input initial end =============

  .seal-input-wrapper-disabled {
    background-color: var(--ant-color-bg-container-disabled);
    cursor: not-allowed;

    &:hover {
      border-color: var(--ant-color-border);
      .ant-input-search-button {
        border-color: var(--ant-color-border) !important;
        color: var(--ant-color-text-description) !important;
      }
    }
  }
  .ant-input-number-input-wrap {
    flex: 1;
  }
  .ant-input,
  .ant-input-password {
    flex: 1;
    display: flex;
    align-items: center;
    border: none;
    box-shadow: none;
    padding-block: 5px;
    padding-inline: ${14}px;
    background-color: ${d};
  }
  .ant-input.seal-textarea {
    flex: 1;
    overflow-y: auto !important;
  }

  .ant-input-number {
    flex: 1;
    position: static;
    display: flex;
    align-items: center;
    border: none;
    box-shadow: none;
    padding: 0;
    background-color: ${d};
    flex: 1;

    &:hover .ant-input-number-handler-wrap,
    &-focused .ant-input-number-handler-wrap {
      width: 34px !important;
    }

    &:hover {
      cursor: text;
    }
    &.ant-input-number-disabled {
      &:hover {
        background-color: inherit;
      }
    }
  }
  .ant-input-outlined {
    display: flex;
    align-items: center;
    border: none;
    box-shadow: none;
    padding-block: 5px;
    padding-inline: ${14}px;
    background-color: transparent;
  }
  .ant-input.ant-input-disabled {
    background-color: transparent;
  }
  input.ant-input-number-input {
    flex: 1;
    padding-block: 6px 4px;
    padding-inline: ${14}px;
  }
  .ant-input-group {
    position: static;
  }
  .ant-input-group-addon {
    inset-inline-start: unset !important;
    border-radius: 0 ${4}px ${4}px 0;
    width: 30px;
    background-color: transparent;
    border: none;
    &:hover {
      background-color: transparent !important;
    }
  }
  .ant-input-group-wrapper-disabled {
    .ant-input-group-addon {
      background-color: transparent;
    }
    .ant-input-group-addon:hover {
      background-color: transparent !important;
    }
  }

  &:not(.textarea-input-wrapper) {
    .ant-input,
    .ant-input-password,
    .ant-input-number,
    .ant-input-outlined,
    input.ant-input-number-input {
      height: ${32}px !important;
    }
  }
  .ant-input-search-button {
    position: absolute;
    top: -20px;
    right: 1px;
    border-radius: 0 ${4}px ${4}px 0 !important;
    overflow: hidden;
    border: none;
    height: 52px;
    border-left: var(--ant-line-width) var(--ant-line-type)
      var(--ant-color-border);
  }
  .ant-input-number-handler-wrap {
    top: 0;
    height: ${52}px;
  }
  .ant-input-number-actions {
    border-radius: 0 ${4}px ${4}px 0;
  }
  .seal-textarea-wrapper {
    height: auto;
    padding-right: 4px;
    textarea {
      overflow-y: auto !important;
    }
  }
  .ant-input-textarea-allow-clear.ant-input-affix-wrapper {
    padding: 0;
  }
  .ant-input-number-input:placeholder-shown {
    font-size: var(--ant-font-size);
  }
`},43493:function(k,C,e){e.d(C,{Z:function(){return r}});var d=e(31985),i=e(75271),o=e(52676),n=e(94232),c=e(59362),l=e(56965),p=l.ZP.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Across-group: the description/extra slot on the left vs the button group on
     the right. Has to stay clearly wider than the 16 inside the button group,
     which 20 no longer was. */
  gap: 24px;
`,r=({onOk:a,onCancel:f,cancelText:g,okText:t,okBtnProps:j,cancelBtnProps:h,loading:P,htmlType:D="button",style:I,showOkBtn:T=!0,styles:v,description:E,extra:S,showCancelBtn:m=!0,form:K})=>{let _=(0,d.Z)();return(0,o.jsxs)(p,{style:{...v==null?void 0:v.wrapper},children:[(0,o.jsx)("div",{children:E}),(0,o.jsxs)(n.Z,{size:16,style:{...I},children:[m&&(0,o.jsx)(c.ZP,{onClick:f,style:{minWidth:"88px"},...h,children:g||_.formatMessage({id:"common.button.cancel"})}),S,T&&(0,o.jsx)(c.ZP,{type:"primary",onClick:a,style:{minWidth:"88px"},loading:P,htmlType:D,...j,children:t||_.formatMessage({id:"common.button.save"})})]})]})}},4072:function(k,C,e){e.d(C,{Z:function(){return o}});var d=e(31985),i=e(36685),o=()=>{let n=(0,d.Z)(),[c,l]=i.ZP.useMessage();return{getRuleMessage:(p,r,a=!0)=>{let f=a?n.formatMessage({id:r}):r,g=Array.isArray(p)?p:[p];return g.includes("select")&&g.includes("input")?n.formatMessage({id:"common.form.rule.selectInput"},{name:f}):g.includes("input")?n.formatMessage({id:"common.form.rule.input"},{name:f}):n.formatMessage({id:"common.form.rule.select"},{name:f})},showSuccess:p=>{c.success(p||n.formatMessage({id:"common.message.success"}))}}}},85624:function(k,C,e){e.d(C,{h:function(){return n},m:function(){return c}});var d=e(5390),i=e(75271),o=e(15001);function n(l){let{key:p,fetchList:r,getLabel:a,getValue:f,manual:g=!0,responseType:t="array",errorMsg:j}=l,h=(0,i.useRef)(null),[P,D]=(0,i.useState)([]),{runAsync:I,loading:T,cancel:v}=(0,o.Z)(async(E,S)=>{var K,_,W;(K=h.current)==null||K.cancel(),h.current=(0,d.$i)();let m=await r(E,{token:(_=h.current)==null?void 0:_.token,...S||{}});return D(((W=m==null?void 0:m.items)==null?void 0:W.map(O=>({...O,label:a?a(O):O.name,value:f?f(O):O.id})))||[]),t==="array"?(m==null?void 0:m.items)||[]:m},{manual:g,debounceWait:l.debounceWait||300,onError:E=>{D([])}});return(0,i.useEffect)(()=>()=>{var E;v(),(E=h.current)==null||E.cancel()},[v]),{loading:T,dataList:P,cancelRequest:()=>{var E;v(),(E=h.current)==null||E.cancel()},fetchData:(E,S)=>I(E,S)}}function c(l){let{key:p,fetchDetail:r,getData:a,errorMsg:f,delay:g,manual:t=!0}=l,j=(0,i.useRef)(null),[h,P]=(0,i.useState)({}),{runAsync:D,loading:I,cancel:T}=(0,o.Z)(async(E,S)=>{var K,_;(K=j.current)==null||K.cancel(),j.current=(0,d.$i)();let m=await r(E,{token:(_=j.current)==null?void 0:_.token,...S||{}});return g&&await new Promise(W=>{setTimeout(W,g)}),P(a?a(m,E):m),m},{manual:t,onSuccess:()=>{},onError:E=>{P({})}}),v=()=>{var E;T(),(E=j.current)==null||E.cancel()};return(0,i.useEffect)(()=>()=>{v()},[]),{loading:I,detailData:h,cancelRequest:v,fetchData:D}}},37772:function(k,C,e){e.d(C,{Z:function(){return o}});var d=e(75271),i=e(7056);function o(){let[n,c]=(0,d.useState)(!1),l=(0,d.useRef)(!1),p=(0,i.Z)(()=>{c(!1),l.current=!1});return{loading:n,guard:(0,i.Z)(r=>{l.current||(l.current=!0,r())}),run:(0,i.Z)(async r=>{c(!0);try{await r()}finally{p()}}),release:p}}}}]);
