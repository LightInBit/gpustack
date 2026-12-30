"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[5645],{61583:function(X,D,e){e.d(D,{Z:function(){return n}});var x=e(75271),_={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M456 231a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0z"}}]},name:"more",theme:"outlined"},r=_,l=e(93102);function f(){return f=Object.assign?Object.assign.bind():function(o){for(var h=1;h<arguments.length;h++){var C=arguments[h];for(var c in C)Object.prototype.hasOwnProperty.call(C,c)&&(o[c]=C[c])}return o},f.apply(this,arguments)}const i=(o,h)=>x.createElement(l.Z,f({},o,{ref:h,icon:r}));var n=x.forwardRef(i)},11129:function(X,D,e){e.d(D,{Z:function(){return K}});var x=e(75271),_=e(87117),r=e(4814),l=e(25309),f=e(76640),i=e(82944),u=e(46882),n=e(30697),o=e(67902);const h=["wrap","nowrap","wrap-reverse"],C=["flex-start","flex-end","start","end","center","space-between","space-around","space-evenly","stretch","normal","left","right"],c=["center","start","end","flex-start","flex-end","self-start","self-end","baseline","normal","stretch"],w=(d,M)=>{const E=M.wrap===!0?"wrap":M.wrap;return{[`${d}-wrap-${E}`]:E&&h.includes(E)}},R=(d,M)=>{const E={};return c.forEach(Z=>{E[`${d}-align-${Z}`]=M.align===Z}),E[`${d}-align-stretch`]=!M.align&&!!M.vertical,E},p=(d,M)=>{const E={};return C.forEach(Z=>{E[`${d}-justify-${Z}`]=M.justify===Z}),E};var A=(d,M)=>(0,r.W)({...w(d,M),...R(d,M),...p(d,M)});const k=d=>{const{componentCls:M}=d;return{[M]:{display:"flex",margin:0,padding:0,"&-vertical":{flexDirection:"column"},"&-rtl":{direction:"rtl"},"&:empty":{display:"none"}}}},S=d=>{const{componentCls:M}=d;return{[M]:{"&-gap-small":{gap:d.flexGapSM},"&-gap-medium, &-gap-middle":{gap:d.flexGap},"&-gap-large":{gap:d.flexGapLG}}}},q=d=>{const{componentCls:M}=d,E={};return h.forEach(Z=>{E[`${M}-wrap-${Z}`]={flexWrap:Z}}),E},H=d=>{const{componentCls:M}=d,E={};return c.forEach(Z=>{E[`${M}-align-${Z}`]={alignItems:Z}}),E},L=d=>{const{componentCls:M}=d,E={};return C.forEach(Z=>{E[`${M}-justify-${Z}`]={justifyContent:Z}}),E},Y=()=>({});var N=(0,n.I$)("Flex",d=>{const{paddingXS:M,padding:E,paddingLG:Z}=d,V=(0,o.IX)(d,{flexGapSM:M,flexGap:E,flexGapLG:Z});return[k(V),S(V),q(V),H(V),L(V)]},Y,{resetStyle:!1}),K=x.forwardRef((d,M)=>{const{prefixCls:E,rootClassName:Z,className:V,style:ae,flex:b,gap:t,vertical:s,orientation:a,component:y="div",children:m,...g}=d,{flex:P,direction:v,getPrefixCls:T}=x.useContext(u.E_),J=T("flex",E),[O,oe]=N(J),[,ne]=(0,f.R)(a,s??(P==null?void 0:P.vertical)),Q=(0,r.W)(V,Z,P==null?void 0:P.className,J,O,oe,A(J,{...d,vertical:ne}),{[`${J}-rtl`]:v==="rtl",[`${J}-gap-${t}`]:(0,l.n)(t),[`${J}-vertical`]:ne}),$={...P==null?void 0:P.style,...ae};return(0,i.C_)(b)&&($.flex=b),(0,i.C_)(t)&&!(0,l.n)(t)&&($.gap=t),x.createElement(y,{ref:M,className:Q,style:$,...(0,_.CE)(g,["justify","wrap","align"])},m)})},50601:function(X,D,e){e.d(D,{Z:function(){return R}});var x=e(46570),_=e(75271),r=e(52676),l=e(58230),f=e(76756),i=e(18216),u=e(79112),n=e(1109),o=e(82187),h=e(56965),C=(0,n.kc)(({token:p,css:W})=>({alertBlockInfo:W`
      padding-block: 6px;
      padding-inline: 10px 16px;
      position: relative;
      padding-left: 32px;
      text-align: left;
      border-radius: ${p.borderRadiusLG}px;
      margin: 0;
      border: 1px solid transparent;
      .ant-typography {
        margin-bottom: 0;
      }

      &.danger {
        border-color: ${p.colorErrorBorder};
        background-color: ${p.colorErrorBg};
      }

      &.warning {
        border-color: ${p.colorWarningBorder};
        background-color: ${p.colorWarningBg};
      }

      &.transition {
        color: ${p.geekblue7};
        background: ${p.geekblue1};
        border-color: ${p.geekblue3};
      }

      &.success {
        border: 1px solid ${p.colorSuccess};
        color: ${p.colorSuccessText};
        background: ${p.colorSuccessBg};

        .content.success {
          font-weight: var(--font-weight-normal);
        }
      }
      .title {
        position: absolute;
        left: 0;
        top: 0;
        display: flex;
        height: 32px;
        padding: 5px 10px;
        border-radius: ${p.borderRadius}px ${p.borderRadius}px 0 0;

        .info-icon {
          &.danger {
            color: ${p.colorErrorText};
          }

          &.warning {
            color: ${p.colorWarningText};
          }

          &.transition {
            color: ${p.geekblue7};
          }

          &.success {
            color: ${p.colorSuccessText};
          }
        }

        .text {
          font-weight: var(--font-weight-semibold);
        }
      }
    `})),c=h.ZP.div`
  font-weight: 600;
  color: var(--ant-color-text);
`,w=h.ZP.div`
  word-break: break-word;
  color: ${p=>p.$hasTitle?"var(--ant-color-text-secondary)":"var(--ant-color-text)"};
  white-space: pre-line;
`,R=p=>{let{message:W,type:A,rows:k=1,ellipsis:S,style:q,title:H,contentStyle:L,icon:Y,maxHeight:N=86,overlayScrollerProps:se={}}=p,{styles:K}=C(),d=()=>(0,r.jsx)(A==="transition"?f.Z:A==="success"?i.Z:u.Z,{});return(0,r.jsx)(r.Fragment,{children:W?(0,r.jsx)("div",{className:o(K.alertBlockInfo,A),style:{...q},children:(0,r.jsxs)(l.default.Paragraph,{ellipsis:S??{rows:k,tooltip:W},children:[(0,r.jsx)("div",{className:o("title",A),children:(0,r.jsx)("span",{className:o("info-icon",A),children:Y??d()})}),H&&(0,r.jsx)(c,{className:"title-text",children:H}),(0,r.jsx)(x.Z,{maxHeight:N,style:{...L},...se,children:(0,r.jsx)(w,{$hasTitle:!!H,className:o("content",A),children:W})})]})}):null})}},41160:function(X,D,e){e.d(D,{Z:function(){return u}});var x=e(76473),_=e(75271),r=e(52676),l=e(81007),f=e(56965),i=(0,f.ZP)(l.Z)`
  .ant-collapse-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px !important;
    padding-inline: 5px !important;
    padding-block: 8px !important;
    border-radius: var(--border-radius-base) !important;
    /* 500, not the 600 this used to hardcode. These headers sit INSIDE a
       drawer, and GSDrawer's own title is 14px/500 — the SAME size. So at
       600 the child heading was simply heavier than the title it lives under,
       with no size difference to justify it: a straight inversion.
       Both are structural titles, so both are 500. Note this leaves the two
       typographically identical, separated only by position and the rule under
       the drawer title; if that turns out to be too flat, the fix is to raise
       the DRAWER title to --font-size-large, not to put weight back here. */
    font-size: var(--font-size-base) !important;
    font-weight: var(--font-weight-medium) !important;
    &:hover {
      background-color: var(--ant-color-fill-tertiary) !important;
    }
  }

  .ant-collapse-body {
    padding-inline: 0 !important;
    padding-block: 0 !important;
  }
  .ant-collapse-header-text {
    display: flex;
    align-items: center;
    height: 24px;
  }
`,u=({items:n,activeKey:o,accordion:h,defaultActiveKey:C,onChange:c,styles:w})=>(0,r.jsx)(i,{expandIconPlacement:"start",bordered:!1,ghost:!0,accordion:h,activeKey:o,defaultActiveKey:C,onChange:c,destroyOnHidden:!1,styles:{...w,header:{backgroundColor:"var(--ant-collapse-header-bg)"}},expandIcon:({isActive:R})=>(0,r.jsx)(x.Z,{type:"icon-down",rotate:R?0:-90,style:{fontSize:"14px"}}),items:n})},51830:function(X,D,e){e.d(D,{Z:function(){return o}});var x=e(41036),_=e(61083),r=e(75271),l=e(52676),f=e(56965),i=f.ZP.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  width: 100%;
`,u=f.ZP.div`
  flex: 1;
  min-height: 0;
  position: relative;
  overflow-y: auto;
`,n=f.ZP.div`
  padding-block: 0;
  background-color: var(--ant-color-bg-elevated);
`,o=({children:h,footer:C,maxHeight:c,styles:w={}})=>{let R=r.useRef(null),p=r.useRef(null),W=r.useRef(null),[A,k]=r.useState(null),[S]=r.useState(()=>({initialized:d=>{var M,E;k(((E=(M=d==null?void 0:d.elements)==null?void 0:M.call(d))==null?void 0:E.viewport)??null)},destroyed:()=>{k(null)}})),{initialize:q,instance:H,scrollEventElement:L,scrollToBottom:Y,scrollToTarget:N,getScrollElementScrollableHeight:se}=(0,x.Z)({options:{scrollbars:{autoHide:"move"}},events:S});r.useEffect(()=>{R.current&&q(R.current)},[]);let K=(0,r.useCallback)(d=>{W.current.style.paddingBottom=`${d}px`},[]);return(0,l.jsx)(_.C.Provider,{value:{scroller:R,osInstance:H,scrollEventElement:L,getScrollElementScrollableHeight:se,scrollToBottom:Y,scrollToTarget:N,setSScrollContentPaddingBottom:K,viewportElement:A},children:(0,l.jsxs)(i,{style:{height:c||"100%",...w.wrapper},children:[(0,l.jsx)(u,{ref:R,style:{padding:"16px 24px",...w.container},children:(0,l.jsx)("div",{ref:W,children:h})}),C&&(0,l.jsx)(n,{ref:p,children:C})]})})}},61083:function(X,D,e){e.d(D,{C:function(){return _},f:function(){return r}});var x=e(75271),_=(0,x.createContext)({}),r=()=>{let l=(0,x.useContext)(_);if(!l)throw Error("useColumnWrapperContext must be used within a WrapperProvider");return l}},77345:function(X,D,e){e.d(D,{Z:function(){return k}});var x=e(31985),_=e(604),r=e(75271),l=e(52676),f=e(89334),i=e(36685),u=e(26578),n=e(94232),o=e(59362),h=e(83443),C=e(21379),c=e(14792),w=e(52745),R=e(1109),p=(0,R.kc)(({css:S})=>({"confirm-modal-content":S`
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
  `,content:S`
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
  `,checkboxWrapper:S`
    margin-top: 20px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .check-text {
      font-weight: 500;
      width: 100%;
    }
  `})),W=S=>(0,r.forwardRef)((q,H)=>{let L=(0,x.Z)(),{styles:Y}=p(),{token:N}=f.default.useToken(),{saveScrollHeight:se,restoreScrollHeight:K}=(0,_.Z)(),[d,M]=(0,r.useState)(!1),[E,Z]=(0,r.useState)({checked:!1}),[V,ae]=(0,r.useState)(!1),[b,t]=(0,r.useState)({}),s=g=>{var P;se(),t({...g,showSuccess:g.showSuccess??S.showSuccess,okButtonProps:{danger:S.danger,...g.okButtonProps}}),Z({checked:((P=g.checkConfig)==null?void 0:P.defautlChecked)||!1}),M(!0)},a=()=>{M(!1),K()},y=()=>{var g;M(!1),(g=b.onCancel)==null||g.call(b),K()},m=async()=>{var g;try{ae(!0);let P=await((g=b.onOk)==null?void 0:g.call(b)),v=!Array.isArray(P)||P.every(T=>(T==null?void 0:T.status)==="fulfilled");b.showSuccess&&v&&i.ZP.success(L.formatMessage({id:"common.message.success"}))}catch{}finally{M(!1),ae(!1),K()}};return(0,r.useImperativeHandle)(H,()=>({show:s,hide:a,configuration:E})),(0,l.jsxs)(u.Z,{style:{top:"20%"},open:d,onOk:m,onCancel:y,destroyOnHidden:!1,closeIcon:!1,mask:{closable:!1},keyboard:!1,width:460,styles:{container:{borderRadius:"var(--border-radius-modal)"},footer:{marginTop:"20px"}},footer:(0,l.jsxs)(n.Z,{size:16,children:[b.showCancel!==!1&&(0,l.jsx)(o.ZP,{style:{minWidth:88},...b.cancelButtonProps,onClick:y,children:b.cancelText?L.formatMessage({id:b.cancelText}):L.formatMessage({id:"common.button.cancel"})}),b.showOk!==!1&&(0,l.jsx)(o.ZP,{type:"primary",style:{minWidth:88},...b.okButtonProps,onClick:m,loading:V,children:b.okText?L.formatMessage({id:b.okText}):L.formatMessage({id:S.okText})})]}),children:[(0,l.jsx)("div",{className:Y["confirm-modal-content"],children:(0,l.jsxs)("span",{className:"title",children:[(0,l.jsx)(w.Z,{}),(0,l.jsx)("span",{children:b.title?L.formatMessage({id:b.title}):L.formatMessage({id:S.title})})]})}),(0,l.jsx)("div",{className:Y.content,dangerouslySetInnerHTML:{__html:b.content?L.formatMessage({id:b.operation||""},{type:L.formatMessage({id:b.content}),name:b.name}):""}}),b.checkConfig&&(0,l.jsx)("div",{className:Y.checkboxWrapper,children:(0,l.jsx)(h.ZP,{theme:{components:{Checkbox:{colorPrimary:N.colorWarning,colorPrimaryHover:N.colorWarningHover,colorPrimaryBorder:N.colorWarningBorder,colorWhite:N.colorText}}},children:(()=>{var P;let g=(0,l.jsx)(C.Z,{checked:E.checked,disabled:b.checkConfig.disabled,onChange:v=>{var T;(T=b.checkConfig)!=null&&T.disabled||Z({checked:v.target.checked})},children:(0,l.jsx)("span",{className:"check-text",children:L.formatMessage({id:(P=b.checkConfig)==null?void 0:P.checkText})})});return b.checkConfig.tooltip?(0,l.jsx)(c.Z,{title:L.formatMessage({id:b.checkConfig.tooltip}),children:(0,l.jsx)("span",{style:{display:"inline-flex"},children:g})}):g})()})}),b.tips&&(0,l.jsx)("div",{className:Y.checkboxWrapper,children:(0,l.jsx)("span",{className:"check-text",children:b.tips})})]})}),A=W({title:"common.button.confirm",okText:"common.button.confirm",danger:!1,showSuccess:!1}),k=W({title:"common.title.delete.confirm",okText:"common.button.delete",danger:!0,showSuccess:!0})},77551:function(X,D,e){e.d(D,{Z:function(){return c}});var x=e(31985),_=e(46178),r={middle:"index-module__middle___pMpZ3"},l=e(81764),f=e(75271),i=e(52676),u=e(14792),n=e(59362),o=e(94232),h=e(35835),C=e(61583),c=({items:w,size:R="middle",trigger:p=["hover"],showText:W,disabled:A,variant:k,color:S,extra:q,onSelect:H})=>{var b;let L=(0,x.Z)(),Y=(0,_.Z)(),N=(w??[]).filter(t=>t?t!=null&&t.access?Y==null?void 0:Y[t.access]:!0:!1),se=N.findIndex(t=>(t==null?void 0:t.type)!=="divider"),K=N[se],d=N.slice(se+1).reduce((t,s)=>{var a;return((s==null?void 0:s.type)!=="divider"||t.length>0&&((a=l.last(t))==null?void 0:a.type)!=="divider")&&t.push(s),t},[]);((b=l.last(d))==null?void 0:b.type)==="divider"&&d.pop();let M=t=>{let s=d.find(a=>a.type!=="divider"&&String(a.key)===String(t.key));s&&H(t.key,s)},E=()=>{H(K.key,K)},Z=t=>t!=null&&t.locale||(t==null?void 0:t.locale)===void 0?L.formatMessage({id:t==null?void 0:t.label}):t==null?void 0:t.label;if(!K)return(0,i.jsx)("span",{});let V=Z(K),ae=typeof V=="string"?V:void 0;return(0,i.jsx)(i.Fragment,{children:d.length===0?(0,i.jsx)(u.Z,{title:V,children:(0,i.jsx)(n.ZP,{className:r[R],icon:K.icon,size:R,...K.props,onClick:E,"aria-label":ae})}):(0,i.jsxs)(o.Z.Compact,{children:[(0,i.jsx)(i.Fragment,{children:W?(0,i.jsxs)(n.ZP,{...K.props,disabled:K.disabled||A,className:r[R],onClick:E,size:R,icon:K.icon,variant:k,color:S,children:[V,q]}):(0,i.jsx)(u.Z,{title:V,children:(0,i.jsx)(n.ZP,{...K.props,className:r[R],onClick:E,size:R,icon:K.icon,disabled:K.disabled,"aria-label":ae})},"leftButton")}),(0,i.jsx)(h.Z,{disabled:A,trigger:p,placement:"bottomRight",styles:{root:{minWidth:160},itemIcon:{fontSize:14}},menu:{onClick:M,items:d.map(t=>t.type==="divider"?t:{...l.omit(t,["label","locale","onClick"]),...t.props,label:Z(t)})},children:(0,i.jsx)(n.ZP,{icon:(0,i.jsx)(C.Z,{}),size:R,variant:k,color:"default","aria-label":L.formatMessage({id:"common.button.more"}),className:r[R]},"menu")})]})})}},34713:function(X,D,e){e.d(D,{Z:function(){return i}});var x=e(75271),_=e(52676),r=e(21379),l=e(14792),f=e(34006),i=({description:u,label:n,checked:o,onChange:h,...C})=>(0,_.jsx)(r.Z,{className:"p-l-6",checked:o,onChange:h,...C,children:(0,_.jsxs)(l.Z,{title:u||!1,children:[(0,_.jsx)("span",{style:{color:"var(--ant-color-text-tertiary)"},children:n}),!!u&&(0,_.jsx)(f.Z,{className:"m-l-4",style:{color:"var(--ant-color-text-tertiary)"}})]})})},8815:function(X,D,e){e.d(D,{Z:function(){return C}});var x=e(31985),_=e(87756),r=e(92029),l=e(52869),f=e(69300),i=e(43526),u=e(81764),n=e(75271),o=e(52676),h=e(68195),C=c=>{var m,g,P;let{label:w,placeholder:R,children:p,required:W,description:A,options:k,allowNull:S,isInFormItems:q=!0,notFoundContent:H=null,loading:L,footer:Y,alwaysFocus:N=!1,styles:se,...K}=c,d=(0,x.Z)(),[M,E]=(0,n.useState)(!1),Z=(0,n.useRef)(null),V="",ae=(P=(g=(m=h.Z)==null?void 0:m.Item)==null?void 0:g.useStatus)==null?void 0:P.call(g);V=c.status||(q?ae==null?void 0:ae.status:"")||"";let b=(0,n.useMemo)(()=>k!=null&&k.length?(0,u.cloneDeep)(k).map(v=>(v.locale&&(v.label=d.formatMessage({id:v.label})),v)):[],[k,d]);(0,n.useEffect)(()=>{((0,_.JL)(c.value)||S&&(c.value===null||c.value===void 0))&&E(!0)},[c.value,S]);let t=()=>{var v,T;!c.disabled&&!M&&((T=(v=Z.current)==null?void 0:v.focus)==null||T.call(v),E(!0))},s=(v,T)=>{var J;(0,_.JL)(v)||S&&v===null?E(!0):E(!1),(J=c.onChange)==null||J.call(c,v||null,T)},a=v=>{var T;E(!0),(T=c.onFocus)==null||T.call(c,v)},y=v=>{var T;S&&c.value===null?E(!0):c.value||E(!1),(T=c.onBlur)==null||T.call(c,v)};return(0,o.jsx)(f.Z,{children:(0,o.jsx)(l.Z,{className:"seal-select-wrapper",status:V,label:w,isFocus:N||M,required:W,description:A,disabled:c.disabled,onClick:t,children:(0,o.jsx)(i.Z,{...K,styles:se,placeholder:R,footer:Y,ref:Z,options:p?void 0:b,onFocus:a,onBlur:y,onChange:s,notFoundContent:(0,o.jsx)(r.Z,{loading:L,notFoundContent:H}),children:p})})})}},66294:function(X,D,e){e.d(D,{Z:function(){return h}});var x=e(31985),_=e(16689),r=e(75271),l=e(52676),f=e(59362),i=e(56643),u=e(56965),n=u.ZP.div`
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
`,o=u.ZP.div`
  margin-top: 8px;
`,h=({required:C,children:c,label:w,description:R,labelExtra:p,onAdd:W,btnText:A,disabled:k,button:S,styles:q})=>{let H=(0,x.Z)();return(0,l.jsxs)(n,{style:q==null?void 0:q.wrapper,children:[w&&(0,l.jsx)("span",{className:"label",children:(0,l.jsx)(_.Z,{required:C,label:w,description:R,labelExtra:p})}),c,!k&&(0,l.jsx)(o,{children:S||(0,l.jsxs)(f.ZP,{variant:"filled",color:"default",block:!0,onClick:W,style:{borderRadius:"var(--border-radius-base)"},children:[(0,l.jsx)(i.Z,{className:"font-size-14"}),A||H.formatMessage({id:"common.button.addSelector"})]})})]})}},77626:function(X,D,e){e.d(D,{Z:function(){return n}});var x=e(66294),_=e(75271),r=e(52676),l=e(59362),f=e(4827),i=e(56965),u=i.ZP.div`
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
`,n=({dataList:o,label:h,description:C,disabled:c,btnText:w,children:R,onDelete:p,onAdd:W,styles:A})=>(0,r.jsx)(x.Z,{styles:{wrapper:A==null?void 0:A.wrapper},label:h,description:C,onAdd:W,disabled:c,btnText:w,children:o.map((k,S)=>(0,r.jsxs)(u,{className:"item-container",style:{...A==null?void 0:A.item,...c&&S===o.length-1?{marginBottom:0}:{}},children:[R==null?void 0:R(k,S),!c&&(0,r.jsx)(l.ZP,{size:"small",className:"btn",type:"default",shape:"circle",style:A==null?void 0:A.delBtn,onClick:()=>p==null?void 0:p(S,k),children:(0,r.jsx)(f.Z,{})})]},S))})},43493:function(X,D,e){e.d(D,{Z:function(){return n}});var x=e(31985),_=e(75271),r=e(52676),l=e(94232),f=e(59362),i=e(56965),u=i.ZP.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Across-group: the description/extra slot on the left vs the button group on
     the right. Has to stay clearly wider than the 16 inside the button group,
     which 20 no longer was. */
  gap: 24px;
`,n=({onOk:o,onCancel:h,cancelText:C,okText:c,okBtnProps:w,cancelBtnProps:R,loading:p,htmlType:W="button",style:A,showOkBtn:k=!0,styles:S,description:q,extra:H,showCancelBtn:L=!0,form:Y})=>{let N=(0,x.Z)();return(0,r.jsxs)(u,{style:{...S==null?void 0:S.wrapper},children:[(0,r.jsx)("div",{children:q}),(0,r.jsxs)(l.Z,{size:16,style:{...A},children:[L&&(0,r.jsx)(f.ZP,{onClick:h,style:{minWidth:"88px"},...R,children:C||N.formatMessage({id:"common.button.cancel"})}),H,k&&(0,r.jsx)(f.ZP,{type:"primary",onClick:o,style:{minWidth:"88px"},loading:p,htmlType:W,...w,children:c||N.formatMessage({id:"common.button.save"})})]})]})}},99571:function(X,D,e){e.d(D,{Z:function(){return b}});var x=e(61083),_=e(35153),r="data-overlayscrollbars-viewport",l=t=>t===document.scrollingElement||t===document.documentElement,f=t=>l(t)?0:t.getBoundingClientRect().top+t.clientTop,i=t=>{let s=t.parentElement;for(;s;){let{overflowY:a}=getComputedStyle(s);if(s.hasAttribute("data-overlayscrollbars-viewport")||a==="auto"||a==="scroll")return s;s=s.parentElement}return document.scrollingElement||document.documentElement},u=t=>typeof CSS<"u"&&typeof CSS.escape=="function"?CSS.escape(t):t.replace(/["\\]/g,"\\$&"),n=e(75271),o=e(7056),h=200,C=t=>new Promise(s=>{let a=()=>{y.disconnect(),clearTimeout(m),s()},y=new MutationObserver(()=>{getComputedStyle(t).overflowY!=="hidden"&&a()}),m=setTimeout(a,h);y.observe(t,{attributes:!0,attributeFilter:[r,"style","class"]})}),c=(t,s,a,y)=>{let m=f(s),g=Math.max(0,t.getBoundingClientRect().top-m+s.scrollTop-y),P=Number.parseFloat(getComputedStyle(s).paddingBottom)||0,v=0;for(let J of s.children){let O=Number.parseFloat(getComputedStyle(J).marginBottom)||0,oe=J.getBoundingClientRect().bottom-m+s.scrollTop+O;v=Math.max(v,oe)}let T=Math.max(v+P,s.scrollHeight>s.clientHeight?s.scrollHeight:0)-a.getBoundingClientRect().height;return{top:g,holderHeight:g===0?0:Math.max(0,g+s.clientHeight-T)}};function w({activeKey:t,setActiveKey:s,segmentOptions:a,defaultWait:y=300,segmentedTop:m={top:0,offsetTop:96},headerRef:g,scrollOffset:P=16,onScrollCommit:v,onScrollAbort:T}){let[J,O]=(0,n.useState)(0),oe=(0,n.useRef)(null),ne=(0,n.useRef)(null),Q=(0,n.useRef)(0);return(0,n.useEffect)(()=>()=>{Q.current+=1},[]),{scrollToSegment:(0,o.Z)(async($,z)=>{let F=++Q.current;if(!t.includes($)&&(s([...t,$]),await new Promise(Ee=>{setTimeout(Ee,(z==null?void 0:z.wait)??y)}),F!==Q.current))return;let ee=a.find(Ee=>Ee.value===$);if(!(ee!=null&&ee.field)){F===Q.current&&oe.current&&(T==null||T({target:$}));return}if(await new Promise(requestAnimationFrame),F!==Q.current)return;let me=oe.current;if(!me)return;let re=me.querySelector(`[data-field="${u(ee.field)}"]`),he=ne.current;if(!re||!he){T==null||T({target:$});return}let G=g==null?void 0:g.current,U=G&&G.isConnected?G.getBoundingClientRect().height:0,de=U>0,ie=re.closest(".ant-collapse-item"),le=de&&ie&&me.contains(ie)?ie.querySelector(":scope > .ant-collapse-header")??ie:re,pe=i(le),ge=c(le,pe,he,de?m.top+U+P:m.top+((z==null?void 0:z.offsetTop)??m.offsetTop));O(ge.holderHeight),await new Promise(requestAnimationFrame),F===Q.current&&le.isConnected&&ge.top>0&&pe.hasAttribute("data-overlayscrollbars-viewport")&&getComputedStyle(pe).overflowY==="hidden"&&await C(pe),F===Q.current&&le.isConnected?(v==null||v({target:$,expectedTop:ge.top,viewport:pe}),pe.scrollTo({top:ge.top,behavior:(z==null?void 0:z.behavior)??"smooth"})):F===Q.current&&(T==null||T({target:$}))}),holderHeight:J,containerRef:oe,holderRef:ne}}var R=.28,p=33,W=1500,A=1e3,k=140,S=2,q=new Set(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "]),H=(t,s)=>{let a=t;for(;a;){if(a.hidden||a.classList.contains("ant-collapse-content-hidden")||getComputedStyle(a).display==="none")return!0;if(a===s)break;a=a.parentElement}return!1},L=(t,s)=>!(s.width===0&&s.height===0||t.hidden||t.style.display==="none"||t.closest(".ant-collapse-content-hidden")),Y=(t,s,a)=>{let y=a==null?void 0:a.get(s);if(y&&y.isConnected&&t.contains(y))return y;let m=t.querySelector(`[data-field="${u(s)}"]`);return m?a==null||a.set(s,m):a==null||a.delete(s),m},N=(t,s,a)=>{let y=Y(t,s,a);if(!y||!y.isConnected)return null;let m=y.closest(".ant-collapse-item");if(m&&t.contains(m)){let P=!m.classList.contains("ant-collapse-item-active"),v=m.querySelector(":scope > .ant-collapse-header")??m,T=v.getBoundingClientRect();return L(v,T)?{element:v,rect:T,collapsed:P}:H(v,t)?null:{element:v,rect:T,collapsed:P}}let g=y.getBoundingClientRect();return L(y,g)?{element:y,rect:g,collapsed:!1}:H(y,t)?null:{element:y,rect:g,collapsed:!1}},se=(t,s,a)=>{if(s&&s.isConnected){let y=s.getBoundingClientRect();if(y.height>0||y.bottom>0)return y.bottom}return f(t)+a+p},K=t=>l(t)?window.innerHeight:t.getBoundingClientRect().bottom,d=({container:t,viewport:s,headerEl:a,segmentOptions:y,segmentedTopTop:m=0,epsilon:g=8,bottomThreshold:P=4,baseTriggerDistance:v=16,maxTriggerDistance:T=180,triggerViewportRatio:J=R,rampScrollDistance:O=150,anchorCache:oe})=>{let ne=se(s,a,m),Q=K(s),$=Math.max(1,Q-ne),z=s.scrollHeight-s.clientHeight;if(z>1&&s.scrollTop>0&&s.scrollTop>=z-P)for(let G=y.length-1;G>=0;--G){let U=y[G];if(!(U!=null&&U.field))continue;let de=N(t,U.field,oe);if(!(!de||de.collapsed)){if(Q-Math.max(ne,de.rect.top)>=$*.3||s.scrollTop>=O)return U.value;break}}let F=Math.min(T,$*J),ee=O>0?Math.min(1,Math.max(0,s.scrollTop)/O):1,me=v+Math.max(0,F-v)*ee+g,re=null,he=null;for(let G of y){if(!G.field)continue;let U=N(t,G.field,oe);!U||U.collapsed||(re===null&&(re=G.value),U.rect.top-ne<=me&&(he=G.value))}return he??re};function M({enabled:t,containerRef:s,headerRef:a,viewportElement:y,segmentOptions:m,segmentedTop:g,activeTarget:P,onSyncTarget:v}){let[T,J]=(0,n.useState)(0),O=(0,n.useRef)({kind:"idle"}),oe=(0,n.useRef)(0),ne=(0,n.useRef)(null),Q=(0,n.useRef)(new Map),$=(0,n.useRef)(null),z=(0,n.useRef)(null),F=(0,n.useRef)(null),ee=(0,n.useRef)(null),me=(0,n.useRef)(m);me.current=m;let re=(0,n.useRef)(g);re.current=g;let he=(0,n.useRef)(P);he.current=P;let G=(0,o.Z)(()=>{ee.current!==null&&(clearTimeout(ee.current),ee.current=null)}),U=(0,o.Z)(()=>{z.current!==null&&(clearTimeout(z.current),z.current=null),F.current!==null&&(clearTimeout(F.current),F.current=null),G()}),de=(0,o.Z)(()=>{$.current!==null&&(cancelAnimationFrame($.current),$.current=null)}),ie=(0,o.Z)((j,I)=>{U(),O.current={kind:"pinned",target:j,expectedTop:I}}),le=(0,o.Z)(()=>{U(),O.current={kind:"idle"}}),pe=(0,o.Z)(j=>{if(O.current.kind==="locked"&&O.current.target===j)return;U();let I=ne.current;O.current={kind:"pinned",target:j,expectedTop:I?I.scrollTop:null}}),ge=(0,o.Z)(j=>{if(!t)return;U();let I=++oe.current;O.current={kind:"locked",token:I,target:j,expectedTop:null,scrollDispatched:!1},z.current=setTimeout(()=>{O.current.kind==="locked"&&O.current.token===I&&ie(O.current.target,O.current.expectedTop)},W)}),Ee=(0,o.Z)(({target:j,expectedTop:I,viewport:ue})=>{if(!t)return;ne.current=ue;let B=O.current;if(B.kind!=="locked"||B.target!==j)return;if(Math.abs(ue.scrollTop-I)<1){ie(j,I);return}U();let ce=B.token;O.current={kind:"locked",token:ce,target:j,expectedTop:I,scrollDispatched:!0},z.current=setTimeout(()=>{O.current.kind==="locked"&&O.current.token===ce&&ie(j,I)},A)}),Pe=(0,o.Z)(({target:j})=>{O.current.kind==="locked"&&O.current.target===j&&le()}),Me=(0,o.Z)(()=>{let j=s.current,I=ne.current;if(!j||!I||!j.isConnected)return;let{top:ue}=re.current,B=d({container:j,viewport:I,headerEl:a==null?void 0:a.current,segmentOptions:me.current,segmentedTopTop:ue,anchorCache:Q.current});B&&B!==he.current&&v(B)}),fe=(0,o.Z)(()=>{G(),$.current===null&&($.current=requestAnimationFrame(()=>{$.current=null,Me()}))}),Ce=(0,o.Z)(()=>{G(),ee.current=setTimeout(()=>{ee.current=null,fe()},100)});return(0,n.useEffect)(()=>{Q.current.clear()},[m.map(j=>j.field).join("\0"),s]),(0,n.useEffect)(()=>{if(!(!t||m.length===0)&&!m.some(j=>j.value===P)){let j=O.current;(j.kind==="locked"&&!m.some(I=>I.value===j.target)||j.kind==="pinned")&&le(),O.current.kind==="idle"&&fe()}},[t,m,P,le,fe]),(0,n.useEffect)(()=>{if(!t){U(),de(),Q.current.clear(),O.current={kind:"idle"};return}let j=s.current;if(!j)return;let I=y&&y.isConnected?y:i(j);ne.current=I;let ue=l(I),B=ue?window:I,ce=I.hasAttribute(r),ve=ue?window:ce&&I.parentElement?I.parentElement:I,_e=()=>{O.current.kind!=="idle"&&le()},Oe=te=>{let Te=te.key;q.has(Te)&&_e()},De=()=>{let te=O.current;if(te.kind==="locked"){if(te.scrollDispatched){F.current!==null&&clearTimeout(F.current);let Te=te.token,Re=te.target,je=te.expectedTop;F.current=setTimeout(()=>{O.current.kind==="locked"&&O.current.token===Te&&ie(Re,je)},k)}return}if(te.kind==="pinned"){(te.expectedTop===null||Math.abs(I.scrollTop-te.expectedTop)>S)&&(O.current={kind:"idle"},Ce());return}Ce()},be=()=>{let te=O.current;if(te.kind==="locked"&&te.scrollDispatched){ie(te.target,te.expectedTop);return}te.kind==="idle"&&ee.current!==null&&fe()};B.addEventListener("scroll",De,{passive:!0}),B.addEventListener("scrollend",be,{passive:!0}),ve.addEventListener("wheel",_e,{passive:!0}),ve.addEventListener("touchstart",_e,{passive:!0}),ve.addEventListener("pointerdown",_e,{passive:!0}),ve.addEventListener("keydown",Oe);let ye=null;typeof ResizeObserver<"u"&&(ye=new ResizeObserver(()=>{O.current.kind==="idle"&&fe()}),ye.observe(j),!ue&&I!==j&&ye.observe(I));let xe=null;return!ce&&!ue&&typeof MutationObserver<"u"&&(xe=new MutationObserver(()=>{i(j)!==I&&(xe==null||xe.disconnect(),J(te=>te+1))}),xe.observe(I,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[r]})),()=>{B.removeEventListener("scroll",De),B.removeEventListener("scrollend",be),ve.removeEventListener("wheel",_e),ve.removeEventListener("touchstart",_e),ve.removeEventListener("pointerdown",_e),ve.removeEventListener("keydown",Oe),ye==null||ye.disconnect(),xe==null||xe.disconnect(),de(),U(),O.current.kind==="locked"&&(O.current={kind:"idle"})}},[t,s,y,T,U,de,le,ie,fe,Ce]),{lockForNavigation:ge,notifyScrollCommit:Ee,notifyScrollAbort:Pe,pinTarget:pe,releaseLock:le}}var E=e(81764),Z=e(52676),V=e(56965),ae=V.ZP.div`
  position: sticky;
  top: ${t=>t.$top||0}px;
  z-index: 10;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--ant-color-split);
  background-color: var(--ant-color-bg-elevated);
`,b=(0,n.forwardRef)(({getScrollElementScrollableHeight:t,segmentedTop:s,segmentOptions:a,defaultTarget:y,value:m,onChange:g,onScrollChange:P,scrollSpy:v=!0,scrollOffset:T,activeKey:J,setActiveKey:O,children:oe},ne)=>{var ue;let[Q,$]=n.useState(y||((ue=a[0])==null?void 0:ue.value)||""),z=m??Q,F=(0,n.useRef)(),ee=(0,n.useRef)(void 0),me=(0,n.useRef)(m),re=(0,n.useRef)(null),{viewportElement:he}=(0,x.f)(),G=(0,n.useRef)(null),U=(0,n.useRef)(null),{scrollToSegment:de,holderHeight:ie,containerRef:le,holderRef:pe}=w({activeKey:J,setActiveKey:O,segmentOptions:a,segmentedTop:s,headerRef:re,scrollOffset:T,getScrollElementScrollableHeight:t,onScrollCommit:B=>{var ce;return(ce=G.current)==null?void 0:ce.call(G,B)},onScrollAbort:B=>{var ce;return(ce=U.current)==null?void 0:ce.call(U,B)}}),{lockForNavigation:ge,notifyScrollCommit:Ee,notifyScrollAbort:Pe,pinTarget:Me,releaseLock:fe}=M({enabled:v,containerRef:le,headerRef:re,viewportElement:he,segmentOptions:a,segmentedTop:s,activeTarget:z,onSyncTarget:(0,o.Z)(B=>{if(B!==z){if(F.current=void 0,ee.current=B,m===void 0){$(B),P==null||P(B);return}P?P(B):g==null||g(B)}})});G.current=Ee,U.current=Pe;let Ce=(0,o.Z)(B=>{m===void 0&&$(B),de(B,{offsetTop:s.offsetTop})}),[j]=n.useState(()=>E.throttle(Ce,500,{trailing:!0}));(0,n.useEffect)(()=>{let B=F.current;B!==void 0&&(m!==void 0&&m!==B||!a.some(ce=>ce.value===B))&&(j.cancel(),F.current=void 0,fe()),m!==void 0&&m!==me.current&&(m===ee.current?ee.current=void 0:m!==F.current&&Me(m)),me.current=m},[m,a,j,fe,Me]),(0,n.useEffect)(()=>()=>j.cancel(),[j]);let I=B=>{F.current=B,ee.current=void 0,ge(B),g==null||g(B),j(B)};return(0,n.useImperativeHandle)(ne,()=>({handleTargetChange:I})),(0,Z.jsxs)("div",{ref:le,children:[a.length>0&&(0,Z.jsx)(ae,{ref:re,$top:s.top,children:(0,Z.jsx)(_.Z,{theme:"light",value:z,onChange:B=>I(String(B)),options:a})}),oe,(0,Z.jsx)("div",{ref:pe,className:"holder",style:{height:ie}})]})})},11621:function(X,D,e){e.d(D,{Z:function(){return x}});var x=_=>{let{requiredFields:r,onTargetChange:l,updateActiveKey:f}=_;return{handleOnFinishFailed:i=>{let{errorFields:u}=i;if(u&&u.length>0){let n=[],o=u.map(h=>h.name[0]);Object.entries(r).forEach(([h,{fields:C,sort:c}])=>{C.some(w=>o.includes(w))&&n.push({sort:c,key:h})}),n.length>0&&(f(n.sort((h,C)=>h.sort-C.sort).map(h=>h.key)),l(n[0].key))}}}}},3169:function(X,D,e){e.d(D,{Z:function(){return _}});var x=e(75271),_=r=>{let[l,f]=(0,x.useState)(r.initalActiveKeys),[i,u]=(0,x.useState)(r.initialCollapseKeys||r.initalActiveKeys);return{activeKey:l,collapseKeys:i,setCollapseKeys:u,handleActiveChange:n=>{f(n),u(n)},handleOnCollapseChange:n=>{let o=Array.isArray(n)?n:[n];f(o),u(o)},updateActiveKey:n=>{f(o=>[...new Set([...o,...n])]),u(o=>[...new Set([...o,...n])])}}}},35153:function(X,D,e){e.d(D,{Z:function(){return n}});var x=e(75271),_=e(52676),r=e(23363),l=e(56965),f={color:"var(--color-white-tertiary)",itemColorHover:"var(--color-white-secondary)",itemSelectedColor:"var(--color-white-primary)",thumbBgColor:"var(--color-white-primary)",fontWeight:400},i={color:"var(--ant-segmented-item-color)",itemColorHover:"var(--ant-segmented-item-hover-color)",itemSelectedColor:"var(--ant-segmented-item-selected-color)",thumbBgColor:"var(--ant-color-primary)",fontWeight:500},u=l.ZP.div`
  .ant-segmented.segment-line {
    padding: 0;
    background-color: transparent;
    color: ${o=>o.$theme.color};
    font-weight: ${o=>o.$theme.fontWeight};
    border: none;
    box-shadow: none;
    height: ${o=>o.$height}px;
    display: flex;
    align-items: center;
    .ant-segmented-group {
      gap: 16px;
      height: 100%;
    }
    .ant-segmented-item:hover {
      color: ${o=>o.$theme.itemColorHover};
    }
    .ant-segmented-thumb {
      height: 2px;
      padding: 0px;
      bottom: 0px;
      top: unset;
      background-color: ${o=>o.$theme.thumbBgColor} !important;
    }
    .ant-segmented-item-label {
      display: flex;
      align-items: center;
      padding: 0;
      font-size: var(--font-size-small);
    }
    .ant-segmented-item {
      background-color: transparent;
      padding-bottom: 2px;
      display: flex;
      align-items: center;
      &::after {
        background-color: ${o=>o.$theme.thumbBgColor} !important;
        width: 100%;
        height: 0px;
        border-radius: 2px;
        bottom: 0px;
        top: unset;
        opacity: 1;
      }
    }

    .ant-segmented-item-selected {
      background-color: transparent;
      box-shadow: none;
      color: ${o=>o.$theme.itemSelectedColor};
      &::after {
        height: 2px;
        opacity: 1;
      }
    }
  }
  &.with-title .ant-segmented.segment-line {
    .ant-segmented-item.ant-segmented-item-selected::after {
      display: none;
    }
  }
`,n=o=>{let{height:h=32,size:C="small",options:c=[],className:w="segment-line",theme:R="dark",showTitle:p=!1,...W}=o;return(0,_.jsx)(u,{className:p?"with-title":"",$height:h,$theme:R==="dark"?f:i,children:(0,_.jsx)(r.Z,{...W,size:C,options:c,className:w})})}},73501:function(X,D,e){e.d(D,{Z:function(){return n}});var x=e(32771),_=e(75271),r=e(52676),l=e(74330),f=e(1109),i=e(82187),u=(0,f.kc)(({css:o})=>({themeTag:o`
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
    `})),n=({opacity:o,style:h,children:C,ghost:c,className:w,...R})=>{let{config:p}=(0,x.Z)(),{isDarkTheme:W}=p,{styles:A}=u();return(0,r.jsx)(l.Z,{variant:"outlined",style:{...h,opacity:W?1:o},...R,className:i(A.themeTag,w,{"tag-ghost":c}),children:C})};n.displayName="ThemeTag"},4072:function(X,D,e){e.d(D,{Z:function(){return r}});var x=e(31985),_=e(36685),r=()=>{let l=(0,x.Z)(),[f,i]=_.ZP.useMessage();return{getRuleMessage:(u,n,o=!0)=>{let h=o?l.formatMessage({id:n}):n,C=Array.isArray(u)?u:[u];return C.includes("select")&&C.includes("input")?l.formatMessage({id:"common.form.rule.selectInput"},{name:h}):C.includes("input")?l.formatMessage({id:"common.form.rule.input"},{name:h}):l.formatMessage({id:"common.form.rule.select"},{name:h})},showSuccess:u=>{f.success(u||l.formatMessage({id:"common.message.success"}))}}}},37772:function(X,D,e){e.d(D,{Z:function(){return r}});var x=e(75271),_=e(7056);function r(){let[l,f]=(0,x.useState)(!1),i=(0,x.useRef)(!1),u=(0,_.Z)(()=>{f(!1),i.current=!1});return{loading:l,guard:(0,_.Z)(n=>{i.current||(i.current=!0,n())}),run:(0,_.Z)(async n=>{f(!0);try{await n()}finally{u()}}),release:u}}}}]);
