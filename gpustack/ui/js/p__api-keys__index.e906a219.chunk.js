(self.webpackChunk=self.webpackChunk||[]).push([[4674],{46042:function(S,d,e){"use strict";e.d(d,{h:function(){return P},m:function(){return E}});var s=e(5390),o=e(15001),c=e(36685),r=e(75271);function P(m){const{key:O,fetchList:a,getLabel:l,getValue:k,manual:g=!0,responseType:v="array",errorMsg:i}=m,u=(0,r.useRef)(null),[_,T]=(0,r.useState)([]),{runAsync:C,loading:Z,cancel:F}=(0,o.Z)(async(B,se)=>{var le,w,p;(le=u.current)==null||le.cancel(),u.current=(0,s.$i)();const ve=await a(B,{token:(w=u.current)==null?void 0:w.token,...se||{}});return T(((p=ve.items)==null?void 0:p.map(ie=>({...ie,label:l?l(ie):ie.name,value:k?k(ie):ie.id})))||[]),v==="array"?ve.items||[]:ve},{manual:g,debounceWait:m.debounceWait||300,onSuccess:()=>{},onError:B=>{c.ZP.error((B==null?void 0:B.message)||i||`Failed to fetch ${O} list`),T([])}}),q=()=>{var B;F(),(B=u.current)==null||B.cancel()};return(0,r.useEffect)(()=>()=>{var B;F(),(B=u.current)==null||B.cancel()},[]),{loading:Z,dataList:_,cancelRequest:q,fetchData:C}}function E(m){const{key:O,fetchDetail:a,getData:l,errorMsg:k,delay:g,manual:v=!0}=m,i=(0,r.useRef)(null),[u,_]=(0,r.useState)({}),{runAsync:T,loading:C,cancel:Z}=(0,o.Z)(async(q,B)=>{var se,le;(se=i.current)==null||se.cancel(),i.current=(0,s.$i)();const w=await a(q,{token:(le=i.current)==null?void 0:le.token,...B||{}});return g&&await new Promise(p=>{setTimeout(p,g)}),_(l?l(w,q):w),w},{manual:v,onSuccess:()=>{},onError:q=>{c.ZP.error((q==null?void 0:q.message)||k||`Failed to fetch ${O} data`),_({})}}),F=()=>{var q;Z(),(q=i.current)==null||q.cancel()};return(0,r.useEffect)(()=>()=>{F()},[]),{loading:C,detailData:u,cancelRequest:F,fetchData:T}}},90693:function(S,d,e){"use strict";e.d(d,{Ej:function(){return a},PG:function(){return P.PG},Zk:function(){return O},eg:function(){return k},md:function(){return l}});var s=e(85624),o=e(95936),c=e(7056),r=e(75271),P=e(15057);const E="/request-priority-classes";async function m(g){return(0,o.request)(E,{method:"GET",params:g})}const O={DECREASE_ONLY:"DECREASE_ONLY",CEILING:"CEILING",FIXED:"FIXED"},a=[{label:"requestPriority.policy.decrease_only",value:O.DECREASE_ONLY},{label:"requestPriority.policy.ceiling",value:O.CEILING},{label:"requestPriority.policy.fixed",value:O.FIXED}],l=(g,v)=>{if(!v)return[];if(v.request_priority_policy===O.FIXED)return[];const i=v.request_priority;return i==null?[]:g.filter(u=>u.value<=i)},k=()=>{const{dataList:g,loading:v,fetchData:i}=(0,s.h)({key:"requestPriorityClasses",fetchList:m,getValue:Z=>Z.value}),u=(0,c.Z)(()=>i({page:1,perPage:200}));(0,r.useEffect)(()=>{u().catch(()=>{})},[u]);const _=(0,r.useMemo)(()=>[...g??[]].sort((Z,F)=>F.value-Z.value),[g]),T=(0,r.useMemo)(()=>new Map(_.map(Z=>[Z.id,Z])),[_]),C=(0,r.useMemo)(()=>new Map(_.map(Z=>[Z.name,Z])),[_]);return{classes:_,byId:T,byName:C,loading:v}}},41229:function(S,d,e){"use strict";var s=e(34006),o=e(94232),c=e(14792),r=e(75271);const P=({title:E,tip:m})=>r.createElement(o.Z,{size:4},r.createElement("span",null,E),r.createElement(c.Z,{title:m,placement:"top"},r.createElement(s.Z,{style:{color:"var(--ant-color-text-tertiary)"}})));d.Z=P},30193:function(S,d,e){"use strict";e.r(d),e.d(d,{default:function(){return $t}});var s=e(24265),o=e(3742),c=e(90693),r=e(40580),P=e(94414),E=e(46042),m=e(95936),O=e(79909),l=y=>{const x=(0,m.useAccess)(),{dataList:M,loading:f,fetchData:L,cancelRequest:D}=(0,E.h)({key:"userList",fetchList:O.ns,getLabel:y==null?void 0:y.getLabel,getValue:y==null?void 0:y.getValue});return{dataList:M,loading:f,fetchData:h=>{if(x.canSeeOrgAdmin)return L({...h})},cancelRequest:D}},k=e(66979),g=e(88880),v=e(32814),i=e(62873),u=e(76473),_=e(67308),T=e(43526),C=e(51559),Z=e(77345),F=e(64658),q=e(94232),B=e(77772),se=e(59362),le=e(81764),w=e.n(le),p=e(75271),ve=e(18288);const ie="/api-keys";async function Ee(y){return(0,m.request)(`${ie}`,{method:"GET",params:y})}async function Te(y){return(0,m.request)(`${ie}`,{method:"POST",data:y.data})}async function Me(y,x){return(0,m.request)(`${ie}/${y}`,{method:"PUT",data:x.data})}async function te(y){return(0,m.request)(`${ie}/${y}`,{method:"DELETE"})}var ae=e(37772),Ze=e(85775),Pe=e(51830),Le=e(50601),Ae=e(43493),xe=e(84801),Re=e(2924),H=e(68195),V=e(74330),pe=e(51218),Oe=e.n(pe);const Fe=[{label:"apikeys.form.expiration.7days",type:"day",value:7,locale:!0},{label:"apikeys.form.expiration.1month",type:"month",value:1,locale:!0},{label:"apikeys.form.expiration.6months",type:"month",value:6,locale:!0},{label:"apikeys.form.expiration.never",type:"never",value:-1,locale:!0}],He=[{label:"apikeys.accessScope.management",value:"management",description:"v2/",locale:!0},{label:"apikeys.table.bindModels",value:"inference",description:"v1/",locale:!0}];var Ve=e(44557),Be=e(8815),Ye=e(26240),Qe=e(89426),ut=e(10005),Je=e(4072),Xe=e(31985),et=e(46570),be=e(8831),ce=e(52676),je=e(21379),Se=e(56965),dt=Se.ZP.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`,tt=Se.ZP.li`
  display: flex;
  align-items: center;
  padding: 5px 12px;
  cursor: pointer;
  border-radius: 2px;
  gap: 8px;
  &:hover {
    background-color: var(--ant-control-item-bg-hover);
  }
`,nt=({maxHeight:y,dataList:x,value:M=[],onChange:f,renderTitle:L})=>{let D=I=>{let h=I.key;f(M.includes(h)?M.filter(R=>R!==h):[...M,h])};return(0,ce.jsx)(et.Z,{style:{paddingInline:0},maxHeight:y,children:(0,ce.jsx)(dt,{children:x.map(I=>(0,ce.jsxs)(tt,{selected:M.includes(I.key),onClick:()=>D(I),children:[(0,ce.jsx)(je.Z,{checked:M.includes(I.key)}),L?L(I):(0,ce.jsx)(be.Z,{ghost:!0,children:I.title})]},I.key))})})},Ne=e(79526),at=Se.ZP.div`
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius);
  overflow-y: auto;
  max-height: ${({$maxHeight:y})=>y?`${y+2}px`:"auto"};
`,t=Se.ZP.div`
  padding: 0;
`,n=Se.ZP.div`
  padding: 8px 12px 8px;
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--ant-color-split);
  background-color: var(--ant-color-fill-alter);
`,A=({height:y=300,leftWidth:x=260,options:M,value:f=[],searchPlaceholder:L,notFoundContent:D,onChange:I,styles:h})=>{let R=(0,Xe.Z)(),[oe,J]=p.useState(!1),[b,U]=p.useState(!1),[X,j]=(0,p.useState)(""),re=(0,p.useMemo)(()=>M.filter(ye=>ye.title.toLowerCase().includes(X.toLowerCase())),[M,X]),W=ye=>{j(ye.target.value)},ee=ye=>{let _e=ye.target.checked;if(U(_e),J(!1),_e){let N=M.filter(fe=>fe.title.toLowerCase().includes(X.toLowerCase())).map(fe=>fe.key);I==null||I(Array.from(new Set([...f,...N])))}else{let N=M.filter(Ce=>Ce.title.toLowerCase().includes(X.toLowerCase())).map(Ce=>Ce.key),fe=f.filter(Ce=>!N.includes(Ce));I==null||I(fe)}},De=ye=>{if(M.length===0){J(!1),U(!1);return}let _e=M.filter(fe=>fe.title.toLowerCase().includes(X.toLowerCase())).map(fe=>fe.key),N=ye.filter(fe=>_e.includes(fe));J(N.length>0&&N.length<_e.length),U(N.length===_e.length)};return(0,p.useEffect)(()=>{De(f)},[f,M]),(0,ce.jsx)(at,{$maxHeight:y,$leftWidth:x,style:h==null?void 0:h.container,children:(0,ce.jsxs)(t,{children:[(0,ce.jsxs)(n,{style:h==null?void 0:h.header,children:[(0,ce.jsxs)("span",{style:{display:"flex",alignItems:"center",gap:8,color:"var(--ant-color-text-tertiary)"},children:[(0,ce.jsx)(je.Z,{checked:b,indeterminate:oe,onChange:ee}),(0,ce.jsx)("span",{children:R.formatMessage({id:"common.select.count"},{count:f.length})})]}),(0,ce.jsx)(B.default,{prefix:(0,ce.jsx)(g.Z,{style:{color:"var(--ant-color-text-quaternary)"}}),size:"small",allowClear:!0,status:"null",placeholder:L,style:{width:300,height:32,borderRadius:4,backgroundColor:"var(--ant-color-bg-container) !important"},onChange:W})]}),re.length>0?(0,ce.jsx)(nt,{maxHeight:y-50,dataList:re,value:f,onChange:ye=>{I==null||I(ye),De(ye)}}):(0,ce.jsx)(Ne.Z,{image:Ne.Z.PRESENTED_IMAGE_SIMPLE,description:D})]})})},Y=e(46980),ue=e(19593),G=e(75271);const Ie=Se.ZP.div`
  font-weight: 500;
  margin-block: -8px 12px;
  font-size: 14px;
  margin-left: 4px;
`;var $e=({currentData:y,action:x,onValuesChange:M})=>{const f=(0,m.useIntl)(),{getRuleMessage:L}=(0,Je.Z)(),D=H.Z.useFormInstance(),I=H.Z.useWatch("allowed_model_names",D),h=H.Z.useWatch("allowed_type",D),R=H.Z.useWatch("scope",D),[oe,J]=(0,p.useState)([]),b=async()=>{var j;try{const W=(await(0,ut.kS)({page:-1})).items.map(ee=>ee.name);if(x===s.Kd.EDIT&&y){const ee=new Set([...W,...((j=y.allowed_model_names)==null?void 0:j.map(De=>De))||[]]);J(Array.from(ee).map(De=>({key:De,title:De})))}else J(W.map(ee=>({key:ee,title:ee})))}catch{}},U=j=>{const re=j.target.value;M==null||M({allowed_type:re},D.getFieldsValue())},X=j=>{};return(0,p.useEffect)(()=>{b()},[x,y]),G.createElement("div",null,G.createElement(Y.Z,null),G.createElement(Ie,null,f.formatMessage({id:"apikeys.access.permissions"})),G.createElement(H.Z.Item,{name:"scope",style:{marginBottom:8}},G.createElement(je.Z.Group,{options:He.map(j=>({label:f.formatMessage({id:j.label}),value:j.value})),onChange:X})),(R==null?void 0:R.includes("inference"))&&G.createElement("div",{style:{padding:"12px",backgroundColor:"var(--ant-color-fill-quaternary)",borderRadius:4}},G.createElement(H.Z.Item,{name:"allowed_type",noStyle:!0},G.createElement(ue.ZP.Group,{onChange:U,options:[{label:f.formatMessage({id:"apikeys.models.all"}),value:"all"},{label:f.formatMessage({id:"apikeys.models.selected"}),value:"custom"}]})),h==="custom"&&G.createElement(H.Z.Item,{name:"allowed_model_names",style:{marginBottom:0,marginTop:12},rules:[{required:h==="custom",message:L("select",f.formatMessage({id:"models.table.models"}))}]},G.createElement(A,{height:300,styles:{container:{backgroundColor:"var(--ant-color-bg-container) !important"},header:{backgroundColor:"var(--ant-color-bg-container) !important"}},searchPlaceholder:f.formatMessage({id:"common.filter.name"}),options:oe,value:I||[],notFoundContent:f.formatMessage({id:"apikeys.models.noModelsFound"}),onChange:j=>{D.setFieldsValue({allowed_model_names:j||[]}),M==null||M({allowed_model_names:j||[]},D.getFieldsValue())}}))))},vt=({action:y,currentData:x,onValuesChange:M,priorityClasses:f,owner:L})=>{const D=(0,m.useIntl)(),I=H.Z.useWatch("key_type"),h=(0,p.useMemo)(()=>{const R=(0,c.md)(f,L),oe=y===s.Kd.EDIT?x==null?void 0:x.request_priority_class_id:null;if(oe==null||R.some(b=>b.id===oe))return R;const J=f.find(b=>b.id===oe);return J?[J,...R]:R},[f,L,y,x==null?void 0:x.request_priority_class_id]);return p.createElement(p.Fragment,null,p.createElement(H.Z.Item,{name:"name",rules:[{required:!0,message:D.formatMessage({id:"common.form.rule.input"},{name:D.formatMessage({id:"common.table.name"})})}]},p.createElement(xe.Z.Input,{trim:!0,disabled:y===s.Kd.EDIT,label:D.formatMessage({id:"common.table.name"}),required:!0})),p.createElement(Ve.Z,{name:"CreateOrgScopeField",context:{action:y,allowPersonal:!0,allowGlobal:!0,globalLabelId:"scope.global"}}),p.createElement(H.Z.Item,{name:"expires_in",rules:[{required:!0,message:D.formatMessage({id:"common.form.rule.select"},{name:D.formatMessage({id:"apikeys.form.expiretime"})})}]},p.createElement(Be.Z,{disabled:y===s.Kd.EDIT,options:Fe,label:D.formatMessage({id:"apikeys.form.expiretime"}),required:!0})),h.length>0&&p.createElement(H.Z.Item,{name:"request_priority_class_id"},p.createElement(Be.Z,{allowClear:!0,optionLabelProp:"label",label:D.formatMessage({id:"apikeys.form.requestPriorityClass"}),description:D.formatMessage({id:"apikeys.form.requestPriorityClass.description"})},h.map(R=>p.createElement(Qe.default.Option,{value:R.id,key:R.id,label:`${(0,c.PG)(R.name)} (${R.value})`},(0,c.PG)(R.name)," (",R.value,")")))),p.createElement(H.Z.Item,{name:"description",rules:[{required:!1}]},p.createElement(xe.Z.TextArea,{scaleSize:!0,label:D.formatMessage({id:"common.table.description"})})),y===s.Kd.CREATE&&p.createElement(p.Fragment,null,p.createElement(H.Z.Item,{name:"key_type",initialValue:"auto"},p.createElement(Be.Z,{options:[{label:D.formatMessage({id:"apikeys.type.auto"}),value:"auto"},{label:D.formatMessage({id:"apikeys.type.custom"}),value:"custom"}],label:D.formatMessage({id:"common.table.type"})})),I==="custom"&&p.createElement(H.Z.Item,{name:"custom",rules:[{required:!0,message:D.formatMessage({id:"common.form.rule.input"},{name:D.formatMessage({id:"apikeys.table.key"})})}]},p.createElement(Ye.Z,{trim:!0,required:!0,autoComplete:"new-password",label:D.formatMessage({id:"apikeys.table.key"})}))),p.createElement($e,{currentData:x,action:y,onValuesChange:M}))},de=e(75271);const mt={padding:"16px 24px 8px",display:"flex",justifyContent:"flex-end"};var ht=({title:y,action:x,open:M,currentData:f,priorityClasses:L,owner:D,onOk:I,onCancel:h})=>{const[R]=H.Z.useForm(),oe=(0,m.useIntl)(),[J,b]=(0,p.useState)(!1),[U,X]=(0,p.useState)(""),{loading:j,guard:re,run:W,release:ee}=(0,ae.Z)(),[De,ye]=(0,p.useState)(!1),_e=(0,p.useRef)({}),N=$=>{const z=$;if(z===-1)return 0;const ne=Fe.find(ct=>z===ct.value),ge=Oe()().add(ne==null?void 0:ne.value,`${ne==null?void 0:ne.type}`),it=Oe()();return ge.diff(it,"second")},fe=$=>{const z=Oe()($.created_at),ne=Oe()($.expires_at);if(!$.expires_at)return-1;const ge=ne.diff(z,"day");return ge<10?7:ge<60?1:6},Ce=async $=>{const z={...$,expires_in:N($.expires_in)},ne=await Te({data:z});if(I(),$.custom){h();return}X(ne.value),b(!0)},st=async $=>{await Me(f==null?void 0:f.id,{data:$}),I(),h()},ke=async $=>{await W(async()=>{var z;try{const ne=x===s.Kd.EDIT&&(!("request_priority_class_id"in $)||($.request_priority_class_id??null)===((f==null?void 0:f.request_priority_class_id)??null)),ge=w().omit({...w().omit($,["allowed_type"]),request_priority_class_id:$.request_priority_class_id??null,allowed_model_names:$.allowed_type==="all"||!((z=$.scope)!=null&&z.includes("inference"))?[]:$.allowed_model_names||[]},ne?["request_priority_class_id"]:[]);x===s.Kd.CREATE?await Ce(ge):x===s.Kd.EDIT&&(f!=null&&f.id)&&await st({...w().omit(ge,["expires_in"])})}catch{}})},We=()=>{re(()=>R.submit())},Ge=()=>{h()},lt=$=>{b(!1)},ze=($,z)=>{if(w().isArray($)&&w().isArray(z))return w().isEmpty(w().xor($,z))},he=async($,z)=>{const ne=_e.current;await new Promise(ge=>{setTimeout(ge,100)}),w().isEqualWith(ne,w().pick(z,Object.keys(ne)),ze)?ye(!1):ye(!0)},qe=()=>{var $;if(x===s.Kd.CREATE&&M&&R.setFieldsValue({expires_in:1}),x===s.Kd.EDIT&&f&&M){fe(f);const z=($=f.scope)==null?void 0:$.includes("*"),ne=z?["management","inference"]:f.scope,ge=z?[]:f.allowed_model_names||[];R.setFieldsValue({name:f.name,description:f.description,scope:ne,allowed_type:ge.length?"custom":"all",expires_in:fe(f),allowed_model_names:ge,request_priority_class_id:f.request_priority_class_id??null})}_e.current={allowed_type:R.getFieldValue("allowed_type"),allowed_model_names:R.getFieldValue("allowed_model_names")}};return(0,p.useEffect)(()=>{M?qe():(ye(!1),_e.current={})},[M]),de.createElement(Ze.Z,{title:J?oe.formatMessage({id:"apikeys.title.save"}):y,open:M,onClose:h,afterOpenChange:lt,destroyOnHidden:!0,closeIcon:!1,mask:{closable:!1},keyboard:!1,styles:{wrapper:{width:600}},footer:!1},de.createElement(Pe.Z,{styles:{container:{paddingBlock:0}},footer:J?de.createElement(de.Fragment,null,de.createElement(Ae.Z,{onOk:Ge,onCancel:h,loading:j,okText:oe.formatMessage({id:"common.button.done"}),showCancelBtn:!1,style:mt})):de.createElement(de.Fragment,null,De&&de.createElement("div",{style:{marginInline:24,paddingTop:8}},de.createElement(Le.Z,{type:"warning",contentStyle:{paddingInline:0},message:oe.formatMessage({id:"models.button.accessSettings.tips"})})),de.createElement(Ae.Z,{onOk:We,onCancel:h,loading:j,style:mt}))},de.createElement(H.Z,{name:"addAPIKey",form:R,onFinish:ke,onFinishFailed:ee,preserve:!1,initialValues:{allowed_type:"all",scope:["inference"],allowed_model_names:[]}},!J&&de.createElement(vt,{action:x,currentData:f,priorityClasses:L,owner:D,onValuesChange:he}),J&&x===s.Kd.CREATE&&de.createElement(H.Z.Item,null,de.createElement("div",null,de.createElement(V.Z,{variant:"filled",color:"error",style:{padding:"6px 8px",marginBottom:16,width:"100%"}},oe.formatMessage({id:"apikeys.table.save.tips"}))),de.createElement(xe.Z.Input,{label:oe.formatMessage({id:"apikeys.form.apikey"}),value:U,addAfter:de.createElement(Re.Z,{text:U,shape:"default",size:"middle",type:"text"})})))))},Et=e(41229),_t=e(76438),Mt={icon:{tag:"svg",attrs:{viewBox:"64 64 896 896",focusable:"false"},children:[{tag:"path",attrs:{d:"M924.8 385.6a446.7 446.7 0 00-96-142.4 446.7 446.7 0 00-142.4-96C631.1 123.8 572.5 112 512 112s-119.1 11.8-174.4 35.2a446.7 446.7 0 00-142.4 96 446.7 446.7 0 00-96 142.4C75.8 440.9 64 499.5 64 560c0 132.7 58.3 257.7 159.9 343.1l1.7 1.4c5.8 4.8 13.1 7.5 20.6 7.5h531.7c7.5 0 14.8-2.7 20.6-7.5l1.7-1.4C901.7 817.7 960 692.7 960 560c0-60.5-11.9-119.1-35.2-174.4zM761.4 836H262.6A371.12 371.12 0 01140 560c0-99.4 38.7-192.8 109-263 70.3-70.3 163.7-109 263-109 99.4 0 192.8 38.7 263 109 70.3 70.3 109 163.7 109 263 0 105.6-44.5 205.5-122.6 276zM623.5 421.5a8.03 8.03 0 00-11.3 0L527.7 506c-18.7-5-39.4-.2-54.1 14.5a55.95 55.95 0 000 79.2 55.95 55.95 0 0079.2 0 55.87 55.87 0 0014.5-54.1l84.5-84.5c3.1-3.1 3.1-8.2 0-11.3l-28.3-28.3zM490 320h44c4.4 0 8-3.6 8-8v-80c0-4.4-3.6-8-8-8h-44c-4.4 0-8 3.6-8 8v80c0 4.4 3.6 8 8 8zm260 218v44c0 4.4 3.6 8 8 8h80c4.4 0 8-3.6 8-8v-44c0-4.4-3.6-8-8-8h-80c-4.4 0-8 3.6-8 8zm12.7-197.2l-31.1-31.1a8.03 8.03 0 00-11.3 0l-56.6 56.6a8.03 8.03 0 000 11.3l31.1 31.1c3.1 3.1 8.2 3.1 11.3 0l56.6-56.6c3.1-3.1 3.1-8.2 0-11.3zm-458.6-31.1a8.03 8.03 0 00-11.3 0l-31.1 31.1a8.03 8.03 0 000 11.3l56.6 56.6c3.1 3.1 8.2 3.1 11.3 0l31.1-31.1c3.1-3.1 3.1-8.2 0-11.3l-56.6-56.6zM262 530h-80c-4.4 0-8 3.6-8 8v44c0 4.4 3.6 8 8 8h80c4.4 0 8-3.6 8-8v-44c0-4.4-3.6-8-8-8z"}}]},name:"dashboard",theme:"outlined"},Pt=Mt,xt=e(93102);function ot(){return ot=Object.assign?Object.assign.bind():function(y){for(var x=1;x<arguments.length;x++){var M=arguments[x];for(var f in M)Object.prototype.hasOwnProperty.call(M,f)&&(y[f]=M[f])}return y},ot.apply(this,arguments)}const Ot=(y,x)=>p.createElement(xt.Z,ot({},y,{ref:x,icon:Pt}));var bt=p.forwardRef(Ot),ft=e(64472),Dt=e(61621),pt=e(73501),It=e(77551),Ct=e(14792),Tt=e(39232),rt=e(75271),At=({classId:y,effectiveClassId:x,classes:M})=>{const f=x===void 0?y:x,L=f==null||M==null?void 0:M.get(f);return L?rt.createElement(pt.Z,{color:(0,Tt.Yx)(L.value),style:{marginInlineEnd:0}},(0,c.PG)(L.name)," (",L.value,")"):rt.createElement(rt.Fragment,null,"-")},Q=e(75271),Lt=({handleSelect:y,sortOrder:x,showCreator:M,priorityClasses:f,fixedPolicyOwner:L,configActions:D=[],onConfigAction:I})=>{const h=(0,m.useIntl)(),R=(0,_t.u)("apiKeys"),oe=(0,p.useMemo)(()=>{const J=[{label:"common.button.edit",key:"edit",icon:ft.Z.EditOutlined,priority:10},{label:"common.button.delete",key:"delete",icon:ft.Z.DeleteOutlined,props:{danger:!0},priority:20}],b=D.map(W=>({label:W.labelId,key:W.key,icon:W.icon,priority:W.priority??100,props:W.danger?{danger:!0}:void 0,onClick:ee=>I==null?void 0:I(W.key,ee)})),U=new Set(D.map(W=>W.key)),X=h.formatMessage({id:"common.enterprise.feature"}),j=W=>Q.createElement(Ct.Z,{title:X,placement:"left"},Q.createElement("span",{style:{display:"inline-block"}},h.formatMessage({id:W}))),re=[];return U.has("ipConfig")||re.push({key:"ipConfig",label:j("apikeys.button.ipConfig"),locale:!1,icon:Q.createElement(u.Z,{type:"icon-safe-ip"}),disabled:!0,priority:12}),U.has("quotaLimit")||re.push({key:"quotaLimit",label:j("quotaLimits.button.title"),locale:!1,icon:Q.createElement(bt,null),disabled:!0,priority:14}),[...J,...b,...re].sort((W,ee)=>W.priority-ee.priority)},[h,D,I]);return(0,p.useMemo)(()=>{const J=R.map(b=>({title:h.formatMessage({id:b.titleId}),dataIndex:b.key,key:b.key,minWidth:120,render:(U,X)=>b.render(X)}));return[{title:h.formatMessage({id:"common.table.name"}),dataIndex:"name",key:"name",hideable:!1,minWidth:160,sorter:(0,o.Gi)(1),render:(b,U)=>Q.createElement("span",{className:"flex items-center gap-8",style:{maxWidth:"100%"}},Q.createElement(be.Z,{ghost:!0,title:b},Q.createElement("span",{className:"text-primary"},b)),U.is_custom&&Q.createElement(Dt.Z,null,h.formatMessage({id:"playground.params.custom"})))},...J,{title:h.formatMessage({id:"apikeys.table.key"}),dataIndex:"masked_value",key:"masked_value",minWidth:140,render:b=>Q.createElement(be.Z,{ghost:!0},b||"-")},{title:h.formatMessage({id:"apikeys.form.expiretime"}),dataIndex:"expires_at",key:"expires_at",minWidth:150,sorter:(0,o.Gi)(2),render:b=>Q.createElement(be.Z,{ghost:!0},b?Oe()(b).format("YYYY-MM-DD HH:mm:ss"):h.formatMessage({id:"apikeys.form.expiration.never"}))},{title:h.formatMessage({id:"apikeys.access.permissions"}),dataIndex:"allowed_model_names",key:"allowed_model_names",minWidth:160,render:(b,U)=>{var X,j,re,W,ee;return Q.createElement("div",{className:"flex-column gap-4",style:{maxWidth:"100%"}},(((X=U.scope)==null?void 0:X.includes("management"))||((j=U.scope)==null?void 0:j.includes("*")))&&Q.createElement(be.Z,{ghost:!0},h.formatMessage({id:"apikeys.accessScope.management"})),(((re=U.scope)==null?void 0:re.includes("inference"))||((W=U.scope)==null?void 0:W.includes("*")))&&Q.createElement(pt.Z,null,Q.createElement(be.Z,{ghost:!0},(ee=U.allowed_model_names)!=null&&ee.length?U.allowed_model_names.join(", "):h.formatMessage({id:"apikeys.models.all"}))))}},{title:Q.createElement(Et.Z,{title:h.formatMessage({id:"apikeys.table.requestPriority"}),tip:h.formatMessage({id:"apikeys.table.requestPriority.tips"})}),dataIndex:"request_priority_class_id",key:"request_priority_class_id",minWidth:170,render:(b,U)=>Q.createElement(At,{classId:b,effectiveClassId:L&&(!M||U.user_name===L.userName)?L.classId:void 0,classes:f})},{title:h.formatMessage({id:"common.table.description"}),dataIndex:"description",key:"description",minWidth:140,render:b=>Q.createElement(be.Z,{ghost:!0},b)},{title:h.formatMessage({id:"common.table.creator"}),dataIndex:"user_name",key:"user_name",minWidth:120,hidden:!M,render:b=>Q.createElement(be.Z,{ghost:!0},b||"-")},{title:h.formatMessage({id:"common.table.createTime"}),dataIndex:"created_at",key:"created_at",minWidth:160,sorter:(0,o.Gi)(3),render:b=>Q.createElement(be.Z,{ghost:!0},Oe()(b).format("YYYY-MM-DD HH:mm:ss"))},{title:h.formatMessage({id:"common.table.operation"}),key:"operation",dataIndex:"operation",hideable:!1,resizable:!1,width:150,render:(b,U)=>Q.createElement(It.Z,{items:oe,onSelect:(X,j)=>y(X,U,j)})}]},[h,M,f,L,y,oe,R])},Rt=e(19486),St=e(75271);const kt=()=>{var y,x;return((x=(y=(0,Rt.DA)())==null?void 0:y.apiKeys)==null?void 0:x.configActions)??[]},Zt=({action:y,registerController:x,onOk:M})=>{const f=y.useCreate();(0,p.useEffect)(()=>{x(y.key,f)},[y.key,f,x]);const L=y.form;return St.createElement(L,{open:f.openModalStatus.open,apiKey:f.openModalStatus.currentData,onClose:f.closeModal,onOk:M})};var me=e(75271),$t=()=>{var y;const M=!!(0,m.useAccess)().canSeeOrgAdmin,{TABLE_SORT_DIRECTIONS:f,dataSource:L,rowSelection:D,queryParams:I,sortOrder:h,modalRef:R,handleDelete:oe,handleDeleteBatch:J,fetchData:b,handlePageChange:U,handleTableChange:X,handleQueryChange:j,handleSearch:re,handleNameChange:W}=(0,r.Z)({key:o.ue.APIKeys,fetchAPI:Ee,deleteAPI:te,contentForDelete:"apikeys.table.apikeys",defaultQueryParams:{user_id:M?"*":void 0}}),{dataList:ee,fetchData:De,cancelRequest:ye}=l({getLabel:K=>(0,k.$)(K).label,getValue:K=>K.id}),_e=(0,p.useMemo)(()=>ee.map(K=>({...K,...(0,k.$)(K)})),[ee]),N=(0,m.useIntl)(),fe=(0,p.useMemo)(()=>kt(),[]),Ce=(0,p.useRef)({}),st=(0,p.useCallback)((K,we)=>{Ce.current[K]=we},[]),[ke,We]=(0,p.useState)({open:!1,action:s.Kd.CREATE,title:"",currentData:null});(0,p.useEffect)(()=>(De({page:-1,scope:"current_org"}),()=>{ye()}),[]);const Ge=()=>{We({open:!0,title:N.formatMessage({id:"apikeys.button.create"}),action:s.Kd.CREATE,currentData:null})},lt=K=>{We({open:!0,title:N.formatMessage({id:"apikeys.button.edit"}),action:s.Kd.EDIT,currentData:K})},{initialState:ze}=(0,m.useModel)("@@initialState")||{},he=ze==null?void 0:ze.currentUser,{classes:qe,byId:$}=(0,c.eg)(),z=(he==null?void 0:he.request_priority)==null?void 0:qe.find(K=>K.value===he.request_priority),ne=(he==null?void 0:he.request_priority_policy)===c.Zk.FIXED,ge=(y=ke.currentData)==null?void 0:y.user_name,it=ke.action===s.Kd.CREATE||!ge||ge===(he==null?void 0:he.username)?he:_e.find(K=>K.username===ge),yt=async()=>{try{await b()}catch{}},ct=()=>{We({open:!1,title:"",action:s.Kd.CREATE,currentData:null})},wt=(0,F.Z)(async(K,we,Ke)=>{if(Ke!=null&&Ke.onClick){Ke.onClick(we);return}K==="delete"?oe(we):K==="edit"&&lt(we)}),Ut=(0,F.Z)((K,we)=>{var Ke;(Ke=Ce.current[K])==null||Ke.openModal(we)}),gt=K=>{j({user_id:K||"*"})},Kt=K=>{X({},{},K,{action:"sort"})},Bt=()=>me.createElement(i.Z,{minHeight:"calc(100vh - 300px)",loading:L.loading,loadend:L.loadend,dataSource:L.dataList,image:me.createElement(u.Z,{type:"icon-key"}),filters:{...w().omit(I,["sort_by"]),user_id:I.user_id==="*"?void 0:I.user_id},noFoundText:N.formatMessage({id:"noresult.keys.nofound"}),title:N.formatMessage({id:"noresult.keys.title"}),subTitle:N.formatMessage({id:"noresult.keys.subTitle"}),onClick:Ge,buttonText:N.formatMessage({id:"noresult.button.add"})}),jt=Lt({handleSelect:wt,sortOrder:h,showCreator:M,priorityClasses:$,fixedPolicyOwner:ne&&z&&(he!=null&&he.username)?{userName:he.username,classId:z.id}:void 0,configActions:fe,onConfigAction:Ut});return me.createElement(me.Fragment,null,me.createElement(ve.ZP,null,me.createElement(_.f8,{left:me.createElement(q.Z,null,me.createElement(B.default,{prefix:me.createElement(g.Z,{style:{color:"var(--ant-color-text-placeholder)"}}),placeholder:N.formatMessage({id:"common.filter.name"}),style:{width:300},allowClear:!0,onChange:W}),M&&me.createElement(T.Z,{allowClear:!0,showSearch:{filterOption:k.v},placeholder:N.formatMessage({id:"common.filter.byCreator"}),style:{width:230},options:_e,optionRender:P.q,onChange:gt}),me.createElement(se.ZP,{type:"text",style:{color:"var(--ant-color-text-tertiary)"},onClick:re,"aria-label":N.formatMessage({id:"common.button.refresh"}),title:N.formatMessage({id:"common.button.refresh"}),icon:me.createElement(v.Z,null)})),buttonText:N.formatMessage({id:"apikeys.button.create"}),handleSearch:re,handleDeleteByBatch:J,handleClickPrimary:Ge,handleSelectChange:gt,handleInputChange:W,rowSelection:D}),z&&me.createElement("div",{style:{marginBottom:12,color:"var(--ant-color-text-secondary)",fontSize:12}},N.formatMessage({id:"apikeys.requestPriority.current"},{name:(0,c.PG)(z.name),value:z.value,policy:N.formatMessage({id:`requestPriority.policy.${((he==null?void 0:he.request_priority_policy)??"DECREASE_ONLY").toLowerCase()}`})}),ne&&` ${N.formatMessage({id:"apikeys.requestPriority.fixedHint"})}`),me.createElement(C.Z,{tableName:o.ue.APIKeys,columns:jt,dataSource:L.dataList,rowSelection:D,loading:L.loading,loadend:L.loadend,sortDirections:f,showSorterTooltip:!1,rowKey:"id",scroll:{x:!0},onTableSort:Kt,empty:Bt(),emptyMinHeight:"calc(100vh - 300px)",pagination:{size:"middle",showSizeChanger:!0,pageSize:I.perPage,current:I.page,total:L.total,hideOnSinglePage:I.perPage===10,onChange:U}})),me.createElement(ht,{open:ke.open,action:ke.action,title:ke.title,currentData:ke.currentData,priorityClasses:qe,owner:it,onCancel:ct,onOk:yt}),me.createElement(Z.Z,{ref:R}),fe.map(K=>me.createElement(Zt,{key:K.key,action:K,registerController:st,onOk:b})))}},74674:function(S,d,e){"use strict";e.d(d,{A:function(){return o},V:function(){return s}});const s="MindIE-Motor";function o(c,r){return r!=="router"?c:c==="sgl-router"?"SGLang Router":c===s?"MindIE-Motor Coordinator":c}},10005:function(S,d,e){"use strict";e.d(d,{$s:function(){return se},BP:function(){return Z},EJ:function(){return nt},J3:function(){return ie},Kj:function(){return He},MD:function(){return Pe},NY:function(){return B},OW:function(){return Ne},PP:function(){return Ee},PS:function(){return l},PU:function(){return Fe},Pe:function(){return Qe},Pf:function(){return be},Pi:function(){return q},QB:function(){return w},Tt:function(){return je},U$:function(){return et},Y3:function(){return Oe},YZ:function(){return Ye},Yx:function(){return v},Z$:function(){return ae},Z7:function(){return H},aV:function(){return Ve},dA:function(){return ce},fZ:function(){return Be},gi:function(){return xe},hs:function(){return Te},ht:function(){return ve},iI:function(){return le},jb:function(){return tt},kS:function(){return Se},l4:function(){return p},lu:function(){return at},nb:function(){return F},qX:function(){return Xe},v8:function(){return Re},vx:function(){return Je},w0:function(){return Ae},x_:function(){return Me},xc:function(){return a}});var s=e(59050),o=e(95936),c=e(81764),r=e.n(c),P=e(10613),E=e(28567),m=e(62569),O=e(28512);const a="/models",l="/model-instances",k="/model-evaluations",g="/inference-backends/list",v="/my-models",i="/draft-models",u="/model-sets",_="/models/adapters",T="/pd-modes",C=t=>`/proxy?url=${encodeURIComponent(t)}`;async function Z(t,n){return(0,o.request)(l,{params:t,method:"GET",cancelToken:n==null?void 0:n.token})}async function F(t,n){return(0,o.request)(`${a}?${P.Z.stringify(t)}`,{method:"GET",...n})}async function q(t,n){return(0,o.request)("/gpu-devices",{method:"GET",params:t,signal:n==null?void 0:n.signal})}async function B(t,n){return(0,O.wQ)(t.data),(0,o.request)(`${a}`,{method:"POST",data:t.data,...n})}async function se(t,n){return(0,o.request)(`${a}/${t}`,{method:"DELETE",getResponse:!0,...n})}async function le(t,n){return(0,o.request)(`${a}/spanning-roles`,{method:"POST",data:t,cancelToken:n==null?void 0:n.token,skipErrorHandler:!0})}async function w(t,n){const{replicaStateOnly:A,expectedUpdatedAt:Y,...ue}=n??{};return A||(0,O.wQ)(t.data),(0,o.request)(`${a}/${t.id}`,{method:"PUT",data:t.data,...ue,...Y&&{headers:{...ue.headers,"X-GPUStack-Expected-Updated-At":Y}}})}async function p(t,n){return(0,o.request)(`${a}/${t}/restart`,{method:"POST",skipErrorHandler:!0,...n})}async function ve(t,n){return(0,o.request)(`${a}/${t}`,{method:"GET",...n})}async function ie(t,n){const A=await ve(t);return(n==="start"?(0,m.$E)(A):(0,m.kB)(A))?w({id:t,data:{...(0,c.omit)(A,["id","ready_replicas","created_at","updated_at","rowIndex"]),...n==="start"?(0,m.JL)(A):(0,m.xo)(A)}},{replicaStateOnly:!0}):null}async function Ee(t,n){return(0,o.request)(`${_}`,{params:t,cancelToken:n==null?void 0:n.token,method:"GET"})}async function Te(t,n){return(0,o.request)(`${a}/${t.id}/instances`,{method:"GET",params:t,cancelToken:n==null?void 0:n.token,signal:n==null?void 0:n.signal,timeout:n==null?void 0:n.timeout,skipErrorHandler:n==null?void 0:n.skipErrorHandler})}async function Me(t,n,A){return(0,o.request)(`${a}/${t}/cache-metrics`,{method:"GET",params:n,cancelToken:A==null?void 0:A.token,skipErrorHandler:!0})}async function te(t){return request(`${l}`,{method:"POST",data:t.data})}async function ae(t){return(0,o.request)(`${l}/${t}`,{method:"DELETE"})}async function Ze(t){return request(`${l}/${t.id}`,{method:"PUT",data:t.data})}async function Pe(t,n){return(0,o.request)(`${l}/${t}`,{method:"GET",...n})}async function Le(t,n,A){return request(`${l}/${t}/logs`,{method:"GET",params:n,...A})}async function Ae(t,n){return(0,o.request)(`${l}/${t}/log-options`,{method:"GET",...n})}async function xe(t,n){return(0,o.request)(`${l}/${t}/logs/download`,{method:"GET",responseType:"blob",getResponse:!0,skipErrorHandler:!0,params:n==null?void 0:n.params,signal:n==null?void 0:n.signal,onDownloadProgress:n==null?void 0:n.onDownloadProgress})}async function Re(t,n){return(0,o.request)(`${a}/export`,{method:"POST",data:t,responseType:"blob",getResponse:!0,skipErrorHandler:!0,signal:n==null?void 0:n.signal})}async function H(t,n){return t.dry_run||(0,O.kE)(t.content,t.versioned_pd?t.pd_plan_commits:void 0,t.versioned_pd?n==null?void 0:n.unchangedNames:void 0),(0,o.request)(`${a}/import`,{method:"POST",data:t,signal:n==null?void 0:n.signal,skipErrorHandler:!0})}const V="https://www.modelscope.cn/api/v1/dolphin/models",pe="https://modelscope.cn/api/v1/models/";async function Oe(t,n){const A=`https://huggingface.co/api/models/${t.repo}`;return(0,o.request)(C(A),{method:"GET",cancelToken:n==null?void 0:n.token})}async function Fe(t,n){var A,Y;const ue=(A=t.tags)==null?void 0:A.map($e=>({category:"tags",predicate:"contains",values:[$e]})),G=(Y=t.tasks)==null?void 0:Y.map($e=>({category:"tasks",predicate:"contains",values:[$e]})),Ie=ue!=null&&ue.length||G!=null&&G.length?{Criterion:[...ue||[],...G||[]]}:{},Ue=await fetch(C(`${V}`),{method:"PUT",signal:n==null?void 0:n.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({PageSize:10,PageNumber:1,...t,...Ie,Name:`${t.Name}`})});if(!Ue.ok)throw new Error("Network response was not ok");return Ue.json()}async function He(t,n){return(0,o.request)(C(`${pe}${t.name}`),{method:"GET",cancelToken:n==null?void 0:n.token})}async function Ve(t,n){const A=`${pe}${t.name}/repo/files?${P.Z.stringify({Revision:t.revision,Recursive:!0,Root:""})}`,Y=await fetch(C(A),{method:"GET",signal:n==null?void 0:n.signal,body:null});if(!Y.ok)throw new Error("Network response was not ok");return Y.json()}async function Be(t,n){const A=[];for await(const Y of(0,s.h1)({...t,...n,limit:t.limit||500,additionalFields:["sha","tags"],fetch(ue,G){const Ie=t.search.sort?`${ue}&sort=${t.search.sort}`:ue;try{return fetch(C(Ie),{...G,signal:n.signal})}catch{return[]}}}))A.push(Y);return A}async function Ye(t,n){const A=[];for await(const Y of(0,s.C7)({...t,recursive:!0,fetch(ue,G){try{return fetch(C(ue),{...G,signal:n==null?void 0:n.signal})}catch{return[]}}}))A.push(Y);return A}async function Qe(t,n){var A;const{repo:Y,revision:ue,path:G}=t;return await((A=await(0,s.Sv)({repo:Y,revision:ue,path:G,fetch(Ue,$e){return fetch(C(Ue),{...$e,signal:n==null?void 0:n.signal})}}))==null?void 0:A.text())}async function ut(t,n){const A=`${pe}${t.name}/resolve/master/config.json`,Y=await fetch(C(A),{method:"GET",signal:n==null?void 0:n.signal});if(!Y.ok)throw new Error("Network response was not ok");return Y.json()}async function Je(t,n){return(0,o.request)(`${u}`,{method:"GET",params:{...t,include_recipes:!0},cancelToken:n==null?void 0:n.token})}async function Xe(t,n){return(0,o.request)(`${u}/${t.id}/specs`,{method:"GET",...n,params:t})}async function et(t,n={}){const A=await(0,o.request)(`${k}`,{method:"POST",data:t,cancelToken:n.token,signal:n.signal,skipErrorHandler:n.skipErrorHandler});return{results:((A==null?void 0:A.results)||[]).map(ue=>{var G,Ie;return{...ue,cluster_id:((Ie=(G=t.model_specs)==null?void 0:G[0])==null?void 0:Ie.cluster_id)||void 0}})}}async function be(t){return(0,o.request)(g,{method:"GET",params:t})}async function ce(t){return(0,o.request)(`${E.IT}/${t}/access`,{method:"GET"})}async function je(t){return(0,o.request)(`${E.IT}/${t.id}/access`,{method:"POST",data:t.data})}async function Se(t){return(0,o.request)(`${v}?${P.Z.stringify(t)}`,{method:"GET"})}async function dt(t){return request(`${v}/${t}`,{method:"GET"})}async function tt(t){return(0,o.request)(i,{method:"GET",params:t})}async function nt(t){return(0,o.request)(`${a}/context-length`,{method:"POST",data:t})}async function Ne(){return(0,o.request)(T,{method:"GET"})}async function at(t){return(0,o.request)(`${T}/resolve`,{method:"GET",params:t})}},62569:function(S,d,e){"use strict";e.d(d,{$E:function(){return c},JL:function(){return E},aV:function(){return P},gV:function(){return O},jD:function(){return s},kB:function(){return r},tP:function(){return o},xo:function(){return m}});const s=a=>{var l;return!!((l=a.scaling_schedule)!=null&&l.enabled)&&!!a.scaling_schedule.paused},o=a=>{var l;return!!((l=a.scaling_schedule)!=null&&l.enabled)&&!s(a)&&a.replicas===0},c=a=>{var l;return s(a)||a.replicas===0&&!((l=a.scaling_schedule)!=null&&l.enabled)},r=a=>{var l;return!s(a)&&(a.replicas>0||!!((l=a.scaling_schedule)!=null&&l.enabled))},P=a=>{var l;return(l=a==null?void 0:a.scaling_schedule)!=null&&l.enabled?a.scaling_schedule.baseline_replicas??a.replicas??1:(a==null?void 0:a.replicas)??1},E=a=>{var l;return(l=a.scaling_schedule)!=null&&l.enabled?{scaling_schedule:{...a.scaling_schedule,paused:!1}}:{replicas:a.replicas>0?a.replicas:1}},m=a=>{var l;return(l=a.scaling_schedule)!=null&&l.enabled?{replicas:0,scaling_schedule:{...a.scaling_schedule,paused:!0}}:{replicas:0}},O=a=>!!a&&("pd_revision_state"in a||"disaggregation"in a||"stale"in a)},28512:function(S,d,e){"use strict";e.d(d,{Hf:function(){return P},_b:function(){return E},af:function(){return m},d$:function(){return k},hW:function(){return a},jt:function(){return g},kE:function(){return v},qM:function(){return r},wQ:function(){return l}});var s=e(24962),o=e(74674);const c=new Set(["vLLM Router","SGLang Router","sgl-router","SGLang Model Gateway",o.V]);function r(i){return JSON.stringify(i,(u,_)=>_&&typeof _=="object"&&!Array.isArray(_)?Object.fromEntries(Object.keys(_).sort().map(T=>[T,_[T]])):_)}function P(i){if(!(i!=null&&i.preview_token))return!1;const u=Number(i.preview_token.split(".",1)[0]);return u>0&&u*1e3<=Date.now()}function E(i){var u;if(i===null||typeof i!="object")return!1;const{disaggregation:_,roles:T}=i;return(_==null?void 0:_.topology)==="epd"||!!((u=_==null?void 0:_.features)!=null&&u.length)||Array.isArray(T)&&T.some(C=>(C==null?void 0:C.name)==="kv-conductor"||(C==null?void 0:C.default_suppressions)!=null||(C==null?void 0:C.name)==="router"&&c.has(C.backend||""))}class m extends Error{constructor(){super("Saving these PD settings requires resolved-plan binding."),this.name="PDBindingRequiredError"}}function O(i){if(E(i))throw new m}function a(i){const u=(i==null?void 0:i.can_commit)===!0||(i==null?void 0:i.status)==="satisfied"&&i.can_commit!==!1;if(!(!i||!u||!i.plan||!i.preview_token||!i.commit_context))return{...i.commit_context,preview_token:i.preview_token}}function l(i){var u;(u=i.pd_plan_commit)!=null&&u.preview_token||O(i)}function k(i){const u=new Map;for(const _ of i){if(_.action==="unchanged")continue;if(!_.pd_preview){if(E(_.desired)||E(_.raw))return null;continue}const T=a(_.pd_preview);if(!_.name||!T)return null;u.set(_.name,T)}return Object.fromEntries(u)}function g(i){try{return s.ZP.loadAll(i).flat().some(E)}catch{return!1}}function v(i,u,_=[]){var T;const C=s.ZP.loadAll(i);for(const Z of C.flat()){if(!E(Z))continue;const{name:F}=Z;if(!(F&&_.includes(F))&&(!F||!Object.prototype.hasOwnProperty.call(u??{},F)||!((T=u==null?void 0:u[F])!=null&&T.preview_token)))throw new m}}},28567:function(S,d,e){"use strict";e.d(d,{Dv:function(){return r},Fv:function(){return l},IT:function(){return o},ZC:function(){return P},ck:function(){return c},iQ:function(){return g},nb:function(){return O},o1:function(){return E},qw:function(){return a},sW:function(){return m}});var s=e(95936);const o="/model-routes",c="/model-route-targets";async function r(v,i){return(0,s.request)(o,{params:v,method:"GET",cancelToken:i==null?void 0:i.token})}async function P(v){return(0,s.request)(`${o}/${v}`,{method:"GET"})}async function E(v){return(0,s.request)(`${o}`,{method:"POST",data:v.data})}async function m(v){return(0,s.request)(`${o}/${v.id}`,{method:"PUT",data:v.data})}async function O(v){return(0,s.request)(`${o}/${v}`,{method:"DELETE"})}async function a(v,i){return(0,s.request)(`${c}`,{method:"GET",params:{route_id:v.id,page:-1},cancelToken:i==null?void 0:i.token})}async function l(v){return(0,s.request)(`${c}/${v}`,{method:"DELETE"})}async function k(v){return request(`${c}/${v.id}`,{method:"PUT",data:v.data})}async function g(v){return(0,s.request)(`${c}/${v.id}/set-fallback`,{method:"POST",data:v.data})}},15057:function(S,d,e){"use strict";e.d(d,{PG:function(){return s},v6:function(){return c}});const s=r=>r&&r.charAt(0).toUpperCase()+r.slice(1),o={urgent:"gateway.priorityClasses.builtin.urgent",elevated:"gateway.priorityClasses.builtin.elevated",baseline:"gateway.priorityClasses.builtin.baseline",deferred:"gateway.priorityClasses.builtin.deferred"},c=r=>o[r]},94414:function(S,d,e){"use strict";e.d(d,{q:function(){return c}});var s=e(75271);const o=({label:r,displayName:P,description:E})=>{const m=P??r;return s.createElement("span",{style:{whiteSpace:"nowrap"}},m,E&&E!==m&&s.createElement("span",{style:{fontSize:"var(--ant-font-size-sm)",color:"var(--ant-color-text-tertiary)",marginInlineStart:4}},"[",E,"]"))};d.Z=o;const c=r=>{var P,E;return s.createElement(o,{label:r.label,displayName:(P=r.data)==null?void 0:P.displayName,description:(E=r.data)==null?void 0:E.description})}},39232:function(S,d,e){"use strict";e.d(d,{Eg:function(){return c},Yx:function(){return s},az:function(){return P},vX:function(){return o},xn:function(){return r}});const s=E=>E>20?"red":E>0?"gold":"green",o={ADMIN:"admin",USER:"user"},c=[{label:"users.form.admin",value:o.ADMIN},{label:"users.form.user",value:o.USER}],r={LOCAL:"Local",OIDC:"OIDC",SAML:"SAML",CAS:"CAS"},P=[{label:"users.form.source.local",value:r.LOCAL,locale:!0},{label:r.OIDC,value:r.OIDC},{label:r.SAML,value:r.SAML},{label:r.CAS,value:r.CAS}]},66979:function(S,d,e){"use strict";e.d(d,{$:function(){return s},v:function(){return o}});const s=(c,r="")=>{var P,E;const m=(P=c.username)==null?void 0:P.trim(),O=(E=c.full_name)==null?void 0:E.trim(),a=O||m||r;return{label:O&&m?`${O} [${m}]`:a,displayName:a,description:m}},o=(c,r)=>{var P;const E=c.toLowerCase();return[r==null?void 0:r.label,(r==null?void 0:r.description)??((P=r==null?void 0:r.data)==null?void 0:P.description)].some(m=>String(m??"").toLowerCase().includes(E))}},64658:function(S,d,e){"use strict";var s,o=e(74964);s={value:!0},d.Z=void 0;var c=o(e(28413)),r=e(75271),P=e(7674),E=o(e(39132)),m=function(l){E.default&&(0,P.isFunction)(l);var k=(0,r.useRef)(l);k.current=(0,r.useMemo)(function(){return l},[l]);var g=(0,r.useRef)(void 0);return g.current||(g.current=function(){for(var v=[],i=0;i<arguments.length;i++)v[i]=arguments[i];return k.current.apply(this,v)}),g.current},O=d.Z=m},7674:function(S,d,e){"use strict";var s=e(74964);Object.defineProperty(d,"__esModule",{value:!0}),d.isUndef=d.isString=d.isObject=d.isNumber=d.isFunction=d.isBoolean=void 0;var o=s(e(28413)),c=d.isObject=function(l){return l!==null&&(0,o.default)(l)==="object"},r=d.isFunction=function(l){return typeof l=="function"},P=d.isString=function(l){return typeof l=="string"},E=d.isBoolean=function(l){return typeof l=="boolean"},m=d.isNumber=function(l){return typeof l=="number"},O=d.isUndef=function(l){return typeof l>"u"}},39132:function(S,d){"use strict";Object.defineProperty(d,"__esModule",{value:!0}),d.default=void 0;var e=!1,s=d.default=e},28413:function(S){function d(e){"@babel/helpers - typeof";return S.exports=d=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(s){return typeof s}:function(s){return s&&typeof Symbol=="function"&&s.constructor===Symbol&&s!==Symbol.prototype?"symbol":typeof s},S.exports.__esModule=!0,S.exports.default=S.exports,d(e)}S.exports=d,S.exports.__esModule=!0,S.exports.default=S.exports},50601:function(S,d,e){"use strict";e.d(d,{Z:function(){return i}});var s=e(46570),o=e(75271),c=e(52676),r=e(58230),P=e(76756),E=e(18216),m=e(79112),O=e(1109),a=e(82187),l=e(56965),k=(0,O.kc)(({token:u,css:_})=>({alertBlockInfo:_`
      padding-block: 6px;
      padding-inline: 10px 16px;
      position: relative;
      padding-left: 32px;
      text-align: left;
      border-radius: ${u.borderRadiusLG}px;
      margin: 0;
      border: 1px solid transparent;
      .ant-typography {
        margin-bottom: 0;
      }

      &.danger {
        border-color: ${u.colorErrorBorder};
        background-color: ${u.colorErrorBg};
      }

      &.warning {
        border-color: ${u.colorWarningBorder};
        background-color: ${u.colorWarningBg};
      }

      &.transition {
        color: ${u.geekblue7};
        background: ${u.geekblue1};
        border-color: ${u.geekblue3};
      }

      &.success {
        border: 1px solid ${u.colorSuccess};
        color: ${u.colorSuccessText};
        background: ${u.colorSuccessBg};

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
        border-radius: ${u.borderRadius}px ${u.borderRadius}px 0 0;

        .info-icon {
          &.danger {
            color: ${u.colorErrorText};
          }

          &.warning {
            color: ${u.colorWarningText};
          }

          &.transition {
            color: ${u.geekblue7};
          }

          &.success {
            color: ${u.colorSuccessText};
          }
        }

        .text {
          font-weight: var(--font-weight-semibold);
        }
      }
    `})),g=l.ZP.div`
  font-weight: 600;
  color: var(--ant-color-text);
`,v=l.ZP.div`
  word-break: break-word;
  color: ${u=>u.$hasTitle?"var(--ant-color-text-secondary)":"var(--ant-color-text)"};
  white-space: pre-line;
`,i=u=>{let{message:_,type:T,rows:C=1,ellipsis:Z,style:F,title:q,contentStyle:B,icon:se,maxHeight:le=86,overlayScrollerProps:w={}}=u,{styles:p}=k(),ve=()=>(0,c.jsx)(T==="transition"?P.Z:T==="success"?E.Z:m.Z,{});return(0,c.jsx)(c.Fragment,{children:_?(0,c.jsx)("div",{className:a(p.alertBlockInfo,T),style:{...F},children:(0,c.jsxs)(r.default.Paragraph,{ellipsis:Z??{rows:C,tooltip:_},children:[(0,c.jsx)("div",{className:a("title",T),children:(0,c.jsx)("span",{className:a("info-icon",T),children:se??ve()})}),q&&(0,c.jsx)(g,{className:"title-text",children:q}),(0,c.jsx)(s.Z,{maxHeight:le,style:{...B},...w,children:(0,c.jsx)(v,{$hasTitle:!!q,className:a("content",T),children:_})})]})}):null})}},2924:function(S,d,e){"use strict";e.d(d,{Z:function(){return l}});var s=e(31985),o=e(8831),c=e(75271),r=e(52676),P=e(36685),E=e(14792),m=e(59362),O=e(18216),a=e(26669),l=({children:k,btnText:g,tips:v,text:i,type:u="text",shape:_="default",fontSize:T="14px",style:C,btnStyle:Z,placement:F,size:q="small"})=>{let B=(0,s.Z)(),[se,le]=(0,c.useState)(!1),w=(0,c.useRef)(),p=()=>{window.clearTimeout(w.current),w.current=window.setTimeout(()=>{le(!1)},3e3)},ve=async Me=>{var te;if(!((te=navigator.clipboard)!=null&&te.writeText)||typeof window.isSecureContext=="boolean"&&!window.isSecureContext)return!1;try{return document.hasFocus()||window.focus(),await navigator.clipboard.writeText(Me),!0}catch{return!1}},ie=Me=>{var Ae;let te=document.createElement("textarea");te.value=Me,te.setAttribute("readonly",""),te.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:none;outline:none;box-shadow:none;background:transparent;opacity:0;pointer-events:none;",te.style.fontSize="12pt";let ae=document.getSelection(),Ze=ae&&ae.rangeCount>0?ae.getRangeAt(0):null,Pe=document.activeElement;document.body.appendChild(te);let Le=!1;try{let xe=document.createRange();xe.selectNodeContents(te),ae==null||ae.removeAllRanges(),ae==null||ae.addRange(xe),te.setSelectionRange(0,Me.length),te.focus(),Le=document.execCommand("copy")}catch{Le=!1}finally{document.body.removeChild(te);try{ae&&(ae.removeAllRanges(),Ze&&ae.addRange(Ze)),(Ae=Pe==null?void 0:Pe.focus)==null||Ae.call(Pe)}catch{}}return Le},Ee=async()=>{if(await ve(i)){le(!0);return}if(ie(i)){le(!0);return}P.ZP.error(B.formatMessage({id:"common.copy.fail"}))},Te=(0,c.useMemo)(()=>se?B.formatMessage({id:"common.button.copied"}):v??B.formatMessage({id:"common.button.copy"}),[se,v,B]);return(0,c.useEffect)(()=>(p(),()=>{window.clearTimeout(w.current)}),[se]),(0,r.jsxs)("div",{className:"flex-center gap-4",style:{minWidth:16},children:[k&&(0,r.jsx)(o.Z,{minWidth:20,ghost:!0,children:k}),(0,r.jsx)(E.Z,{title:Te,placement:F,children:(0,r.jsx)("span",{children:(0,r.jsx)(m.ZP,{className:"copy-button",type:u,shape:_,size:q,onClick:Ee,style:{...Z},"aria-label":g||Te,icon:se?(0,r.jsx)(O.Z,{style:{color:"var(--ant-color-success)",fontSize:T}}):(0,r.jsx)(a.Z,{style:{fontSize:T,...C}}),children:g})})})]})}},8815:function(S,d,e){"use strict";e.d(d,{Z:function(){return k}});var s=e(31985),o=e(87756),c=e(92029),r=e(52869),P=e(69300),E=e(43526),m=e(81764),O=e(75271),a=e(52676),l=e(68195),k=g=>{var xe,Re,H;let{label:v,placeholder:i,children:u,required:_,description:T,options:C,allowNull:Z,isInFormItems:F=!0,notFoundContent:q=null,loading:B,footer:se,alwaysFocus:le=!1,styles:w,...p}=g,ve=(0,s.Z)(),[ie,Ee]=(0,O.useState)(!1),Te=(0,O.useRef)(null),Me="",te=(H=(Re=(xe=l.Z)==null?void 0:xe.Item)==null?void 0:Re.useStatus)==null?void 0:H.call(Re);Me=g.status||(F?te==null?void 0:te.status:"")||"";let ae=(0,O.useMemo)(()=>C!=null&&C.length?(0,m.cloneDeep)(C).map(V=>(V.locale&&(V.label=ve.formatMessage({id:V.label})),V)):[],[C,ve]);(0,O.useEffect)(()=>{((0,o.JL)(g.value)||Z&&(g.value===null||g.value===void 0))&&Ee(!0)},[g.value,Z]);let Ze=()=>{var V,pe;!g.disabled&&!ie&&((pe=(V=Te.current)==null?void 0:V.focus)==null||pe.call(V),Ee(!0))},Pe=(V,pe)=>{var Oe;(0,o.JL)(V)||Z&&V===null?Ee(!0):Ee(!1),(Oe=g.onChange)==null||Oe.call(g,V||null,pe)},Le=V=>{var pe;Ee(!0),(pe=g.onFocus)==null||pe.call(g,V)},Ae=V=>{var pe;Z&&g.value===null?Ee(!0):g.value||Ee(!1),(pe=g.onBlur)==null||pe.call(g,V)};return(0,a.jsx)(P.Z,{children:(0,a.jsx)(r.Z,{className:"seal-select-wrapper",status:Me,label:v,isFocus:le||ie,required:_,description:T,disabled:g.disabled,onClick:Ze,children:(0,a.jsx)(E.Z,{...p,styles:w,placeholder:i,footer:se,ref:Te,options:u?void 0:ae,onFocus:Le,onBlur:Ae,onChange:Pe,notFoundContent:(0,a.jsx)(c.Z,{loading:B,notFoundContent:q}),children:u})})})}},69300:function(S,d,e){"use strict";e.d(d,{Z:function(){return o}});var s=e(56965),o=s.ZP.div`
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
`},4072:function(S,d,e){"use strict";e.d(d,{Z:function(){return c}});var s=e(31985),o=e(36685),c=()=>{let r=(0,s.Z)(),[P,E]=o.ZP.useMessage();return{getRuleMessage:(m,O,a=!0)=>{let l=a?r.formatMessage({id:O}):O,k=Array.isArray(m)?m:[m];return k.includes("select")&&k.includes("input")?r.formatMessage({id:"common.form.rule.selectInput"},{name:l}):k.includes("input")?r.formatMessage({id:"common.form.rule.input"},{name:l}):r.formatMessage({id:"common.form.rule.select"},{name:l})},showSuccess:m=>{P.success(m||r.formatMessage({id:"common.message.success"}))}}}}}]);
