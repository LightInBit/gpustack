"use strict";(self.webpackChunk=self.webpackChunk||[]).push([[9188],{36494:function(Kt,Be,m){var $e=m(83443),He=m(75271);const je={token:{controlHeightLG:36}},Ve=({children:Ue})=>He.createElement($e.ZP,{theme:je},Ue);Be.Z=Ve},89208:function(Kt,Be,m){m.d(Be,{Z:function(){return qa}});var $e=m(88880),He=m(82776),je=m(74613),Ve=m(51881),Ue=m(61621),rt=m(8831),It=m(85775),Ce=m(76473),ee=m(95936),Dt=m(18482),ve=m(36685),M=m(11129),Ge=m(77772),it=m(23363),ae=m(59362),Ke=m(52234),Xe=m(62067),se=m(1109),y=m(75271),ue=m(53311),ct=m(16206),Je=m(43493),Pt=m(77345),Ye=m(26578),ye=m(16494);const Qe=e=>e.layers.filter(t=>t.id!==ue.ol),Ft=e=>t=>({id:t.id,name:t.name,label:(0,ye.SC)(e,t),builtin:t.builtin,disabled:t.disabled,active:t.active,primaryKey:t.primary_key,labelKeys:t.label_keys||[]}),At=(e,t)=>Qe(t).map(Ft(e)),he=e=>!e||e.disabled||!e.labelKeys.length?null:e.primaryKey||e.labelKeys[0]||null,Wt=e=>e.builtin&&(e.name==="zone"||e.name==="rack"),dt=(e,t)=>{var s,l;return!!((l=(s=e.location)==null?void 0:s[t])!=null&&l.value)},qe=e=>(e==null?void 0:e.source)==="discovered"||(e==null?void 0:e.source)==="node",Bt=e=>(e==null?void 0:e.source)==="user"&&!!e.discovered_value,_e=e=>(e==null?void 0:e.display)||(e==null?void 0:e.value)||"",ut=(e,t)=>{const s=new Map;return e.forEach(l=>{var u,c;const k=(c=(u=l.location)==null?void 0:u[t])==null?void 0:c.value;k&&s.set(k,(s.get(k)??0)+1)}),Array.from(s.entries()).sort((l,u)=>u[1]-l[1]||l[0].localeCompare(u[0])).map(([l,u])=>({value:l,count:u}))};var $t=m(26482),Ze=m(46733);const mt=async e=>{const[t,s]=await Promise.all([(0,Ze.YE)({id:e}),(0,$t.Sw)({page:-1,cluster_id:e},{skipErrorHandler:!0}).catch(()=>({items:[]}))]);return{cluster:t,workerLabels:((s==null?void 0:s.items)||[]).map(l=>{var u;return{...((u=l.status)==null?void 0:u.topology_facts)||{},...l.labels||{}}})}},pt=(e,t)=>(0,Ze.A0)({id:e.id,data:{...e,topology:t}}),Ht=(e,t)=>s=>({id:s.id,name:s.name,displayName:s.display_name,label:(0,ye.SC)(e,s),builtin:s.builtin,active:s.active,disabled:!!s.disabled,labelKeys:s.label_keys||[],primaryKey:s.primary_key,customised:t.has(s.id)}),Ie=(e,t,s)=>{const l=new Set(((s==null?void 0:s.layers)||[]).map(u=>u.id));return{chain:Qe(t).map(Ht(e,l))}},jt=e=>e.map((t,s)=>({layer:t,index:s})).filter(({layer:t})=>!t.builtin||t.customised).map(({layer:t,index:s})=>({id:t.id,name:t.name,displayName:t.displayName||null,disabled:t.disabled,labelKeys:t.labelKeys,parentLayer:s===0?null:e[s-1].id})),Le=(e,t)=>{const{acceleratorLayers:s,acceleratorDomain:l,...u}=t||{};return{...u,layers:jt(e.chain)}},Vt=()=>{const e=new Uint8Array(3);return crypto.getRandomValues(e),`custom-${Array.from(e,s=>s.toString(16).padStart(2,"0")).join("")}`},gt=(e,t)=>({id:Vt(),name:e,displayName:null,label:e,builtin:!1,active:!1,disabled:!1,labelKeys:t,primaryKey:null,customised:!0}),ft=(e,t,s)=>{const l=[...e.chain];return l.splice(s,0,t),{...e,chain:l}},Ut=(e,t)=>({...e,chain:e.chain.filter(s=>s.id!==t)}),Gt=(e,t,s,l)=>({...e,chain:e.chain.map(u=>u.id===t?{...u,displayName:s,label:l,customised:!0}:u)}),Xt=(e,t,s)=>({...e,chain:e.chain.map(l=>l.id===t?{...l,disabled:s,customised:!0}:l)});var Jt=m(92151),et=m(56643),Yt=m(61583),tt=m(73501),ge=m(14792),Qt=m(35835),qt=m(82187),be=m.n(qt),vt=m(83924),yt=m(60747),Ee=m(75271),_t=({taken:e,onConfirm:t,onCancel:s})=>{const l=(0,ee.useIntl)(),[u,c]=(0,y.useState)({name:"",attempted:!1}),k=(0,y.useRef)(!1),w=(0,y.useId)(),v=u.name.trim(),i=v?e.some(f=>f.trim().toLocaleLowerCase()===v.toLocaleLowerCase())?"clusters.topology.custom.name.taken":null:"clusters.topology.custom.name.required",n=u.attempted&&i,d=l.formatMessage({id:"clusters.topology.custom.name.placeholder"}),o=()=>{if(i){c(f=>({...f,attempted:!0}));return}t(v)};return Ee.createElement(M.Z,{orientation:"vertical",gap:4,style:{width:"100%"}},Ee.createElement(M.Z,{align:"center",gap:4},Ee.createElement(Ge.default,{autoFocus:!0,placeholder:d,"aria-label":d,"aria-invalid":!!n,"aria-describedby":n?w:void 0,required:!0,style:{flex:1,minWidth:0},value:u.name,status:n?"error":void 0,onChange:f=>c(Z=>({...Z,name:f.target.value})),onCompositionStart:()=>{k.current=!0},onCompositionEnd:()=>{k.current=!1},onKeyDown:f=>{k.current||f.nativeEvent.isComposing||f.nativeEvent.keyCode===229||(f.key==="Enter"||f.key==="Escape")&&(f.preventDefault(),f.stopPropagation(),f.key==="Enter"?o():s())}}),Ee.createElement(ae.ZP,{type:"text",size:"small",htmlType:"button",icon:Ee.createElement(vt.Z,null),"aria-label":l.formatMessage({id:"common.button.confirm"}),onClick:o}),Ee.createElement(ae.ZP,{type:"text",size:"small",htmlType:"button",icon:Ee.createElement(yt.Z,null),"aria-label":l.formatMessage({id:"common.button.cancel"}),onClick:s})),n&&Ee.createElement("span",{id:w,role:"alert",style:{fontSize:12,color:"var(--ant-color-error)"}},l.formatMessage({id:n})))},ea=m(13957),me=m(75271);const at="custom",ht=/^[a-z0-9A-Z]([-a-z0-9A-Z_.]{0,61}[a-z0-9A-Z])?$/,ta=/^[a-z0-9]([-a-z0-9]{0,61}[a-z0-9])?(\.[a-z0-9]([-a-z0-9]{0,61}[a-z0-9])?)*$/,bt=e=>{const t=e.indexOf("/");if(t===-1)return ht.test(e);const s=e.slice(0,t),l=e.slice(t+1);return s.length<=253&&ta.test(s)&&ht.test(l)},aa=(e,t,s,l)=>{const u=new Set(s),c=new Map(e.known.map(n=>[n.key,n])),k=new Set(e.workerLabels.flatMap(n=>Object.keys(n))),w=[];k.size&&w.push({label:l,options:[...k].sort((n,d)=>n.localeCompare(d)).map(n=>{var d;return{value:n,label:n,disabled:u.has(n),note:(d=c.get(n))==null?void 0:d.note}})});const v=new Map,i=new Set(k);return e.known.forEach(n=>{var d;if(i.has(n.key)||t!==at&&((d=n.fits)!=null&&d.length)&&!n.fits.includes(t))return;i.add(n.key);let o=v.get(n.vendor);o||(o={label:n.vendor,options:[]},v.set(n.vendor,o),w.push(o)),o.options.push({value:n.key,label:n.key,disabled:u.has(n.key),note:n.note})}),w},na=e=>{const t=e.data;return me.createElement(M.Z,{orientation:"vertical"},me.createElement("span",null,t.value),t.note&&me.createElement("span",{className:"text-tertiary"},t.note))},oa=({fieldId:e,vocabulary:t,existing:s,onAdd:l,onCancel:u})=>{const c=(0,ee.useIntl)(),[k,w]=(0,y.useState)(""),v=(0,y.useRef)(!1),i=k.trim(),n=!!i&&bt(i),d=n&&s.includes(i),o=i&&!n?"invalid":d?"exists":null,f=n?t.workerLabels.filter(L=>L[i]!==void 0):[],Z=new Set(f.map(L=>L[i])).size,x=L=>{const N=L.trim();N&&bt(N)&&!s.includes(N)&&l(N)};return me.createElement(M.Z,{orientation:"vertical",gap:4,style:{width:"100%",minWidth:0}},me.createElement(M.Z,{align:"center",gap:4},me.createElement(ea.Z,{autoFocus:!0,size:"middle",style:{flex:1,minWidth:0},value:k,status:o?"error":void 0,placeholder:c.formatMessage({id:"clusters.topology.keys.placeholder"}),options:aa(t,e,s,c.formatMessage({id:"clusters.topology.keys.workerLabels"})),optionRender:na,defaultActiveFirstOption:!1,filterOption:(L,N)=>!!N&&"value"in N&&N.value.includes(L.trim()),onChange:w,onSelect:L=>{v.current=!0,x(L)},onKeyDown:L=>{L.key==="Escape"?u():L.key==="Enter"&&(v.current?v.current=!1:x(k))},onBlur:()=>{i||u()}}),me.createElement(ae.ZP,{type:"text",size:"middle",style:{flexShrink:0},icon:me.createElement(vt.Z,null),disabled:!n||d,onClick:()=>x(k)})),o?me.createElement("span",{style:{fontSize:12,color:"var(--ant-color-error)"}},c.formatMessage({id:`clusters.topology.keys.${o}`})):n&&t.workerLabels.length>0&&me.createElement("span",{className:"text-tertiary",style:{fontSize:12}},c.formatMessage({id:"clusters.topology.keys.usage"},{count:f.length,values:Z})))};var De=m(66088),la=m(14802),oe=m(75271);const sa=(0,se.kc)(({css:e,token:t})=>({list:e`
    width: 100%;
    min-width: 0;
  `,key:e`
    min-width: 0;
    padding: ${t.paddingXXS}px ${t.paddingXS}px;
    font-size: ${t.fontSizeSM}px;
    line-height: ${t.lineHeightSM};

    .grip,
    .lock {
      flex-shrink: 0;
      color: ${t.colorTextTertiary};
    }

    .grip {
      cursor: grab;
    }

    .value {
      min-width: 0;
      max-width: 100%;
      height: auto;
      min-height: 22px;
      white-space: normal;
      overflow-wrap: anywhere;

      .ant-tag-close-icon {
        opacity: 0;
        pointer-events: none;
      }

      &:hover .ant-tag-close-icon {
        opacity: 1;
        pointer-events: auto;
      }
    }

    &.dragging {
      opacity: 0.4;
    }
  `,add:e`
    align-self: flex-start;
    padding-inline: 0;
  `}));var Et=({keys:e,lockedKey:t,fieldId:s,vocabulary:l,defaultEditing:u,editing:c,onEditingChange:k,onChange:w})=>{const v=(0,ee.useIntl)(),{styles:i,theme:n}=sa(),[d,o]=(0,y.useState)(null),[f,Z]=(0,y.useState)(!!u),x=c??f,L=E=>{Z(E),k==null||k(E)},N=e.filter(E=>E!==t),b=E=>{const F=d?N.indexOf(d):-1,g=N.indexOf(E);if(F!==-1&&g!==-1&&F!==g){const D=[...N],[P]=D.splice(F,1);D.splice(g,0,P),w(t?[t,...D]:D)}o(null)};return oe.createElement(M.Z,{orientation:"vertical",gap:n.marginXS,className:i.list},t&&oe.createElement(M.Z,{align:"center",gap:n.marginXS,className:i.key},oe.createElement(ge.Z,{title:v.formatMessage({id:"clusters.topology.advanced.locked"})},oe.createElement(De.Z,{className:"lock"})),oe.createElement(tt.Z,{className:"value",opacity:1},t)),N.map(E=>oe.createElement(M.Z,{key:E,align:"center",gap:n.marginXS,className:be()(i.key,{dragging:d===E}),draggable:!0,onDragStart:F=>{F.dataTransfer.effectAllowed="move",F.dataTransfer.setData("text/plain",E),o(E)},onDragEnd:()=>o(null),onDragOver:F=>{d&&d!==E&&(F.preventDefault(),F.dataTransfer.dropEffect="move")},onDrop:F=>{F.preventDefault(),F.stopPropagation(),b(E)}},oe.createElement(la.Z,{className:"grip"}),oe.createElement(tt.Z,{className:"value",opacity:1,closable:{"aria-label":`${v.formatMessage({id:"common.button.delete"})} ${E}`},onClose:F=>{F.preventDefault(),w(e.filter(g=>g!==E))}},E))),x?oe.createElement(M.Z,null,oe.createElement(oa,{fieldId:s,vocabulary:l,existing:e,onAdd:E=>{w([...e,E]),L(!1)},onCancel:()=>L(!1)})):oe.createElement(ae.ZP,{type:"link",size:"small",className:i.add,icon:oe.createElement(et.Z,null),onClick:()=>L(!0)},v.formatMessage({id:"clusters.topology.layer.addKey"})))},I=m(75271);const xt=(0,se.kc)(({css:e})=>({row:e`
    position: relative;
    isolation: isolate;
    &::before {
      content: '';
      position: absolute;
      inset: 0 0 0 32px;
      z-index: -1;
      border: 1px solid var(--ant-color-border);
      border-radius: var(--ant-border-radius-lg);
      background: var(--ant-color-bg-container);
      pointer-events: none;
    }
    .head {
      min-height: 48px;
      padding: var(--ant-padding-xs) var(--ant-padding-sm);
      padding-inline-start: 0;
      border-radius: var(--ant-border-radius-lg);
      cursor: pointer;
      position: relative;
      isolation: isolate;
      &::before {
        content: '';
        position: absolute;
        inset: 1px 1px 1px 33px;
        z-index: -1;
        border-radius: inherit;
        pointer-events: none;
      }
      &:hover::before,
      &[aria-expanded='true']::before {
        background: var(--ant-color-fill-tertiary);
      }
      &[aria-expanded='true']::before {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
      }
      &:focus-visible {
        outline: 2px solid var(--ant-color-primary);
        outline-offset: 2px;
      }
      &.static {
        cursor: default;
      }
    }
    .identity {
      flex-shrink: 0;
      min-width: 0;
    }
    .sequence {
      position: relative;
      z-index: 1;
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--ant-color-fill-content);
      color: var(--ant-color-text-secondary);
      font-size: var(--ant-font-size-sm);
      font-variant-numeric: tabular-nums;
    }
    .sequence-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: inherit;
      opacity: 0;
      pointer-events: none;
    }
    &:hover {
      .sequence-number {
        visibility: hidden;
      }
      .sequence-icon {
        opacity: 1;
      }
    }
    .name {
      width: 220px;
      flex-shrink: 0;
      min-width: 0;
      overflow-wrap: anywhere;
      font-weight: 400;
    }
    .row-note {
      margin-inline-start: 6px;
      font-size: var(--ant-font-size-sm);
      font-weight: 400;
      color: var(--ant-color-text-tertiary);
      white-space: nowrap;
    }
    .summary {
      flex: 1;
      min-width: 0;
    }
    .key {
      min-width: 0;
      max-width: 100%;
    }
    .key-text {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .no-keys {
      font-size: var(--ant-font-size-sm);
      color: var(--ant-color-warning-text);
    }
    .note {
      color: var(--ant-color-text-tertiary);
      font-size: var(--ant-font-size-sm);
    }
    .metrics {
      flex-shrink: 0;
      margin-inline-start: auto;
    }
    .count {
      font-size: var(--ant-font-size-sm);
      color: var(--ant-color-text-tertiary);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      .classified {
        color: var(--ant-color-text);
        font-weight: 500;
      }
      &.flash {
        animation: topology-count-flash 1s ease-out;
      }
    }
    .row-actions {
      width: 24px;
      flex-shrink: 0;
    }
    .body {
      margin: 0 1px 1px 33px;
      padding: var(--ant-padding-sm);
      border-top: 1px solid var(--ant-color-border);
    }
    .keys-title {
      font-size: var(--ant-font-size-sm);
      color: var(--ant-color-text-tertiary);
    }
    @keyframes topology-count-flash {
      0% {
        color: var(--ant-color-success);
      }
      100% {
        color: inherit;
      }
    }
    @media (max-width: 600px) {
      .head {
        flex-wrap: wrap;
      }
      .identity {
        flex: 1;
        width: auto;
      }
      .name {
        width: auto;
        flex: 1;
      }
      .summary {
        order: 1;
        flex-basis: 100%;
        margin-inline-start: 44px;
      }
    }
  `,chain:e`
    position: relative;
    .rung {
      position: relative;
      &::before {
        content: '';
        position: absolute;
        left: 9.5px;
        top: 34px;
        bottom: -14px;
        border-left: 1px dashed var(--ant-color-border);
      }
    }
    .insert-slot {
      position: relative;
      height: 20px;
      z-index: 2;
      &::before {
        content: '';
        position: absolute;
        inset-inline: 32px 12px;
        top: 50%;
        border-top: 1px dashed var(--ant-color-border);
        opacity: 0;
      }
      .insert-button {
        opacity: 0;
        pointer-events: none;
        height: 24px;
        padding-inline: var(--ant-padding-xs);
        border: 1px solid var(--ant-color-border);
        border-radius: 12px;
        background: var(--ant-color-bg-container);
        color: var(--ant-color-text-secondary);
        font-size: var(--ant-font-size-sm);
        &:not(:disabled):hover,
        &:not(:disabled):active {
          border-color: var(--ant-color-border);
          background: var(--ant-color-fill-quaternary);
          color: var(--ant-color-text);
        }
      }
    }
    .rung:hover > .insert-slot,
    .insert-slot:hover,
    .insert-slot:has(.insert-button:focus-visible) {
      &::before {
        opacity: 1;
      }
      .insert-button {
        opacity: 1;
        pointer-events: auto;
      }
    }
    .insert-slot.editing {
      height: auto;
      padding: var(--ant-padding-xs) 0 var(--ant-padding-xs) 32px;
      &::before {
        content: none;
      }
    }
    @media (hover: none) {
      .insert-slot::before,
      .insert-slot .insert-button {
        opacity: 1;
        pointer-events: auto;
      }
    }
    @media (max-width: 600px) {
      .rung::before {
        top: 29px;
        bottom: -9px;
      }
    }
  `})),ra=({sequence:e,row:t,actions:s,vocabulary:l,classified:u,total:c,flashing:k,expanded:w,editing:v,onToggle:i,onEditingChange:n,onChange:d})=>{const o=(0,ee.useIntl)(),{styles:f}=xt(),Z=(t.builtin?t.primaryKey:null)||t.labelKeys[0]||null;return I.createElement("div",{className:f.row},I.createElement(M.Z,{align:"center",gap:12,className:"head",role:"button",tabIndex:0,"aria-expanded":w,onClick:i,onKeyDown:x=>{x.target===x.currentTarget&&(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),i())}},I.createElement(M.Z,{align:"center",gap:24,className:"identity"},I.createElement(M.Z,{align:"center",justify:"center",className:"sequence"},I.createElement("span",{className:"sequence-number"},e),I.createElement(Ce.Z,{type:"icon-down",className:"sequence-icon","aria-hidden":!0})),I.createElement("span",{className:"name"},t.label,t.builtin&&I.createElement("span",{className:"row-note"},o.formatMessage({id:"clusters.topology.layer.builtin"})),t.disabled&&I.createElement("span",{className:"row-note"},o.formatMessage({id:"clusters.topology.layer.disabled"})))),I.createElement(M.Z,{align:"center",gap:8,wrap:!0,className:"summary"},Z?I.createElement(ge.Z,{title:Z},I.createElement(tt.Z,{className:"key",opacity:1},I.createElement("span",{className:"key-text"},Z))):I.createElement(M.Z,{align:"center",gap:4,className:"no-keys"},I.createElement(Jt.Z,null),I.createElement("span",null,o.formatMessage({id:"clusters.topology.mapping.noKeys.add"})))),I.createElement(M.Z,{align:"center",gap:16,className:"metrics"},I.createElement("span",{className:be()("count",{flash:k})},o.formatMessage({id:"clusters.topology.mapping.classified"},{classified:I.createElement("span",{className:"classified"},u),total:c})),I.createElement("span",{className:"row-actions",onClick:x=>x.stopPropagation(),role:"presentation"},s))),w&&I.createElement(M.Z,{orientation:"vertical",gap:8,className:"body"},I.createElement("span",{className:"keys-title"},o.formatMessage({id:"clusters.topology.mapping.keysPriority"})),I.createElement(Et,{keys:t.labelKeys,lockedKey:t.builtin?t.primaryKey:null,fieldId:t.builtin?t.name:at,vocabulary:l,editing:v,onEditingChange:n,onChange:d})))};var ia=({rows:e,total:t,classified:s,flashing:l,vocabulary:u,reserved:c,onAddLayer:k,onKeysChange:w,onRename:v,onToggleDisabled:i,onDelete:n})=>{const d=(0,ee.useIntl)(),{styles:o}=xt(),[{expanded:f,editing:Z},x]=(0,y.useState)(()=>({expanded:new Set,editing:new Set})),[L,N]=(0,y.useState)(null),b=d.formatMessage({id:"clusters.topology.field.host"}),E=[...c,...e.flatMap(r=>[r.name,r.label])],F=r=>{x(S=>{const C=new Set(S.expanded),p=new Set(S.editing);return C.has(r.id)?(C.delete(r.id),p.delete(r.id)):(C.add(r.id),r.labelKeys.length||p.add(r.id)),{expanded:C,editing:p}})},g=r=>{x(S=>({expanded:new Set([...S.expanded,r]),editing:new Set([...S.editing,r])}))},D=(r,S)=>{x(C=>{const p=new Set(C.editing);return S?p.add(r):p.delete(r),{...C,editing:p}})},P=r=>[{key:"addKey",label:d.formatMessage({id:"clusters.topology.layer.addKey"})},{key:"insert",label:d.formatMessage({id:"clusters.topology.layer.insert"})},{type:"divider"},{key:"rename",label:d.formatMessage({id:"clusters.topology.layer.rename"})},r.builtin?{key:"disable",label:d.formatMessage({id:r.disabled?"clusters.topology.layer.enable":"clusters.topology.layer.disable"})}:{key:"delete",danger:!0,label:d.formatMessage({id:"common.button.delete"})}],h=r=>{const S=L===r;return I.createElement(M.Z,{align:"center",justify:"center",className:be()("insert-slot",{editing:S})},S?I.createElement(_t,{taken:E,onCancel:()=>N(null),onConfirm:C=>{const p=e.findIndex($=>$.id===r)+1,T=k(C,p);T&&(g(T),N(null))}}):I.createElement(ae.ZP,{className:"insert-button",icon:I.createElement(et.Z,null),onClick:()=>N(r)},d.formatMessage({id:"clusters.topology.custom.insertHere"})))};return I.createElement(M.Z,{orientation:"vertical",gap:8},I.createElement("div",{className:o.chain},e.map((r,S)=>I.createElement("div",{key:r.id,className:"rung"},I.createElement(ra,{sequence:S+1,row:r,actions:I.createElement(Qt.Z,{trigger:["click"],menu:{items:P(r),onClick:({key:C})=>{C==="addKey"?g(r.id):C==="insert"?N(r.id):C==="rename"?v(r):C==="disable"?i(r):C==="delete"&&n(r)}}},I.createElement(ae.ZP,{type:"text",size:"small",icon:I.createElement(Yt.Z,null),"aria-label":d.formatMessage({id:"common.table.operation"})})),vocabulary:u,classified:s[r.id]??0,total:t,flashing:l.has(r.id),expanded:f.has(r.id),editing:Z.has(r.id),onToggle:()=>F(r),onEditingChange:C=>D(r.id,C),onChange:C=>w(r.id,C)}),!f.has(r.id)||L===r.id?h(r.id):I.createElement("div",{style:{height:20}}))),I.createElement("div",{className:o.row},I.createElement(M.Z,{align:"center",gap:12,className:"head static"},I.createElement(M.Z,{align:"center",gap:24,className:"identity"},I.createElement(M.Z,{align:"center",justify:"center",className:"sequence"},e.length+1),I.createElement("span",{className:"name"},b,I.createElement("span",{className:"row-note"},d.formatMessage({id:"clusters.topology.layer.builtin"})))),I.createElement("span",{className:"summary note"},d.formatMessage({id:"clusters.topology.advanced.hostKeys"})),I.createElement(M.Z,{align:"center",gap:16,className:"metrics"},I.createElement("span",{className:"count"},d.formatMessage({id:"clusters.topology.mapping.classified"},{classified:I.createElement("span",{className:"classified"},t),total:t})),I.createElement("span",{className:"row-actions"}))))))},Me=m(75271);const ca=(0,se.kc)(({css:e})=>({hint:e`
    margin-top: 8px;
    font-size: 12px;
    color: var(--ant-color-text-tertiary);
    .layer-id {
      color: var(--ant-color-text-quaternary);
    }
  `,error:e`
    margin-top: 6px;
    font-size: 12px;
    color: var(--ant-color-error);
  `}));var da=({open:e,layer:t,taken:s,onOk:l,onCancel:u})=>{const c=(0,ee.useIntl)(),{styles:k}=ca(),[w,v]=(0,y.useState)(t.label),i=(0,ye.m0)(c,t.name,t.name),n=w.trim(),d=s.some(f=>f.trim().toLocaleLowerCase()===n.toLocaleLowerCase()),o=()=>{d||l(!n||n===i?null:n)};return Me.createElement(Ye.Z,{open:e,title:c.formatMessage({id:"clusters.topology.layer.rename"}),onOk:o,onCancel:u,okButtonProps:{disabled:d},destroyOnHidden:!0,width:420},Me.createElement(Ge.default,{autoFocus:!0,value:w,placeholder:i,onChange:f=>v(f.target.value),onPressEnter:o}),d&&Me.createElement("div",{className:k.error},c.formatMessage({id:"clusters.topology.layer.rename.taken"})),Me.createElement("div",{className:k.hint},c.formatMessage({id:"clusters.topology.layer.rename.tips"}),Me.createElement("br",null),Me.createElement("span",{className:"layer-id"},t.id)))},_=m(75271);const ua=1e3,ma=(0,se.kc)(({css:e})=>({pane:e`
    min-width: 0;
  `,content:e`
    padding: var(--ant-padding) var(--ant-padding-lg);
  `,guidance:e`
    position: sticky;
    top: 0;
    z-index: 3;
    margin-block: calc(0px - var(--ant-padding));
    margin-inline: calc(0px - var(--ant-padding-lg));
    padding: var(--ant-padding) var(--ant-padding-lg);
    background: var(--ant-color-bg-elevated);
  `,drawer:e`
    > :last-child {
      min-height: 0;
    }
  `}));var pa=({open:e,width:t,getContainer:s,clusterId:l,view:u,displayed:c,preview:k,onClose:w,onSaved:v})=>{var i,n,d;const o=(0,ee.useIntl)(),{styles:f}=ma(),[Z,x]=(0,y.useState)(null),[L,N]=(0,y.useState)([]),[b,E]=(0,y.useState)(null),[F,g]=(0,y.useState)(""),[D,P]=(0,y.useState)(!1),[h,r]=(0,y.useState)(null),[S,C]=(0,y.useState)(new Set),p=(0,y.useRef)(null),T=(0,y.useRef)({});(0,y.useEffect)(()=>{if(!e){E(null),x(null);return}mt(l).then(O=>{x(O.cluster),N(O.workerLabels);const a=Ie(o,u,O.cluster.topology);E(a),g(JSON.stringify(Le(a,O.cluster.topology))),T.current={}})},[e]);const $=((i=c.workers)==null?void 0:i.length)||0,Q={};(c.layers||[]).forEach(O=>{Q[O.id]=O.classified}),(0,y.useEffect)(()=>{const O=Object.keys(Q).filter(a=>(T.current[a]??0)===0&&Q[a]>0&&a in T.current);if(T.current=Q,O.length){C(new Set(O));const a=setTimeout(()=>C(new Set),ua);return()=>clearTimeout(a)}},[c]);const z=O=>{E(O),k.run(Le(O,Z==null?void 0:Z.topology))},A=!!b&&JSON.stringify(Le(b,Z==null?void 0:Z.topology))!==F,H=(O,a)=>{if(!b)return;const K=W=>W.id===O?{...W,labelKeys:W.builtin&&W.primaryKey&&!a.includes(W.primaryKey)?[W.primaryKey,...a]:a,customised:!0}:W;z({chain:b.chain.map(K)})},ne=(O,a)=>{if(!b)return;const K=gt(O,[]);return z(ft(b,K,a)),K.id},te=O=>{!b||!h||(z(Gt(b,h.id,O,O||(0,ye.m0)(o,h.name,h.name))),r(null))},ie=O=>{var a;if(!b)return;const K=((a=Qe(c).find(W=>W.id===O.id))==null?void 0:a.referenced_by_models)||[];if(K.length){Ye.Z.warning({title:o.formatMessage({id:"clusters.topology.layer.inUse"}),content:o.formatMessage({id:"clusters.topology.layer.inUse.tips"},{models:K.join(", ")})});return}z(Ut(b,O.id))},ce=()=>{var O;if(!A){w();return}(O=p.current)==null||O.show({title:"clusters.topology.advanced.discard",content:"clusters.topology.mapping.title",operation:"clusters.topology.advanced.discard.tips",okText:"clusters.topology.discard.ok",cancelText:"clusters.topology.advanced.discard.cancel",showSuccess:!1,onOk:w})},fe=async()=>{var O,a;if(!(!b||!Z)){P(!0);try{await pt(Z,Le(b,Z.topology)),ve.ZP.success(o.formatMessage({id:"clusters.topology.advanced.saved"}));const K=new Set(u.layers.map(W=>W.id));v(b.chain.filter(W=>!K.has(W.id)).map(W=>W.id))}catch(K){ve.ZP.error(((a=(O=K==null?void 0:K.response)==null?void 0:O.data)==null?void 0:a.message)||o.formatMessage({id:"clusters.topology.save.failed"}))}finally{P(!1)}}},pe=[o.formatMessage({id:"clusters.topology.field.host"}),ue.nb],Se={known:((n=u.vocabulary)==null?void 0:n.known_keys)||[],workerLabels:L},ke=_.createElement(ct.Z,{title:o.formatMessage({id:"clusters.topology.mapping.title"}),open:e,onCancel:ce,getContainer:s,width:t,className:f.drawer,styles:{container:{paddingBlock:0,paddingInline:0,minHeight:0}},footer:_.createElement(Je.Z,{onCancel:ce,onOk:fe,okText:o.formatMessage({id:"common.button.save"}),loading:D,okBtnProps:{disabled:!!k.error},styles:{wrapper:{padding:"var(--ant-padding) var(--ant-padding-lg) var(--ant-padding-lg)",flexWrap:"wrap",gap:"var(--ant-padding-sm) var(--ant-padding-lg)"}},style:{flexShrink:0,marginInlineStart:"auto",flexWrap:"wrap",justifyContent:"flex-end",maxWidth:"100%"}})},_.createElement("div",{className:f.content},b?_.createElement(M.Z,{orientation:"vertical",gap:20},_.createElement("div",{className:f.guidance},_.createElement(Ke.Z,{type:"info",showIcon:!0,title:o.formatMessage({id:"clusters.topology.mapping.intro"})})),k.error&&_.createElement(Ke.Z,{type:"warning",showIcon:!0,message:k.error}),_.createElement(M.Z,{orientation:"vertical",className:f.pane},_.createElement(ia,{rows:b.chain,total:$,classified:Q,flashing:S,vocabulary:Se,reserved:pe,onAddLayer:ne,onKeysChange:H,onRename:r,onToggleDisabled:O=>b&&z(Xt(b,O.id,!O.disabled)),onDelete:ie})),((d=c.suggestions)==null?void 0:d.length)>0&&_.createElement(M.Z,{orientation:"vertical",gap:8},_.createElement("span",{style:{fontWeight:500}},o.formatMessage({id:"clusters.topology.advanced.suggestions"})),c.suggestions.map(O=>_.createElement("span",{key:O.key,className:"text-tertiary"},_.createElement("code",null,O.key)," \xB7"," ",o.formatMessage({id:"clusters.topology.advanced.suggestion"},{workers:O.workers,values:O.distinct_values,field:(0,ye.m0)(o,O.looks_like,O.looks_like)}))))):_.createElement(M.Z,{align:"center",justify:"center",style:{minHeight:200}},_.createElement(Xe.Z,{size:"small"}))),h&&_.createElement(da,{open:!0,layer:h,taken:((b==null?void 0:b.chain)||[]).filter(O=>O.id!==h.id).map(O=>O.label).concat(o.formatMessage({id:"clusters.topology.field.host"})),onOk:te,onCancel:()=>r(null)}));return _.createElement(_.Fragment,null,ke,_.createElement(Pt.Z,{ref:p}))},ga=m(84801),Y=m(75271);const nt=14,fa=(0,se.kc)(({css:e})=>({drawer:e`
    /* Let ColumnWrapper shrink and scroll without pushing its footer out. */
    > :last-child {
      min-height: 0;
    }
  `,picker:e`
    padding: 4px 0;
    .rung {
      position: relative;
      padding-left: 16px;
      line-height: 28px;
      color: var(--ant-color-text-tertiary);
    }
    .rung.child::before {
      content: '';
      position: absolute;
      left: 5px;
      top: -6px;
      width: 8px;
      height: 20px;
      border-left: 1px solid var(--ant-color-border);
      border-bottom: 1px solid var(--ant-color-border);
      border-bottom-left-radius: 3px;
    }
    .slot {
      position: relative;
      height: 12px;
      cursor: pointer;
    }
    .slot::before {
      content: '';
      position: absolute;
      left: 16px;
      right: 0;
      top: 5px;
      border-top: 1px dashed transparent;
    }
    .slot .hint {
      position: absolute;
      left: 50%;
      top: 5px;
      transform: translate(-50%, -50%);
      padding: 0 8px;
      border-radius: 10px;
      background: var(--ant-color-primary);
      color: var(--ant-color-white);
      font-size: 11px;
      line-height: 18px;
      white-space: nowrap;
      opacity: 0;
    }
    .slot:hover::before {
      border-color: var(--ant-color-primary);
    }
    .slot:hover .hint {
      opacity: 1;
    }
    .picked {
      color: var(--ant-color-text);
      padding: 4px 8px 4px 16px;
      border: 1px dashed var(--ant-color-primary);
      border-radius: 6px;
      background: var(--ant-color-primary-bg);
      line-height: 22px;
    }
    .picked .name {
      font-weight: 500;
    }
    .picked .explain {
      font-size: 12px;
      color: var(--ant-color-text-secondary);
    }
  `})),ot=(e,t)=>({name:(t==null?void 0:t.name)??"",labelKeys:[...(t==null?void 0:t.labelKeys)??[]],index:(t==null?void 0:t.index)??Math.max(0,e.findIndex(s=>s.id===ue.Ox))});var va=({open:e,value:t,width:s="min(720px, 100vw)",onChange:l,getContainer:u,chain:c,reserved:k,initial:w,knownKeys:v,workerLabels:i=[],onOk:n,onCancel:d})=>{const o=(0,ee.useIntl)(),{styles:f}=fa(),{name:Z,labelKeys:x,index:L}=t,N=c.filter(T=>T.id!==(w==null?void 0:w.id)),b=Z.trim(),E=T=>T.trim().toLocaleLowerCase()===b.toLocaleLowerCase(),F=k.some(E)||N.some(T=>E(T.label)||E(T.name)),g=b?F?o.formatMessage({id:"clusters.topology.custom.name.taken"}):null:o.formatMessage({id:"clusters.topology.custom.name.required"}),D=o.formatMessage({id:"clusters.topology.field.host"}),P=Math.min(L,N.length),h=b||o.formatMessage({id:"clusters.topology.custom.slot.placeholder"}),r=[...N.map(T=>T.label),D],S=T=>T===0?o.formatMessage({id:"clusters.topology.custom.slot.explain.top"},{name:h,child:r[0]}):o.formatMessage({id:"clusters.topology.custom.slot.explain"},{parent:r[T-1],name:h,child:r[T]}),C={known:v,workerLabels:i},p=()=>{g||n({name:b,labelKeys:x,index:P})};return Y.createElement(ct.Z,{open:e,className:f.drawer,width:s,getContainer:u,title:o.formatMessage({id:"clusters.topology.custom.title"}),onCancel:d,footer:Y.createElement(Je.Z,{onOk:p,onCancel:d,okText:o.formatMessage({id:"common.button.confirm"}),cancelText:o.formatMessage({id:"common.button.cancel"}),okBtnProps:{disabled:!!g},style:{padding:"16px 24px 24px",display:"flex",justifyContent:"flex-end"}})},Y.createElement(M.Z,{orientation:"vertical",gap:16},Y.createElement(M.Z,{orientation:"vertical",gap:4},Y.createElement(ga.Z.Input,{label:o.formatMessage({id:"clusters.topology.layer.name"}),"aria-label":o.formatMessage({id:"clusters.topology.layer.name"}),required:!0,isInFormItems:!1,trim:!1,value:Z,status:Z&&g?"error":void 0,onChange:T=>l({...t,name:T.target.value})}),Y.createElement("span",{className:"text-tertiary",style:{fontSize:12,color:Z&&g?"var(--ant-color-error)":void 0}},Z&&g||o.formatMessage({id:"clusters.topology.custom.name.tips"}))),Y.createElement(M.Z,{orientation:"vertical",gap:4},Y.createElement("span",null,o.formatMessage({id:"clusters.topology.custom.position"})),Y.createElement("div",{className:f.picker,role:"radiogroup"},r.map((T,$)=>{const Q=$+($>=P?1:0);return Y.createElement("div",{key:$},$===P?Y.createElement("div",{className:be()("rung","picked",{child:$>0}),role:"radio","aria-checked":!0,style:{marginLeft:$*nt}},Y.createElement("div",{className:"name"},h),Y.createElement("div",{className:"explain"},S($))):Y.createElement("div",{className:"slot",role:"radio","aria-checked":!1,tabIndex:0,style:{marginLeft:$*nt},onClick:()=>l({...t,index:$}),onKeyDown:z=>{(z.key==="Enter"||z.key===" ")&&(z.preventDefault(),l({...t,index:$}))}},Y.createElement("span",{className:"hint"},o.formatMessage({id:"clusters.topology.custom.slot.insert"}))),Y.createElement("div",{className:be()("rung",{child:Q>0}),style:{marginLeft:Q*nt}},T))}))),Y.createElement(M.Z,{orientation:"vertical",gap:4},Y.createElement("span",null,o.formatMessage({id:"clusters.topology.layer.labelKeys"})),Y.createElement(Et,{keys:x,fieldId:at,vocabulary:C,defaultEditing:x.length===0,onChange:T=>l({...t,labelKeys:T})})),Y.createElement(Ke.Z,{type:"info",showIcon:!0,message:o.formatMessage({id:"clusters.topology.custom.keys.tips"})})))},ya=m(15333),ha=m(21379),ba=m(22607),re=m(75271);const Ea=(0,se.kc)(({css:e})=>({content:e`
    width: 300px;
    padding: 8px 4px;
    .group {
      font-weight: 500;
      margin-bottom: 8px;
    }
    .row {
      min-height: 28px;
      border-radius: var(--ant-border-radius-sm);
      &:hover {
        background: var(--ant-control-item-bg-hover);
      }
    }
    .row .ant-checkbox-wrapper {
      flex: 1;
      min-width: 0;
    }
    .hint {
      margin-left: 6px;
      color: var(--ant-color-text-quaternary);
      font-size: 12px;
    }
  `}));var xa=({fields:e,isShown:t,onToggle:s,onReset:l,disabled:u})=>{const c=(0,ee.useIntl)(),{styles:k}=Ea(),[w,v]=(0,y.useState)(!1),i=c.formatMessage({id:"clusters.topology.columns"}),n=re.createElement("div",{className:k.content},re.createElement(M.Z,{align:"center",justify:"space-between",gap:8,className:"group"},re.createElement("span",null,c.formatMessage({id:"clusters.topology.columns.fields"})),re.createElement(ae.ZP,{type:"link",size:"small",onClick:l},c.formatMessage({id:"common.button.resetdefault"}))),e.map(d=>re.createElement(M.Z,{key:d.id,align:"center",className:"row"},re.createElement(ha.Z,{checked:t(d),onChange:o=>s(d.id,o.target.checked)},d.label,ye.Oo[d.name]&&re.createElement("span",{className:"hint"},c.formatMessage({id:ye.Oo[d.name]}))))));return re.createElement(ba.Z,{open:w,onOpenChange:v,trigger:"click",arrow:!1,placement:"bottomRight",content:n},re.createElement(ge.Z,{title:i},re.createElement(ae.ZP,{icon:re.createElement(ya.Z,null),"aria-label":i,disabled:u})))};const wt="gpustack.topology.columns.",Re={fields:{},gpus:!0,source:!1},Zt=e=>{if(!e)return Re;try{const t=localStorage.getItem(`${wt}${e}`);return t?{...Re,...JSON.parse(t)}:Re}catch{return Re}};var wa=e=>{const[t,s]=(0,y.useState)(()=>Zt(e));(0,y.useEffect)(()=>{s(Zt(e))},[e]);const l=u=>{s(u),e&&localStorage.setItem(`${wt}${e}`,JSON.stringify(u))};return{isShown:u=>t.fields[u.id]??Wt(u),setShown:(u,c)=>l({...t,fields:{...t.fields,[u]:c}}),showFields:u=>{u.length&&l({...t,fields:{...t.fields,...Object.fromEntries(u.map(c=>[c,!0]))}})},reset:()=>l(Re),gpus:t.gpus,source:t.source,setGpus:u=>l({...t,gpus:u}),setSource:u=>l({...t,source:u})}};const Za=400;var Ma=({clusterId:e})=>{const t=(0,ee.useIntl)(),[s,l]=(0,y.useState)(null),[u,c]=(0,y.useState)(!1),[k,w]=(0,y.useState)(!1),[v,i]=(0,y.useState)(null),n=(0,y.useRef)(0),d=(0,y.useRef)(null),o=(0,y.useRef)(null),f=async N=>{var b,E;if(!e)return;const F=++n.current;w(!0);try{const g=await(0,Ze.IA)({id:e,topology:N});if(n.current!==F)return;l(g),i(null)}catch(g){if(n.current!==F)return;i(((E=(b=g==null?void 0:g.response)==null?void 0:b.data)==null?void 0:E.message)||(g==null?void 0:g.message)||t.formatMessage({id:"clusters.topology.preview.failed"}))}finally{n.current===F&&w(!1)}};return{preview:s,active:u,loading:k,error:v,run:N=>{o.current=N,c(!0),clearTimeout(d.current),d.current=setTimeout(()=>f(N),Za)},rerun:()=>{o.current&&f(o.current)},reset:()=>{n.current+=1,clearTimeout(d.current),o.current=null,l(null),c(!1),w(!1),i(null)}}};const Mt=5,Pe="topology-undo";var Sa=({clusterId:e,open:t,onWrite:s})=>{const l=(0,ee.useIntl)(),[u,c]=(0,y.useState)(null),[k,w]=(0,y.useState)(!1),[v,i]=(0,y.useState)(null),n=(0,y.useRef)(0),d=(0,y.useRef)(0),o=(0,y.useRef)(null),f=(0,y.useRef)(null),Z=(0,y.useRef)(null),x=(0,y.useRef)(s);x.current=s;const L=h=>{if(d.current>0){o.current=h;return}o.current=null,c(h)},N=async()=>{var h,r;if(!e)return;const S=n.current;w(!0);try{const C=await(0,Ze.Rh)({id:e},{skipErrorHandler:!0});if(n.current!==S)return;i(null),L(C)}catch(C){if(n.current!==S)return;i(((r=(h=C==null?void 0:C.response)==null?void 0:h.data)==null?void 0:r.message)||l.formatMessage({id:"clusters.topology.load.failed"}))}finally{n.current===S&&w(!1)}},b=()=>{f.current=null,clearTimeout(Z.current)},E=async()=>{var h,r,S;const C=f.current;if(!(!C||!e)){b();try{const p=await(0,Ze.iJ)({id:e,assignments:C});c(p.topology),(h=x.current)==null||h.call(x,p.topology),ve.ZP.open({key:Pe,type:"success",content:l.formatMessage({id:"clusters.topology.undo.done"})})}catch(p){ve.ZP.open({key:Pe,type:"error",content:l.formatMessage({id:"clusters.topology.undo.failed"},{reason:((S=(r=p==null?void 0:p.response)==null?void 0:r.data)==null?void 0:S.message)||(p==null?void 0:p.message)||""})})}}},F=(h,r)=>{b(),f.current=h,Z.current=setTimeout(b,Mt*1e3),ve.ZP.open({key:Pe,type:"success",duration:Mt,content:(0,y.createElement)("span",null,r," \xB7 ",(0,y.createElement)(ae.ZP,{type:"link",size:"small",style:{padding:0,height:"auto"},onClick:E},l.formatMessage({id:"clusters.topology.undo"})))})},g=async(h,r)=>{var S,C,p;if(!e)throw new Error("no cluster");let T;try{T=await(0,Ze.iJ)({id:e,assignments:h})}catch($){throw new Error(((C=(S=$==null?void 0:$.response)==null?void 0:S.data)==null?void 0:C.message)||($==null?void 0:$.message)||l.formatMessage({id:"clusters.topology.save.failed"}))}return o.current=null,c(T.topology),(p=x.current)==null||p.call(x,T.topology),F(T.previous,r),T.topology},D=()=>{d.current+=1},P=()=>{if(d.current=Math.max(0,d.current-1),d.current===0&&o.current){const h=o.current;o.current=null,c(h)}};return(0,y.useEffect)(()=>{if(n.current+=1,!t||!e){c(null),i(null),d.current=0,o.current=null,b(),ve.ZP.destroy(Pe);return}N();const h=()=>{N()},r=S=>{S.altKey&&(S.key==="z"||S.key==="Z")&&f.current&&(S.preventDefault(),E())};return window.addEventListener("focus",h),window.addEventListener("keydown",r),()=>{window.removeEventListener("focus",h),window.removeEventListener("keydown",r)}},[t,e]),{topology:u,loading:k,error:v,refresh:N,assign:g,beginBusy:D,endBusy:P}},Fe=m(18180),St=m(36455),ka=m(24668),Ae=m(79526),kt=m(65380),Na=m(63450),Nt=m(8815),Ca=m(43526),La=m(37988),V=m(75271);const Ra=1e4,Oe="__clear__",lt="__create__:",Ct=(0,se.kc)(({css:e})=>({cell:e`
    all: unset;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    width: 100%;
    min-height: 28px;
    padding: 2px 8px;
    border-radius: 4px;
    border: 1px solid transparent;
    cursor: pointer;
    color: var(--ant-color-text);
    &:hover,
    &:focus-visible {
      background: var(--ant-color-fill-tertiary);
    }
    &:focus-visible {
      outline: 2px solid var(--ant-color-primary-border);
    }
    &[aria-disabled='true'] {
      cursor: default;
      background: transparent;
    }
    &.static {
      cursor: default;
      color: var(--ant-color-text-tertiary);
      &:hover {
        background: transparent;
      }
    }
    .action {
      position: relative;
      margin-inline-start: auto;
      flex-shrink: 0;
      color: var(--ant-color-text-tertiary);
    }
    .edit {
      opacity: 0;
    }
    .empty-state {
      position: absolute;
      inset: 0;
    }
    &:hover .edit,
    &:focus-visible .edit {
      opacity: 1;
    }
    &:hover .empty-state,
    &:focus-visible .empty-state {
      opacity: 0;
    }
    .value {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .mark {
      flex-shrink: 0;
      color: var(--ant-color-text-tertiary);
    }
  `,unfilled:e`
    color: var(--ant-color-text-tertiary);
    &:hover {
      border-style: dashed;
      border-color: var(--ant-color-border);
    }
  `,failed:e`
    font-size: 12px;
    line-height: 16px;
    color: var(--ant-color-error);
  `,option:e`
    display: flex;
    justify-content: space-between;
    gap: 12px;
    .count {
      color: var(--ant-color-text-tertiary);
      font-size: 12px;
    }
  `})),Lt=({options:e,fieldLabel:t,current:s,inline:l,value:u,onPick:c,onClear:k,onCancel:w,onTab:v,onBlur:i,style:n,size:d,label:o,disabled:f,placeholder:Z})=>{const x=(0,ee.useIntl)(),{styles:L}=Ct(),[N,b]=(0,y.useState)(""),E=N.trim(),F=E.toLowerCase(),g=e.filter(p=>!E||p.value.toLowerCase().includes(F)),D=e.some(p=>p.value===E),P=x.formatMessage({id:"clusters.topology.value.clear"}),h=g.map(p=>({value:p.value,label:p.value,count:p.count}));E&&!D&&h.push({value:`${lt}${E}`,label:x.formatMessage({id:"clusters.topology.value.create"},{value:E}),action:"create"}),s&&h.push({value:Oe,label:P,action:"clear"});const r=p=>p.action==="create"?V.createElement("span",null,V.createElement(et.Z,{style:{marginRight:6}}),p.label):p.action==="clear"?V.createElement("span",{className:"text-tertiary"},V.createElement(yt.Z,{style:{marginRight:6}}),p.label):V.createElement("span",{className:L.option},V.createElement("span",null,p.label),V.createElement("span",{className:"count"},x.formatMessage({id:"clusters.topology.value.count"},{count:p.count}))),S=p=>{p===Oe?c(null):p.startsWith(lt)?c(p.slice(lt.length)):c(p),b("")},C=o?Nt.Z:Ca.Z;return V.createElement(C,{...o&&{label:o,"aria-label":o,isInFormItems:!1,alwaysFocus:!0},showSearch:!0,allowClear:!!k,size:d,disabled:f,style:{width:"100%",...n},autoFocus:l,defaultOpen:l,value:l?s||void 0:u===null?Oe:u||void 0,optionLabelProp:l?"value":void 0,placeholder:Z||x.formatMessage({id:"clusters.topology.cell.fill"},{field:t}),searchValue:N,onSearch:b,filterOption:!1,options:h,optionRender:({data:p})=>r(p),labelRender:l?void 0:p=>{if(p.value===Oe)return r({value:Oe,label:P,action:"clear"});const T=e.find($=>$.value===p.value);return T?r({...T,label:T.value}):p.label},notFoundContent:x.formatMessage({id:"clusters.topology.value.empty"}),onSelect:p=>S(p),onClear:()=>{b(""),k==null||k()},onBlur:()=>i==null?void 0:i(E),onInputKeyDown:p=>{p.key==="Escape"?(p.stopPropagation(),w==null||w()):p.key==="Tab"&&v&&(p.preventDefault(),v(p.shiftKey,E||null))}})};var Oa=({worker:e,field:t,options:s,editing:l,onStartEdit:u,onStopEdit:c,onSave:k,onTab:w,onBusy:v})=>{var i;const n=(0,ee.useIntl)(),{styles:d}=Ct(),o=(i=e.location)==null?void 0:i[t.id],f=(o==null?void 0:o.value)||null,Z=qe(o),x=Bt(o),L=t.labelKeys.length>0,N=L&&!t.disabled,b=n.formatMessage({id:"clusters.topology.cell.unfilled"}),[E,F]=(0,y.useState)(!1),[g,D]=(0,y.useState)(!1),[P,h]=(0,y.useState)(null),r=(0,y.useRef)(null),S=(0,y.useRef)(null);if((0,y.useEffect)(()=>{if(!(!l||!N))return v(!0),()=>v(!1)},[l,N]),(0,y.useEffect)(()=>()=>clearTimeout(S.current),[]),!L)return V.createElement(ge.Z,{title:n.formatMessage({id:"clusters.topology.cell.noKeys.tips"})},V.createElement("span",{className:be()(d.cell,"static")},V.createElement("span",{className:"value"},n.formatMessage({id:"clusters.topology.mapping.noKeys"})),V.createElement(Ce.Z,{type:"icon-label_thin",className:"action","aria-hidden":!0})));const C=()=>{clearTimeout(S.current),h(null),u()},p=async(A,H)=>{var ne;if(N){if(c(),A===f){H==null||H();return}D(!0),v(!0);try{await k(A),H==null||H()}catch(te){h((te==null?void 0:te.message)||String(te)),clearTimeout(S.current),S.current=setTimeout(()=>h(null),Ra)}finally{D(!1),v(!1),(ne=r.current)==null||ne.focus()}}},T=()=>{if(!(!N||g)){if(Z){F(!0);return}C()}},$=f?Z?n.formatMessage({id:"clusters.topology.state.discovered.aria"},{value:_e(o)}):x?n.formatMessage({id:"clusters.topology.state.override.aria"},{value:f}):f:b,Q=f?Z?n.formatMessage({id:"clusters.topology.state.discovered.tips"},{key:(o==null?void 0:o.key)||""}):x?n.formatMessage({id:"clusters.topology.state.override.tips"},{value:(o==null?void 0:o.discovered_value)||""}):n.formatMessage({id:"clusters.topology.state.user.tips"},{key:(o==null?void 0:o.key)||""}):null;if(!N)return V.createElement(ge.Z,{title:Q},V.createElement("span",{className:be()(d.cell,{static:!f}),"aria-disabled":!0},Z&&V.createElement(De.Z,{className:"mark"}),V.createElement("span",{className:"value"},f?_e(o):b),x&&V.createElement(kt.Z,{className:"mark"})));if(l)return V.createElement(Lt,{inline:!0,size:"small",options:s,fieldLabel:t.label,current:f,onPick:A=>p(A),onCancel:c,onTab:(A,H)=>{p(H??f,()=>w(A))},onBlur:A=>{A&&A!==f?p(A):c()}});const z=V.createElement("button",{ref:r,type:"button",className:be()(d.cell,{[d.unfilled]:!f}),"aria-label":n.formatMessage({id:"clusters.topology.cell.aria"},{field:t.label,state:$,host:e.name}),"aria-disabled":g,onClick:T,onKeyDown:A=>{A.key==="Enter"&&(A.preventDefault(),T())}},Z&&V.createElement(De.Z,{className:"mark"}),V.createElement("span",{className:"value"},f?_e(o):b),x&&V.createElement(kt.Z,{className:"mark"}),g?V.createElement(Xe.Z,{size:"small",style:{marginLeft:"auto"}}):!Z&&V.createElement(M.Z,{component:"span",align:"center",justify:"center",className:"action","aria-hidden":!0},!f&&V.createElement(Ce.Z,{type:"icon-tag-outlined",className:"empty-state"}),V.createElement(Na.Z,{className:"edit"})));return V.createElement(M.Z,{orientation:"vertical",style:{width:"100%"}},V.createElement(La.Z,{open:E,title:n.formatMessage({id:"clusters.topology.override.confirm"}),okText:n.formatMessage({id:"clusters.topology.override.ok"}),cancelText:n.formatMessage({id:"common.button.cancel"}),onConfirm:()=>{F(!1),C()},onCancel:()=>F(!1),onOpenChange:A=>{A||F(!1)}},Q?V.createElement(ge.Z,{title:Q},z):z),P&&V.createElement("span",{className:d.failed},P))},we=m(75271);const Ta=50,Rt=180,Ot=180,Tt=40,za=(0,se.kc)(({css:e})=>({table:e`
    .ant-table-cell {
      padding-block: 6px !important;
    }
    .ant-table .ant-table-cell-fix {
      background-color: var(--ant-color-bg-elevated);
    }
    .ant-table .ant-table-thead > tr > .ant-table-cell-fix {
      background:
        linear-gradient(
          var(--ant-color-fill-tertiary),
          var(--ant-color-fill-tertiary)
        ),
        var(--ant-color-bg-elevated);
    }
    .ant-table
      .ant-table-row-selected
      > .ant-table-cell.ant-table-cell-fix:not(.ant-table-cell-row-hover) {
      background-color: var(--ant-color-bg-elevated);
    }
  `}));var Ka=({workers:e,allWorkers:t,fields:s,selectedIds:l,onSelectionChange:u,height:c,onAssign:k,onBusy:w})=>{const v=(0,ee.useIntl)(),{styles:i}=za(),[n,d]=(0,y.useState)(null),o=s.map(g=>g.id),f=g=>o.some(D=>!dt(g,D)),Z=[...e].sort((g,D)=>{var P,h,r,S;const C=f(g),p=f(D);if(C!==p)return C?-1:1;const T=((h=(P=g.location)==null?void 0:P.rack)==null?void 0:h.value)||"",$=((S=(r=D.location)==null?void 0:r.rack)==null?void 0:S.value)||"";return T.localeCompare($)||g.name.localeCompare(D.name)}),x=Object.fromEntries(s.map(g=>[g.id,ut(t,g.id)])),L=(g,D)=>{const P=Z.findIndex(S=>S.id===g.id),h=D?-1:1;let r=null;for(let S=P+h;S>=0&&S<Z.length;S+=h)if(r=r||Z[S],!dt(Z[S],g.field)){d({id:Z[S].id,field:g.field});return}d(r?{id:r.id,field:g.field}:null)},N=g=>({title:g.label,dataIndex:["location",g.id],key:g.id,width:Ot,render:(D,P)=>we.createElement(Oa,{worker:P,field:g,options:x[g.id]||[],editing:(n==null?void 0:n.id)===P.id&&n.field===g.id,onStartEdit:()=>d({id:P.id,field:g.id}),onStopEdit:()=>d(h=>(h==null?void 0:h.id)===P.id&&h.field===g.id?null:h),onSave:h=>k(g,[P],h),onTab:h=>L({id:P.id,field:g.id},h),onBusy:w})}),b=s.map(N),E=[{title:v.formatMessage({id:"clusters.topology.field.host"}),dataIndex:"name",key:"name",fixed:"left",width:Rt,render:(g,D)=>we.createElement(ge.Z,{title:Fe.S7[D.state]||D.state},we.createElement("span",null,we.createElement(St.Z,{statusValue:{status:Fe.i7[D.state]||"inactive",text:g}})))},...b],F=Tt+Rt+Ot*s.length;return we.createElement(ka.Z,{className:`${i.table} scroll-table`,size:"small",rowKey:"id",tableLayout:"fixed",columns:E,dataSource:Z,pagination:!1,virtual:Z.length>Ta,scroll:Z.length?{x:F,y:c}:void 0,rowSelection:{selectedRowKeys:l,columnWidth:Tt,onChange:g=>u(g)},onRow:g=>({tabIndex:0,onKeyDown:D=>{D.key===" "&&D.target===D.currentTarget&&(D.preventDefault(),u(l.includes(g.id)?l.filter(P=>P!==g.id):[...l,g.id]))}}),locale:{emptyText:we.createElement(M.Z,{align:"center",justify:"center",style:{minHeight:160}},we.createElement(Ae.Z,{image:Ae.Z.PRESENTED_IMAGE_SIMPLE,description:v.formatMessage({id:"clusters.topology.preview.noWorkers"})}))}})},st=m(9812),Ia=m(37772),U=m(75271);const zt=3,Da=(0,se.kc)(({css:e})=>({selected:e`
    color: var(--ant-color-text-tertiary);
    font-weight: 400;
  `,form:e`
    min-width: 0;
  `,information:e`
    padding: var(--ant-padding-sm);
    border-radius: var(--ant-border-radius-sm);
    background: var(--ant-color-fill-quaternary);
    font-size: var(--ant-font-size-sm);
    line-height: var(--ant-line-height-sm);
    overflow-wrap: anywhere;
  `,note:e`
    color: var(--ant-color-text-tertiary);
    font-size: var(--ant-font-size-sm);
    overflow-wrap: anywhere;
  `,summary:e`
    color: var(--ant-color-text-secondary);
    overflow-wrap: anywhere;
  `,warning:e`
    color: var(--ant-color-warning-text);
  `})),Pa=({label:e,disabled:t})=>{const s=(0,ee.useIntl)();return t?U.createElement(ge.Z,{title:s.formatMessage({id:"clusters.topology.cell.noKeys.tips"})},U.createElement("span",null,e)):e},Fa=({data:e})=>U.createElement(Pa,{label:e.label,disabled:e.disabled}),Aa=({open:e,targets:t,allWorkers:s,fields:l,defaultField:u,onApply:c,onCancel:k,onManageLayers:w})=>{const v=(0,ee.useIntl)(),{styles:i}=Da(),{loading:n,guard:d,run:o}=(0,Ia.Z)(),f=(0,y.useRef)(!1),Z=()=>{var z,A;return{field:((z=l.find(H=>H.id===u&&he(H)))==null?void 0:z.id)||((A=l.find(H=>he(H)))==null?void 0:A.id)}},[{field:x,value:L},N]=(0,y.useState)(Z),b=l.find(z=>z.id===x),E=b?he(b):null,F=l.some(z=>he(z)),g=x?ut(s,x):[],D=L!=null,P=x&&D?t.filter(z=>{var A;const H=(A=z.location)==null?void 0:A[x];return!!(H!=null&&H.value)&&H.source==="user"&&H.value!==L}):[],h=x&&D?t.filter(z=>{var A;const H=(A=z.location)==null?void 0:A[x];return qe(H)&&(H==null?void 0:H.value)!==L}):[],r=E?t.filter(z=>{var A;return((A=z.labels)==null?void 0:A[E])!==void 0}):[],S=z=>{const A=z.slice(0,zt).map(ne=>{var te,ie,ce;const fe=L===null&&E?(te=ne.labels)==null?void 0:te[E]:(ce=(ie=ne.location)==null?void 0:ie[x])==null?void 0:ce.value;return fe?`${ne.name}\uFF08${fe}\uFF09`:ne.name}).join("\u3001"),H=z.length-zt;return H>0?v.formatMessage({id:"clusters.topology.batch.more"},{names:A,count:H}):A},C=async()=>{if(!b||!E||L===void 0||!t.length)return;let z;d(()=>{z=o(()=>c(b.id,L))}),await z},p=()=>{n||k()},T=()=>N(Z()),$=l.map(z=>({value:z.id,label:he(z)?z.label:`${z.label}\uFF08${v.formatMessage({id:"clusters.topology.mapping.noKeys"})}\uFF09`,disabled:!he(z)})),Q=!!(b&&E&&L!==void 0&&t.length>0)||L===null||P.length>0||h.length>0;return U.createElement(Ye.Z,{title:U.createElement(M.Z,{component:"span",align:"baseline",gap:"small",wrap:!0},U.createElement("span",null,v.formatMessage({id:"clusters.topology.batch.title"})),U.createElement("span",{className:i.selected},v.formatMessage({id:"clusters.topology.batch.selected"},{count:t.length}))),open:e,onCancel:p,width:520,maskClosable:!1,keyboard:!1,destroyOnHidden:!0,closable:!n,afterOpenChange:z=>{z&&!f.current&&T()},afterClose:()=>{f.current=!1,T()},styles:{header:{marginBottom:20},footer:{marginTop:"var(--ant-margin-lg)"}},footer:U.createElement(Je.Z,{onOk:C,onCancel:p,loading:n,okText:v.formatMessage({id:"clusters.topology.batch.apply"},{count:t.length}),okBtnProps:{disabled:n||!E||L===void 0||!t.length,style:{width:"auto",minWidth:88}},cancelBtnProps:{disabled:n},style:{padding:"0 0 var(--ant-padding-xs)"}})},U.createElement(M.Z,{orientation:"vertical",gap:"middle"},U.createElement(M.Z,{orientation:"vertical",gap:"middle",className:i.form},U.createElement(M.Z,{orientation:"vertical",gap:"small"},U.createElement(Nt.Z,{style:{width:"100%"},label:v.formatMessage({id:"clusters.topology.batch.field"}),isInFormItems:!1,value:x,"aria-label":v.formatMessage({id:"clusters.topology.batch.field"}),options:$,disabled:n||!t.length,optionRender:Fa,onChange:z=>{!n&&l.some(A=>A.id===z&&he(A))&&(f.current=!0,N({field:z}))}}),E&&U.createElement("span",{className:i.note},v.formatMessage({id:"clusters.topology.batch.labelKey"},{key:E}))),E&&U.createElement(Lt,{key:x,label:v.formatMessage({id:"clusters.topology.batch.value"}),options:g,fieldLabel:(b==null?void 0:b.label)||"",current:r.length?"\xB7":null,value:L,disabled:n||!t.length,placeholder:v.formatMessage({id:"clusters.topology.batch.value.placeholder"}),onPick:z=>{n||(f.current=!0,N({field:x,value:z}))},onClear:()=>{n||(f.current=!0,N({field:x}))}}),!F&&U.createElement(M.Z,{orientation:"vertical",gap:"var(--ant-margin-xxs)",align:"flex-start"},U.createElement("span",{className:i.note},v.formatMessage({id:"clusters.topology.batch.noWritableLayers"})),w&&U.createElement(ae.ZP,{type:"link",size:"small",disabled:n,style:{padding:0},onClick:w},v.formatMessage({id:"clusters.topology.mapping.title"})))),Q&&U.createElement(M.Z,{orientation:"vertical",gap:"small",className:i.information},b&&E&&L!==void 0&&t.length>0&&U.createElement("span",{className:i.summary},v.formatMessage({id:L===null?"clusters.topology.batch.clearSummary":"clusters.topology.batch.summary"},{count:t.length,field:b.label,value:L??""})),L===null&&r.length>0&&U.createElement("span",{className:i.summary},v.formatMessage({id:"clusters.topology.batch.clearExisting"},{count:r.length,names:S(r)})),L===null&&U.createElement("span",{className:i.note},v.formatMessage({id:"clusters.topology.batch.clearHint"})),P.length>0&&U.createElement(M.Z,{gap:"small",align:"baseline",className:i.warning},U.createElement(st.Z,null),U.createElement("span",null,v.formatMessage({id:"clusters.topology.batch.overwrite"},{count:P.length,names:S(P)}))),h.length>0&&U.createElement(M.Z,{gap:"small",align:"baseline",className:i.warning},U.createElement(st.Z,null),U.createElement("span",null,v.formatMessage({id:"clusters.topology.batch.overwriteAuto"},{count:h.length,field:(b==null?void 0:b.label)||""}))))))};var Wa=m(99499),Ba=m(38070),$a=m(81074),Ha=m(39383),ja=m(30967),j=m(75271);const Va=3,Te="tree",Ua=(0,se.kc)(({css:e})=>({tree:e`
    .ant-tree-treenode {
      width: 100%;
      padding-block: 0;
      border-radius: var(--ant-border-radius);
      &:hover {
        background: var(--ant-control-item-bg-hover);
        > .ant-tree-node-content-wrapper {
          background: transparent;
        }
      }
    }
    .ant-tree-node-content-wrapper {
      flex: 1;
      min-width: 0;
      padding-block: var(--ant-padding-xs);
    }
    .ant-tree-switcher {
      line-height: calc(
        var(--ant-control-height-sm) + 2 * var(--ant-padding-xs)
      );
      &::before {
        height: 100%;
      }
    }
    .ant-tree-indent-unit {
      position: relative;
      height: 100%;
      &::before {
        content: '';
        position: absolute;
        inset-block-start: 0;
        inset-block-end: calc(-0.5 * var(--ant-padding-xs));
        inset-inline-start: 50%;
        border-inline-start: 1px solid var(--ant-color-border-secondary);
        pointer-events: none;
      }
      &:last-child::after {
        content: '';
        position: absolute;
        inset-block-start: 50%;
        inset-inline-start: 50%;
        width: 50%;
        border-block-start: 1px solid var(--ant-color-border-secondary);
        pointer-events: none;
      }
    }
    .ant-tree-indent:not(:empty) + .ant-tree-switcher::after {
      content: '';
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: 0;
      width: calc(50% - var(--ant-font-size-sm) / 2);
      border-block-start: 1px solid var(--ant-color-border-secondary);
      pointer-events: none;
    }
    .ant-tree-indent:not(:empty) + .ant-tree-switcher-noop::after {
      width: 100%;
    }
    .row {
      width: 100%;
      min-width: 0;
    }
    .label {
      flex-shrink: 0;
    }
    .meta {
      color: var(--ant-color-text-tertiary);
      font-size: 12px;
      white-space: nowrap;
    }
    .tail {
      margin-inline-start: auto;
      min-width: 0;
      color: var(--ant-color-text-tertiary);
      font-size: 12px;
      white-space: nowrap;
    }
    .why {
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      pointer-events: none;
    }
    .ant-tree-treenode:hover > .ant-tree-node-content-wrapper .why,
    .ant-tree-treenode:focus-within > .ant-tree-node-content-wrapper .why,
    &:focus-within
      .ant-tree-treenode-active
      > .ant-tree-node-content-wrapper
      .why {
      opacity: 1;
      pointer-events: auto;
    }
    @media (hover: none) {
      .why {
        opacity: 1;
        pointer-events: auto;
      }
    }
    .warn {
      color: var(--ant-color-warning);
    }
    .info {
      color: var(--ant-color-text-tertiary);
      cursor: help;
      &:focus-visible {
        outline: 2px solid var(--ant-color-primary-border);
        outline-offset: 2px;
        border-radius: var(--ant-border-radius-sm);
      }
    }
    .host {
      cursor: pointer;
      &:hover {
        color: var(--ant-color-primary);
      }
    }
  `,hint:e`
    overflow-wrap: anywhere;
  `,keys:e`
    margin: 0;
    padding-inline-start: var(--ant-padding);
    list-style-type: disc;
    li + li {
      margin-block-start: var(--ant-margin-xxs);
    }
  `}));var Ga=({toolbarContainer:e,view:t,fields:s,workers:l,grouping:u,onGroupingChange:c,onHostClick:k})=>{const w=(0,ee.useIntl)(),{styles:v}=Ua(),[i,n]=(0,y.useState)(null),[d,o]=(0,y.useState)(new Set),f=new Map(l.map(a=>[a.id,a])),Z=a=>{const K=s.find(X=>X.id===a);if(K)return K.label;const W=t.layers.find(X=>X.id===a);return(0,ye.SC)(w,W)||a},x=a=>w.formatMessage({id:"clusters.topology.preview.capacity"},{workers:a.length,gpus:a.reduce((K,W)=>K+(W.gpus||0),0),free:a.reduce((K,W)=>K+(W.free_gpus||0),0)}),L=(a,K)=>a.every(W=>{var X;return qe((X=W.location)==null?void 0:X[K])}),N=a=>{var K;return((K=t.layers.find(W=>W.id===a))==null?void 0:K.label_keys)||[]},b=a=>N(a).length?void 0:w.formatMessage({id:"clusters.topology.cell.noKeys.tips"}),E=(a,K)=>{const W=new Map,X=[];K.forEach(le=>{var J,We;const xe=(We=(J=le.location)==null?void 0:J[a])==null?void 0:We.value;if(!xe){X.push(le);return}W.set(xe,[...W.get(xe)||[],le])});const Ne=Array.from(W.entries()).sort((le,J)=>le[0].localeCompare(J[0])).map(([le,J])=>({key:`${a}:${le}`,label:j.createElement(j.Fragment,null,Z(a),L(J,a)&&j.createElement(De.Z,{className:"text-tertiary"})),workers:J}));return X.length&&Ne.push({key:`${a}:<unfilled>`,label:Z(a),workers:X,unfilledField:a,why:b(a)}),Ne},F=(a,K)=>{const W=`${K}/${a.layer}:${a.name}`,X=(a.children||[]).filter(J=>J.layer!==ue.ol).map(J=>F(J,W)).filter(Boolean),le=[...(a.children||[]).filter(J=>J.layer===ue.ol).flatMap(J=>J.worker_ids||[]).map(J=>f.get(J)).filter(Boolean),...X.flatMap(J=>J.workers)];return le.length?{key:W,label:Z(a.layer),workers:le,unfilledField:a.unclassified?a.layer:void 0,why:a.unclassified?b(a.layer):void 0,children:X.length?X:void 0}:null},g=u===Te,D=t.tree,P=t.layers.find(a=>a.active&&a.id!==ue.ol),h=g?((D==null?void 0:D.children)||[]).filter(a=>a.layer!==ue.ol).map(a=>F(a,"")).filter(Boolean):E(u,l),r=g?((D==null?void 0:D.children)||[]).filter(a=>a.layer===ue.ol).flatMap(a=>a.worker_ids||[]).map(a=>f.get(a)).filter(Boolean):[],S=new Set(h.flatMap(a=>a.workers.map(K=>K.id))),C=g&&P?l.filter(a=>!S.has(a.id)):[];C.length&&h.push({key:`${P.id}:<stranded>`,label:Z(P.id),workers:C,unfilledField:P.id,why:b(P.id)});const p=new Set(C.map(a=>a.id)),T=C.length?r.filter(a=>!p.has(a.id)):r,$=(a,K)=>({key:`${K}/host:${a.id}`,isLeaf:!0,selectable:!1,title:j.createElement(M.Z,{component:"span",align:"center",gap:12,className:"row host",onClick:()=>k(a)},j.createElement(rt.Z,{ghost:!0,title:`${a.name} \xB7 ${Fe.S7[a.state]||a.state}`,minWidth:20,showTitle:!0},j.createElement(St.Z,{statusValue:{status:Fe.i7[a.state]||"inactive",text:a.name}})),j.createElement("span",{className:"meta"},w.formatMessage({id:"clusters.topology.tree.hostCapacity"},{gpus:a.gpus,free:a.free_gpus})))}),Q=(a,K)=>{const W=d.has(K)?a:a.slice(0,Va),X=W.map(Ne=>$(Ne,K));return W.length<a.length&&X.push({key:`${K}/more`,isLeaf:!0,selectable:!1,title:j.createElement(ae.ZP,{type:"link",size:"small",style:{padding:0},onClick:()=>o(new Set([...d,K]))},w.formatMessage({id:"clusters.topology.tree.more"},{count:a.length-W.length}))}),X},z=w.formatMessage({id:"clusters.topology.tree.unmatched.tips"}),A=w.formatMessage({id:"clusters.topology.tree.candidateKeys"}),H=a=>{const K=a.unfilledField?N(a.unfilledField):[],W=j.createElement(M.Z,{component:"span",align:"center",gap:12,className:"row"},j.createElement(M.Z,{component:"span",align:"center",gap:6,className:"label"},a.unfilledField&&(K.length?j.createElement(ge.Z,{trigger:["hover","focus"],title:j.createElement(M.Z,{orientation:"vertical",gap:"small",className:v.hint},j.createElement("span",null,z),j.createElement(M.Z,{orientation:"vertical",gap:"var(--ant-margin-xxs)"},j.createElement("span",null,A),j.createElement("ul",{className:v.keys},K.map(X=>j.createElement("li",{key:X},X)))))},j.createElement(Wa.Z,{className:"info",tabIndex:0,"aria-label":`${z} ${A}\uFF1A${K.join(", ")}`})):j.createElement(st.Z,{className:"warn"})),a.label),!a.unfilledField&&j.createElement("span",{className:"meta"},x(a.workers)),a.why&&j.createElement("span",{className:"tail why"},a.why));return{key:a.key,selectable:!1,title:W,children:a.children?a.children.map(H):Q(a.workers,a.key)}},ne=[{key:"root",selectable:!1,title:j.createElement(M.Z,{component:"span",align:"center",gap:12,className:"row"},j.createElement("span",{className:"label"},w.formatMessage({id:"clusters.topology.cluster"})),j.createElement("span",{className:"meta"},x(l))),children:[...h.map(H),...Q(T,"root")]}],te=["root"],ie=a=>a.forEach(K=>{te.push(K.key),K.children&&ie(K.children)});ie(h);const ce=i??te,fe=new Set(ce),pe=te.every(a=>fe.has(a)),Se=h.length?["root"]:[],ke=w.formatMessage({id:pe?"clusters.topology.tree.collapseAll":"clusters.topology.tree.expandAll"}),O=[{value:Te,label:w.formatMessage({id:"clusters.topology.tree.byLayer"})}];return u!==Te&&O.push({value:u,label:w.formatMessage({id:"clusters.topology.tree.byField"},{field:Z(u)})}),j.createElement(M.Z,{orientation:"vertical",gap:12},O.length>1&&j.createElement(it.Z,{size:"small",value:u,options:O,onChange:a=>c(a)}),e&&(0,ja.createPortal)(j.createElement(ae.ZP,{icon:pe?j.createElement(Ba.Z,null):j.createElement($a.Z,null),disabled:!l.length,onClick:()=>n(pe?Se:te)},ke),e),l.length?j.createElement(Ha.Z,{className:v.tree,treeData:ne,blockNode:!0,selectable:!1,expandedKeys:ce,onExpand:a=>n(a)}):j.createElement(Ae.Z,{image:Ae.Z.PRESENTED_IMAGE_SIMPLE,description:w.formatMessage({id:"clusters.topology.preview.noWorkers"})}))},B=m(75271);const Xa=1280,Ja=1080,Ya=40,Qa=(0,se.kc)(({css:e})=>({root:e`
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
  `,fixed:e`
    flex-shrink: 0;
    padding-inline: 24px;
  `,body:e`
    flex: 1;
    min-height: 0;
    padding-inline: 24px;
    overflow: auto;
  `,title:e`
    min-width: 0;
    .label {
      flex-shrink: 0;
      white-space: nowrap;
    }
    .subtitle {
      min-width: 0;
      font-size: var(--ant-font-size-sm);
      font-weight: 400;
      color: var(--ant-color-text-secondary);
      border-radius: 4px;
    }
    .previewing {
      flex-shrink: 0;
      color: var(--ant-color-primary);
      font-weight: 400;
      font-size: 12px;
    }
  `}));var qa=({open:e,clusterId:t,clusterName:s,onClose:l})=>{var u;const c=(0,ee.useIntl)(),{styles:k}=Qa(),{size:w}=(0,Ve.Z)(),v=Ma({clusterId:t}),i=Sa({clusterId:t,open:e,onWrite:()=>v.active&&v.rerun()}),n=v.preview??i.topology,d=wa(t),[o,f]=(0,y.useState)("table"),[Z,x]=(0,y.useState)(null),[L,N]=(0,y.useState)(""),[b,E]=(0,y.useState)([]),[F,g]=(0,y.useState)(Te),[D,P]=(0,y.useState)(ue.Ox),[h,r]=(0,y.useState)(!1),[S,C]=(0,y.useState)(!1),[p,T]=(0,y.useState)(()=>({open:!1,context:null,value:ot([])})),$=(0,y.useRef)(null),Q=(0,y.useRef)(null),z=(0,y.useRef)(null),A=(0,Dt.Z)(z),H=(0,y.useRef)(!1),ne=()=>{var R;return(R=Q.current)==null?void 0:R.closest(".ant-drawer-section")};(0,y.useEffect)(()=>{if(!e){v.reset(),N(""),E([]),g(Te),r(!1),C(!1),T({open:!1,context:null,value:ot([])}),H.current=!1;return}},[e]);const te=R=>{f(R),r(!1)},ie=n?At(c,n):[],ce=ie.filter(d.isShown),fe=ie.filter(R=>!R.disabled),pe=(n==null?void 0:n.workers)||[],Se=L.trim().toLowerCase(),ke=pe.filter(R=>!Se||R.name.toLowerCase().includes(Se)),O=pe.filter(R=>b.includes(R.id)),a=(R,G,q)=>G.length===1?q?c.formatMessage({id:"clusters.topology.toast.setOne"},{host:G[0].name,field:R.label,value:q}):c.formatMessage({id:"clusters.topology.toast.clearedOne"},{host:G[0].name,field:R.label}):q?c.formatMessage({id:"clusters.topology.toast.set"},{count:G.length,field:R.label,value:q}):c.formatMessage({id:"clusters.topology.toast.cleared"},{count:G.length,field:R.label}),K=async(R,G,q)=>{P(R.id);const de=H.current?"":c.formatMessage({id:"clusters.topology.toast.firstWrite"});await i.assign([{worker_ids:G.map(ze=>ze.id),layer:R.id,value:q}],a(R,G,q)+de),H.current=!0},W=async(R,G)=>{const q=fe.find(de=>de.id===R);if(!(!q||!he(q)||!O.length)){try{await K(q,O,G)}catch(de){ve.ZP.error(de==null?void 0:de.message);return}r(!1)}},X=R=>{var G,q;return ve.ZP.error(((q=(G=R==null?void 0:R.response)==null?void 0:G.data)==null?void 0:q.message)||c.formatMessage({id:"clusters.topology.save.failed"}))},Ne=async()=>{if(!(!t||!i.topology))try{const R=await mt(t),G=Ie(c,i.topology,R.cluster.topology).chain;T({open:!0,context:R,value:ot(G)})}catch(R){X(R)}},le=async R=>{if(!p.context||!i.topology)return;const{cluster:G}=p.context,q=gt(R.name,R.labelKeys),de=ft(Ie(c,i.topology,G.topology),q,R.index);try{await pt(G,Le(de,G.topology))}catch(ze){X(ze);return}T(ze=>({...ze,open:!1})),d.setShown(q.id,!0),i.refresh()},J=p.context&&i.topology?Ie(c,i.topology,p.context.cluster.topology).chain:[],We=[c.formatMessage({id:"clusters.topology.field.host"}),ue.nb],xe=w.width<Xa?"100%":Ja,_a=B.createElement(M.Z,{component:"span",align:"center",gap:"small",className:k.title,style:{maxWidth:typeof xe=="number"?xe-104:"calc(100vw - 104px)"}},B.createElement("span",{className:"label"},c.formatMessage({id:"clusters.topology.title"})),s&&B.createElement(Ue.Z,{variant:"outlined",className:"subtitle"},B.createElement(rt.Z,{ghost:!0,minWidth:0},s)),v.active&&B.createElement("span",{className:"previewing"},c.formatMessage({id:"clusters.topology.previewing"})));return B.createElement("div",null,B.createElement(It.Z,{title:_a,open:e,onClose:l,keyboard:!1,destroyOnHidden:!0,styles:{wrapper:{width:xe},body:{paddingBlock:0,overflow:"hidden"}}},B.createElement("div",{ref:Q,className:k.root,onKeyDown:R=>{var G,q;const de=R.target.tagName;R.key==="/"&&de!=="INPUT"&&de!=="TEXTAREA"&&(R.preventDefault(),(q=(G=$.current)==null?void 0:G.focus)==null||q.call(G))}},B.createElement(M.Z,{orientation:"vertical",gap:12,className:k.fixed,style:{paddingBlock:12}},B.createElement(M.Z,{align:"center",gap:12,wrap:!0},B.createElement(Ge.default,{ref:$,prefix:B.createElement($e.Z,{style:{color:"var(--ant-color-text-placeholder)"}}),allowClear:!0,style:{width:300,maxWidth:"100%"},placeholder:c.formatMessage({id:"clusters.topology.search.placeholder"}),"aria-label":c.formatMessage({id:"clusters.topology.search.placeholder"}),value:L,onChange:R=>N(R.target.value)}),B.createElement(M.Z,{align:"center",justify:"flex-end",gap:12,wrap:!0,style:{marginInlineStart:"auto",flexShrink:0,maxWidth:"100%"}},o==="tree"&&n&&B.createElement(M.Z,{ref:x,align:"center"}),B.createElement(it.Z,{value:o,onChange:R=>te(R),options:[{value:"table",icon:B.createElement(He.Z,{"aria-label":c.formatMessage({id:"clusters.topology.view.table"})}),tooltip:c.formatMessage({id:"clusters.topology.view.table"})},{value:"tree",icon:B.createElement(je.Z,{"aria-label":c.formatMessage({id:"clusters.topology.view.tree"})}),tooltip:c.formatMessage({id:"clusters.topology.view.tree"})}]}),B.createElement(xa,{disabled:!i.topology,fields:ie,isShown:d.isShown,onToggle:d.setShown,onReset:d.reset}),B.createElement(ae.ZP,{icon:B.createElement(Ce.Z,{type:"icon-layers-outlined"}),disabled:!i.topology,onClick:()=>C(!0)},c.formatMessage({id:"clusters.topology.mapping.title"})),B.createElement(ae.ZP,{type:"primary",icon:B.createElement(Ce.Z,{type:"icon-tag-outlined"}),disabled:o==="tree"||!O.length||!n,onClick:()=>r(!0)},c.formatMessage({id:"clusters.topology.batch.button"}))))),B.createElement("div",{className:k.body},i.error&&B.createElement(Ke.Z,{type:"error",showIcon:!0,message:i.error,style:{marginBottom:12}}),n?o==="tree"?B.createElement(Ga,{toolbarContainer:Z,view:n,fields:ce,workers:ke,grouping:F,onGroupingChange:g,onHostClick:R=>{N(R.name),te("table")}}):B.createElement(M.Z,{orientation:"vertical",gap:12,style:{height:"100%"}},B.createElement("div",{ref:z,style:{flex:1,minHeight:0}},B.createElement(Ka,{workers:ke,allWorkers:pe,fields:ce,selectedIds:b,onSelectionChange:R=>{E(R),r(!1)},height:Math.max(160,((A==null?void 0:A.height)||400)-Ya),onAssign:K,onBusy:R=>R?i.beginBusy():i.endBusy()}))):B.createElement(M.Z,{align:"center",justify:"center",style:{minHeight:240}},B.createElement(Xe.Z,{spinning:i.loading})))),n&&B.createElement(Aa,{open:o==="table"&&h&&O.length>0,onCancel:()=>r(!1),targets:O,allWorkers:pe,fields:fe,defaultField:D,onApply:W,onManageLayers:()=>{r(!1),C(!0)}}),t&&i.topology&&B.createElement(pa,{open:S,width:xe,getContainer:ne,clusterId:t,view:i.topology,displayed:n||i.topology,preview:v,onClose:()=>{v.reset(),C(!1)},onSaved:R=>{d.showFields(R),v.reset(),C(!1),i.refresh()}})),i.topology&&B.createElement(va,{open:p.open,value:p.value,onChange:R=>T(G=>({...G,value:R})),getContainer:ne,chain:J,reserved:We,knownKeys:((u=i.topology.vocabulary)==null?void 0:u.known_keys)||[],workerLabels:(i.topology.workers||[]).map(R=>R.labels||{}),onOk:le,onCancel:()=>T(R=>({...R,open:!1}))}))}}}]);
