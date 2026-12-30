"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[418],{2924:function($,W,t){t.d(W,{Z:function(){return I}});var A=t(31985),O=t(8831),g=t(75271),c=t(52676),E=t(36685),r=t(14792),K=t(59362),_=t(18216),u=t(26669),I=({children:L,btnText:e,tips:C,text:b,type:j="text",shape:R="default",fontSize:x="14px",style:v,btnStyle:M,placement:s,size:P="small"})=>{let p=(0,A.Z)(),[f,y]=(0,g.useState)(!1),w=(0,g.useRef)(),n=()=>{window.clearTimeout(w.current),w.current=window.setTimeout(()=>{y(!1)},3e3)},T=async o=>{var h;if(!((h=navigator.clipboard)!=null&&h.writeText)||typeof window.isSecureContext=="boolean"&&!window.isSecureContext)return!1;try{return document.hasFocus()||window.focus(),await navigator.clipboard.writeText(o),!0}catch{return!1}},i=o=>{var H;let h=document.createElement("textarea");h.value=o,h.setAttribute("readonly",""),h.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:none;outline:none;box-shadow:none;background:transparent;opacity:0;pointer-events:none;",h.style.fontSize="12pt";let a=document.getSelection(),D=a&&a.rangeCount>0?a.getRangeAt(0):null,U=document.activeElement;document.body.appendChild(h);let S=!1;try{let k=document.createRange();k.selectNodeContents(h),a==null||a.removeAllRanges(),a==null||a.addRange(k),h.setSelectionRange(0,o.length),h.focus(),S=document.execCommand("copy")}catch{S=!1}finally{document.body.removeChild(h);try{a&&(a.removeAllRanges(),D&&a.addRange(D)),(H=U==null?void 0:U.focus)==null||H.call(U)}catch{}}return S},m=async()=>{if(await T(b)){y(!0);return}if(i(b)){y(!0);return}E.ZP.error(p.formatMessage({id:"common.copy.fail"}))},l=(0,g.useMemo)(()=>f?p.formatMessage({id:"common.button.copied"}):C??p.formatMessage({id:"common.button.copy"}),[f,C,p]);return(0,g.useEffect)(()=>(n(),()=>{window.clearTimeout(w.current)}),[f]),(0,c.jsxs)("div",{className:"flex-center gap-4",style:{minWidth:16},children:[L&&(0,c.jsx)(O.Z,{minWidth:20,ghost:!0,children:L}),(0,c.jsx)(r.Z,{title:l,placement:s,children:(0,c.jsx)("span",{children:(0,c.jsx)(K.ZP,{className:"copy-button",type:j,shape:R,size:P,onClick:m,style:{...M},"aria-label":e||l,icon:f?(0,c.jsx)(_.Z,{style:{color:"var(--ant-color-success)",fontSize:x}}):(0,c.jsx)(u.Z,{style:{fontSize:x,...v}}),children:e})})})]})}},98058:function($,W,t){t.d(W,{Z:function(){return _}});var A=t(87756),O=t(52869),g=t(16763),c=t(75271),E=t(52676),r=t(68195),K=t(8118),_=u=>{var T,i,m;let{label:I,placeholder:L,required:e,description:C,isInFormItems:b=!0,alwaysFocus:j=!1,...R}=u,[x,v]=(0,c.useState)(!1),M=(0,c.useRef)(null),s="",P=(m=(i=(T=r.Z)==null?void 0:T.Item)==null?void 0:i.useStatus)==null?void 0:m.call(i);s=u.status||(b?P==null?void 0:P.status:"")||"",(0,c.useEffect)(()=>{(0,A.JL)(u.value)&&v(!0)},[u.value]);let p=()=>{var l,o;!u.disabled&&!x&&((o=(l=M.current)==null?void 0:l.focus)==null||o.call(l,{cursor:"end"}),v(!0))},f=l=>{var o;(o=u.onChange)==null||o.call(u,l)},y=l=>{var o;v(!0),(o=u.onFocus)==null||o.call(u,l)},w=l=>{var o,h;(o=M.current)!=null&&o.value||(v(!1),(h=u.onBlur)==null||h.call(u,l))},n=l=>{var o;(o=u.onInput)==null||o.call(u,l)};return(0,E.jsx)(g.Z,{children:(0,E.jsx)(O.Z,{status:s,label:I,isFocus:j||x,required:e,description:C,disabled:u.disabled,onClick:p,className:"seal-input-number",children:(0,E.jsx)(K.Z,{...R,placeholder:L,ref:M,autoComplete:"off",onFocus:y,onBlur:w,onInput:n,onChange:f})})})}},84801:function($,W,t){t.d(W,{Z:function(){return L}});var A=t(52869),O=t(16763),g=t(98058),c=t(75271),E=t(52676),r=t(68195),K=t(77772),_=e=>{var l,o,h;let{label:C,placeholder:b,required:j,description:R,isInFormItems:x=!0,alwaysFocus:v=!1,...M}=e,[s,P]=(0,c.useState)(!1),p=(0,c.useRef)(null),f="",y=(h=(o=(l=r.Z)==null?void 0:l.Item)==null?void 0:o.useStatus)==null?void 0:h.call(o);f=e.status||(x?y==null?void 0:y.status:"")||"",(0,c.useEffect)(()=>{e.value&&P(!0)},[e.value]);let w=()=>{var a,D;!e.disabled&&!s&&((D=(a=p.current)==null?void 0:a.focus)==null||D.call(a),P(!0))},n=a=>{var D;(D=e.onChange)==null||D.call(e,a)},T=a=>{var D;P(!0),(D=e.onFocus)==null||D.call(e,a)},i=a=>{var D,U,S;(U=(D=p.current)==null?void 0:D.input)!=null&&U.value||(P(!1),(S=e.onBlur)==null||S.call(e,a))},m=(...a)=>{var D;(D=e.onSearch)==null||D.call(e,...a)};return(0,E.jsx)(O.Z,{children:(0,E.jsx)(A.Z,{status:f,label:C,isFocus:v||s,required:j,description:R,disabled:e.disabled,onClick:w,children:(0,E.jsx)(K.default.Search,{...M,ref:p,autoComplete:"off",onFocus:T,onBlur:i,onSearch:m,onChange:n})})})},u=t(26240),I=t(75381),L={TextArea:I.Z,Input:e=>{var k,N,z;let{label:C,placeholder:b,required:j,description:R,isInFormItems:x=!0,variant:v,addAfter:M,checkStatus:s,trim:P=!0,loading:p,labelExtra:f,style:y,alwaysFocus:w=!1,...n}=e,[T,i]=(0,c.useState)(!1),m=w||T,l=(0,c.useRef)(null),o="",h=(z=(N=(k=r.Z)==null?void 0:k.Item)==null?void 0:N.useStatus)==null?void 0:z.call(N);o=e.status||(x?h==null?void 0:h.status:"")||"",(0,c.useEffect)(()=>{e.value&&i(!0)},[e.value]);let a=()=>{var B,d;!e.disabled&&!T&&((d=(B=l.current)==null?void 0:B.focus)==null||d.call(B,{cursor:"end"}),i(!0))},D=B=>{var d,Z,F;P&&(B.target.value=(Z=(d=B.target.value)==null?void 0:d.trim)==null?void 0:Z.call(d)),(F=e.onChange)==null||F.call(e,B)},U=B=>{var d;i(!0),(d=e.onFocus)==null||d.call(e,B)},S=B=>{var d,Z,F,V,J,G;(Z=(d=l.current)==null?void 0:d.input)!=null&&Z.value||i(!1),P||(B.target.value=(V=(F=B.target.value)==null?void 0:F.trim)==null?void 0:V.call(F),(J=e.onChange)==null||J.call(e,B)),(G=e.onBlur)==null||G.call(e,B)},H=B=>{var d;(d=e.onInput)==null||d.call(e,B)};return(0,E.jsx)(O.Z,{style:y,children:(0,E.jsx)(A.Z,{status:s||o,label:C,labelExtra:f,isFocus:m,required:j,description:R,disabled:e.disabled,addAfter:M,hasPrefix:!!e.prefix,onClick:a,children:(0,E.jsx)(K.default,{...n,autoComplete:n.autoComplete||"off",placeholder:m||!C?b:"",ref:l,onInput:H,onFocus:U,onBlur:S,onChange:D})})})},Password:u.Z,Number:g.Z,Search:_}},26240:function($,W,t){t.d(W,{Z:function(){return K}});var A=t(52869),O=t(16763),g=t(75271),c=t(52676),E=t(68195),r=t(77772),K=_=>{var w,n,T;let{label:u,placeholder:I,required:L,description:e,isInFormItems:C=!0,alwaysFocus:b=!1,...j}=_,[R,x]=(0,g.useState)(!1),v=(0,g.useRef)(null),M="",s=(T=(n=(w=E.Z)==null?void 0:w.Item)==null?void 0:n.useStatus)==null?void 0:T.call(n);M=_.status||(C?s==null?void 0:s.status:"")||"",(0,g.useEffect)(()=>{_.value&&x(!0)},[_.value]);let P=()=>{var i,m;!_.disabled&&!R&&((m=(i=v.current)==null?void 0:i.focus)==null||m.call(i,{cursor:"all"}),x(!0))},p=i=>{var m,l,o;i.target.value=(l=(m=i.target.value)==null?void 0:m.trim)==null?void 0:l.call(m),(o=_.onChange)==null||o.call(_,i)},f=i=>{var m;x(!0),(m=_.onFocus)==null||m.call(_,i)},y=i=>{var m,l,o,h,a;i.target.value=(l=(m=i.target.value)==null?void 0:m.trim)==null?void 0:l.call(m),(h=(o=v.current)==null?void 0:o.input)!=null&&h.value||x(!1),(a=_.onBlur)==null||a.call(_,i)};return(0,c.jsx)(O.Z,{children:(0,c.jsx)(A.Z,{status:M,label:u,isFocus:b||R,required:L,description:e,disabled:_.disabled,labelExtra:_.labelExtra,hasPrefix:!!_.prefix,onClick:P,children:(0,c.jsx)(r.default.Password,{...j,autoComplete:j.autoComplete||"new-password",ref:v,className:"seal-input-password",onFocus:f,onBlur:y,onChange:p})})})}},75381:function($,W,t){t.d(W,{Z:function(){return u}});var A=t(52869),O=t(16763),g=t(75271),c=t(52676),E=t(68195),r=t(77772),K=t(56965),_=K.ZP.div.attrs({className:"seal-textarea-label"})`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-bottom: 2px;
  background-color: var(--ant-color-bg-container);
`,u=I=>{var N,z,B;let{label:L,placeholder:e,onChange:C,onFocus:b,onBlur:j,onInput:R,style:x,required:v,isInFormItems:M=!0,description:s,variant:P,extra:p,addAfter:f,trim:y,scaleSize:w,alwaysFocus:n,...T}=I,[i,m]=(0,g.useState)(!1),l=(0,g.useRef)(null),o="",h=(B=(z=(N=E.Z)==null?void 0:N.Item)==null?void 0:z.useStatus)==null?void 0:B.call(z);o=I.status||(M?h==null?void 0:h.status:"")||"",(0,g.useEffect)(()=>{I.value&&m(!0)},[I.value]);let a=(0,g.useMemo)(()=>{let d=I.autoSize||{minRows:2,maxRows:5};return w?i?d:{minRows:1,maxRows:1}:d},[I.autoSize,i,w]),D=()=>{var d,Z;!I.disabled&&!i&&((Z=(d=l.current)==null?void 0:d.focus)==null||Z.call(d,{cursor:"all"}),m(!0))},U=d=>{C==null||C(d)},S=d=>{m(!0),b==null||b(d)},H=d=>{var Z,F,V;(V=(F=(Z=l.current)==null?void 0:Z.resizableTextArea)==null?void 0:F.textArea)!=null&&V.value||m(!1),j==null||j(d)},k=d=>{R==null||R(d)};return(0,c.jsx)(O.Z,{className:"textarea-input-wrapper",children:(0,c.jsx)(A.Z,{status:o,label:L&&(0,c.jsx)(_,{children:L}),isFocus:n||i,required:v,description:s,className:"seal-textarea-wrapper",extra:p,disabled:I.disabled,addAfter:f,onClick:D,children:(0,c.jsx)(r.default.TextArea,{...T,placeholder:e,spellCheck:T.spellCheck??!1,autoSize:a,ref:l,style:{...x},className:"seal-textarea",onFocus:S,onBlur:H,onInput:k,onChange:d=>U(d)})})})}},16763:function($,W,t){t.d(W,{Z:function(){return g}});var A="transparent",O=t(56965),g=O.ZP.div`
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
    background-color: ${A};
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
    background-color: ${A};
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
`},69300:function($,W,t){t.d(W,{Z:function(){return O}});var A=t(56965),O=A.ZP.div`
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
`},98977:function($,W,t){t.d(W,{Z:function(){return j}});var A=t(95283),O=t(46570),g=t(2924),c=t(81764),E=t(75271),r=t(52676),K=t(46980),_=t(14792),u=t(59362),I=t(99499),L=t(82187),e=t(56965),C=e.ZP.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,b=/<a (.*?)>(.*?)<\/a>/g,j=({style:R,statusValue:x,download:v,extra:M,actions:s=[],maxTooltipWidth:P=250,suffix:p,variant:f="outlined"})=>{let{text:y,status:w}=x,n=(0,E.useMemo)(()=>A.zK[w],[w]),T=(0,E.useMemo)(()=>f==="outlined"?(n==null?void 0:n.outline)??(n==null?void 0:n.text):n==null?void 0:n.text,[f,n]),i=(0,E.useMemo)(()=>f==="outlined"?{backgroundColor:"transparent",border:`1px solid ${(n==null?void 0:n.border)||(n==null?void 0:n.outlineBorder)||T}`}:{backgroundColor:n==null?void 0:n.bg,border:n!=null&&n.border?`1px solid ${n.border}`:"none"},[f,n,T]),m=(0,E.useMemo)(()=>x.message?b.test(x.message||""):!1,[x.message]),l=(0,E.useMemo)(()=>{var a,D;return x.message?(a=x.message)!=null&&a.match(b)?(D=x.message)==null?void 0:D.replace(b,'<a $1 target="_blank">$2</a>'):x.message:""},[x.message]),o=()=>{let a=(v==null?void 0:v.percent)||0;return v&&a>0&&a<=100?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("span",{className:"progress",children:[c.round(v==null?void 0:v.percent,0)||0,"%"]}),(0,r.jsx)("span",{className:"download",style:{width:`${c.round(a,0)}%`}})]}):(0,r.jsx)(C,{children:y})},h=(0,r.jsxs)("div",{className:"status-content-wrapper",children:[(0,r.jsxs)("div",{className:"copy-button-wrapper",children:[(0,r.jsx)(g.Z,{style:{color:"rgba(255,255,255,.8)"},text:l||"",size:"small"}),s==null?void 0:s.map(a=>(0,r.jsxs)("div",{children:[(0,r.jsx)(K.Z,{style:{marginBlock:5,borderColor:"rgba(255,255,255,.5)"}}),(0,r.jsx)(_.Z,{title:a.label,placement:"right",children:(0,r.jsx)(u.ZP,{size:"small",type:"text",style:{color:"rgba(255,255,255,.8)",padding:1},onClick:a.onClick,children:(0,r.jsx)("span",{className:"font-size-14",children:a.icon})})},a.key)]},a.key))]}),(0,r.jsxs)("div",{style:{width:"max-content",maxWidth:P,whiteSpace:"pre-wrap",wordBreak:"break-word"},children:[m?(0,r.jsx)("span",{dangerouslySetInnerHTML:{__html:l}}):l,M&&(0,r.jsx)("span",{className:"m-l-5",children:M})]})]});return(0,r.jsx)("span",{className:L("status-tag",{download:v==null?void 0:v.percent}),style:{color:T,...i,...R},children:x.message?(0,r.jsx)(O.$,{title:h,scrollbars:{autoHide:"never"},toolTipProps:{destroyOnHidden:!0},children:(0,r.jsxs)("span",{className:"txt err",children:[(0,r.jsx)(I.Z,{}),o(),p&&(0,r.jsx)("span",{children:p})]})}):(0,r.jsxs)("span",{className:"txt",children:[o(),p&&(0,r.jsx)("span",{children:p})]})})}},85624:function($,W,t){t.d(W,{h:function(){return c},m:function(){return E}});var A=t(5390),O=t(75271),g=t(15001);function c(r){let{key:K,fetchList:_,getLabel:u,getValue:I,manual:L=!0,responseType:e="array",errorMsg:C}=r,b=(0,O.useRef)(null),[j,R]=(0,O.useState)([]),{runAsync:x,loading:v,cancel:M}=(0,g.Z)(async(s,P)=>{var f,y,w;(f=b.current)==null||f.cancel(),b.current=(0,A.$i)();let p=await _(s,{token:(y=b.current)==null?void 0:y.token,...P||{}});return R(((w=p==null?void 0:p.items)==null?void 0:w.map(n=>({...n,label:u?u(n):n.name,value:I?I(n):n.id})))||[]),e==="array"?(p==null?void 0:p.items)||[]:p},{manual:L,debounceWait:r.debounceWait||300,onError:s=>{R([])}});return(0,O.useEffect)(()=>()=>{var s;M(),(s=b.current)==null||s.cancel()},[M]),{loading:v,dataList:j,cancelRequest:()=>{var s;M(),(s=b.current)==null||s.cancel()},fetchData:(s,P)=>x(s,P)}}function E(r){let{key:K,fetchDetail:_,getData:u,errorMsg:I,delay:L,manual:e=!0}=r,C=(0,O.useRef)(null),[b,j]=(0,O.useState)({}),{runAsync:R,loading:x,cancel:v}=(0,g.Z)(async(s,P)=>{var f,y;(f=C.current)==null||f.cancel(),C.current=(0,A.$i)();let p=await _(s,{token:(y=C.current)==null?void 0:y.token,...P||{}});return L&&await new Promise(w=>{setTimeout(w,L)}),j(u?u(p,s):p),p},{manual:e,onSuccess:()=>{},onError:s=>{j({})}}),M=()=>{var s;v(),(s=C.current)==null||s.cancel()};return(0,O.useEffect)(()=>()=>{M()},[]),{loading:x,detailData:b,cancelRequest:M,fetchData:R}}}}]);
