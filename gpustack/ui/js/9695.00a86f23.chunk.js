"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[9695,418],{99499:function(k,T,t){t.d(T,{Z:function(){return m}});var _=t(75271),E={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"}},{tag:"path",attrs:{d:"M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z"}}]},name:"info-circle",theme:"outlined"},d=E,n=t(93102);function v(){return v=Object.assign?Object.assign.bind():function(u){for(var g=1;g<arguments.length;g++){var b=arguments[g];for(var e in b)Object.prototype.hasOwnProperty.call(b,e)&&(u[e]=b[e])}return u},v.apply(this,arguments)}const o=(u,g)=>_.createElement(n.Z,v({},u,{ref:g,icon:d}));var m=_.forwardRef(o)},61583:function(k,T,t){t.d(T,{Z:function(){return m}});var _=t(75271),E={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M456 231a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0z"}}]},name:"more",theme:"outlined"},d=E,n=t(93102);function v(){return v=Object.assign?Object.assign.bind():function(u){for(var g=1;g<arguments.length;g++){var b=arguments[g];for(var e in b)Object.prototype.hasOwnProperty.call(b,e)&&(u[e]=b[e])}return u},v.apply(this,arguments)}const o=(u,g)=>_.createElement(n.Z,v({},u,{ref:g,icon:d}));var m=_.forwardRef(o)},11129:function(k,T,t){t.d(T,{Z:function(){return i}});var _=t(75271),E=t(87117),d=t(4814),n=t(25309),v=t(76640),o=t(82944),w=t(46882),m=t(30697),u=t(67902);const g=["wrap","nowrap","wrap-reverse"],b=["flex-start","flex-end","start","end","center","space-between","space-around","space-evenly","stretch","normal","left","right"],e=["center","start","end","flex-start","flex-end","self-start","self-end","baseline","normal","stretch"],B=(c,s)=>{const r=s.wrap===!0?"wrap":s.wrap;return{[`${c}-wrap-${r}`]:r&&g.includes(r)}},M=(c,s)=>{const r={};return e.forEach(p=>{r[`${c}-align-${p}`]=s.align===p}),r[`${c}-align-stretch`]=!s.align&&!!s.vertical,r},W=(c,s)=>{const r={};return b.forEach(p=>{r[`${c}-justify-${p}`]=s.justify===p}),r};var O=(c,s)=>(0,d.W)({...B(c,s),...M(c,s),...W(c,s)});const P=c=>{const{componentCls:s}=c;return{[s]:{display:"flex",margin:0,padding:0,"&-vertical":{flexDirection:"column"},"&-rtl":{direction:"rtl"},"&:empty":{display:"none"}}}},C=c=>{const{componentCls:s}=c;return{[s]:{"&-gap-small":{gap:c.flexGapSM},"&-gap-medium, &-gap-middle":{gap:c.flexGap},"&-gap-large":{gap:c.flexGapLG}}}},y=c=>{const{componentCls:s}=c,r={};return g.forEach(p=>{r[`${s}-wrap-${p}`]={flexWrap:p}}),r},A=c=>{const{componentCls:s}=c,r={};return e.forEach(p=>{r[`${s}-align-${p}`]={alignItems:p}}),r},f=c=>{const{componentCls:s}=c,r={};return b.forEach(p=>{r[`${s}-justify-${p}`]={justifyContent:p}}),r},I=()=>({});var R=(0,m.I$)("Flex",c=>{const{paddingXS:s,padding:r,paddingLG:p}=c,h=(0,u.IX)(c,{flexGapSM:s,flexGap:r,flexGapLG:p});return[P(h),C(h),y(h),A(h),f(h)]},I,{resetStyle:!1}),i=_.forwardRef((c,s)=>{const{prefixCls:r,rootClassName:p,className:h,style:j,flex:a,gap:l,vertical:K,orientation:$,component:z="div",children:F,...U}=c,{flex:S,direction:D,getPrefixCls:x}=_.useContext(w.E_),N=x("flex",r),[H,G]=R(N),[,V]=(0,v.R)($,K??(S==null?void 0:S.vertical)),J=(0,d.W)(h,p,S==null?void 0:S.className,N,H,G,O(N,{...c,vertical:V}),{[`${N}-rtl`]:D==="rtl",[`${N}-gap-${l}`]:(0,n.n)(l),[`${N}-vertical`]:V}),X={...S==null?void 0:S.style,...j};return(0,o.C_)(a)&&(X.flex=a),(0,o.C_)(l)&&!(0,n.n)(l)&&(X.gap=l),_.createElement(z,{ref:s,className:J,style:X,...(0,E.CE)(U,["justify","wrap","align"])},F)})},51830:function(k,T,t){t.d(T,{Z:function(){return u}});var _=t(41036),E=t(61083),d=t(75271),n=t(52676),v=t(56965),o=v.ZP.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  width: 100%;
`,w=v.ZP.div`
  flex: 1;
  min-height: 0;
  position: relative;
  overflow-y: auto;
`,m=v.ZP.div`
  padding-block: 0;
  background-color: var(--ant-color-bg-elevated);
`,u=({children:g,footer:b,maxHeight:e,styles:B={}})=>{let M=d.useRef(null),W=d.useRef(null),Z=d.useRef(null),[O,P]=d.useState(null),[C]=d.useState(()=>({initialized:c=>{var s,r;P(((r=(s=c==null?void 0:c.elements)==null?void 0:s.call(c))==null?void 0:r.viewport)??null)},destroyed:()=>{P(null)}})),{initialize:y,instance:A,scrollEventElement:f,scrollToBottom:I,scrollToTarget:R,getScrollElementScrollableHeight:L}=(0,_.Z)({options:{scrollbars:{autoHide:"move"}},events:C});d.useEffect(()=>{M.current&&y(M.current)},[]);let i=(0,d.useCallback)(c=>{Z.current.style.paddingBottom=`${c}px`},[]);return(0,n.jsx)(E.C.Provider,{value:{scroller:M,osInstance:A,scrollEventElement:f,getScrollElementScrollableHeight:L,scrollToBottom:I,scrollToTarget:R,setSScrollContentPaddingBottom:i,viewportElement:O},children:(0,n.jsxs)(o,{style:{height:e||"100%",...B.wrapper},children:[(0,n.jsx)(w,{ref:M,style:{padding:"16px 24px",...B.container},children:(0,n.jsx)("div",{ref:Z,children:g})}),b&&(0,n.jsx)(m,{ref:W,children:b})]})})}},61083:function(k,T,t){t.d(T,{C:function(){return E},f:function(){return d}});var _=t(75271),E=(0,_.createContext)({}),d=()=>{let n=(0,_.useContext)(E);if(!n)throw Error("useColumnWrapperContext must be used within a WrapperProvider");return n}},2924:function(k,T,t){t.d(T,{Z:function(){return g}});var _=t(31985),E=t(8831),d=t(75271),n=t(52676),v=t(36685),o=t(14792),w=t(59362),m=t(18216),u=t(26669),g=({children:b,btnText:e,tips:B,text:M,type:W="text",shape:Z="default",fontSize:O="14px",style:P,btnStyle:C,placement:y,size:A="small"})=>{let f=(0,_.Z)(),[I,R]=(0,d.useState)(!1),L=(0,d.useRef)(),i=()=>{window.clearTimeout(L.current),L.current=window.setTimeout(()=>{R(!1)},3e3)},c=async h=>{var j;if(!((j=navigator.clipboard)!=null&&j.writeText)||typeof window.isSecureContext=="boolean"&&!window.isSecureContext)return!1;try{return document.hasFocus()||window.focus(),await navigator.clipboard.writeText(h),!0}catch{return!1}},s=h=>{var z;let j=document.createElement("textarea");j.value=h,j.setAttribute("readonly",""),j.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:none;outline:none;box-shadow:none;background:transparent;opacity:0;pointer-events:none;",j.style.fontSize="12pt";let a=document.getSelection(),l=a&&a.rangeCount>0?a.getRangeAt(0):null,K=document.activeElement;document.body.appendChild(j);let $=!1;try{let F=document.createRange();F.selectNodeContents(j),a==null||a.removeAllRanges(),a==null||a.addRange(F),j.setSelectionRange(0,h.length),j.focus(),$=document.execCommand("copy")}catch{$=!1}finally{document.body.removeChild(j);try{a&&(a.removeAllRanges(),l&&a.addRange(l)),(z=K==null?void 0:K.focus)==null||z.call(K)}catch{}}return $},r=async()=>{if(await c(M)){R(!0);return}if(s(M)){R(!0);return}v.ZP.error(f.formatMessage({id:"common.copy.fail"}))},p=(0,d.useMemo)(()=>I?f.formatMessage({id:"common.button.copied"}):B??f.formatMessage({id:"common.button.copy"}),[I,B,f]);return(0,d.useEffect)(()=>(i(),()=>{window.clearTimeout(L.current)}),[I]),(0,n.jsxs)("div",{className:"flex-center gap-4",style:{minWidth:16},children:[b&&(0,n.jsx)(E.Z,{minWidth:20,ghost:!0,children:b}),(0,n.jsx)(o.Z,{title:p,placement:y,children:(0,n.jsx)("span",{children:(0,n.jsx)(w.ZP,{className:"copy-button",type:W,shape:Z,size:A,onClick:r,style:{...C},"aria-label":e||p,icon:I?(0,n.jsx)(m.Z,{style:{color:"var(--ant-color-success)",fontSize:O}}):(0,n.jsx)(u.Z,{style:{fontSize:O,...P}}),children:e})})})]})}},77345:function(k,T,t){t.d(T,{Z:function(){return P}});var _=t(31985),E=t(604),d=t(75271),n=t(52676),v=t(89334),o=t(36685),w=t(26578),m=t(94232),u=t(59362),g=t(83443),b=t(21379),e=t(14792),B=t(52745),M=t(1109),W=(0,M.kc)(({css:C})=>({"confirm-modal-content":C`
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
  `,content:C`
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
  `,checkboxWrapper:C`
    margin-top: 20px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .check-text {
      font-weight: 500;
      width: 100%;
    }
  `})),Z=C=>(0,d.forwardRef)((y,A)=>{let f=(0,_.Z)(),{styles:I}=W(),{token:R}=v.default.useToken(),{saveScrollHeight:L,restoreScrollHeight:i}=(0,E.Z)(),[c,s]=(0,d.useState)(!1),[r,p]=(0,d.useState)({checked:!1}),[h,j]=(0,d.useState)(!1),[a,l]=(0,d.useState)({}),K=U=>{var S;L(),l({...U,showSuccess:U.showSuccess??C.showSuccess,okButtonProps:{danger:C.danger,...U.okButtonProps}}),p({checked:((S=U.checkConfig)==null?void 0:S.defautlChecked)||!1}),s(!0)},$=()=>{s(!1),i()},z=()=>{var U;s(!1),(U=a.onCancel)==null||U.call(a),i()},F=async()=>{var U;try{j(!0);let S=await((U=a.onOk)==null?void 0:U.call(a)),D=!Array.isArray(S)||S.every(x=>(x==null?void 0:x.status)==="fulfilled");a.showSuccess&&D&&o.ZP.success(f.formatMessage({id:"common.message.success"}))}catch{}finally{s(!1),j(!1),i()}};return(0,d.useImperativeHandle)(A,()=>({show:K,hide:$,configuration:r})),(0,n.jsxs)(w.Z,{style:{top:"20%"},open:c,onOk:F,onCancel:z,destroyOnHidden:!1,closeIcon:!1,mask:{closable:!1},keyboard:!1,width:460,styles:{container:{borderRadius:"var(--border-radius-modal)"},footer:{marginTop:"20px"}},footer:(0,n.jsxs)(m.Z,{size:16,children:[a.showCancel!==!1&&(0,n.jsx)(u.ZP,{style:{minWidth:88},...a.cancelButtonProps,onClick:z,children:a.cancelText?f.formatMessage({id:a.cancelText}):f.formatMessage({id:"common.button.cancel"})}),a.showOk!==!1&&(0,n.jsx)(u.ZP,{type:"primary",style:{minWidth:88},...a.okButtonProps,onClick:F,loading:h,children:a.okText?f.formatMessage({id:a.okText}):f.formatMessage({id:C.okText})})]}),children:[(0,n.jsx)("div",{className:I["confirm-modal-content"],children:(0,n.jsxs)("span",{className:"title",children:[(0,n.jsx)(B.Z,{}),(0,n.jsx)("span",{children:a.title?f.formatMessage({id:a.title}):f.formatMessage({id:C.title})})]})}),(0,n.jsx)("div",{className:I.content,dangerouslySetInnerHTML:{__html:a.content?f.formatMessage({id:a.operation||""},{type:f.formatMessage({id:a.content}),name:a.name}):""}}),a.checkConfig&&(0,n.jsx)("div",{className:I.checkboxWrapper,children:(0,n.jsx)(g.ZP,{theme:{components:{Checkbox:{colorPrimary:R.colorWarning,colorPrimaryHover:R.colorWarningHover,colorPrimaryBorder:R.colorWarningBorder,colorWhite:R.colorText}}},children:(()=>{var S;let U=(0,n.jsx)(b.Z,{checked:r.checked,disabled:a.checkConfig.disabled,onChange:D=>{var x;(x=a.checkConfig)!=null&&x.disabled||p({checked:D.target.checked})},children:(0,n.jsx)("span",{className:"check-text",children:f.formatMessage({id:(S=a.checkConfig)==null?void 0:S.checkText})})});return a.checkConfig.tooltip?(0,n.jsx)(e.Z,{title:f.formatMessage({id:a.checkConfig.tooltip}),children:(0,n.jsx)("span",{style:{display:"inline-flex"},children:U})}):U})()})}),a.tips&&(0,n.jsx)("div",{className:I.checkboxWrapper,children:(0,n.jsx)("span",{className:"check-text",children:a.tips})})]})}),O=Z({title:"common.button.confirm",okText:"common.button.confirm",danger:!1,showSuccess:!1}),P=Z({title:"common.title.delete.confirm",okText:"common.button.delete",danger:!0,showSuccess:!0})},77551:function(k,T,t){t.d(T,{Z:function(){return e}});var _=t(31985),E=t(46178),d={middle:"index-module__middle___pMpZ3"},n=t(81764),v=t(75271),o=t(52676),w=t(14792),m=t(59362),u=t(94232),g=t(35835),b=t(61583),e=({items:B,size:M="middle",trigger:W=["hover"],showText:Z,disabled:O,variant:P,color:C,extra:y,onSelect:A})=>{var a;let f=(0,_.Z)(),I=(0,E.Z)(),R=(B??[]).filter(l=>l?l!=null&&l.access?I==null?void 0:I[l.access]:!0:!1),L=R.findIndex(l=>(l==null?void 0:l.type)!=="divider"),i=R[L],c=R.slice(L+1).reduce((l,K)=>{var $;return((K==null?void 0:K.type)!=="divider"||l.length>0&&(($=n.last(l))==null?void 0:$.type)!=="divider")&&l.push(K),l},[]);((a=n.last(c))==null?void 0:a.type)==="divider"&&c.pop();let s=l=>{let K=c.find($=>$.type!=="divider"&&String($.key)===String(l.key));K&&A(l.key,K)},r=()=>{A(i.key,i)},p=l=>l!=null&&l.locale||(l==null?void 0:l.locale)===void 0?f.formatMessage({id:l==null?void 0:l.label}):l==null?void 0:l.label;if(!i)return(0,o.jsx)("span",{});let h=p(i),j=typeof h=="string"?h:void 0;return(0,o.jsx)(o.Fragment,{children:c.length===0?(0,o.jsx)(w.Z,{title:h,children:(0,o.jsx)(m.ZP,{className:d[M],icon:i.icon,size:M,...i.props,onClick:r,"aria-label":j})}):(0,o.jsxs)(u.Z.Compact,{children:[(0,o.jsx)(o.Fragment,{children:Z?(0,o.jsxs)(m.ZP,{...i.props,disabled:i.disabled||O,className:d[M],onClick:r,size:M,icon:i.icon,variant:P,color:C,children:[h,y]}):(0,o.jsx)(w.Z,{title:h,children:(0,o.jsx)(m.ZP,{...i.props,className:d[M],onClick:r,size:M,icon:i.icon,disabled:i.disabled,"aria-label":j})},"leftButton")}),(0,o.jsx)(g.Z,{disabled:O,trigger:W,placement:"bottomRight",styles:{root:{minWidth:160},itemIcon:{fontSize:14}},menu:{onClick:s,items:c.map(l=>l.type==="divider"?l:{...n.omit(l,["label","locale","onClick"]),...l.props,label:p(l)})},children:(0,o.jsx)(m.ZP,{icon:(0,o.jsx)(b.Z,{}),size:M,variant:P,color:"default","aria-label":f.formatMessage({id:"common.button.more"}),className:d[M]},"menu")})]})})}},98058:function(k,T,t){t.d(T,{Z:function(){return m}});var _=t(87756),E=t(52869),d=t(16763),n=t(75271),v=t(52676),o=t(68195),w=t(8118),m=u=>{var c,s,r;let{label:g,placeholder:b,required:e,description:B,isInFormItems:M=!0,alwaysFocus:W=!1,...Z}=u,[O,P]=(0,n.useState)(!1),C=(0,n.useRef)(null),y="",A=(r=(s=(c=o.Z)==null?void 0:c.Item)==null?void 0:s.useStatus)==null?void 0:r.call(s);y=u.status||(M?A==null?void 0:A.status:"")||"",(0,n.useEffect)(()=>{(0,_.JL)(u.value)&&P(!0)},[u.value]);let f=()=>{var p,h;!u.disabled&&!O&&((h=(p=C.current)==null?void 0:p.focus)==null||h.call(p,{cursor:"end"}),P(!0))},I=p=>{var h;(h=u.onChange)==null||h.call(u,p)},R=p=>{var h;P(!0),(h=u.onFocus)==null||h.call(u,p)},L=p=>{var h,j;(h=C.current)!=null&&h.value||(P(!1),(j=u.onBlur)==null||j.call(u,p))},i=p=>{var h;(h=u.onInput)==null||h.call(u,p)};return(0,v.jsx)(d.Z,{children:(0,v.jsx)(E.Z,{status:y,label:g,isFocus:W||O,required:e,description:B,disabled:u.disabled,onClick:f,className:"seal-input-number",children:(0,v.jsx)(w.Z,{...Z,placeholder:b,ref:C,autoComplete:"off",onFocus:R,onBlur:L,onInput:i,onChange:I})})})}},84801:function(k,T,t){t.d(T,{Z:function(){return b}});var _=t(52869),E=t(16763),d=t(98058),n=t(75271),v=t(52676),o=t(68195),w=t(77772),m=e=>{var p,h,j;let{label:B,placeholder:M,required:W,description:Z,isInFormItems:O=!0,alwaysFocus:P=!1,...C}=e,[y,A]=(0,n.useState)(!1),f=(0,n.useRef)(null),I="",R=(j=(h=(p=o.Z)==null?void 0:p.Item)==null?void 0:h.useStatus)==null?void 0:j.call(h);I=e.status||(O?R==null?void 0:R.status:"")||"",(0,n.useEffect)(()=>{e.value&&A(!0)},[e.value]);let L=()=>{var a,l;!e.disabled&&!y&&((l=(a=f.current)==null?void 0:a.focus)==null||l.call(a),A(!0))},i=a=>{var l;(l=e.onChange)==null||l.call(e,a)},c=a=>{var l;A(!0),(l=e.onFocus)==null||l.call(e,a)},s=a=>{var l,K,$;(K=(l=f.current)==null?void 0:l.input)!=null&&K.value||(A(!1),($=e.onBlur)==null||$.call(e,a))},r=(...a)=>{var l;(l=e.onSearch)==null||l.call(e,...a)};return(0,v.jsx)(E.Z,{children:(0,v.jsx)(_.Z,{status:I,label:B,isFocus:P||y,required:W,description:Z,disabled:e.disabled,onClick:L,children:(0,v.jsx)(w.default.Search,{...C,ref:f,autoComplete:"off",onFocus:c,onBlur:s,onSearch:r,onChange:i})})})},u=t(26240),g=t(75381),b={TextArea:g.Z,Input:e=>{var F,U,S;let{label:B,placeholder:M,required:W,description:Z,isInFormItems:O=!0,variant:P,addAfter:C,checkStatus:y,trim:A=!0,loading:f,labelExtra:I,style:R,alwaysFocus:L=!1,...i}=e,[c,s]=(0,n.useState)(!1),r=L||c,p=(0,n.useRef)(null),h="",j=(S=(U=(F=o.Z)==null?void 0:F.Item)==null?void 0:U.useStatus)==null?void 0:S.call(U);h=e.status||(O?j==null?void 0:j.status:"")||"",(0,n.useEffect)(()=>{e.value&&s(!0)},[e.value]);let a=()=>{var D,x;!e.disabled&&!c&&((x=(D=p.current)==null?void 0:D.focus)==null||x.call(D,{cursor:"end"}),s(!0))},l=D=>{var x,N,H;A&&(D.target.value=(N=(x=D.target.value)==null?void 0:x.trim)==null?void 0:N.call(x)),(H=e.onChange)==null||H.call(e,D)},K=D=>{var x;s(!0),(x=e.onFocus)==null||x.call(e,D)},$=D=>{var x,N,H,G,V,J;(N=(x=p.current)==null?void 0:x.input)!=null&&N.value||s(!1),A||(D.target.value=(G=(H=D.target.value)==null?void 0:H.trim)==null?void 0:G.call(H),(V=e.onChange)==null||V.call(e,D)),(J=e.onBlur)==null||J.call(e,D)},z=D=>{var x;(x=e.onInput)==null||x.call(e,D)};return(0,v.jsx)(E.Z,{style:R,children:(0,v.jsx)(_.Z,{status:y||h,label:B,labelExtra:I,isFocus:r,required:W,description:Z,disabled:e.disabled,addAfter:C,hasPrefix:!!e.prefix,onClick:a,children:(0,v.jsx)(w.default,{...i,autoComplete:i.autoComplete||"off",placeholder:r||!B?M:"",ref:p,onInput:z,onFocus:K,onBlur:$,onChange:l})})})},Password:u.Z,Number:d.Z,Search:m}},26240:function(k,T,t){t.d(T,{Z:function(){return w}});var _=t(52869),E=t(16763),d=t(75271),n=t(52676),v=t(68195),o=t(77772),w=m=>{var L,i,c;let{label:u,placeholder:g,required:b,description:e,isInFormItems:B=!0,alwaysFocus:M=!1,...W}=m,[Z,O]=(0,d.useState)(!1),P=(0,d.useRef)(null),C="",y=(c=(i=(L=v.Z)==null?void 0:L.Item)==null?void 0:i.useStatus)==null?void 0:c.call(i);C=m.status||(B?y==null?void 0:y.status:"")||"",(0,d.useEffect)(()=>{m.value&&O(!0)},[m.value]);let A=()=>{var s,r;!m.disabled&&!Z&&((r=(s=P.current)==null?void 0:s.focus)==null||r.call(s,{cursor:"all"}),O(!0))},f=s=>{var r,p,h;s.target.value=(p=(r=s.target.value)==null?void 0:r.trim)==null?void 0:p.call(r),(h=m.onChange)==null||h.call(m,s)},I=s=>{var r;O(!0),(r=m.onFocus)==null||r.call(m,s)},R=s=>{var r,p,h,j,a;s.target.value=(p=(r=s.target.value)==null?void 0:r.trim)==null?void 0:p.call(r),(j=(h=P.current)==null?void 0:h.input)!=null&&j.value||O(!1),(a=m.onBlur)==null||a.call(m,s)};return(0,n.jsx)(E.Z,{children:(0,n.jsx)(_.Z,{status:C,label:u,isFocus:M||Z,required:b,description:e,disabled:m.disabled,labelExtra:m.labelExtra,hasPrefix:!!m.prefix,onClick:A,children:(0,n.jsx)(o.default.Password,{...W,autoComplete:W.autoComplete||"new-password",ref:P,className:"seal-input-password",onFocus:I,onBlur:R,onChange:f})})})}},8815:function(k,T,t){t.d(T,{Z:function(){return b}});var _=t(31985),E=t(87756),d=t(92029),n=t(52869),v=t(69300),o=t(43526),w=t(81764),m=t(75271),u=t(52676),g=t(68195),b=e=>{var F,U,S;let{label:B,placeholder:M,children:W,required:Z,description:O,options:P,allowNull:C,isInFormItems:y=!0,notFoundContent:A=null,loading:f,footer:I,alwaysFocus:R=!1,styles:L,...i}=e,c=(0,_.Z)(),[s,r]=(0,m.useState)(!1),p=(0,m.useRef)(null),h="",j=(S=(U=(F=g.Z)==null?void 0:F.Item)==null?void 0:U.useStatus)==null?void 0:S.call(U);h=e.status||(y?j==null?void 0:j.status:"")||"";let a=(0,m.useMemo)(()=>P!=null&&P.length?(0,w.cloneDeep)(P).map(D=>(D.locale&&(D.label=c.formatMessage({id:D.label})),D)):[],[P,c]);(0,m.useEffect)(()=>{((0,E.JL)(e.value)||C&&(e.value===null||e.value===void 0))&&r(!0)},[e.value,C]);let l=()=>{var D,x;!e.disabled&&!s&&((x=(D=p.current)==null?void 0:D.focus)==null||x.call(D),r(!0))},K=(D,x)=>{var N;(0,E.JL)(D)||C&&D===null?r(!0):r(!1),(N=e.onChange)==null||N.call(e,D||null,x)},$=D=>{var x;r(!0),(x=e.onFocus)==null||x.call(e,D)},z=D=>{var x;C&&e.value===null?r(!0):e.value||r(!1),(x=e.onBlur)==null||x.call(e,D)};return(0,u.jsx)(v.Z,{children:(0,u.jsx)(n.Z,{className:"seal-select-wrapper",status:h,label:B,isFocus:R||s,required:Z,description:O,disabled:e.disabled,onClick:l,children:(0,u.jsx)(o.Z,{...i,styles:L,placeholder:M,footer:I,ref:p,options:W?void 0:a,onFocus:$,onBlur:z,onChange:K,notFoundContent:(0,u.jsx)(d.Z,{loading:f,notFoundContent:A}),children:W})})})}},75381:function(k,T,t){t.d(T,{Z:function(){return u}});var _=t(52869),E=t(16763),d=t(75271),n=t(52676),v=t(68195),o=t(77772),w=t(56965),m=w.ZP.div.attrs({className:"seal-textarea-label"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-bottom: 2px;
  background-color: var(--ant-color-bg-container);
`,u=g=>{var U,S,D;let{label:b,placeholder:e,onChange:B,onFocus:M,onBlur:W,onInput:Z,style:O,required:P,isInFormItems:C=!0,description:y,variant:A,extra:f,addAfter:I,trim:R,scaleSize:L,alwaysFocus:i,...c}=g,[s,r]=(0,d.useState)(!1),p=(0,d.useRef)(null),h="",j=(D=(S=(U=v.Z)==null?void 0:U.Item)==null?void 0:S.useStatus)==null?void 0:D.call(S);h=g.status||(C?j==null?void 0:j.status:"")||"",(0,d.useEffect)(()=>{g.value&&r(!0)},[g.value]);let a=(0,d.useMemo)(()=>{let x=g.autoSize||{minRows:2,maxRows:5};return L?s?x:{minRows:1,maxRows:1}:x},[g.autoSize,s,L]),l=()=>{var x,N;!g.disabled&&!s&&((N=(x=p.current)==null?void 0:x.focus)==null||N.call(x,{cursor:"all"}),r(!0))},K=x=>{B==null||B(x)},$=x=>{r(!0),M==null||M(x)},z=x=>{var N,H,G;(G=(H=(N=p.current)==null?void 0:N.resizableTextArea)==null?void 0:H.textArea)!=null&&G.value||r(!1),W==null||W(x)},F=x=>{Z==null||Z(x)};return(0,n.jsx)(E.Z,{className:"textarea-input-wrapper",children:(0,n.jsx)(_.Z,{status:h,label:b&&(0,n.jsx)(m,{children:b}),isFocus:i||s,required:P,description:y,className:"seal-textarea-wrapper",extra:f,disabled:g.disabled,addAfter:I,onClick:l,children:(0,n.jsx)(o.default.TextArea,{...c,placeholder:e,spellCheck:c.spellCheck??!1,autoSize:a,ref:p,style:{...O},className:"seal-textarea",onFocus:$,onBlur:z,onInput:F,onChange:x=>K(x)})})})}},16763:function(k,T,t){t.d(T,{Z:function(){return d}});var _="transparent",E=t(56965),d=E.ZP.div`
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
    background-color: ${_};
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
    background-color: ${_};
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
`},69300:function(k,T,t){t.d(T,{Z:function(){return E}});var _=t(56965),E=_.ZP.div`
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
`},43493:function(k,T,t){t.d(T,{Z:function(){return m}});var _=t(31985),E=t(75271),d=t(52676),n=t(94232),v=t(59362),o=t(56965),w=o.ZP.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Across-group: the description/extra slot on the left vs the button group on
     the right. Has to stay clearly wider than the 16 inside the button group,
     which 20 no longer was. */
  gap: 24px;
`,m=({onOk:u,onCancel:g,cancelText:b,okText:e,okBtnProps:B,cancelBtnProps:M,loading:W,htmlType:Z="button",style:O,showOkBtn:P=!0,styles:C,description:y,extra:A,showCancelBtn:f=!0,form:I})=>{let R=(0,_.Z)();return(0,d.jsxs)(w,{style:{...C==null?void 0:C.wrapper},children:[(0,d.jsx)("div",{children:y}),(0,d.jsxs)(n.Z,{size:16,style:{...O},children:[f&&(0,d.jsx)(v.ZP,{onClick:g,style:{minWidth:"88px"},...M,children:b||R.formatMessage({id:"common.button.cancel"})}),A,P&&(0,d.jsx)(v.ZP,{type:"primary",onClick:u,style:{minWidth:"88px"},loading:W,htmlType:Z,...B,children:e||R.formatMessage({id:"common.button.save"})})]})]})}},98977:function(k,T,t){t.d(T,{Z:function(){return W}});var _=t(95283),E=t(46570),d=t(2924),n=t(81764),v=t(75271),o=t(52676),w=t(46980),m=t(14792),u=t(59362),g=t(99499),b=t(82187),e=t(56965),B=e.ZP.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,M=/<a (.*?)>(.*?)<\/a>/g,W=({style:Z,statusValue:O,download:P,extra:C,actions:y=[],maxTooltipWidth:A=250,suffix:f,variant:I="outlined"})=>{let{text:R,status:L}=O,i=(0,v.useMemo)(()=>_.zK[L],[L]),c=(0,v.useMemo)(()=>I==="outlined"?(i==null?void 0:i.outline)??(i==null?void 0:i.text):i==null?void 0:i.text,[I,i]),s=(0,v.useMemo)(()=>I==="outlined"?{backgroundColor:"transparent",border:`1px solid ${(i==null?void 0:i.border)||(i==null?void 0:i.outlineBorder)||c}`}:{backgroundColor:i==null?void 0:i.bg,border:i!=null&&i.border?`1px solid ${i.border}`:"none"},[I,i,c]),r=(0,v.useMemo)(()=>O.message?M.test(O.message||""):!1,[O.message]),p=(0,v.useMemo)(()=>{var a,l;return O.message?(a=O.message)!=null&&a.match(M)?(l=O.message)==null?void 0:l.replace(M,'<a $1 target="_blank">$2</a>'):O.message:""},[O.message]),h=()=>{let a=(P==null?void 0:P.percent)||0;return P&&a>0&&a<=100?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("span",{className:"progress",children:[n.round(P==null?void 0:P.percent,0)||0,"%"]}),(0,o.jsx)("span",{className:"download",style:{width:`${n.round(a,0)}%`}})]}):(0,o.jsx)(B,{children:R})},j=(0,o.jsxs)("div",{className:"status-content-wrapper",children:[(0,o.jsxs)("div",{className:"copy-button-wrapper",children:[(0,o.jsx)(d.Z,{style:{color:"rgba(255,255,255,.8)"},text:p||"",size:"small"}),y==null?void 0:y.map(a=>(0,o.jsxs)("div",{children:[(0,o.jsx)(w.Z,{style:{marginBlock:5,borderColor:"rgba(255,255,255,.5)"}}),(0,o.jsx)(m.Z,{title:a.label,placement:"right",children:(0,o.jsx)(u.ZP,{size:"small",type:"text",style:{color:"rgba(255,255,255,.8)",padding:1},onClick:a.onClick,children:(0,o.jsx)("span",{className:"font-size-14",children:a.icon})})},a.key)]},a.key))]}),(0,o.jsxs)("div",{style:{width:"max-content",maxWidth:A,whiteSpace:"pre-wrap",wordBreak:"break-word"},children:[r?(0,o.jsx)("span",{dangerouslySetInnerHTML:{__html:p}}):p,C&&(0,o.jsx)("span",{className:"m-l-5",children:C})]})]});return(0,o.jsx)("span",{className:b("status-tag",{download:P==null?void 0:P.percent}),style:{color:c,...s,...Z},children:O.message?(0,o.jsx)(E.$,{title:j,scrollbars:{autoHide:"never"},toolTipProps:{destroyOnHidden:!0},children:(0,o.jsxs)("span",{className:"txt err",children:[(0,o.jsx)(g.Z,{}),h(),f&&(0,o.jsx)("span",{children:f})]})}):(0,o.jsxs)("span",{className:"txt",children:[h(),f&&(0,o.jsx)("span",{children:f})]})})}},73501:function(k,T,t){t.d(T,{Z:function(){return m}});var _=t(32771),E=t(75271),d=t(52676),n=t(74330),v=t(1109),o=t(82187),w=(0,v.kc)(({css:u})=>({themeTag:u`
      display: flex;
      align-items: center;
      justify-content: center;
      width: fit-content;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 12px;
      height: 22px;
      line-height: 20px;
      opacity: 0.7;
      margin: 0;
      &.tag-ghost {
        background-color: transparent !important;
      }
    `})),m=({opacity:u,style:g,children:b,ghost:e,className:B,...M})=>{let{config:W}=(0,_.Z)(),{isDarkTheme:Z}=W,{styles:O}=w();return(0,d.jsx)(n.Z,{variant:"outlined",style:{...g,opacity:Z?1:u},...M,className:o(O.themeTag,B,{"tag-ghost":e}),children:b})};m.displayName="ThemeTag"},4072:function(k,T,t){t.d(T,{Z:function(){return d}});var _=t(31985),E=t(36685),d=()=>{let n=(0,_.Z)(),[v,o]=E.ZP.useMessage();return{getRuleMessage:(w,m,u=!0)=>{let g=u?n.formatMessage({id:m}):m,b=Array.isArray(w)?w:[w];return b.includes("select")&&b.includes("input")?n.formatMessage({id:"common.form.rule.selectInput"},{name:g}):b.includes("input")?n.formatMessage({id:"common.form.rule.input"},{name:g}):n.formatMessage({id:"common.form.rule.select"},{name:g})},showSuccess:w=>{v.success(w||n.formatMessage({id:"common.message.success"}))}}}},85624:function(k,T,t){t.d(T,{h:function(){return n},m:function(){return v}});var _=t(5390),E=t(75271),d=t(15001);function n(o){let{key:w,fetchList:m,getLabel:u,getValue:g,manual:b=!0,responseType:e="array",errorMsg:B}=o,M=(0,E.useRef)(null),[W,Z]=(0,E.useState)([]),{runAsync:O,loading:P,cancel:C}=(0,d.Z)(async(y,A)=>{var I,R,L;(I=M.current)==null||I.cancel(),M.current=(0,_.$i)();let f=await m(y,{token:(R=M.current)==null?void 0:R.token,...A||{}});return Z(((L=f==null?void 0:f.items)==null?void 0:L.map(i=>({...i,label:u?u(i):i.name,value:g?g(i):i.id})))||[]),e==="array"?(f==null?void 0:f.items)||[]:f},{manual:b,debounceWait:o.debounceWait||300,onError:y=>{Z([])}});return(0,E.useEffect)(()=>()=>{var y;C(),(y=M.current)==null||y.cancel()},[C]),{loading:P,dataList:W,cancelRequest:()=>{var y;C(),(y=M.current)==null||y.cancel()},fetchData:(y,A)=>O(y,A)}}function v(o){let{key:w,fetchDetail:m,getData:u,errorMsg:g,delay:b,manual:e=!0}=o,B=(0,E.useRef)(null),[M,W]=(0,E.useState)({}),{runAsync:Z,loading:O,cancel:P}=(0,d.Z)(async(y,A)=>{var I,R;(I=B.current)==null||I.cancel(),B.current=(0,_.$i)();let f=await m(y,{token:(R=B.current)==null?void 0:R.token,...A||{}});return b&&await new Promise(L=>{setTimeout(L,b)}),W(u?u(f,y):f),f},{manual:e,onSuccess:()=>{},onError:y=>{W({})}}),C=()=>{var y;P(),(y=B.current)==null||y.cancel()};return(0,E.useEffect)(()=>()=>{C()},[]),{loading:O,detailData:M,cancelRequest:C,fetchData:Z}}},37772:function(k,T,t){t.d(T,{Z:function(){return d}});var _=t(75271),E=t(7056);function d(){let[n,v]=(0,_.useState)(!1),o=(0,_.useRef)(!1),w=(0,E.Z)(()=>{v(!1),o.current=!1});return{loading:n,guard:(0,E.Z)(m=>{o.current||(o.current=!0,m())}),run:(0,E.Z)(async m=>{v(!0);try{await m()}finally{w()}}),release:w}}}}]);
