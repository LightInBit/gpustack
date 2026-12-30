(self.webpackChunk=self.webpackChunk||[]).push([[7489],{48108:function(P,E,e){"use strict";e.d(E,{Z:function(){return d}});var u=e(75271),c={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 632H136v-39.9l138.5-164.3 150.1 178L658.1 489 888 761.6V792zm0-129.8L664.2 396.8c-3.2-3.8-9-3.8-12.2 0L424.6 666.4l-144-170.7c-3.2-3.8-9-3.8-12.2 0L136 652.7V232h752v430.2zM304 456a88 88 0 100-176 88 88 0 000 176zm0-116c15.5 0 28 12.5 28 28s-12.5 28-28 28-28-12.5-28-28 12.5-28 28-28z"}}]},name:"picture",theme:"outlined"},n=c,r=e(93102);function l(){return l=Object.assign?Object.assign.bind():function(f){for(var v=1;v<arguments.length;v++){var t=arguments[v];for(var h in t)Object.prototype.hasOwnProperty.call(t,h)&&(f[h]=t[h])}return f},l.apply(this,arguments)}const a=(f,v)=>u.createElement(r.Z,l({},f,{ref:v,icon:n}));var d=u.forwardRef(a)},84266:function(P,E,e){"use strict";e.d(E,{Z:function(){return d}});var u=e(75271),c={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M136 384h56c4.4 0 8-3.6 8-8V200h176c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H196c-37.6 0-68 30.4-68 68v180c0 4.4 3.6 8 8 8zm512-184h176v176c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V196c0-37.6-30.4-68-68-68H648c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8zM376 824H200V648c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v180c0 37.6 30.4 68 68 68h180c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm512-184h-56c-4.4 0-8 3.6-8 8v176H648c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h180c37.6 0 68-30.4 68-68V648c0-4.4-3.6-8-8-8zm16-164H120c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8z"}}]},name:"scan",theme:"outlined"},n=c,r=e(93102);function l(){return l=Object.assign?Object.assign.bind():function(f){for(var v=1;v<arguments.length;v++){var t=arguments[v];for(var h in t)Object.prototype.hasOwnProperty.call(t,h)&&(f[h]=t[h])}return f},l.apply(this,arguments)}const a=(f,v)=>u.createElement(r.Z,l({},f,{ref:v,icon:n}));var d=u.forwardRef(a)},18482:function(P,E,e){"use strict";e.d(E,{Z:function(){return b}});var u=e(15767),c=e(73023),n=e(75271),r=e(72880);function l(M){var A=(0,n.useRef)(0),I=(0,u.CR)((0,n.useState)(M),2),W=I[0],p=I[1],L=(0,n.useCallback)(function(T){cancelAnimationFrame(A.current),A.current=requestAnimationFrame(function(){p(T)})},[]);return(0,r.Z)(function(){cancelAnimationFrame(A.current)}),[W,L]}var a=l,o=e(54569),d=e(9177);function f(M,A){if(d.Z){if(!M)return A;var I;return(0,o.mf)(M)?I=M():"current"in M?I=M.current:I=M,I}}var v=e(80277),t=function(M){var A=function(I,W,p){var L=(0,n.useRef)(!1),T=(0,n.useRef)([]),C=(0,n.useRef)([]),O=(0,n.useRef)(void 0);M(function(){var Z,$=Array.isArray(p)?p:[p],F=$.map(function(w){return f(w)});if(!L.current){L.current=!0,T.current=F,C.current=W,O.current=I();return}(F.length!==T.current.length||!(0,v.Z)(T.current,F)||!(0,v.Z)(C.current,W))&&((Z=O.current)===null||Z===void 0||Z.call(O),T.current=F,C.current=W,O.current=I())}),(0,r.Z)(function(){var Z;(Z=O.current)===null||Z===void 0||Z.call(O),L.current=!1})};return A},h=t,g=h(n.useEffect),i=g,s=h(n.useLayoutEffect),m=s,x=d.Z?m:i,R=x;function U(M){var A=(0,u.CR)(a(function(){var p=f(M);return p?{width:p.clientWidth,height:p.clientHeight}:void 0}),2),I=A[0],W=A[1];return R(function(){var p=f(M);if(p){var L=new c.Z(function(T){T.forEach(function(C){var O=C.target,Z=O.clientWidth,$=O.clientHeight;W({width:Z,height:$})})});return L.observe(p),function(){L.disconnect()}}},[],M),I}var b=U},79030:function(P){function E(e,u){return e!=null&&u in Object(e)}P.exports=E},66889:function(P,E,e){var u=e(8818),c=e(22627),n=1,r=2;function l(a,o,d,f){var v=d.length,t=v,h=!f;if(a==null)return!t;for(a=Object(a);v--;){var g=d[v];if(h&&g[2]?g[1]!==a[g[0]]:!(g[0]in a))return!1}for(;++v<t;){g=d[v];var i=g[0],s=a[i],m=g[1];if(h&&g[2]){if(s===void 0&&!(i in a))return!1}else{var x=new u;if(f)var R=f(s,m,i,a,o,x);if(!(R===void 0?c(m,s,n|r,f,x):R))return!1}}return!0}P.exports=l},70032:function(P,E,e){var u=e(63202),c=e(98390),n=e(29917),r=e(65730),l=e(94557);function a(o){return typeof o=="function"?o:o==null?n:typeof o=="object"?r(o)?c(o[0],o[1]):u(o):l(o)}P.exports=a},63202:function(P,E,e){var u=e(66889),c=e(38756),n=e(99099);function r(l){var a=c(l);return a.length==1&&a[0][2]?n(a[0][0],a[0][1]):function(o){return o===l||u(o,l,a)}}P.exports=r},98390:function(P,E,e){var u=e(22627),c=e(73521),n=e(66863),r=e(42967),l=e(15412),a=e(99099),o=e(55916),d=1,f=2;function v(t,h){return r(t)&&l(h)?a(o(t),h):function(g){var i=c(g,t);return i===void 0&&i===h?n(g,t):u(h,i,d|f)}}P.exports=v},64794:function(P,E,e){var u=e(36966),c=e(7223),n=e(35164);function r(l,a,o){for(var d=-1,f=a.length,v={};++d<f;){var t=a[d],h=u(l,t);o(h,t)&&c(v,n(t,l),h)}return v}P.exports=r},22705:function(P){function E(e){return function(u){return u==null?void 0:u[e]}}P.exports=E},14337:function(P,E,e){var u=e(36966);function c(n){return function(r){return u(r,n)}}P.exports=c},7223:function(P,E,e){var u=e(22102),c=e(35164),n=e(58500),r=e(89460),l=e(55916);function a(o,d,f,v){if(!r(o))return o;d=c(d,o);for(var t=-1,h=d.length,g=h-1,i=o;i!=null&&++t<h;){var s=l(d[t]),m=f;if(s==="__proto__"||s==="constructor"||s==="prototype")return o;if(t!=g){var x=i[s];m=v?v(x,s,i):void 0,m===void 0&&(m=r(x)?x:n(d[t+1])?[]:{})}u(i,s,m),i=i[s]}return o}P.exports=a},38756:function(P,E,e){var u=e(15412),c=e(99814);function n(r){for(var l=c(r),a=l.length;a--;){var o=l[a],d=r[o];l[a]=[o,d,u(d)]}return l}P.exports=n},89388:function(P,E,e){var u=e(35164),c=e(59262),n=e(65730),r=e(58500),l=e(5878),a=e(55916);function o(d,f,v){f=u(f,d);for(var t=-1,h=f.length,g=!1;++t<h;){var i=a(f[t]);if(!(g=d!=null&&v(d,i)))break;d=d[i]}return g||++t!=h?g:(h=d==null?0:d.length,!!h&&l(h)&&r(i,h)&&(n(d)||c(d)))}P.exports=o},15412:function(P,E,e){var u=e(89460);function c(n){return n===n&&!u(n)}P.exports=c},99099:function(P){function E(e,u){return function(c){return c==null?!1:c[e]===u&&(u!==void 0||e in Object(c))}}P.exports=E},73521:function(P,E,e){var u=e(36966);function c(n,r,l){var a=n==null?void 0:u(n,r);return a===void 0?l:a}P.exports=c},66863:function(P,E,e){var u=e(79030),c=e(89388);function n(r,l){return r!=null&&c(r,l,u)}P.exports=n},13628:function(P,E,e){var u=e(95539),c=e(70032),n=e(64794),r=e(7003);function l(a,o){if(a==null)return{};var d=u(r(a),function(f){return[f]});return o=c(o),n(a,d,function(f,v){return o(f,v[0])})}P.exports=l},94557:function(P,E,e){var u=e(22705),c=e(14337),n=e(42967),r=e(55916);function l(a){return n(a)?u(r(a)):c(a)}P.exports=l},50601:function(P,E,e){"use strict";e.d(E,{Z:function(){return i}});var u=e(46570),c=e(75271),n=e(52676),r=e(58230),l=e(76756),a=e(18216),o=e(79112),d=e(1109),f=e(82187),v=e(56965),t=(0,d.kc)(({token:s,css:m})=>({alertBlockInfo:m`
      padding-block: 6px;
      padding-inline: 10px 16px;
      position: relative;
      padding-left: 32px;
      text-align: left;
      border-radius: ${s.borderRadiusLG}px;
      margin: 0;
      border: 1px solid transparent;
      .ant-typography {
        margin-bottom: 0;
      }

      &.danger {
        border-color: ${s.colorErrorBorder};
        background-color: ${s.colorErrorBg};
      }

      &.warning {
        border-color: ${s.colorWarningBorder};
        background-color: ${s.colorWarningBg};
      }

      &.transition {
        color: ${s.geekblue7};
        background: ${s.geekblue1};
        border-color: ${s.geekblue3};
      }

      &.success {
        border: 1px solid ${s.colorSuccess};
        color: ${s.colorSuccessText};
        background: ${s.colorSuccessBg};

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
        border-radius: ${s.borderRadius}px ${s.borderRadius}px 0 0;

        .info-icon {
          &.danger {
            color: ${s.colorErrorText};
          }

          &.warning {
            color: ${s.colorWarningText};
          }

          &.transition {
            color: ${s.geekblue7};
          }

          &.success {
            color: ${s.colorSuccessText};
          }
        }

        .text {
          font-weight: var(--font-weight-semibold);
        }
      }
    `})),h=v.ZP.div`
  font-weight: 600;
  color: var(--ant-color-text);
`,g=v.ZP.div`
  word-break: break-word;
  color: ${s=>s.$hasTitle?"var(--ant-color-text-secondary)":"var(--ant-color-text)"};
  white-space: pre-line;
`,i=s=>{let{message:m,type:x,rows:R=1,ellipsis:U,style:b,title:M,contentStyle:A,icon:I,maxHeight:W=86,overlayScrollerProps:p={}}=s,{styles:L}=t(),T=()=>(0,n.jsx)(x==="transition"?l.Z:x==="success"?a.Z:o.Z,{});return(0,n.jsx)(n.Fragment,{children:m?(0,n.jsx)("div",{className:f(L.alertBlockInfo,x),style:{...b},children:(0,n.jsxs)(r.default.Paragraph,{ellipsis:U??{rows:R,tooltip:m},children:[(0,n.jsx)("div",{className:f("title",x),children:(0,n.jsx)("span",{className:f("info-icon",x),children:I??T()})}),M&&(0,n.jsx)(h,{className:"title-text",children:M}),(0,n.jsx)(u.Z,{maxHeight:W,style:{...A},...p,children:(0,n.jsx)(g,{$hasTitle:!!M,className:f("content",x),children:m})})]})}):null})}},3718:function(P,E,e){"use strict";e.d(E,{Z:function(){return a}});var u=e(75271),c=e(52676),n=e(19593),r=e(1109),l=(0,r.kc)(({css:o,token:d})=>({group:o`
    display: flex;
    gap: 16px;
    width: 100%;
  `,grid:o`
    display: grid;
    gap: 16px;
    width: 100%;
  `,card:o`
    position: relative;
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 12px 16px;
    border: 1px solid ${d.colorBorder};
    border-radius: ${d.borderRadiusLG}px;
    background-color: ${d.colorBgContainer};
    cursor: pointer;
    transition:
      border-color 0.2s,
      background-color 0.2s;

    &:hover {
      border-color: ${d.colorPrimaryHover};
    }
  `,cardActive:o`
    border-color: ${d.colorPrimary};
    background-color: ${d.colorPrimaryBg};

    &:hover {
      border-color: ${d.colorPrimary};
    }
  `,cardActiveGhost:o`
    background-color: ${d.colorBgContainer};
  `,cardDisabled:o`
    cursor: not-allowed;
    opacity: 0.6;

    &:hover {
      border-color: ${d.colorBorder};
    }
  `,radio:o`
    /* Strip the wrapper's trailing margin so the flex gap owns the
       spacing. */
    margin-top: 0px;
    margin-inline-end: 0;
    pointer-events: none;

    .ant-radio {
      border-width: 1.5px;
    }
  `,content:o`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  `,title:o`
    font-weight: 500;
    line-height: 1.4;
    color: ${d.colorText};
  `,desc:o`
    font-size: 12px;
    line-height: 1.5;
    color: ${d.colorTextSecondary};
  `,badge:o`
    position: absolute;
    top: 8px;
    right: 8px;
    /* Let the card own the click; the badge is decorative. */
    pointer-events: none;
  `}));function a(o){let{value:d,onChange:f,options:v=[],disabled:t,columns:h,ghost:g,className:i,styles:s,classNames:m}=o,{styles:x,cx:R}=l(),U=b=>{t||b.disabled||b.value===d||(f==null||f(b.value))};return(0,c.jsx)("div",{role:"radiogroup",className:R(h?x.grid:x.group,i,m==null?void 0:m.root),style:{...h?{gridTemplateColumns:`repeat(${h}, minmax(0, 1fr))`}:void 0,...s==null?void 0:s.root},children:v.map(b=>{let M=b.value===d,A=t||b.disabled;return(0,c.jsxs)("div",{role:"radio","aria-checked":M,"aria-disabled":A,tabIndex:A?-1:0,className:R(x.card,{[x.cardActive]:M,[x.cardActiveGhost]:M&&g,[x.cardDisabled]:A},m==null?void 0:m.card),style:s==null?void 0:s.card,onClick:()=>U(b),onKeyDown:I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),U(b))},children:[b.badge!=null&&(0,c.jsx)("div",{className:R(x.badge,m==null?void 0:m.badge),style:s==null?void 0:s.badge,children:b.badge}),(0,c.jsx)(n.ZP,{checked:M,disabled:A,className:R(x.radio,m==null?void 0:m.radio),style:s==null?void 0:s.radio,onChange:()=>{}}),(0,c.jsxs)("div",{className:R(x.content,m==null?void 0:m.content),style:s==null?void 0:s.content,children:[(0,c.jsx)("div",{className:R(x.title,m==null?void 0:m.title),style:s==null?void 0:s.title,children:b.label}),b.description!=null&&(0,c.jsx)("div",{className:R(x.desc,m==null?void 0:m.description),style:s==null?void 0:s.description,children:b.description})]})]},b.value)})})}},92882:function(P,E,e){"use strict";e.d(E,{Z:function(){return d}});var u=e(51830),c=e(43493),n=e(85775),r=e(75271),l=e(52676),a=e(74330),o={padding:"16px 24px 8px",display:"flex",justifyContent:"flex-end"},d=({title:f,open:v,onCancel:t,onSubmit:h,children:g,width:i=600,subTitle:s,footer:m,loading:x,dismissible:R=!1})=>(0,l.jsx)(n.Z,{title:(0,l.jsxs)(l.Fragment,{children:[f,s&&(0,l.jsx)(a.Z,{variant:"outlined",style:{fontSize:12,fontWeight:400,marginLeft:8,borderRadius:4,borderColor:"var(--ant-color-border-secondary)",color:"var(--ant-color-text-secondary)"},children:s})]}),open:v,onClose:t,destroyOnHidden:!0,mask:{closable:R},keyboard:R,styles:{wrapper:{width:i}},footer:!1,children:(0,l.jsx)(u.Z,{styles:{container:{paddingBlock:0}},footer:m??(0,l.jsx)(c.Z,{onOk:h,onCancel:t,loading:x,style:o}),children:g})})},34713:function(P,E,e){"use strict";e.d(E,{Z:function(){return a}});var u=e(75271),c=e(52676),n=e(21379),r=e(14792),l=e(34006),a=({description:o,label:d,checked:f,onChange:v,...t})=>(0,c.jsx)(n.Z,{className:"p-l-6",checked:f,onChange:v,...t,children:(0,c.jsxs)(r.Z,{title:o||!1,children:[(0,c.jsx)("span",{style:{color:"var(--ant-color-text-tertiary)"},children:d}),!!o&&(0,c.jsx)(l.Z,{className:"m-l-4",style:{color:"var(--ant-color-text-tertiary)"}})]})})},63090:function(P,E,e){"use strict";e.d(E,{Z:function(){return v}});var u=e(31985),c=e(87756),n=e(52869),r=e(69300),l=e(19017),a=e(81764),o=e(75271),d=e(52676),f=e(68195),v=t=>{var _,V,K;let{label:h,placeholder:g,children:i,required:s,description:m,options:x,allowNull:R,isInFormItems:U=!0,notFoundContent:b=null,alwaysFocus:M=!1,...A}=t,I=(0,u.Z)(),[W,p]=(0,o.useState)(!1),L=(0,o.useRef)(null),T="",C=(K=(V=(_=f.Z)==null?void 0:_.Item)==null?void 0:V.useStatus)==null?void 0:K.call(V);T=t.status||(U?C==null?void 0:C.status:"")||"";let O=(0,o.useMemo)(()=>x!=null&&x.length?(0,a.cloneDeep)(x).map(y=>(y.locale&&(y.label=I.formatMessage({id:y.label})),y)):[],[x,I]);(0,o.useEffect)(()=>{((0,c.JL)(t.value)||R&&(t.value===null||t.value===void 0))&&p(!0)},[t.value,R]);let Z=()=>{var y,B;!t.disabled&&!W&&((B=(y=L.current)==null?void 0:y.focus)==null||B.call(y),p(!0))},$=(y,B)=>{var N;(0,c.JL)(y)||R&&y===null?p(!0):p(!1),(N=t.onChange)==null||N.call(t,y,B)},F=y=>{var B;p(!0),(B=t.onFocus)==null||B.call(t,y)},w=y=>{var B;R&&t.value===null?p(!0):t.value||p(!1),(B=t.onBlur)==null||B.call(t,y)};return(0,d.jsx)(r.Z,{children:(0,d.jsx)(n.Z,{className:"seal-select-wrapper",status:T,label:h,isFocus:M||W,required:s,description:m,disabled:t.disabled,onClick:Z,children:(0,d.jsx)(l.Z,{...A,ref:L,options:i?void 0:O,onFocus:F,onBlur:w,onChange:$,notFoundContent:b,children:i})})})}},33764:function(P,E,e){"use strict";e.d(E,{Z:function(){return f}});var u=e(16689),c=e(52869),n=e(75271),r=e(52676),l=e(68195),a=e(2609),o=e(56965),d=o.ZP.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-inline: 14px;
  .ant-switch {
    margin-top: 0 !important;
  }
`,f=v=>{var W,p,L;let{label:t,value:h,required:g,description:i,isInFormItems:s=!0,defaultValue:m,checkStatus:x,labelWidth:R,size:U="small",...b}=v,M="",A=(L=(p=(W=l.Z)==null?void 0:W.Item)==null?void 0:p.useStatus)==null?void 0:L.call(p);M=(s?A==null?void 0:A.status:"")||"";let I=(T,C)=>{var O;(O=v.onChange)==null||O.call(v,T,C)};return(0,r.jsx)(c.Z,{required:g,status:x||M,className:"no-focus",disabled:v.disabled,children:(0,r.jsxs)(d,{children:[(0,r.jsx)(u.Z,{label:t,description:i}),(0,r.jsx)(a.Z,{...b,size:U,defaultValue:m,style:{marginBottom:0,marginTop:16,marginInline:0},value:h,onChange:I})]})})}},19623:function(P,E,e){"use strict";e.d(E,{Z:function(){return h}});var u=e(87756),c=e(52869),n={pickerWrapper:"date-picker-module__pickerWrapper___gy5T3"},r=e(75271),l=e(52676),a=e(68195),o=e(46793),d=(0,r.forwardRef)((i,s)=>{var G,J,H;let{Picker:m,label:x,placeholder:R,required:U,description:b,labelExtra:M,isInFormItems:A=!0,checkStatus:I,allowNull:W,alwaysFocus:p=!1,style:L,...T}=i,[C,O]=(0,r.useState)(!1),Z=(0,r.useRef)(null),$=(0,r.useRef)(i.value),F="",w=(H=(J=(G=a.Z)==null?void 0:G.Item)==null?void 0:J.useStatus)==null?void 0:H.call(J);F=i.status||(A?w==null?void 0:w.status:"")||"";let _=D=>(0,u.JL)(D)||W&&D===null;(0,r.useEffect)(()=>{$.current=i.value,(_(i.value)||W&&i.value===void 0)&&O(!0)},[i.value,W]);let V=()=>{var D,S;!i.disabled&&!C&&((S=(D=Z.current)==null?void 0:D.focus)==null||S.call(D),O(!0))},K=(D,S)=>{var Q;$.current=D,O(_(D)||p),(Q=i.onChange)==null||Q.call(i,D,S)},y=D=>{var S;O(!0),(S=i.onFocus)==null||S.call(i,D)},B=D=>{var S;_($.current)||O(!1),(S=i.onBlur)==null||S.call(i,D)},N=D=>{var S;D?O(!0):_($.current)||O(!1),(S=i.onOpenChange)==null||S.call(i,D)};return(0,r.useImperativeHandle)(s,()=>({focus:()=>{var D,S;return(S=(D=Z.current)==null?void 0:D.focus)==null?void 0:S.call(D)},blur:()=>{var D,S;return(S=(D=Z.current)==null?void 0:D.blur)==null?void 0:S.call(D)}})),(0,l.jsx)("div",{className:n.pickerWrapper,style:L,children:(0,l.jsx)(c.Z,{status:I||F,label:x,labelExtra:M,isFocus:p||C,required:U,description:b,disabled:i.disabled,onClick:V,children:(0,l.jsx)(m,{...T,ref:Z,placeholder:p||C||!x?R:"",onChange:K,onFocus:y,onBlur:B,onOpenChange:N})})})}),f=(0,r.forwardRef)((i,s)=>(0,l.jsx)(d,{...i,Picker:o.default,ref:s})),v=(0,r.forwardRef)((i,s)=>(0,l.jsx)(d,{...i,Picker:o.default.RangePicker,ref:s}));f.RangePicker=v;var t=e(44839),h=(0,r.forwardRef)((i,s)=>(0,l.jsx)(d,{...i,Picker:t.Z,ref:s})),g=(0,r.forwardRef)((i,s)=>(0,l.jsx)(d,{...i,Picker:t.Z.RangePicker,ref:s}));h.RangePicker=g},48260:function(P,E,e){"use strict";e.d(E,{Z:function(){return n}});var u=e(97511),c=e(52676),n=({children:r,value:l})=>(0,c.jsx)(u.D.Provider,{value:l,children:r})},59496:function(P,E,e){"use strict";e.d(E,{Z:function(){return h}});var u=e(87756),c=e(66294),n=e(44922),r=e(81764),l=e(75271),a=e(52676),o=/[^=]+=[^=]*$/,d=g=>{let{value:i,label:s,onChange:m,onBlur:x,onPaste:R,disabled:U,sourceOptions:b,trim:M=!0}=g,A=l.useRef(0),I=l.useRef(""),[W,p]=l.useState([]),L=O=>{if(!O){p(b||[]);return}let Z=O.match(o);if(!Z){p(r.filter(b,_=>_.label.includes(O)));return}let[$,F]=r.split(Z[0],"="),w=r.find(b,_=>_.label===$);if(!w){p([]);return}p(r.filter(w.opts,_=>_.label.includes(String(F))))},T=O=>{let Z=I.current.match(o);m(Z?`${r.split(Z[0],"=")[0]}=${O}`:O==null?void 0:O.trim())},C=r.debounce(O=>{A.current=O.target.selectionStart,I.current=O.target.value.slice(0,A.current),L(I.current)},100);return(0,a.jsx)(n.Z,{placeholder:g.placeholder,defaultActiveFirstOption:!0,value:i,onInput:O=>{C(O),m(O.target.value)},onSelect:O=>{T(O),p([])},onFocus:C,onBlur:x,label:s,options:W,trim:M,disabled:U,style:{flex:1,minWidth:0},onPaste:R})},f=e(59362),v=e(4827),t=g=>{let{onRemove:i,onChange:s,onBlur:m,onPaste:x,label:R,value:U,options:b,trim:M=!0,data:A,required:I,disabled:W,renderItem:p}=g,L=T=>{s(T)};return(0,a.jsxs)("div",{className:"list-item",children:[p?p(A,{onChange:L,onBlur:m,onPaste:x}):(0,a.jsx)(d,{value:U,onChange:L,onBlur:m,onPaste:x,label:R,sourceOptions:b,trim:M,placeholder:g.placeholder,disabled:W}),!I&&!W&&(0,a.jsx)(f.ZP,{size:"small",className:"btn",type:"default",shape:"circle",icon:(0,a.jsx)(v.Z,{}),onClick:i})]})},h=g=>{let{value:i,label:s,description:m,onChange:x,onBlur:R,onDelete:U,btnText:b,options:M,labelExtra:A,trim:I=!0,styles:W,required:p,disabled:L,renderItem:T}=g,[C,O]=l.useState([]),Z=l.useRef(0),$=()=>{Z.current+=1},F=K=>{let y=r.cloneDeep(C);y.splice(K,1);let B=r.map(y,"value").filter(N=>!!N);O(y),x==null||x(B),U==null||U(K)},w=(K,y)=>{let B=r.cloneDeep(C);B[y].value=K;let N=r.map(B,"value").filter(G=>!!G);O(B),x==null||x(N)},_=()=>{$();let K=r.cloneDeep(C);K.push({value:"",uid:Z.current}),O(K)},V=(K,y)=>{var D,S,Q;let B=(D=K.clipboardData)==null?void 0:D.getData("text");if(!B)return;let N=(0,u.$U)(B);if(N.length<=1)return;K.preventDefault();let G=r.cloneDeep(C),J=I?(S=N[0])==null?void 0:S.trim():N[0];G[y].value=J||"";for(let Y=1;Y<N.length;Y++){$();let j=I?(Q=N[Y])==null?void 0:Q.trim():N[Y];G.splice(y+Y,0,{value:j||"",uid:Z.current})}let H=r.map(G,"value").filter(Y=>!!Y);O(G),x==null||x(H)};return l.useEffect(()=>{let K=i??[],y=r.map(C,"value").filter(B=>!!B);r.isEqual(y,K)||O(r.map(K,B=>($(),{value:B,uid:Z.current})))},[i]),(0,l.useEffect)(()=>{p&&C.length===0&&_()},[p]),(0,a.jsx)(c.Z,{styles:W,label:s,required:p,description:m,labelExtra:A,onAdd:_,btnText:b,disabled:L,children:(0,a.jsx)(a.Fragment,{children:r.map(C,(K,y)=>(0,a.jsx)(t,{required:p&&C.length===1,placeholder:g.placeholder,options:M,data:K,value:K.value,onBlur:B=>R==null?void 0:R(B,y),onRemove:()=>F(y),onChange:B=>w(B,y),onPaste:B=>V(B,y),trim:I,disabled:L,renderItem:T},K.uid))})})}},3802:function(P,E,e){"use strict";e.d(E,{Z:function(){return d}});var u=e(31985),c=e(75271),n=e(52676),r=c.memo(({columns:f})=>{let v=(0,u.Z)();return(0,n.jsx)("tr",{children:f.map((t,h)=>(0,n.jsx)("th",{children:(0,n.jsx)("span",{className:"cell-span cell-header",children:t.locale?v.formatMessage({id:t.title}):t.title})},h))})}),l=f=>{var s,m;let{row:v,column:t,rowIndex:h,colIndex:g,dataList:i}=f;return(0,c.useMemo)(()=>t.render?t.render({dataIndex:t.key,dataList:i,row:v,rowIndex:h,colIndex:g}):v[t.key],[t,v,h,g,i])===null&&(t.colSpan||t.rowSpan)?null:(0,n.jsx)("td",{width:t.width,rowSpan:(s=t.rowSpan)==null?void 0:s.call(t,{row:v,rowIndex:h,colIndex:g,dataIndex:t.key,dataList:i}),colSpan:(m=t.colSpan)==null?void 0:m.call(t,{row:v,rowIndex:h,colIndex:g,dataIndex:t.key,dataList:i}),children:(0,n.jsx)("span",{className:"cell-span",style:t.style,children:t.render?t.render({dataIndex:t.key,dataList:i,row:v,rowIndex:h,colIndex:g}):v[t.key]})},g)},a=({row:f,columns:v,rowIndex:t,dataList:h})=>(0,n.jsx)("tr",{children:v.map((g,i)=>(0,n.jsx)(l,{rowIndex:t,colIndex:i,dataList:h,row:f,column:g},i))}),o=e(82187),d=f=>{let{columns:v,dataSource:t,rowKey:h,theme:g,bordered:i=!0}=f;return(0,n.jsx)("div",{children:(0,n.jsxs)("table",{className:o("simple-table",g,{"simple-table-bordered":i}),children:[(0,n.jsx)("thead",{children:(0,n.jsx)(r,{columns:v})}),(0,n.jsx)("tbody",{children:t.map((s,m)=>(0,n.jsx)(a,{row:s,rowIndex:m,columns:v,dataList:t},s[h]))})]})})}},78493:function(P,E,e){"use strict";e.d(E,{Z:function(){return W}});var u=e(31985),c=e(35633),n=e(75271),r=e(52676),l=e(58230),a=e(33935),o=e(36685),d=e(59362),f=e(76756),v={icon:{tag:"svg",attrs:{"fill-rule":"evenodd",viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M880 912H144c-17.7 0-32-14.3-32-32V144c0-17.7 14.3-32 32-32h360c4.4 0 8 3.6 8 8v56c0 4.4-3.6 8-8 8H184v656h656V520c0-4.4 3.6-8 8-8h56c4.4 0 8 3.6 8 8v360c0 17.7-14.3 32-32 32zM653.3 424.6l52.2 52.2a8.01 8.01 0 01-4.7 13.6l-179.4 21c-5.1.6-9.5-3.7-8.9-8.9l21-179.4c.8-6.6 8.9-9.4 13.6-4.7l52.4 52.4 256.2-256.2c3.1-3.1 8.2-3.1 11.3 0l42.4 42.4c3.1 3.1 3.1 8.2 0 11.3L653.3 424.6z"}}]},name:"import",theme:"outlined"},t=v,h=e(93102);function g(){return g=Object.assign?Object.assign.bind():function(p){for(var L=1;L<arguments.length;L++){var T=arguments[L];for(var C in T)Object.prototype.hasOwnProperty.call(T,C)&&(p[C]=T[C])}return p},g.apply(this,arguments)}const i=(p,L)=>n.createElement(h.Z,g({},p,{ref:L,icon:t}));var m=n.forwardRef(i),x=e(56965),R=(0,n.lazy)(()=>Promise.all([e.e(3723),e.e(1348)]).then(e.bind(e,3723))),{Text:U}=l.default,b=x.ZP.div`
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
`,M=(0,x.ZP)(U)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 4px 6px;
  background-color: var(--ant-color-bg-elevated);
  border-radius: 0 0 var(--ant-border-radius-lg) var(--ant-border-radius-lg);
`,A=x.ZP.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ant-color-text-tertiary);
`,I=x.ZP.div`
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
`,W=(0,n.forwardRef)((p,L)=>{let{value:T,height:C=380,variant:O="borderless",isDarkTheme:Z,schema:$,path:F,placeholder:w,validateMessage:_,title:V,maxSize:K=c.e,onUpload:y,onChange:B,onBlur:N,onFocus:G}=p,J=(0,u.Z)(),H=(0,n.useRef)(null),D=(0,n.useRef)(null),S=j=>{var z;(z=H.current)!=null&&z.setValue?H.current.setValue(j):D.current=j},Q=typeof T=="string"?T:"";T!=null;let Y=(0,n.useCallback)(j=>{var z;H.current=j,j&&D.current!==null&&((z=j.setValue)==null||z.call(j,D.current),D.current=null)},[]);return(0,n.useImperativeHandle)(L,()=>({format:()=>{var j;(j=H.current)==null||j.format()},getValue:()=>{var j,z;return(z=(j=H.current)==null?void 0:j.getValue)==null?void 0:z.call(j)},setValue:j=>{S(j)},dispose:()=>{var j,z;(z=(j=H.current)==null?void 0:j.dispose)==null||z.call(j)},validate(){var j;return(j=H.current)==null?void 0:j.validate()},editor:H.current})),(0,r.jsxs)(b,{className:"yaml-editor-container",style:{minHeight:C},children:[(0,r.jsx)(n.Suspense,{fallback:(0,r.jsx)(A,{style:{height:C},children:(0,r.jsx)(f.Z,{style:{fontSize:24}})}),children:(0,r.jsx)(R,{ref:Y,header:(0,r.jsxs)(I,{children:[(0,r.jsx)("span",{className:"title",children:V||"YAML"}),(0,r.jsx)(a.Z,{name:"file",multiple:!1,beforeUpload:j=>{let z=(0,c.T)(j,K);if(z)return o.ZP.error(J.formatMessage({id:z.id},z.values)),!1;let k=new FileReader;return k.onload=ee=>{var q;let X=(q=ee.target)==null?void 0:q.result;typeof X=="string"?(y==null||y(X),S(X)):o.ZP.error("Failed to read file content!")},k.readAsText(j),!1},showUploadList:!1,accept:".yaml,.yml,text/yaml,application/x-yaml",children:(0,r.jsx)(d.ZP,{icon:(0,r.jsx)(m,{}),type:"text",size:"small",children:J.formatMessage({id:"common.button.import"})})})]}),variant:O,height:C,theme:Z?"vs-dark":"light",value:Q,placeholder:w,schema:$,path:F,onChange:B,onBlur:N,onFocus:G})}),_&&(0,r.jsx)(M,{type:"danger",children:_})]})})},35633:function(P,E,e){"use strict";e.d(E,{T:function(){return l},e:function(){return u}});var u=1024*1024,c=["application/x-yaml","text/yaml"],n=".yaml, .yml",r=a=>a>=1024*1024?`${Math.round(a/1024/1024*10)/10}MB`:`${Math.round(a/1024)}KB`,l=(a,o=u)=>c.includes(a.type)||a.name.endsWith(".yaml")||a.name.endsWith(".yml")?a.size>o?{id:"common.file.size.limit",values:{size:r(o)}}:null:{id:"common.file.format.limit",values:{formats:n}}},37772:function(P,E,e){"use strict";e.d(E,{Z:function(){return n}});var u=e(75271),c=e(7056);function n(){let[r,l]=(0,u.useState)(!1),a=(0,u.useRef)(!1),o=(0,c.Z)(()=>{l(!1),a.current=!1});return{loading:r,guard:(0,c.Z)(d=>{a.current||(a.current=!0,d())}),run:(0,c.Z)(async d=>{l(!0);try{await d()}finally{o()}}),release:o}}}}]);
