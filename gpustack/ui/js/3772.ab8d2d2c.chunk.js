"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[3772],{32814:function(R,E,n){n.d(E,{Z:function(){return o}});var p=n(75271),h={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M168 504.2c1-43.7 10-86.1 26.9-126 17.3-41 42.1-77.7 73.7-109.4S337 212.3 378 195c42.4-17.9 87.4-27 133.9-27s91.5 9.1 133.8 27A341.5 341.5 0 01755 268.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.7 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c0-6.7-7.7-10.5-12.9-6.3l-56.4 44.1C765.8 155.1 646.2 92 511.8 92 282.7 92 96.3 275.6 92 503.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8zm756 7.8h-60c-4.4 0-7.9 3.5-8 7.8-1 43.7-10 86.1-26.9 126-17.3 41-42.1 77.8-73.7 109.4A342.45 342.45 0 01512.1 856a342.24 342.24 0 01-243.2-100.8c-9.9-9.9-19.2-20.4-27.8-31.4l60.2-47a8 8 0 00-3-14.1l-175.7-43c-5-1.2-9.9 2.6-9.9 7.7l-.7 181c0 6.7 7.7 10.5 12.9 6.3l56.4-44.1C258.2 868.9 377.8 932 512.2 932c229.2 0 415.5-183.7 419.8-411.8a8 8 0 00-8-8.2z"}}]},name:"sync",theme:"outlined"},i=h,t=n(93102);function d(){return d=Object.assign?Object.assign.bind():function(l){for(var u=1;u<arguments.length;u++){var g=arguments[u];for(var r in g)Object.prototype.hasOwnProperty.call(g,r)&&(l[r]=g[r])}return l},d.apply(this,arguments)}const s=(l,u)=>p.createElement(t.Z,d({},l,{ref:u,icon:i}));var o=p.forwardRef(s)},29095:function(R,E,n){var p=n(15767),h=n(89120),i=n.n(h),t=n(75271),d=n(67540),s=n(72880),a=n(54569),o=n(71739);function l(u,g){var r;o.Z&&(0,a.mf)(u);var y=(0,d.Z)(u),m=(r=g==null?void 0:g.wait)!==null&&r!==void 0?r:1e3,C=(0,t.useMemo)(function(){return i()(function(){for(var j=[],M=0;M<arguments.length;M++)j[M]=arguments[M];return y.current.apply(y,(0,p.ev)([],(0,p.CR)(j),!1))},m,g)},[]);return(0,s.Z)(function(){C.cancel()}),{run:C,cancel:C.cancel,flush:C.flush}}E.Z=l},16689:function(R,E,n){n.d(E,{Z:function(){return d}});var p=n(75271),h=n(52676),i=n(14792),t=n(34006),d=s=>{let{required:a,description:o,label:l,labelExtra:u}=s||{};return l?(0,h.jsxs)("span",{className:"label-text",children:[(0,h.jsx)(i.Z,{title:o||!1,children:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("span",{children:l}),(a||o)&&(0,h.jsxs)("span",{className:"note-info",children:[a?(0,h.jsx)("span",{className:"star",style:{color:"red"},children:"\uFE61"}):null,o?(0,h.jsx)("span",{className:"desc desc-icon",style:{marginLeft:a?5:0,color:"gray"},children:(0,h.jsx)(t.Z,{})}):null]})]})}),u]}):null}},52869:function(R,E,n){n.d(E,{Z:function(){return y}});var p=n(16689),h=n(75271),i=n(52676),t=n(89334),d=n(82187),s=n(56965),a=s.ZP.div`
  position: relative;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  height: 54px;
  border-width: var(--ant-line-width);
  border-style: var(--ant-line-type);
  border-color: var(--ant-color-border);
  border-radius: var(--border-radius-lg);
  background-color: var(--ant-color-bg-container);
  &.borderless {
    border: none;
    box-shadow: none;
  }
  &.filled {
    border: none;
    box-shadow: none;
  }
  &.borderless:focus-within {
    border: none;
    box-shadow: none;
  }
  &:hover {
    border-color: var(--ant-input-hover-border-color);
    transition: all 0.2s ease;
  }
  &:focus-within:not(.no-focus, .borderless) {
    border-color: var(--ant-input-active-border-color);
    box-shadow: var(--ant-input-active-shadow);
    outline: 0;
    background-color: var(--ant-input-active-bg);
  }
  &.validate-status-error:not(.seal-select-wrapper) {
    border-width: var(--ant-line-width);
    border-style: var(--ant-line-type);
    border-color: var(--ant-color-error);

    &:hover {
      border-color: var(--ant-color-error-border-hover);
    }

    &:focus-within {
      border-color: var(--ant-color-error);
    }
  }
  &.seal-input-wrapper-disabled {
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
`,o=s.ZP.div.attrs(m=>({className:d({__wrapper__:!0,"no-wrapper-style":m.$noWrapperStyle,"no-label":m.$nolabel})}))`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
  padding-block: 20px 0;
  max-width: 100%;
  &:hover {
    .ant-input-number-handler-wrap {
      width: 34px !important;
    }
  }
  &.no-wrapper-style {
    padding-block: 0;
  }
  &.no-label {
    padding-block: 0;
  }
`,l=s.ZP.div.attrs(m=>({className:d({"isfoucs-has-value":m.$isFocus,"blur-no-value":!m.$isFocus,"has-prefix":m.$hasPrefix})}))`
  position: absolute;
  left: ${14}px;
  color: rgba(0, 0, 0, 45%);
  font-size: var(--font-size-base);
  line-height: 1;
  pointer-events: all;
  display: flex;
  width: max-content;
  z-index: 5;

  &.isfoucs-has-value {
    top: 10px;
    transition: all 0.2s var(--seal-transition-func);
  }

  &.blur-no-value {
    top: 20px;
    transition: all 0.2s var(--seal-transition-func);
  }

  &.has-prefix {
    top: 10px !important;
  }
`,u=s.ZP.div.attrs({className:"__inner__"})`
  width: 100%;
  display: flex;
`,g=s.ZP.div`
  position: absolute;
  right: 12px;
  top: 8px;
  z-index: 10;
`,r=s.ZP.div`
  position: relative;
  border-radius: 0 var(--ant-border-radius) var(--ant-border-radius) 0;
  color: var(--ant-color-text-tertiary);
  font-size: var(--font-size-base);
  padding-inline: calc(var(--ant-padding-sm) - 1px);
  height: 100%;
  display: flex;
  align-items: center;
  background-color: var(--ant-color-fill-secondary);
`,y=({children:m,label:C,isFocus:j,status:M,className:Z,disabled:I,classList:L,description:A,required:v,extra:x,variant:b,addAfter:f,hasPrefix:_,noWrapperStyle:D,labelExtra:P,onClick:O})=>{let{token:c}=t.default.useToken();return(0,i.jsxs)(a,{className:d(M?`validate-status-${M}`:"",Z,L,b,{"seal-input-wrapper-addafter":f,"seal-input-wrapper-disabled":I}),style:{"--ant-line-width":"1px","--ant-line-type":"solid","--ant-color-border":c.colorBorder,"--ant-color-bg-container":c.colorBgContainer,"--ant-color-bg-container-disabled":c.colorBgContainerDisabled,"--ant-color-error":c.colorError,"--ant-input-hover-border-color":c.colorPrimaryHover,"--ant-color-error-border-hover":c.colorErrorBorderHover,"--ant-input-active-border-color":c.colorPrimary,"--ant-input-active-shadow":`0 0 0 2px ${c.controlOutline}`,"--ant-input-active-bg":c.colorBgContainer},children:[(0,i.jsxs)(o,{$noWrapperStyle:D,$nolabel:!C,onClick:O,children:[C&&(0,i.jsx)(l,{$isFocus:j,$hasPrefix:_,onClick:O,className:"label-wrapper",children:(0,i.jsx)(p.Z,{label:C,required:v,description:A,labelExtra:P})}),x&&(0,i.jsx)(g,{children:x}),(0,i.jsx)(u,{children:m})]}),f&&(0,i.jsx)(r,{children:f})]})}},62873:function(R,E,n){n.d(E,{Z:function(){return C}});var p=n(81764),h=n(75271),i=n(52676),t=n(79526),d=n(83443),s=n(59362),a=n(58230),o=n(56643),l=n(56965),u=(0,l.ZP)(t.Z)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-block: 60px 32px;
  .ant-empty-image {
    margin-bottom: 0;
    height: auto;
    line-height: 1;
    font-size: 42px;
    .anticon {
      /* Neutral, not the brand primary. This glyph is decoration — it names
         the empty noun and cannot be clicked — but at 42px it carried 293px2
         of fully-saturated primary against the 195px2 in the CTA text below
         it, so the inert thing outweighed the one action by 1.5x. 11 of the
         34 call sites that pass an image have no CTA at all, which left a
         42px brand-coloured glyph as the only saturated thing on the page
         with nothing to click.

         The hue also already means something on a bare glyph here: it is the
         table header's sorter-active state. (SectionHeader's icon is primary
         too, but contained in a colorPrimaryBg chip, which reads as a badge
         rather than a state.)

         colorIcon is antd's token for a non-interactive icon and resolves to
         the same value as colorTextTertiary: 3.35:1 light, 4.40:1 dark, both
         clear of WCAG 1.4.11's 3:1 for graphics. Not colorTextQuaternary —
         1.83 / 2.27 fails that bar and the glyph disappears. */
      color: var(--ant-color-icon);
    }
  }
  .ant-empty-footer {
    display: flex;
  }
`,g=l.ZP.div`
  margin-bottom: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
`,r=l.ZP.div`
  margin-bottom: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
`,y={token:{controlHeightLG:36}},m=l.ZP.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  align-items: center;
`,C=j=>{let{filters:M,noFoundText:Z,loadend:I,loading:L,dataSource:A,buttonText:v,buttonIcon:x,onClick:b,minHeight:f}=j,_=(0,h.useMemo)(()=>{let O=p.omit(M,["page","perPage"]);return Object.values(O||{}).some(c=>Array.isArray(c)?c.length>0:!!c)},[M]),D=()=>!v||!b?null:(0,i.jsx)(d.ZP,{theme:y,children:(0,i.jsx)(s.ZP,{icon:x===void 0?(0,i.jsx)(o.Z,{}):x,onClick:b,children:v})});if(L||!I||A!=null&&A.length)return(0,i.jsx)("span",{});let P=(0,i.jsx)(u,{style:f==null?void 0:{marginBlock:0},image:_?(0,i.jsx)(r,{children:t.Z.PRESENTED_IMAGE_SIMPLE}):(0,i.jsx)(g,{children:j.image}),description:(0,i.jsxs)(m,{children:[!_&&(0,i.jsx)(a.default.Text,{style:{fontSize:"16px",fontWeight:500},children:j.title}),(0,i.jsx)(a.default.Text,{style:{color:"var(--ant-color-text-secondary)"},children:_?Z:j.subTitle})]}),children:!_&&D()});return f==null?P:(0,i.jsx)("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",minHeight:f,paddingBottom:typeof f=="number"?f/6:`calc(${f} / 6)`},children:P})}},67308:function(R,E,n){n.d(E,{f8:function(){return x},cB:function(){return L},ZP:function(){return v}});var p=n(31985),h=n(76473),i=n(80528),t=n(43526),d={wrapper:"filters-button-module__wrapper___wgAvR",count:"filters-button-module__count___9Uazh",buttonWrapper:"filters-button-module__buttonWrapper___s0HOa","close-btn":"filters-button-module__close-btn___COdze"},s={"page-tools":"index-module__page-tools___qC1VM",left:"index-module__left___RQSzE",right:"index-module__right___xVhib"},a=n(75271),o=n(52676),l=n(59362),u=n(83443),g=n(94232),r=n(77772),y=n(27926),m=n(88880),C=n(32814),j=n(1890),M=n(56643),Z=n(46061),I=n(82187),L=({onClick:b,onClear:f,count:_})=>{let D=O=>{O.stopPropagation(),f()},P=(0,p.Z)();return(0,o.jsx)("div",{className:d.buttonWrapper,children:(0,o.jsx)(l.ZP,{onClick:b,style:{color:"var(--ant-color-text-tertiary)"},icon:(0,o.jsx)(h.Z,{type:"icon-filter-list",style:{fontSize:14}}),children:(0,o.jsxs)("span",{className:d.wrapper,children:[(0,o.jsx)("span",{children:P.formatMessage({id:"common.filter.label"})}),!!_&&(0,o.jsx)("span",{className:d.count,children:_}),!!_&&(0,o.jsx)("span",{className:d["close-btn"],onClick:D,children:(0,o.jsx)(y.Z,{})})]})})})},A={token:{controlHeightLG:36}},v=b=>{let{left:f,right:_,marginBottom:D=0,marginTop:P=30,style:O,classNames:c,styles:T}=b,$=(0,a.useMemo)(()=>{let W={};return W.marginBottom=`${D}px`,W.marginTop=`${P}px`,O&&Object.assign(W,O),W},[D,P,O]);return(0,o.jsx)(u.ZP,{theme:A,children:(0,o.jsxs)("div",{className:I(s["page-tools"],c==null?void 0:c.root),style:{"--ant-control-height-lg":"36px",...$,...T==null?void 0:T.root},children:[(0,o.jsx)("div",{className:I(s.left,c==null?void 0:c.left),style:T==null?void 0:T.left,children:f}),(0,o.jsx)("div",{className:I(s.right,c==null?void 0:c.right),style:T==null?void 0:T.right,children:_})]})})},x=b=>{var H,k,G,V;let{handleInputChange:f,handleSelectChange:_,handleSearch:D,handleDeleteByBatch:P=null,handleClickPrimary:O=null,rowSelection:c,actionItems:T=[],selectOptions:$,showSelect:W,buttonText:F,buttonIcon:Q,actionType:J="button",marginBottom:X=16,inputHolder:Y,selectHolder:q,select:z,right:ee,left:te,widths:K,filtersButtonProps:S,classNames:ne,styles:oe,inputProps:U,selectProps:w,refreshButtonProps:N,leftSpaceProps:ae}=b,B=(0,p.Z)();return(0,o.jsx)(v,{classNames:ne,styles:oe,marginBottom:X,marginTop:0,left:te||(0,o.jsxs)(g.Z,{...ae,children:[(S==null?void 0:S.show)&&(0,o.jsx)(L,{onClear:S.onClear,onClick:S.onClick,count:S.count}),(0,o.jsx)(r.default,{prefix:(0,o.jsx)(m.Z,{style:{color:"var(--ant-color-text-placeholder)"}}),placeholder:Y||B.formatMessage({id:"common.filter.name"}),allowClear:!0,...U,style:{width:(K==null?void 0:K.input)||230,...U==null?void 0:U.style},onChange:f}),W&&(0,o.jsx)(t.Z,{allowClear:!0,showSearch:z==null?void 0:z.showSearch,placeholder:q,...w,style:{width:(K==null?void 0:K.select)||230,...w==null?void 0:w.style},onChange:_,options:$}),(0,o.jsx)(l.ZP,{type:"text","aria-label":B.formatMessage({id:"common.button.refresh"}),title:B.formatMessage({id:"common.button.refresh"}),icon:(0,o.jsx)(C.Z,{}),...N,style:{color:"var(--ant-color-text-tertiary)",...N==null?void 0:N.style},onClick:D})]}),right:ee||(!O&&!P?null:(0,o.jsxs)(g.Z,{size:12,children:[O?J==="dropdown"?(0,o.jsx)(i.Z,{styles:{root:{minWidth:"140px"}},menu:{items:T,onClick:O},children:(0,o.jsx)(l.ZP,{icon:(0,o.jsx)(j.Z,{}),type:"primary",iconPlacement:"end",children:F})}):(0,o.jsx)(l.ZP,{icon:Q??(0,o.jsx)(M.Z,{}),type:"primary",onClick:O,children:F}):null,P&&(0,o.jsx)(l.ZP,{icon:(0,o.jsx)(Z.Z,{}),danger:!0,onClick:P,disabled:!((H=c==null?void 0:c.selectedRowKeys)!=null&&H.length),children:(0,o.jsxs)("span",{children:[(k=B==null?void 0:B.formatMessage)==null?void 0:k.call(B,{id:"common.button.delete"}),((G=c==null?void 0:c.selectedRowKeys)==null?void 0:G.length)>0&&(0,o.jsxs)("span",{children:["(",(V=c==null?void 0:c.selectedRowKeys)==null?void 0:V.length,")"]})]})})]}))})}},95521:function(R,E,n){n.d(E,{Z:function(){return i}});var p=n(75271),h=n(7056);function i(t){let{enabled:d=!0}=t,s=(0,h.Z)(()=>{var o;return(o=t.onHidden)==null?void 0:o.call(t)}),a=(0,h.Z)(()=>{var o;return(o=t.onVisible)==null?void 0:o.call(t)});(0,p.useEffect)(()=>{if(!d)return;let o=()=>{document.visibilityState==="hidden"?s():a()};return document.addEventListener("visibilitychange",o),()=>{document.removeEventListener("visibilitychange",o)}},[d])}},13528:function(R,E,n){n.d(E,{Z:function(){return h}});var p=n(75271);function h(){let[i,t]=(0,p.useState)([]),[d,s]=(0,p.useState)([]);return{selectedRowKeys:i,selectedRows:d,enableSelection:!0,getCheckboxProps:a=>({disabled:a.disabled}),clearSelections:()=>{t([]),s([])},onChange:(a,o)=>{t(a),s(o)},removeSelectedKeys:a=>{let o=i.filter(l=>!a.includes(l));return t(o),s(l=>l.filter(u=>!a.includes(u.id))),o},removeSelectedKey:a=>{if(Array.isArray(a)){let l=i.filter(u=>!a.includes(u));return t(l),s(u=>u.filter(g=>!a.includes(g.id))),l}let o=i.filter(l=>l!==a);return t(o),s(l=>l.filter(u=>u.id!==a)),o}}}},20395:function(R,E,n){n.d(E,{W:function(){return i}});var p=n(75271);function h({defaultSortOrder:t="descend"}){let[d,s]=e(t);return{sortOrder:d,setSortOrder:a=>{a?s(a):t==="descend"?s("ascend"):t==="ascend"&&s("descend")}}}function i(){let[t,d]=(0,p.useState)([]);return{sortOrder:t,handleMultiSortChange:s=>{let a=Array.isArray(s)?s:[s],o=[];return a.forEach(l=>{let u=l.columnKey||l.field;u&&o.push(l.order==="descend"?`-${u}`:u)}),d(o),o}}}},2977:function(R,E,n){n.d(E,{Z:function(){return i}});var p=n(95283),h=n(75271);function i(t){let{events:d=["CREATE","DELETE","UPDATE","INSERT"]}=t,s=(0,h.useRef)(new Set),a=(0,h.useRef)(t.dataList||[]),o=(0,h.useRef)(null),l=t.limit||10;(0,h.useEffect)(()=>{a.current=[...t.dataList||[]]},[t.dataList]);let u=r=>{s.current=new Set([...s.current,...r])},g=()=>{clearTimeout(o.current),o.current=setTimeout(()=>{var r;(r=t.setDataList)==null||r.call(t,[...a.current])},200)};return{updateChunkedList:r=>{var C,j,M,Z,I,L,A;let y=(r==null?void 0:r.collection)||[];t!=null&&t.computedID&&(y=y==null?void 0:y.map(v=>{var x;return v.id=(x=t==null?void 0:t.computedID)==null?void 0:x.call(t,v),v})),t!=null&&t.filterFun&&(y=(C=r==null?void 0:r.collection)==null?void 0:C.filter(t==null?void 0:t.filterFun)),t!=null&&t.mapFun&&(y=(j=r==null?void 0:r.collection)==null?void 0:j.map(t==null?void 0:t.mapFun));let m=(r==null?void 0:r.ids)||[];if((r==null?void 0:r.type)===p._W.CREATE&&d.includes("CREATE")){let v=[],x=y.reduce((b,f)=>{var P,O;let _=(P=a.current)==null?void 0:P.findIndex(c=>c.id===f.id),D={...f};return _===-1?b.push(D):a.current[_]=D,(O=t.isNewItem)!=null&&O.call(t,f)&&v.push(D),b},[]);a.current=[...x,...a.current].slice(0,l),(M=t.setDataList)==null||M.call(t,[...a.current],{createdIds:x.map(b=>b.id)}),(Z=t.onCreate)==null||Z.call(t,v)}if((r==null?void 0:r.type)===p._W.DELETE&&d.includes("DELETE")){let v=[];a.current=(I=a.current)==null?void 0:I.filter(x=>(m!=null&&m.includes(x.id)&&v.push(x),!(m!=null&&m.includes(x.id)))),u(m),(L=t.setDataList)==null||L.call(t,[...a.current],{deletedIds:[...s.current]}),(A=t.onDelete)==null||A.call(t,v)}(r==null?void 0:r.type)===p._W.UPDATE&&d.includes("UPDATE")&&(y==null||y.forEach(v=>{var f,_,D;let x=(f=a.current)==null?void 0:f.findIndex(P=>P.id===v.id),b={...v};x>-1?a.current[x]=b:x===-1&&d.includes("INSERT")&&(a.current=[b,...a.current.slice(0,l-1)],t.onUpdate&&((_=t.isNewItem)!=null&&_.call(t,v))&&((D=t.onUpdate)==null||D.call(t,[b])))})),g(),t!=null&&t.callback&&(t==null||t.callback(a.current))},cacheDataListRef:a,deletedIdsRef:s}}}}]);
