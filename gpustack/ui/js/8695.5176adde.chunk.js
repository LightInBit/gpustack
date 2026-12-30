(self.webpackChunk=self.webpackChunk||[]).push([[8695],{82654:function(z,b,e){"use strict";e.d(b,{Z:function(){return t}});var s=e(75271),m={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M533.2 492.3L277.9 166.1c-3-3.9-7.7-6.1-12.6-6.1H188c-6.7 0-10.4 7.7-6.3 12.9L447.1 512 181.7 851.1A7.98 7.98 0 00188 864h77.3c4.9 0 9.6-2.3 12.6-6.1l255.3-326.1c9.1-11.7 9.1-27.9 0-39.5zm304 0L581.9 166.1c-3-3.9-7.7-6.1-12.6-6.1H492c-6.7 0-10.4 7.7-6.3 12.9L751.1 512 485.7 851.1A7.98 7.98 0 00492 864h77.3c4.9 0 9.6-2.3 12.6-6.1l255.3-326.1c9.1-11.7 9.1-27.9 0-39.5z"}}]},name:"double-right",theme:"outlined"},o=m,a=e(93102);function i(){return i=Object.assign?Object.assign.bind():function(r){for(var x=1;x<arguments.length;x++){var E=arguments[x];for(var n in E)Object.prototype.hasOwnProperty.call(E,n)&&(r[n]=E[n])}return r},i.apply(this,arguments)}const f=(r,x)=>s.createElement(a.Z,i({},r,{ref:x,icon:o}));var t=s.forwardRef(f)},14514:function(z,b,e){"use strict";var s=e(57650),m=e(4814),o=e(75271);function a(){return a=Object.assign?Object.assign.bind():function(f){for(var h=1;h<arguments.length;h++){var t=arguments[h];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(f[r]=t[r])}return f},a.apply(this,arguments)}const i=(0,o.forwardRef)((f,h)=>{const{prefixCls:t="rc-checkbox",className:r,style:x,checked:E,disabled:n,defaultChecked:D=!1,type:I="checkbox",title:M,onChange:j,..._}=f,P=(0,o.useRef)(null),C=(0,o.useRef)(null),[L,W]=(0,s.Z)(D,E);(0,o.useImperativeHandle)(h,()=>({focus:O=>{var A;(A=P.current)==null||A.focus(O)},blur:()=>{var O;(O=P.current)==null||O.blur()},input:P.current,nativeElement:C.current}));const Z=(0,m.W)(t,r,{[`${t}-checked`]:L,[`${t}-disabled`]:n}),w=O=>{n||("checked"in f||W(O.target.checked),j==null||j({target:{...f,type:I,checked:O.target.checked},stopPropagation(){O.stopPropagation()},preventDefault(){O.preventDefault()},nativeEvent:O.nativeEvent}))};return o.createElement("span",{className:Z,title:M,style:x,ref:C},o.createElement("input",a({},_,{className:`${t}-input`,ref:P,onChange:w,disabled:n,checked:!!L,type:I})))});b.Z=i},21379:function(z,b,e){"use strict";e.d(b,{Z:function(){return A}});var s=e(75271),m=e(14514),o=e(87117),a=e(11149),i=e(4814),f=e(28674),h=e(82944),t=e(99425),r=e(13702),x=e(46882),E=e(51241),n=e(81228),D=e(91875),M=s.createContext(null),j=e(57711),_=e(55227);const P=(T,d)=>{const{prefixCls:l,children:c,indeterminate:p=!1,onMouseEnter:y,onMouseLeave:U,skipGroup:v=!1,disabled:S,rootClassName:H,className:X,style:N,classNames:J,styles:$,name:R,value:g,checked:u,defaultChecked:K,onChange:V,...Y}=T,{getPrefixCls:Q,direction:B,className:k,style:te,classNames:oe,styles:ae}=(0,x.dj)("checkbox"),G=s.useContext(M),{isFormItemInput:de}=s.useContext(D.aM),ue=s.useContext(E.Z),se=((G==null?void 0:G.disabled)||S)??ue,[pe,F]=(0,o.zk)(K,u);let ee=pe;const ne=(0,o.zX)(ie=>{F(ie.target.checked),V==null||V(ie),!v&&(G!=null&&G.toggleOption)&&G.toggleOption({label:c,value:g})});G&&!v&&(ee=G.value.includes(g));const re=s.useRef(null),me=(0,a.x1)(d,re);s.useEffect(()=>{if(!(v||!G))return G.registerValue(g),()=>{G.cancelValue(g)}},[g,v]),s.useEffect(()=>{var ie;(ie=re.current)!=null&&ie.input&&(re.current.input.indeterminate=p)},[p]);const q=Q("checkbox",l),ce=(0,n.Z)(q),[le,xe]=(0,j.ZP)(q,ce),ve={...Y},ge={...T,indeterminate:p,disabled:se,checked:ee},[fe,he]=(0,f.MW)([oe,J],[ae,$],{props:ge}),be=(0,i.W)(`${q}-wrapper`,{[`${q}-rtl`]:B==="rtl",[`${q}-wrapper-checked`]:ee,[`${q}-wrapper-disabled`]:se,[`${q}-wrapper-in-form-item`]:de},k,X,fe.root,H,xe,ce,le),Ee=(0,i.W)(fe.icon,{[`${q}-indeterminate`]:p},r.A,le),[_e,Ce]=(0,_.Z)(ve.onClick);return s.createElement(t.Z,{component:"Checkbox",disabled:se},s.createElement("label",{className:be,style:{...he.root,...te,...N},onMouseEnter:y,onMouseLeave:U,onClick:_e},s.createElement(m.Z,{...ve,name:!v&&G?G.name:R,checked:ee,onClick:Ce,onChange:ne,prefixCls:q,className:Ee,style:he.icon,disabled:se,ref:me,value:g}),(0,h.C_)(c)&&s.createElement("span",{className:(0,i.W)(`${q}-label`,fe.label),style:he.label},c)))};var L=s.forwardRef(P),W=e(84130),w=s.forwardRef((T,d)=>{const{defaultValue:l,children:c,options:p=[],prefixCls:y,className:U,rootClassName:v,style:S,onChange:H,role:X="group",...N}=T,{getPrefixCls:J,direction:$}=s.useContext(x.E_),[R,g]=s.useState(N.value||l||[]),[u,K]=s.useState([]);s.useEffect(()=>{"value"in N&&g(N.value||[])},[N.value]);const V=s.useMemo(()=>p.map(F=>typeof F=="string"||(0,h.hj)(F)?{label:F,value:F}:F),[p]),Y=F=>{K(ee=>ee.filter(ne=>ne!==F))},Q=F=>{K(ee=>[].concat((0,W.Z)(ee),[F]))},B=F=>{const ee=R.indexOf(F.value),ne=(0,W.Z)(R);ee===-1?ne.push(F.value):ne.splice(ee,1),"value"in N||g(ne),H==null||H(ne.filter(re=>u.includes(re)).sort((re,me)=>{const q=V.findIndex(le=>le.value===re),ce=V.findIndex(le=>le.value===me);return q-ce}))},k=J("checkbox",y),te=`${k}-group`,oe=(0,n.Z)(k),[ae,G]=(0,j.ZP)(k,oe),de=(0,o.CE)(N,["value","disabled"]),ue=p.length?V.map(F=>s.createElement(L,{prefixCls:k,key:F.value.toString(),disabled:"disabled"in F?F.disabled:N.disabled,value:F.value,checked:R.includes(F.value),onChange:F.onChange,className:(0,i.W)(`${te}-item`,F.className),style:F.style,title:F.title,id:F.id,required:F.required},F.label)):c,se=s.useMemo(()=>({toggleOption:B,value:R,disabled:N.disabled,name:N.name,registerValue:Q,cancelValue:Y}),[B,R,N.disabled,N.name,Q,Y]),pe=(0,i.W)(te,{[`${te}-rtl`]:$==="rtl"},U,v,G,oe,ae);return s.createElement("div",{className:pe,style:S,role:X,...de,ref:d},s.createElement(M.Provider,{value:se},ue))});const O=L;O.Group=w,O.__ANT_CHECKBOX=!0;var A=O},57711:function(z,b,e){"use strict";e.d(b,{C2:function(){return h}});var s=e(22449),m=e(27618),o=e(29059),a=e(67902),i=e(30697);const f=t=>{const{checkboxCls:r,checkboxSize:x,lineWidth:E}=t,n=`${r}-wrapper`;return[{[`${r}-group`]:{...(0,m.Wf)(t),display:"inline-flex",flexWrap:"wrap",columnGap:t.marginXS,[`> ${t.antCls}-row`]:{flex:1}},[n]:{...(0,m.Wf)(t),display:"inline-flex",alignItems:"baseline",cursor:"pointer","&:after":{display:"inline-block",width:0,overflow:"hidden",content:"'\\a0'"},[`& + ${n}`]:{marginInlineStart:0},[`&${n}-in-form-item`]:{'input[type="checkbox"]':{width:14,height:14}}},[r]:{...(0,m.Wf)(t),position:"relative",whiteSpace:"nowrap",lineHeight:1,cursor:"pointer",alignSelf:"center",boxSizing:"border-box",display:"block",width:x,height:x,direction:"ltr",backgroundColor:t.colorBgContainer,border:`${(0,s.bf)(E)} ${t.lineType} ${t.colorBorder}`,borderRadius:t.borderRadiusSM,borderCollapse:"separate",transition:`all ${t.motionDurationSlow}`,flex:"none",...(0,o.o)(),"&:after":{boxSizing:"border-box",position:"absolute",top:`calc(${x} / 2 - ${E})`,insetInlineStart:`calc(${x} / 4 - ${E})`,display:"table",width:t.calc(x).div(14).mul(5).equal(),height:t.calc(x).div(14).mul(8).equal(),border:`${(0,s.bf)(t.lineWidthBold)} solid ${t.colorWhite}`,borderTop:0,borderInlineStart:0,transform:"rotate(45deg) scale(0) translate(-50%,-50%)",opacity:0,content:'""',transition:`all ${t.motionDurationFast} ${t.motionEaseInBack}, opacity ${t.motionDurationFast}`,...(0,o.o)()},[`${r}-input`]:{position:"absolute",inset:`calc(-1 * (${E}))`,zIndex:1,cursor:"pointer",opacity:0,margin:0},[`&:has(${r}-input:focus-visible)`]:(0,m.oN)(t),"& + span":{paddingInlineStart:t.paddingXS,paddingInlineEnd:t.paddingXS}}},{[`
        ${n}:not(${n}-disabled),
        ${r}:not(${r}-disabled)
      `]:{[`&:hover ${r}`]:{borderColor:t.colorPrimary}},[`${n}:not(${n}-disabled)`]:{[`&:hover ${r}-checked:not(${r}-disabled)`]:{backgroundColor:t.colorPrimaryHover,borderColor:"transparent"}}},{[`${r}-checked`]:{backgroundColor:t.colorPrimary,borderColor:t.colorPrimary,"&:after":{opacity:1,transform:"rotate(45deg) scale(1) translate(-50%,-50%)",transition:`all ${t.motionDurationMid} ${t.motionEaseOutBack} ${t.motionDurationFast}`,...(0,o.o)()},[`&:not(${r}-disabled):hover`]:{backgroundColor:t.colorPrimaryHover,borderColor:"transparent"}}},{[r]:{"&-indeterminate":{backgroundColor:t.colorBgContainer,borderColor:t.colorBorder,"&:after":{top:"50%",insetInlineStart:"50%",width:t.calc(t.fontSizeLG).div(2).equal(),height:t.calc(t.fontSizeLG).div(2).equal(),backgroundColor:t.colorPrimary,border:0,transform:"translate(-50%, -50%) scale(1)",opacity:1,content:'""'},"&:hover":{backgroundColor:t.colorBgContainer,borderColor:t.colorPrimary}}}},{[`${n}-disabled`]:{cursor:"not-allowed"},[`${r}-disabled`]:{[`&, ${r}-input`]:{cursor:"not-allowed",pointerEvents:"none"},background:t.colorBgContainerDisabled,borderColor:t.colorBorder,"&:after":{borderColor:t.colorTextDisabled},"& + span":{color:t.colorTextDisabled},[`&${r}-indeterminate::after`]:{background:t.colorTextDisabled}}}]};function h(t,r){const x=(0,a.IX)(r,{checkboxCls:`.${t}`,checkboxSize:r.controlInteractiveSize});return f(x)}b.ZP=(0,i.I$)("Checkbox",(t,{prefixCls:r})=>[h(r,t)])},55227:function(z,b,e){"use strict";e.d(b,{Z:function(){return o}});var s=e(75271),m=e(69393);function o(a){const i=s.useRef(null),f=()=>{m.Z.cancel(i.current),i.current=null};return[()=>{f(),i.current=(0,m.Z)(()=>{i.current=null})},r=>{i.current&&(r.stopPropagation(),f()),a==null||a(r)}]}},11129:function(z,b,e){"use strict";e.d(b,{Z:function(){return T}});var s=e(75271),m=e(87117),o=e(4814),a=e(25309),i=e(76640),f=e(82944),h=e(46882),t=e(30697),r=e(67902);const x=["wrap","nowrap","wrap-reverse"],E=["flex-start","flex-end","start","end","center","space-between","space-around","space-evenly","stretch","normal","left","right"],n=["center","start","end","flex-start","flex-end","self-start","self-end","baseline","normal","stretch"],D=(d,l)=>{const c=l.wrap===!0?"wrap":l.wrap;return{[`${d}-wrap-${c}`]:c&&x.includes(c)}},I=(d,l)=>{const c={};return n.forEach(p=>{c[`${d}-align-${p}`]=l.align===p}),c[`${d}-align-stretch`]=!l.align&&!!l.vertical,c},M=(d,l)=>{const c={};return E.forEach(p=>{c[`${d}-justify-${p}`]=l.justify===p}),c};var _=(d,l)=>(0,o.W)({...D(d,l),...I(d,l),...M(d,l)});const P=d=>{const{componentCls:l}=d;return{[l]:{display:"flex",margin:0,padding:0,"&-vertical":{flexDirection:"column"},"&-rtl":{direction:"rtl"},"&:empty":{display:"none"}}}},C=d=>{const{componentCls:l}=d;return{[l]:{"&-gap-small":{gap:d.flexGapSM},"&-gap-medium, &-gap-middle":{gap:d.flexGap},"&-gap-large":{gap:d.flexGapLG}}}},L=d=>{const{componentCls:l}=d,c={};return x.forEach(p=>{c[`${l}-wrap-${p}`]={flexWrap:p}}),c},W=d=>{const{componentCls:l}=d,c={};return n.forEach(p=>{c[`${l}-align-${p}`]={alignItems:p}}),c},Z=d=>{const{componentCls:l}=d,c={};return E.forEach(p=>{c[`${l}-justify-${p}`]={justifyContent:p}}),c},w=()=>({});var O=(0,t.I$)("Flex",d=>{const{paddingXS:l,padding:c,paddingLG:p}=d,y=(0,r.IX)(d,{flexGapSM:l,flexGap:c,flexGapLG:p});return[P(y),C(y),L(y),W(y),Z(y)]},w,{resetStyle:!1}),T=s.forwardRef((d,l)=>{const{prefixCls:c,rootClassName:p,className:y,style:U,flex:v,gap:S,vertical:H,orientation:X,component:N="div",children:J,...$}=d,{flex:R,direction:g,getPrefixCls:u}=s.useContext(h.E_),K=u("flex",c),[V,Y]=O(K),[,Q]=(0,i.R)(X,H??(R==null?void 0:R.vertical)),B=(0,o.W)(y,p,R==null?void 0:R.className,K,V,Y,_(K,{...d,vertical:Q}),{[`${K}-rtl`]:g==="rtl",[`${K}-gap-${S}`]:(0,a.n)(S),[`${K}-vertical`]:Q}),k={...R==null?void 0:R.style,...U};return(0,f.C_)(v)&&(k.flex=v),(0,f.C_)(S)&&!(0,a.n)(S)&&(k.gap=S),s.createElement(N,{ref:l,className:B,style:k,...(0,m.CE)($,["justify","wrap","align"])},J)})},63469:function(z,b,e){var s=e(89120),m=e(89460),o="Expected a function";function a(i,f,h){var t=!0,r=!0;if(typeof i!="function")throw new TypeError(o);return m(h)&&(t="leading"in h?!!h.leading:t,r="trailing"in h?!!h.trailing:r),s(i,f,{leading:t,maxWait:f,trailing:r})}z.exports=a},51830:function(z,b,e){"use strict";e.d(b,{Z:function(){return r}});var s=e(41036),m=e(61083),o=e(75271),a=e(52676),i=e(56965),f=i.ZP.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  width: 100%;
`,h=i.ZP.div`
  flex: 1;
  min-height: 0;
  position: relative;
  overflow-y: auto;
`,t=i.ZP.div`
  padding-block: 0;
  background-color: var(--ant-color-bg-elevated);
`,r=({children:x,footer:E,maxHeight:n,styles:D={}})=>{let I=o.useRef(null),M=o.useRef(null),j=o.useRef(null),[_,P]=o.useState(null),[C]=o.useState(()=>({initialized:d=>{var l,c;P(((c=(l=d==null?void 0:d.elements)==null?void 0:l.call(d))==null?void 0:c.viewport)??null)},destroyed:()=>{P(null)}})),{initialize:L,instance:W,scrollEventElement:Z,scrollToBottom:w,scrollToTarget:O,getScrollElementScrollableHeight:A}=(0,s.Z)({options:{scrollbars:{autoHide:"move"}},events:C});o.useEffect(()=>{I.current&&L(I.current)},[]);let T=(0,o.useCallback)(d=>{j.current.style.paddingBottom=`${d}px`},[]);return(0,a.jsx)(m.C.Provider,{value:{scroller:I,osInstance:W,scrollEventElement:Z,getScrollElementScrollableHeight:A,scrollToBottom:w,scrollToTarget:O,setSScrollContentPaddingBottom:T,viewportElement:_},children:(0,a.jsxs)(f,{style:{height:n||"100%",...D.wrapper},children:[(0,a.jsx)(h,{ref:I,style:{padding:"16px 24px",...D.container},children:(0,a.jsx)("div",{ref:j,children:x})}),E&&(0,a.jsx)(t,{ref:M,children:E})]})})}},61083:function(z,b,e){"use strict";e.d(b,{C:function(){return m},f:function(){return o}});var s=e(75271),m=(0,s.createContext)({}),o=()=>{let a=(0,s.useContext)(m);if(!a)throw Error("useColumnWrapperContext must be used within a WrapperProvider");return a}},77345:function(z,b,e){"use strict";e.d(b,{Z:function(){return P}});var s=e(31985),m=e(604),o=e(75271),a=e(52676),i=e(89334),f=e(36685),h=e(26578),t=e(94232),r=e(59362),x=e(83443),E=e(21379),n=e(14792),D=e(52745),I=e(1109),M=(0,I.kc)(({css:C})=>({"confirm-modal-content":C`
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
  `})),j=C=>(0,o.forwardRef)((L,W)=>{let Z=(0,s.Z)(),{styles:w}=M(),{token:O}=i.default.useToken(),{saveScrollHeight:A,restoreScrollHeight:T}=(0,m.Z)(),[d,l]=(0,o.useState)(!1),[c,p]=(0,o.useState)({checked:!1}),[y,U]=(0,o.useState)(!1),[v,S]=(0,o.useState)({}),H=$=>{var R;A(),S({...$,showSuccess:$.showSuccess??C.showSuccess,okButtonProps:{danger:C.danger,...$.okButtonProps}}),p({checked:((R=$.checkConfig)==null?void 0:R.defautlChecked)||!1}),l(!0)},X=()=>{l(!1),T()},N=()=>{var $;l(!1),($=v.onCancel)==null||$.call(v),T()},J=async()=>{var $;try{U(!0);let R=await(($=v.onOk)==null?void 0:$.call(v)),g=!Array.isArray(R)||R.every(u=>(u==null?void 0:u.status)==="fulfilled");v.showSuccess&&g&&f.ZP.success(Z.formatMessage({id:"common.message.success"}))}catch{}finally{l(!1),U(!1),T()}};return(0,o.useImperativeHandle)(W,()=>({show:H,hide:X,configuration:c})),(0,a.jsxs)(h.Z,{style:{top:"20%"},open:d,onOk:J,onCancel:N,destroyOnHidden:!1,closeIcon:!1,mask:{closable:!1},keyboard:!1,width:460,styles:{container:{borderRadius:"var(--border-radius-modal)"},footer:{marginTop:"20px"}},footer:(0,a.jsxs)(t.Z,{size:16,children:[v.showCancel!==!1&&(0,a.jsx)(r.ZP,{style:{minWidth:88},...v.cancelButtonProps,onClick:N,children:v.cancelText?Z.formatMessage({id:v.cancelText}):Z.formatMessage({id:"common.button.cancel"})}),v.showOk!==!1&&(0,a.jsx)(r.ZP,{type:"primary",style:{minWidth:88},...v.okButtonProps,onClick:J,loading:y,children:v.okText?Z.formatMessage({id:v.okText}):Z.formatMessage({id:C.okText})})]}),children:[(0,a.jsx)("div",{className:w["confirm-modal-content"],children:(0,a.jsxs)("span",{className:"title",children:[(0,a.jsx)(D.Z,{}),(0,a.jsx)("span",{children:v.title?Z.formatMessage({id:v.title}):Z.formatMessage({id:C.title})})]})}),(0,a.jsx)("div",{className:w.content,dangerouslySetInnerHTML:{__html:v.content?Z.formatMessage({id:v.operation||""},{type:Z.formatMessage({id:v.content}),name:v.name}):""}}),v.checkConfig&&(0,a.jsx)("div",{className:w.checkboxWrapper,children:(0,a.jsx)(x.ZP,{theme:{components:{Checkbox:{colorPrimary:O.colorWarning,colorPrimaryHover:O.colorWarningHover,colorPrimaryBorder:O.colorWarningBorder,colorWhite:O.colorText}}},children:(()=>{var R;let $=(0,a.jsx)(E.Z,{checked:c.checked,disabled:v.checkConfig.disabled,onChange:g=>{var u;(u=v.checkConfig)!=null&&u.disabled||p({checked:g.target.checked})},children:(0,a.jsx)("span",{className:"check-text",children:Z.formatMessage({id:(R=v.checkConfig)==null?void 0:R.checkText})})});return v.checkConfig.tooltip?(0,a.jsx)(n.Z,{title:Z.formatMessage({id:v.checkConfig.tooltip}),children:(0,a.jsx)("span",{style:{display:"inline-flex"},children:$})}):$})()})}),v.tips&&(0,a.jsx)("div",{className:w.checkboxWrapper,children:(0,a.jsx)("span",{className:"check-text",children:v.tips})})]})}),_=j({title:"common.button.confirm",okText:"common.button.confirm",danger:!1,showSuccess:!1}),P=j({title:"common.title.delete.confirm",okText:"common.button.delete",danger:!0,showSuccess:!0})},92882:function(z,b,e){"use strict";e.d(b,{Z:function(){return t}});var s=e(51830),m=e(43493),o=e(85775),a=e(75271),i=e(52676),f=e(74330),h={padding:"16px 24px 8px",display:"flex",justifyContent:"flex-end"},t=({title:r,open:x,onCancel:E,onSubmit:n,children:D,width:I=600,subTitle:M,footer:j,loading:_,dismissible:P=!1})=>(0,i.jsx)(o.Z,{title:(0,i.jsxs)(i.Fragment,{children:[r,M&&(0,i.jsx)(f.Z,{variant:"outlined",style:{fontSize:12,fontWeight:400,marginLeft:8,borderRadius:4,borderColor:"var(--ant-color-border-secondary)",color:"var(--ant-color-text-secondary)"},children:M})]}),open:x,onClose:E,destroyOnHidden:!0,mask:{closable:P},keyboard:P,styles:{wrapper:{width:I}},footer:!1,children:(0,i.jsx)(s.Z,{styles:{container:{paddingBlock:0}},footer:j??(0,i.jsx)(m.Z,{onOk:n,onCancel:E,loading:_,style:h}),children:D})})},98058:function(z,b,e){"use strict";e.d(b,{Z:function(){return t}});var s=e(87756),m=e(52869),o=e(16763),a=e(75271),i=e(52676),f=e(68195),h=e(8118),t=r=>{var d,l,c;let{label:x,placeholder:E,required:n,description:D,isInFormItems:I=!0,alwaysFocus:M=!1,...j}=r,[_,P]=(0,a.useState)(!1),C=(0,a.useRef)(null),L="",W=(c=(l=(d=f.Z)==null?void 0:d.Item)==null?void 0:l.useStatus)==null?void 0:c.call(l);L=r.status||(I?W==null?void 0:W.status:"")||"",(0,a.useEffect)(()=>{(0,s.JL)(r.value)&&P(!0)},[r.value]);let Z=()=>{var p,y;!r.disabled&&!_&&((y=(p=C.current)==null?void 0:p.focus)==null||y.call(p,{cursor:"end"}),P(!0))},w=p=>{var y;(y=r.onChange)==null||y.call(r,p)},O=p=>{var y;P(!0),(y=r.onFocus)==null||y.call(r,p)},A=p=>{var y,U;(y=C.current)!=null&&y.value||(P(!1),(U=r.onBlur)==null||U.call(r,p))},T=p=>{var y;(y=r.onInput)==null||y.call(r,p)};return(0,i.jsx)(o.Z,{children:(0,i.jsx)(m.Z,{status:L,label:x,isFocus:M||_,required:n,description:D,disabled:r.disabled,onClick:Z,className:"seal-input-number",children:(0,i.jsx)(h.Z,{...j,placeholder:E,ref:C,autoComplete:"off",onFocus:O,onBlur:A,onInput:T,onChange:w})})})}},84801:function(z,b,e){"use strict";e.d(b,{Z:function(){return E}});var s=e(52869),m=e(16763),o=e(98058),a=e(75271),i=e(52676),f=e(68195),h=e(77772),t=n=>{var p,y,U;let{label:D,placeholder:I,required:M,description:j,isInFormItems:_=!0,alwaysFocus:P=!1,...C}=n,[L,W]=(0,a.useState)(!1),Z=(0,a.useRef)(null),w="",O=(U=(y=(p=f.Z)==null?void 0:p.Item)==null?void 0:y.useStatus)==null?void 0:U.call(y);w=n.status||(_?O==null?void 0:O.status:"")||"",(0,a.useEffect)(()=>{n.value&&W(!0)},[n.value]);let A=()=>{var v,S;!n.disabled&&!L&&((S=(v=Z.current)==null?void 0:v.focus)==null||S.call(v),W(!0))},T=v=>{var S;(S=n.onChange)==null||S.call(n,v)},d=v=>{var S;W(!0),(S=n.onFocus)==null||S.call(n,v)},l=v=>{var S,H,X;(H=(S=Z.current)==null?void 0:S.input)!=null&&H.value||(W(!1),(X=n.onBlur)==null||X.call(n,v))},c=(...v)=>{var S;(S=n.onSearch)==null||S.call(n,...v)};return(0,i.jsx)(m.Z,{children:(0,i.jsx)(s.Z,{status:w,label:D,isFocus:P||L,required:M,description:j,disabled:n.disabled,onClick:A,children:(0,i.jsx)(h.default.Search,{...C,ref:Z,autoComplete:"off",onFocus:d,onBlur:l,onSearch:c,onChange:T})})})},r=e(26240),x=e(75381),E={TextArea:x.Z,Input:n=>{var J,$,R;let{label:D,placeholder:I,required:M,description:j,isInFormItems:_=!0,variant:P,addAfter:C,checkStatus:L,trim:W=!0,loading:Z,labelExtra:w,style:O,alwaysFocus:A=!1,...T}=n,[d,l]=(0,a.useState)(!1),c=A||d,p=(0,a.useRef)(null),y="",U=(R=($=(J=f.Z)==null?void 0:J.Item)==null?void 0:$.useStatus)==null?void 0:R.call($);y=n.status||(_?U==null?void 0:U.status:"")||"",(0,a.useEffect)(()=>{n.value&&l(!0)},[n.value]);let v=()=>{var g,u;!n.disabled&&!d&&((u=(g=p.current)==null?void 0:g.focus)==null||u.call(g,{cursor:"end"}),l(!0))},S=g=>{var u,K,V;W&&(g.target.value=(K=(u=g.target.value)==null?void 0:u.trim)==null?void 0:K.call(u)),(V=n.onChange)==null||V.call(n,g)},H=g=>{var u;l(!0),(u=n.onFocus)==null||u.call(n,g)},X=g=>{var u,K,V,Y,Q,B;(K=(u=p.current)==null?void 0:u.input)!=null&&K.value||l(!1),W||(g.target.value=(Y=(V=g.target.value)==null?void 0:V.trim)==null?void 0:Y.call(V),(Q=n.onChange)==null||Q.call(n,g)),(B=n.onBlur)==null||B.call(n,g)},N=g=>{var u;(u=n.onInput)==null||u.call(n,g)};return(0,i.jsx)(m.Z,{style:O,children:(0,i.jsx)(s.Z,{status:L||y,label:D,labelExtra:w,isFocus:c,required:M,description:j,disabled:n.disabled,addAfter:C,hasPrefix:!!n.prefix,onClick:v,children:(0,i.jsx)(h.default,{...T,autoComplete:T.autoComplete||"off",placeholder:c||!D?I:"",ref:p,onInput:N,onFocus:H,onBlur:X,onChange:S})})})},Password:r.Z,Number:o.Z,Search:t}},26240:function(z,b,e){"use strict";e.d(b,{Z:function(){return h}});var s=e(52869),m=e(16763),o=e(75271),a=e(52676),i=e(68195),f=e(77772),h=t=>{var A,T,d;let{label:r,placeholder:x,required:E,description:n,isInFormItems:D=!0,alwaysFocus:I=!1,...M}=t,[j,_]=(0,o.useState)(!1),P=(0,o.useRef)(null),C="",L=(d=(T=(A=i.Z)==null?void 0:A.Item)==null?void 0:T.useStatus)==null?void 0:d.call(T);C=t.status||(D?L==null?void 0:L.status:"")||"",(0,o.useEffect)(()=>{t.value&&_(!0)},[t.value]);let W=()=>{var l,c;!t.disabled&&!j&&((c=(l=P.current)==null?void 0:l.focus)==null||c.call(l,{cursor:"all"}),_(!0))},Z=l=>{var c,p,y;l.target.value=(p=(c=l.target.value)==null?void 0:c.trim)==null?void 0:p.call(c),(y=t.onChange)==null||y.call(t,l)},w=l=>{var c;_(!0),(c=t.onFocus)==null||c.call(t,l)},O=l=>{var c,p,y,U,v;l.target.value=(p=(c=l.target.value)==null?void 0:c.trim)==null?void 0:p.call(c),(U=(y=P.current)==null?void 0:y.input)!=null&&U.value||_(!1),(v=t.onBlur)==null||v.call(t,l)};return(0,a.jsx)(m.Z,{children:(0,a.jsx)(s.Z,{status:C,label:r,isFocus:I||j,required:E,description:n,disabled:t.disabled,labelExtra:t.labelExtra,hasPrefix:!!t.prefix,onClick:W,children:(0,a.jsx)(f.default.Password,{...M,autoComplete:M.autoComplete||"new-password",ref:P,className:"seal-input-password",onFocus:w,onBlur:O,onChange:Z})})})}},8815:function(z,b,e){"use strict";e.d(b,{Z:function(){return E}});var s=e(31985),m=e(87756),o=e(92029),a=e(52869),i=e(69300),f=e(43526),h=e(81764),t=e(75271),r=e(52676),x=e(68195),E=n=>{var J,$,R;let{label:D,placeholder:I,children:M,required:j,description:_,options:P,allowNull:C,isInFormItems:L=!0,notFoundContent:W=null,loading:Z,footer:w,alwaysFocus:O=!1,styles:A,...T}=n,d=(0,s.Z)(),[l,c]=(0,t.useState)(!1),p=(0,t.useRef)(null),y="",U=(R=($=(J=x.Z)==null?void 0:J.Item)==null?void 0:$.useStatus)==null?void 0:R.call($);y=n.status||(L?U==null?void 0:U.status:"")||"";let v=(0,t.useMemo)(()=>P!=null&&P.length?(0,h.cloneDeep)(P).map(g=>(g.locale&&(g.label=d.formatMessage({id:g.label})),g)):[],[P,d]);(0,t.useEffect)(()=>{((0,m.JL)(n.value)||C&&(n.value===null||n.value===void 0))&&c(!0)},[n.value,C]);let S=()=>{var g,u;!n.disabled&&!l&&((u=(g=p.current)==null?void 0:g.focus)==null||u.call(g),c(!0))},H=(g,u)=>{var K;(0,m.JL)(g)||C&&g===null?c(!0):c(!1),(K=n.onChange)==null||K.call(n,g||null,u)},X=g=>{var u;c(!0),(u=n.onFocus)==null||u.call(n,g)},N=g=>{var u;C&&n.value===null?c(!0):n.value||c(!1),(u=n.onBlur)==null||u.call(n,g)};return(0,r.jsx)(i.Z,{children:(0,r.jsx)(a.Z,{className:"seal-select-wrapper",status:y,label:D,isFocus:O||l,required:j,description:_,disabled:n.disabled,onClick:S,children:(0,r.jsx)(f.Z,{...T,styles:A,placeholder:I,footer:w,ref:p,options:M?void 0:v,onFocus:X,onBlur:N,onChange:H,notFoundContent:(0,r.jsx)(o.Z,{loading:Z,notFoundContent:W}),children:M})})})}},75381:function(z,b,e){"use strict";e.d(b,{Z:function(){return r}});var s=e(52869),m=e(16763),o=e(75271),a=e(52676),i=e(68195),f=e(77772),h=e(56965),t=h.ZP.div.attrs({className:"seal-textarea-label"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-bottom: 2px;
  background-color: var(--ant-color-bg-container);
`,r=x=>{var $,R,g;let{label:E,placeholder:n,onChange:D,onFocus:I,onBlur:M,onInput:j,style:_,required:P,isInFormItems:C=!0,description:L,variant:W,extra:Z,addAfter:w,trim:O,scaleSize:A,alwaysFocus:T,...d}=x,[l,c]=(0,o.useState)(!1),p=(0,o.useRef)(null),y="",U=(g=(R=($=i.Z)==null?void 0:$.Item)==null?void 0:R.useStatus)==null?void 0:g.call(R);y=x.status||(C?U==null?void 0:U.status:"")||"",(0,o.useEffect)(()=>{x.value&&c(!0)},[x.value]);let v=(0,o.useMemo)(()=>{let u=x.autoSize||{minRows:2,maxRows:5};return A?l?u:{minRows:1,maxRows:1}:u},[x.autoSize,l,A]),S=()=>{var u,K;!x.disabled&&!l&&((K=(u=p.current)==null?void 0:u.focus)==null||K.call(u,{cursor:"all"}),c(!0))},H=u=>{D==null||D(u)},X=u=>{c(!0),I==null||I(u)},N=u=>{var K,V,Y;(Y=(V=(K=p.current)==null?void 0:K.resizableTextArea)==null?void 0:V.textArea)!=null&&Y.value||c(!1),M==null||M(u)},J=u=>{j==null||j(u)};return(0,a.jsx)(m.Z,{className:"textarea-input-wrapper",children:(0,a.jsx)(s.Z,{status:y,label:E&&(0,a.jsx)(t,{children:E}),isFocus:T||l,required:P,description:L,className:"seal-textarea-wrapper",extra:Z,disabled:x.disabled,addAfter:w,onClick:S,children:(0,a.jsx)(f.default.TextArea,{...d,placeholder:n,spellCheck:d.spellCheck??!1,autoSize:v,ref:p,style:{..._},className:"seal-textarea",onFocus:X,onBlur:N,onInput:J,onChange:u=>H(u)})})})}},16763:function(z,b,e){"use strict";e.d(b,{Z:function(){return o}});var s="transparent",m=e(56965),o=m.ZP.div`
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
    background-color: ${s};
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
    background-color: ${s};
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
`},69300:function(z,b,e){"use strict";e.d(b,{Z:function(){return m}});var s=e(56965),m=s.ZP.div`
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
`},66294:function(z,b,e){"use strict";e.d(b,{Z:function(){return x}});var s=e(31985),m=e(16689),o=e(75271),a=e(52676),i=e(59362),f=e(56643),h=e(56965),t=h.ZP.div`
  position: relative;
  padding: 14px;
  padding-top: 34px;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius-lg);
  display: flex;
  width: 100%;
  flex-direction: column;
  .label {
    position: absolute;
    left: 16px;
    line-height: 1;
    top: 12px;
    color: var(--ant-color-text-tertiary);
  }
`,r=h.ZP.div`
  margin-top: 8px;
`,x=({required:E,children:n,label:D,description:I,labelExtra:M,onAdd:j,btnText:_,disabled:P,button:C,styles:L})=>{let W=(0,s.Z)();return(0,a.jsxs)(t,{style:L==null?void 0:L.wrapper,children:[D&&(0,a.jsx)("span",{className:"label",children:(0,a.jsx)(m.Z,{required:E,label:D,description:I,labelExtra:M})}),n,!P&&(0,a.jsx)(r,{children:C||(0,a.jsxs)(i.ZP,{variant:"filled",color:"default",block:!0,onClick:j,style:{borderRadius:"var(--border-radius-base)"},children:[(0,a.jsx)(f.Z,{className:"font-size-14"}),_||W.formatMessage({id:"common.button.addSelector"})]})})]})}},77626:function(z,b,e){"use strict";e.d(b,{Z:function(){return t}});var s=e(66294),m=e(75271),o=e(52676),a=e(59362),i=e(4827),f=e(56965),h=f.ZP.div`
  display: flex;
  margin-bottom: 12px;
  align-items: center;
  justify-content: flex-start;

  .seprator {
    display: flex;
    flex: none;
    width: 12px;
    align-items: center;
    justify-content: center;
    color: var(--ant-color-text-tertiary);
  }

  .btn {
    width: 24px;
    margin-left: 10px;
    flex: none;
  }
`,t=({dataList:r,label:x,description:E,disabled:n,btnText:D,children:I,onDelete:M,onAdd:j,styles:_})=>(0,o.jsx)(s.Z,{styles:{wrapper:_==null?void 0:_.wrapper},label:x,description:E,onAdd:j,disabled:n,btnText:D,children:r.map((P,C)=>(0,o.jsxs)(h,{className:"item-container",style:{..._==null?void 0:_.item,...n&&C===r.length-1?{marginBottom:0}:{}},children:[I==null?void 0:I(P,C),!n&&(0,o.jsx)(a.ZP,{size:"small",className:"btn",type:"default",shape:"circle",style:_==null?void 0:_.delBtn,onClick:()=>M==null?void 0:M(C,P),children:(0,o.jsx)(i.Z,{})})]},C))})},43493:function(z,b,e){"use strict";e.d(b,{Z:function(){return t}});var s=e(31985),m=e(75271),o=e(52676),a=e(94232),i=e(59362),f=e(56965),h=f.ZP.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Across-group: the description/extra slot on the left vs the button group on
     the right. Has to stay clearly wider than the 16 inside the button group,
     which 20 no longer was. */
  gap: 24px;
`,t=({onOk:r,onCancel:x,cancelText:E,okText:n,okBtnProps:D,cancelBtnProps:I,loading:M,htmlType:j="button",style:_,showOkBtn:P=!0,styles:C,description:L,extra:W,showCancelBtn:Z=!0,form:w})=>{let O=(0,s.Z)();return(0,o.jsxs)(h,{style:{...C==null?void 0:C.wrapper},children:[(0,o.jsx)("div",{children:L}),(0,o.jsxs)(a.Z,{size:16,style:{..._},children:[Z&&(0,o.jsx)(i.ZP,{onClick:x,style:{minWidth:"88px"},...I,children:E||O.formatMessage({id:"common.button.cancel"})}),W,P&&(0,o.jsx)(i.ZP,{type:"primary",onClick:r,style:{minWidth:"88px"},loading:M,htmlType:j,...D,children:n||O.formatMessage({id:"common.button.save"})})]})]})}},73501:function(z,b,e){"use strict";e.d(b,{Z:function(){return t}});var s=e(32771),m=e(75271),o=e(52676),a=e(74330),i=e(1109),f=e(82187),h=(0,i.kc)(({css:r})=>({themeTag:r`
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
    `})),t=({opacity:r,style:x,children:E,ghost:n,className:D,...I})=>{let{config:M}=(0,s.Z)(),{isDarkTheme:j}=M,{styles:_}=h();return(0,o.jsx)(a.Z,{variant:"outlined",style:{...x,opacity:j?1:r},...I,className:f(_.themeTag,D,{"tag-ghost":n}),children:E})};t.displayName="ThemeTag"},94824:function(z,b,e){"use strict";e.d(b,{Z:function(){return x}});var s=e(75271),m=e(52676),o=e(82187),a=e(56965),i=a.ZP.div.attrs({className:"template-card-wrapper"})`
  overflow: hidden;
  display: flex;
  padding: 16px 16px;
  justify-content: flex-start;
  align-items: center;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius-lg);
  cursor: default;
  width: 100%;
  &.clickable:hover:not(.disabled) {
    background-color: var(--ant-color-fill-tertiary);
    transition: background-color 0.2s ease;
  }

  &.hoverable:hover:not(.disabled) {
    background-color: var(--ant-color-fill-tertiary);
    transition: background-color 0.2s ease;
  }

  &.ghost {
    background-color: transparent;
  }

  &.active {
    background-color: var(--ant-color-fill-tertiary);
  }

  &.clickable:not(.disabled) {
    cursor: pointer;
  }

  // Keyboard users need to SEE the tab stop the role/tabIndex above created.
  // focus-visible rather than focus, so the ring stays off mouse clicks.
  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: 2px;
  }

  &.disabled {
    cursor: default;
    opacity: 0.6;
    pointer-events: none;
    border-style: dashed;
  }
`,f=a.ZP.div.attrs({className:"template-card-content"})`
  width: 100%;
  flex: 1;
  color: var(--ant-color-text-tertiary);
`,h=a.ZP.div.attrs({className:"template-card-inner"})`
  display: flex;
  width: 100%;
  flex-direction: column;
  justify-content: flex-start;
  gap: 8px;
  height: 100%;
`,t=a.ZP.div.attrs({className:"template-card-icon"})`
  display: flex;
  align-items: center;
  margin-right: 16px;
  font-size: 32px;
`,r=a.ZP.div.attrs({className:"template-card-header"})`
  font-weight: var(--font-weight-medium);
  font-size: var(--font-size-base);
  display: flex;
  align-items: center;
  justify-content: space-between;
`,x=E=>{let{className:n,height:D,children:I,clickable:M=!0,ghost:j=!1,header:_,footer:P,icon:C,active:L,disabled:W,hoverable:Z,onClick:w}=E,O=()=>{W||!M||(w==null||w())},A=M&&!W;return(0,m.jsxs)(i,{className:o(n,{clickable:M,hoverable:Z,active:L,disabled:W,ghost:j}),style:{height:D||"180px"},onClick:O,role:A?"button":void 0,tabIndex:A?0:void 0,onKeyDown:A?T=>{A&&(T.key!=="Enter"&&T.key!==" "||T.target===T.currentTarget&&(T.preventDefault(),w==null||w()))}:void 0,children:[C&&(0,m.jsx)(t,{children:C}),(0,m.jsxs)(h,{children:[_&&(0,m.jsx)(r,{children:_}),I&&(0,m.jsx)(f,{children:I}),P]})]})}},78493:function(z,b,e){"use strict";e.d(b,{Z:function(){return O}});var s=e(31985),m=e(35633),o=e(75271),a=e(52676),i=e(58230),f=e(33935),h=e(36685),t=e(59362),r=e(76756),x={icon:{tag:"svg",attrs:{"fill-rule":"evenodd",viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M880 912H144c-17.7 0-32-14.3-32-32V144c0-17.7 14.3-32 32-32h360c4.4 0 8 3.6 8 8v56c0 4.4-3.6 8-8 8H184v656h656V520c0-4.4 3.6-8 8-8h56c4.4 0 8 3.6 8 8v360c0 17.7-14.3 32-32 32zM653.3 424.6l52.2 52.2a8.01 8.01 0 01-4.7 13.6l-179.4 21c-5.1.6-9.5-3.7-8.9-8.9l21-179.4c.8-6.6 8.9-9.4 13.6-4.7l52.4 52.4 256.2-256.2c3.1-3.1 8.2-3.1 11.3 0l42.4 42.4c3.1 3.1 3.1 8.2 0 11.3L653.3 424.6z"}}]},name:"import",theme:"outlined"},E=x,n=e(93102);function D(){return D=Object.assign?Object.assign.bind():function(A){for(var T=1;T<arguments.length;T++){var d=arguments[T];for(var l in d)Object.prototype.hasOwnProperty.call(d,l)&&(A[l]=d[l])}return A},D.apply(this,arguments)}const I=(A,T)=>o.createElement(n.Z,D({},A,{ref:T,icon:E}));var j=o.forwardRef(I),_=e(56965),P=(0,o.lazy)(()=>Promise.all([e.e(3723),e.e(1348)]).then(e.bind(e,3723))),{Text:C}=i.default,L=_.ZP.div`
  position: relative;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius-lg);
  .monaco-editor .scroll-decoration {
    box-shadow: none;
  }
  .monaco-editor {
    border-radius: 0 0 var(--ant-border-radius-lg) var(--ant-border-radius-lg);
    overflow: hidden;
  }
`,W=(0,_.ZP)(C)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 4px 6px;
  background-color: var(--ant-color-bg-elevated);
  border-radius: 0 0 var(--ant-border-radius-lg) var(--ant-border-radius-lg);
`,Z=_.ZP.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ant-color-text-tertiary);
`,w=_.ZP.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 40px;
  padding-inline: 10px;
  font-size: 14px;
  border-bottom: 1px solid var(--ant-color-border);
  background-color: var(--ant-color-fill-quaternary);
  border-radius: var(--ant-border-radius-lg) var(--ant-border-radius-lg) 0 0;
`,O=(0,o.forwardRef)((A,T)=>{let{value:d,height:l=380,variant:c="borderless",isDarkTheme:p,schema:y,path:U,placeholder:v,validateMessage:S,title:H,maxSize:X=m.e,onUpload:N,onChange:J,onBlur:$,onFocus:R}=A,g=(0,s.Z)(),u=(0,o.useRef)(null),K=(0,o.useRef)(null),V=B=>{var k;(k=u.current)!=null&&k.setValue?u.current.setValue(B):K.current=B},Y=typeof d=="string"?d:"";d!=null;let Q=(0,o.useCallback)(B=>{var k;u.current=B,B&&K.current!==null&&((k=B.setValue)==null||k.call(B,K.current),K.current=null)},[]);return(0,o.useImperativeHandle)(T,()=>({format:()=>{var B;(B=u.current)==null||B.format()},getValue:()=>{var B,k;return(k=(B=u.current)==null?void 0:B.getValue)==null?void 0:k.call(B)},setValue:B=>{V(B)},dispose:()=>{var B,k;(k=(B=u.current)==null?void 0:B.dispose)==null||k.call(B)},validate(){var B;return(B=u.current)==null?void 0:B.validate()},editor:u.current})),(0,a.jsxs)(L,{className:"yaml-editor-container",style:{minHeight:l},children:[(0,a.jsx)(o.Suspense,{fallback:(0,a.jsx)(Z,{style:{height:l},children:(0,a.jsx)(r.Z,{style:{fontSize:24}})}),children:(0,a.jsx)(P,{ref:Q,header:(0,a.jsxs)(w,{children:[(0,a.jsx)("span",{className:"title",children:H||"YAML"}),(0,a.jsx)(f.Z,{name:"file",multiple:!1,beforeUpload:B=>{let k=(0,m.T)(B,X);if(k)return h.ZP.error(g.formatMessage({id:k.id},k.values)),!1;let te=new FileReader;return te.onload=oe=>{var G;let ae=(G=oe.target)==null?void 0:G.result;typeof ae=="string"?(N==null||N(ae),V(ae)):h.ZP.error("Failed to read file content!")},te.readAsText(B),!1},showUploadList:!1,accept:".yaml,.yml,text/yaml,application/x-yaml",children:(0,a.jsx)(t.ZP,{icon:(0,a.jsx)(j,{}),type:"text",size:"small",children:g.formatMessage({id:"common.button.import"})})})]}),variant:c,height:l,theme:p?"vs-dark":"light",value:Y,placeholder:v,schema:y,path:U,onChange:J,onBlur:$,onFocus:R})}),S&&(0,a.jsx)(W,{type:"danger",children:S})]})})},35633:function(z,b,e){"use strict";e.d(b,{T:function(){return i},e:function(){return s}});var s=1024*1024,m=["application/x-yaml","text/yaml"],o=".yaml, .yml",a=f=>f>=1024*1024?`${Math.round(f/1024/1024*10)/10}MB`:`${Math.round(f/1024)}KB`,i=(f,h=s)=>m.includes(f.type)||f.name.endsWith(".yaml")||f.name.endsWith(".yml")?f.size>h?{id:"common.file.size.limit",values:{size:a(h)}}:null:{id:"common.file.format.limit",values:{formats:o}}},4072:function(z,b,e){"use strict";e.d(b,{Z:function(){return o}});var s=e(31985),m=e(36685),o=()=>{let a=(0,s.Z)(),[i,f]=m.ZP.useMessage();return{getRuleMessage:(h,t,r=!0)=>{let x=r?a.formatMessage({id:t}):t,E=Array.isArray(h)?h:[h];return E.includes("select")&&E.includes("input")?a.formatMessage({id:"common.form.rule.selectInput"},{name:x}):E.includes("input")?a.formatMessage({id:"common.form.rule.input"},{name:x}):a.formatMessage({id:"common.form.rule.select"},{name:x})},showSuccess:h=>{i.success(h||a.formatMessage({id:"common.message.success"}))}}}},37772:function(z,b,e){"use strict";e.d(b,{Z:function(){return o}});var s=e(75271),m=e(7056);function o(){let[a,i]=(0,s.useState)(!1),f=(0,s.useRef)(!1),h=(0,m.Z)(()=>{i(!1),f.current=!1});return{loading:a,guard:(0,m.Z)(t=>{f.current||(f.current=!0,t())}),run:(0,m.Z)(async t=>{i(!0);try{await t()}finally{h()}}),release:h}}}}]);
