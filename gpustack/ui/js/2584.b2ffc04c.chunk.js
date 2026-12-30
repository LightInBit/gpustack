"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[2584],{61583:function(K,C,t){t.d(C,{Z:function(){return l}});var y=t(75271),g={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M456 231a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0z"}}]},name:"more",theme:"outlined"},o=g,n=t(93102);function v(){return v=Object.assign?Object.assign.bind():function(s){for(var E=1;E<arguments.length;E++){var P=arguments[E];for(var e in P)Object.prototype.hasOwnProperty.call(P,e)&&(s[e]=P[e])}return s},v.apply(this,arguments)}const i=(s,E)=>y.createElement(n.Z,v({},s,{ref:E,icon:o}));var l=y.forwardRef(i)},51830:function(K,C,t){t.d(C,{Z:function(){return s}});var y=t(41036),g=t(61083),o=t(75271),n=t(52676),v=t(56965),i=v.ZP.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  width: 100%;
`,Z=v.ZP.div`
  flex: 1;
  min-height: 0;
  position: relative;
  overflow-y: auto;
`,l=v.ZP.div`
  padding-block: 0;
  background-color: var(--ant-color-bg-elevated);
`,s=({children:E,footer:P,maxHeight:e,styles:O={}})=>{let m=o.useRef(null),w=o.useRef(null),D=o.useRef(null),[B,R]=o.useState(null),[_]=o.useState(()=>({initialized:j=>{var u,x;R(((x=(u=j==null?void 0:j.elements)==null?void 0:u.call(j))==null?void 0:x.viewport)??null)},destroyed:()=>{R(null)}})),{initialize:h,instance:T,scrollEventElement:d,scrollToBottom:I,scrollToTarget:M,getScrollElementScrollableHeight:A}=(0,y.Z)({options:{scrollbars:{autoHide:"move"}},events:_});o.useEffect(()=>{m.current&&h(m.current)},[]);let f=(0,o.useCallback)(j=>{D.current.style.paddingBottom=`${j}px`},[]);return(0,n.jsx)(g.C.Provider,{value:{scroller:m,osInstance:T,scrollEventElement:d,getScrollElementScrollableHeight:A,scrollToBottom:I,scrollToTarget:M,setSScrollContentPaddingBottom:f,viewportElement:B},children:(0,n.jsxs)(i,{style:{height:e||"100%",...O.wrapper},children:[(0,n.jsx)(Z,{ref:m,style:{padding:"16px 24px",...O.container},children:(0,n.jsx)("div",{ref:D,children:E})}),P&&(0,n.jsx)(l,{ref:w,children:P})]})})}},61083:function(K,C,t){t.d(C,{C:function(){return g},f:function(){return o}});var y=t(75271),g=(0,y.createContext)({}),o=()=>{let n=(0,y.useContext)(g);if(!n)throw Error("useColumnWrapperContext must be used within a WrapperProvider");return n}},77345:function(K,C,t){t.d(C,{Z:function(){return R}});var y=t(31985),g=t(604),o=t(75271),n=t(52676),v=t(89334),i=t(36685),Z=t(26578),l=t(94232),s=t(59362),E=t(83443),P=t(21379),e=t(14792),O=t(52745),m=t(1109),w=(0,m.kc)(({css:_})=>({"confirm-modal-content":_`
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
  `,content:_`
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
  `,checkboxWrapper:_`
    margin-top: 20px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .check-text {
      font-weight: 500;
      width: 100%;
    }
  `})),D=_=>(0,o.forwardRef)((h,T)=>{let d=(0,y.Z)(),{styles:I}=w(),{token:M}=v.default.useToken(),{saveScrollHeight:A,restoreScrollHeight:f}=(0,g.Z)(),[j,u]=(0,o.useState)(!1),[x,b]=(0,o.useState)({checked:!1}),[p,k]=(0,o.useState)(!1),[r,a]=(0,o.useState)({}),L=S=>{var U;A(),a({...S,showSuccess:S.showSuccess??_.showSuccess,okButtonProps:{danger:_.danger,...S.okButtonProps}}),b({checked:((U=S.checkConfig)==null?void 0:U.defautlChecked)||!1}),u(!0)},F=()=>{u(!1),f()},H=()=>{var S;u(!1),(S=r.onCancel)==null||S.call(r),f()},$=async()=>{var S;try{k(!0);let U=await((S=r.onOk)==null?void 0:S.call(r)),W=!Array.isArray(U)||U.every(c=>(c==null?void 0:c.status)==="fulfilled");r.showSuccess&&W&&i.ZP.success(d.formatMessage({id:"common.message.success"}))}catch{}finally{u(!1),k(!1),f()}};return(0,o.useImperativeHandle)(T,()=>({show:L,hide:F,configuration:x})),(0,n.jsxs)(Z.Z,{style:{top:"20%"},open:j,onOk:$,onCancel:H,destroyOnHidden:!1,closeIcon:!1,mask:{closable:!1},keyboard:!1,width:460,styles:{container:{borderRadius:"var(--border-radius-modal)"},footer:{marginTop:"20px"}},footer:(0,n.jsxs)(l.Z,{size:16,children:[r.showCancel!==!1&&(0,n.jsx)(s.ZP,{style:{minWidth:88},...r.cancelButtonProps,onClick:H,children:r.cancelText?d.formatMessage({id:r.cancelText}):d.formatMessage({id:"common.button.cancel"})}),r.showOk!==!1&&(0,n.jsx)(s.ZP,{type:"primary",style:{minWidth:88},...r.okButtonProps,onClick:$,loading:p,children:r.okText?d.formatMessage({id:r.okText}):d.formatMessage({id:_.okText})})]}),children:[(0,n.jsx)("div",{className:I["confirm-modal-content"],children:(0,n.jsxs)("span",{className:"title",children:[(0,n.jsx)(O.Z,{}),(0,n.jsx)("span",{children:r.title?d.formatMessage({id:r.title}):d.formatMessage({id:_.title})})]})}),(0,n.jsx)("div",{className:I.content,dangerouslySetInnerHTML:{__html:r.content?d.formatMessage({id:r.operation||""},{type:d.formatMessage({id:r.content}),name:r.name}):""}}),r.checkConfig&&(0,n.jsx)("div",{className:I.checkboxWrapper,children:(0,n.jsx)(E.ZP,{theme:{components:{Checkbox:{colorPrimary:M.colorWarning,colorPrimaryHover:M.colorWarningHover,colorPrimaryBorder:M.colorWarningBorder,colorWhite:M.colorText}}},children:(()=>{var U;let S=(0,n.jsx)(P.Z,{checked:x.checked,disabled:r.checkConfig.disabled,onChange:W=>{var c;(c=r.checkConfig)!=null&&c.disabled||b({checked:W.target.checked})},children:(0,n.jsx)("span",{className:"check-text",children:d.formatMessage({id:(U=r.checkConfig)==null?void 0:U.checkText})})});return r.checkConfig.tooltip?(0,n.jsx)(e.Z,{title:d.formatMessage({id:r.checkConfig.tooltip}),children:(0,n.jsx)("span",{style:{display:"inline-flex"},children:S})}):S})()})}),r.tips&&(0,n.jsx)("div",{className:I.checkboxWrapper,children:(0,n.jsx)("span",{className:"check-text",children:r.tips})})]})}),B=D({title:"common.button.confirm",okText:"common.button.confirm",danger:!1,showSuccess:!1}),R=D({title:"common.title.delete.confirm",okText:"common.button.delete",danger:!0,showSuccess:!0})},77551:function(K,C,t){t.d(C,{Z:function(){return e}});var y=t(31985),g=t(46178),o={middle:"index-module__middle___pMpZ3"},n=t(81764),v=t(75271),i=t(52676),Z=t(14792),l=t(59362),s=t(94232),E=t(35835),P=t(61583),e=({items:O,size:m="middle",trigger:w=["hover"],showText:D,disabled:B,variant:R,color:_,extra:h,onSelect:T})=>{var r;let d=(0,y.Z)(),I=(0,g.Z)(),M=(O??[]).filter(a=>a?a!=null&&a.access?I==null?void 0:I[a.access]:!0:!1),A=M.findIndex(a=>(a==null?void 0:a.type)!=="divider"),f=M[A],j=M.slice(A+1).reduce((a,L)=>{var F;return((L==null?void 0:L.type)!=="divider"||a.length>0&&((F=n.last(a))==null?void 0:F.type)!=="divider")&&a.push(L),a},[]);((r=n.last(j))==null?void 0:r.type)==="divider"&&j.pop();let u=a=>{let L=j.find(F=>F.type!=="divider"&&String(F.key)===String(a.key));L&&T(a.key,L)},x=()=>{T(f.key,f)},b=a=>a!=null&&a.locale||(a==null?void 0:a.locale)===void 0?d.formatMessage({id:a==null?void 0:a.label}):a==null?void 0:a.label;if(!f)return(0,i.jsx)("span",{});let p=b(f),k=typeof p=="string"?p:void 0;return(0,i.jsx)(i.Fragment,{children:j.length===0?(0,i.jsx)(Z.Z,{title:p,children:(0,i.jsx)(l.ZP,{className:o[m],icon:f.icon,size:m,...f.props,onClick:x,"aria-label":k})}):(0,i.jsxs)(s.Z.Compact,{children:[(0,i.jsx)(i.Fragment,{children:D?(0,i.jsxs)(l.ZP,{...f.props,disabled:f.disabled||B,className:o[m],onClick:x,size:m,icon:f.icon,variant:R,color:_,children:[p,h]}):(0,i.jsx)(Z.Z,{title:p,children:(0,i.jsx)(l.ZP,{...f.props,className:o[m],onClick:x,size:m,icon:f.icon,disabled:f.disabled,"aria-label":k})},"leftButton")}),(0,i.jsx)(E.Z,{disabled:B,trigger:w,placement:"bottomRight",styles:{root:{minWidth:160},itemIcon:{fontSize:14}},menu:{onClick:u,items:j.map(a=>a.type==="divider"?a:{...n.omit(a,["label","locale","onClick"]),...a.props,label:b(a)})},children:(0,i.jsx)(l.ZP,{icon:(0,i.jsx)(P.Z,{}),size:m,variant:R,color:"default","aria-label":d.formatMessage({id:"common.button.more"}),className:o[m]},"menu")})]})})}},98058:function(K,C,t){t.d(C,{Z:function(){return l}});var y=t(87756),g=t(52869),o=t(16763),n=t(75271),v=t(52676),i=t(68195),Z=t(8118),l=s=>{var j,u,x;let{label:E,placeholder:P,required:e,description:O,isInFormItems:m=!0,alwaysFocus:w=!1,...D}=s,[B,R]=(0,n.useState)(!1),_=(0,n.useRef)(null),h="",T=(x=(u=(j=i.Z)==null?void 0:j.Item)==null?void 0:u.useStatus)==null?void 0:x.call(u);h=s.status||(m?T==null?void 0:T.status:"")||"",(0,n.useEffect)(()=>{(0,y.JL)(s.value)&&R(!0)},[s.value]);let d=()=>{var b,p;!s.disabled&&!B&&((p=(b=_.current)==null?void 0:b.focus)==null||p.call(b,{cursor:"end"}),R(!0))},I=b=>{var p;(p=s.onChange)==null||p.call(s,b)},M=b=>{var p;R(!0),(p=s.onFocus)==null||p.call(s,b)},A=b=>{var p,k;(p=_.current)!=null&&p.value||(R(!1),(k=s.onBlur)==null||k.call(s,b))},f=b=>{var p;(p=s.onInput)==null||p.call(s,b)};return(0,v.jsx)(o.Z,{children:(0,v.jsx)(g.Z,{status:h,label:E,isFocus:w||B,required:e,description:O,disabled:s.disabled,onClick:d,className:"seal-input-number",children:(0,v.jsx)(Z.Z,{...D,placeholder:P,ref:_,autoComplete:"off",onFocus:M,onBlur:A,onInput:f,onChange:I})})})}},84801:function(K,C,t){t.d(C,{Z:function(){return P}});var y=t(52869),g=t(16763),o=t(98058),n=t(75271),v=t(52676),i=t(68195),Z=t(77772),l=e=>{var b,p,k;let{label:O,placeholder:m,required:w,description:D,isInFormItems:B=!0,alwaysFocus:R=!1,..._}=e,[h,T]=(0,n.useState)(!1),d=(0,n.useRef)(null),I="",M=(k=(p=(b=i.Z)==null?void 0:b.Item)==null?void 0:p.useStatus)==null?void 0:k.call(p);I=e.status||(B?M==null?void 0:M.status:"")||"",(0,n.useEffect)(()=>{e.value&&T(!0)},[e.value]);let A=()=>{var r,a;!e.disabled&&!h&&((a=(r=d.current)==null?void 0:r.focus)==null||a.call(r),T(!0))},f=r=>{var a;(a=e.onChange)==null||a.call(e,r)},j=r=>{var a;T(!0),(a=e.onFocus)==null||a.call(e,r)},u=r=>{var a,L,F;(L=(a=d.current)==null?void 0:a.input)!=null&&L.value||(T(!1),(F=e.onBlur)==null||F.call(e,r))},x=(...r)=>{var a;(a=e.onSearch)==null||a.call(e,...r)};return(0,v.jsx)(g.Z,{children:(0,v.jsx)(y.Z,{status:I,label:O,isFocus:R||h,required:w,description:D,disabled:e.disabled,onClick:A,children:(0,v.jsx)(Z.default.Search,{..._,ref:d,autoComplete:"off",onFocus:j,onBlur:u,onSearch:x,onChange:f})})})},s=t(26240),E=t(75381),P={TextArea:E.Z,Input:e=>{var $,S,U;let{label:O,placeholder:m,required:w,description:D,isInFormItems:B=!0,variant:R,addAfter:_,checkStatus:h,trim:T=!0,loading:d,labelExtra:I,style:M,alwaysFocus:A=!1,...f}=e,[j,u]=(0,n.useState)(!1),x=A||j,b=(0,n.useRef)(null),p="",k=(U=(S=($=i.Z)==null?void 0:$.Item)==null?void 0:S.useStatus)==null?void 0:U.call(S);p=e.status||(B?k==null?void 0:k.status:"")||"",(0,n.useEffect)(()=>{e.value&&u(!0)},[e.value]);let r=()=>{var W,c;!e.disabled&&!j&&((c=(W=b.current)==null?void 0:W.focus)==null||c.call(W,{cursor:"end"}),u(!0))},a=W=>{var c,z,N;T&&(W.target.value=(z=(c=W.target.value)==null?void 0:c.trim)==null?void 0:z.call(c)),(N=e.onChange)==null||N.call(e,W)},L=W=>{var c;u(!0),(c=e.onFocus)==null||c.call(e,W)},F=W=>{var c,z,N,G,J,V;(z=(c=b.current)==null?void 0:c.input)!=null&&z.value||u(!1),T||(W.target.value=(G=(N=W.target.value)==null?void 0:N.trim)==null?void 0:G.call(N),(J=e.onChange)==null||J.call(e,W)),(V=e.onBlur)==null||V.call(e,W)},H=W=>{var c;(c=e.onInput)==null||c.call(e,W)};return(0,v.jsx)(g.Z,{style:M,children:(0,v.jsx)(y.Z,{status:h||p,label:O,labelExtra:I,isFocus:x,required:w,description:D,disabled:e.disabled,addAfter:_,hasPrefix:!!e.prefix,onClick:r,children:(0,v.jsx)(Z.default,{...f,autoComplete:f.autoComplete||"off",placeholder:x||!O?m:"",ref:b,onInput:H,onFocus:L,onBlur:F,onChange:a})})})},Password:s.Z,Number:o.Z,Search:l}},26240:function(K,C,t){t.d(C,{Z:function(){return Z}});var y=t(52869),g=t(16763),o=t(75271),n=t(52676),v=t(68195),i=t(77772),Z=l=>{var A,f,j;let{label:s,placeholder:E,required:P,description:e,isInFormItems:O=!0,alwaysFocus:m=!1,...w}=l,[D,B]=(0,o.useState)(!1),R=(0,o.useRef)(null),_="",h=(j=(f=(A=v.Z)==null?void 0:A.Item)==null?void 0:f.useStatus)==null?void 0:j.call(f);_=l.status||(O?h==null?void 0:h.status:"")||"",(0,o.useEffect)(()=>{l.value&&B(!0)},[l.value]);let T=()=>{var u,x;!l.disabled&&!D&&((x=(u=R.current)==null?void 0:u.focus)==null||x.call(u,{cursor:"all"}),B(!0))},d=u=>{var x,b,p;u.target.value=(b=(x=u.target.value)==null?void 0:x.trim)==null?void 0:b.call(x),(p=l.onChange)==null||p.call(l,u)},I=u=>{var x;B(!0),(x=l.onFocus)==null||x.call(l,u)},M=u=>{var x,b,p,k,r;u.target.value=(b=(x=u.target.value)==null?void 0:x.trim)==null?void 0:b.call(x),(k=(p=R.current)==null?void 0:p.input)!=null&&k.value||B(!1),(r=l.onBlur)==null||r.call(l,u)};return(0,n.jsx)(g.Z,{children:(0,n.jsx)(y.Z,{status:_,label:s,isFocus:m||D,required:P,description:e,disabled:l.disabled,labelExtra:l.labelExtra,hasPrefix:!!l.prefix,onClick:T,children:(0,n.jsx)(i.default.Password,{...w,autoComplete:w.autoComplete||"new-password",ref:R,className:"seal-input-password",onFocus:I,onBlur:M,onChange:d})})})}},75381:function(K,C,t){t.d(C,{Z:function(){return s}});var y=t(52869),g=t(16763),o=t(75271),n=t(52676),v=t(68195),i=t(77772),Z=t(56965),l=Z.ZP.div.attrs({className:"seal-textarea-label"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-bottom: 2px;
  background-color: var(--ant-color-bg-container);
`,s=E=>{var S,U,W;let{label:P,placeholder:e,onChange:O,onFocus:m,onBlur:w,onInput:D,style:B,required:R,isInFormItems:_=!0,description:h,variant:T,extra:d,addAfter:I,trim:M,scaleSize:A,alwaysFocus:f,...j}=E,[u,x]=(0,o.useState)(!1),b=(0,o.useRef)(null),p="",k=(W=(U=(S=v.Z)==null?void 0:S.Item)==null?void 0:U.useStatus)==null?void 0:W.call(U);p=E.status||(_?k==null?void 0:k.status:"")||"",(0,o.useEffect)(()=>{E.value&&x(!0)},[E.value]);let r=(0,o.useMemo)(()=>{let c=E.autoSize||{minRows:2,maxRows:5};return A?u?c:{minRows:1,maxRows:1}:c},[E.autoSize,u,A]),a=()=>{var c,z;!E.disabled&&!u&&((z=(c=b.current)==null?void 0:c.focus)==null||z.call(c,{cursor:"all"}),x(!0))},L=c=>{O==null||O(c)},F=c=>{x(!0),m==null||m(c)},H=c=>{var z,N,G;(G=(N=(z=b.current)==null?void 0:z.resizableTextArea)==null?void 0:N.textArea)!=null&&G.value||x(!1),w==null||w(c)},$=c=>{D==null||D(c)};return(0,n.jsx)(g.Z,{className:"textarea-input-wrapper",children:(0,n.jsx)(y.Z,{status:p,label:P&&(0,n.jsx)(l,{children:P}),isFocus:f||u,required:R,description:h,className:"seal-textarea-wrapper",extra:d,disabled:E.disabled,addAfter:I,onClick:a,children:(0,n.jsx)(i.default.TextArea,{...j,placeholder:e,spellCheck:j.spellCheck??!1,autoSize:r,ref:b,style:{...B},className:"seal-textarea",onFocus:F,onBlur:H,onInput:$,onChange:c=>L(c)})})})}},16763:function(K,C,t){t.d(C,{Z:function(){return o}});var y="transparent",g=t(56965),o=g.ZP.div`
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
    background-color: ${y};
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
    background-color: ${y};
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
`},43493:function(K,C,t){t.d(C,{Z:function(){return l}});var y=t(31985),g=t(75271),o=t(52676),n=t(94232),v=t(59362),i=t(56965),Z=i.ZP.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* Across-group: the description/extra slot on the left vs the button group on
     the right. Has to stay clearly wider than the 16 inside the button group,
     which 20 no longer was. */
  gap: 24px;
`,l=({onOk:s,onCancel:E,cancelText:P,okText:e,okBtnProps:O,cancelBtnProps:m,loading:w,htmlType:D="button",style:B,showOkBtn:R=!0,styles:_,description:h,extra:T,showCancelBtn:d=!0,form:I})=>{let M=(0,y.Z)();return(0,o.jsxs)(Z,{style:{..._==null?void 0:_.wrapper},children:[(0,o.jsx)("div",{children:h}),(0,o.jsxs)(n.Z,{size:16,style:{...B},children:[d&&(0,o.jsx)(v.ZP,{onClick:E,style:{minWidth:"88px"},...m,children:P||M.formatMessage({id:"common.button.cancel"})}),T,R&&(0,o.jsx)(v.ZP,{type:"primary",onClick:s,style:{minWidth:"88px"},loading:w,htmlType:D,...O,children:e||M.formatMessage({id:"common.button.save"})})]})]})}},73501:function(K,C,t){t.d(C,{Z:function(){return l}});var y=t(32771),g=t(75271),o=t(52676),n=t(74330),v=t(1109),i=t(82187),Z=(0,v.kc)(({css:s})=>({themeTag:s`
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
    `})),l=({opacity:s,style:E,children:P,ghost:e,className:O,...m})=>{let{config:w}=(0,y.Z)(),{isDarkTheme:D}=w,{styles:B}=Z();return(0,o.jsx)(n.Z,{variant:"outlined",style:{...E,opacity:D?1:s},...m,className:i(B.themeTag,O,{"tag-ghost":e}),children:P})};l.displayName="ThemeTag"},61621:function(K,C,t){t.d(C,{Z:function(){return v}});var y=t(75271),g=t(52676),o=t(1109),n=(0,o.kc)(({css:i})=>({attr:i`
    display: inline-flex;
    align-items: center;
    padding: 1px 7px;
    border-radius: 12px;
    color: var(--ant-color-text-tertiary);
    font-size: 11px;
    line-height: 18px;
    white-space: nowrap;
  `,filled:i`
    background-color: var(--ant-color-fill-tertiary);
  `,outlined:i`
    border: 1px solid var(--ant-color-border-secondary);
  `})),v=({children:i,variant:Z="outlined",className:l,style:s})=>{let{styles:E,cx:P}=n();return(0,g.jsx)("span",{className:P(E.attr,E[Z],l),style:s,children:i})}},85624:function(K,C,t){t.d(C,{h:function(){return n},m:function(){return v}});var y=t(5390),g=t(75271),o=t(15001);function n(i){let{key:Z,fetchList:l,getLabel:s,getValue:E,manual:P=!0,responseType:e="array",errorMsg:O}=i,m=(0,g.useRef)(null),[w,D]=(0,g.useState)([]),{runAsync:B,loading:R,cancel:_}=(0,o.Z)(async(h,T)=>{var I,M,A;(I=m.current)==null||I.cancel(),m.current=(0,y.$i)();let d=await l(h,{token:(M=m.current)==null?void 0:M.token,...T||{}});return D(((A=d==null?void 0:d.items)==null?void 0:A.map(f=>({...f,label:s?s(f):f.name,value:E?E(f):f.id})))||[]),e==="array"?(d==null?void 0:d.items)||[]:d},{manual:P,debounceWait:i.debounceWait||300,onError:h=>{D([])}});return(0,g.useEffect)(()=>()=>{var h;_(),(h=m.current)==null||h.cancel()},[_]),{loading:R,dataList:w,cancelRequest:()=>{var h;_(),(h=m.current)==null||h.cancel()},fetchData:(h,T)=>B(h,T)}}function v(i){let{key:Z,fetchDetail:l,getData:s,errorMsg:E,delay:P,manual:e=!0}=i,O=(0,g.useRef)(null),[m,w]=(0,g.useState)({}),{runAsync:D,loading:B,cancel:R}=(0,o.Z)(async(h,T)=>{var I,M;(I=O.current)==null||I.cancel(),O.current=(0,y.$i)();let d=await l(h,{token:(M=O.current)==null?void 0:M.token,...T||{}});return P&&await new Promise(A=>{setTimeout(A,P)}),w(s?s(d,h):d),d},{manual:e,onSuccess:()=>{},onError:h=>{w({})}}),_=()=>{var h;R(),(h=O.current)==null||h.cancel()};return(0,g.useEffect)(()=>()=>{_()},[]),{loading:B,detailData:m,cancelRequest:_,fetchData:D}}},37772:function(K,C,t){t.d(C,{Z:function(){return o}});var y=t(75271),g=t(7056);function o(){let[n,v]=(0,y.useState)(!1),i=(0,y.useRef)(!1),Z=(0,g.Z)(()=>{v(!1),i.current=!1});return{loading:n,guard:(0,g.Z)(l=>{i.current||(i.current=!0,l())}),run:(0,g.Z)(async l=>{v(!0);try{await l()}finally{Z()}}),release:Z}}}}]);
