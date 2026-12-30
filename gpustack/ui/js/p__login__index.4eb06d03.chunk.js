(self.webpackChunk=self.webpackChunk||[]).push([[6939],{60852:function(U,g,e){"use strict";var C=e(91211),s=e(75271),p=e(56965),w=e(75271);const D=1,y=(0,p.F4)`
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(1.05);
  }
`,r=p.ZP.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #141414;
  z-index: 9999;
  animation: ${({$isHiding:a})=>a?y:"none"} ${D}s
    ease forwards;
`,h=()=>{const{theme:a}=(0,C.xx)(),[Z,m]=(0,s.useState)(a==="realDark"),[v,I]=(0,s.useState)(!1),L=(0,s.useRef)(null),d=(0,s.useRef)(null);return(()=>{const i=document.querySelector("html");i&&i.setAttribute("data-theme",a)})(),(0,s.useEffect)(()=>{a==="realDark"?(m(!0),requestAnimationFrame(()=>{I(!0)})):I(!0)},[a]),(0,s.useEffect)(()=>{const i=L.current;if(!i)return;const T=()=>{clearTimeout(d.current),m(!1)};return i.addEventListener("animationend",T),v&&(d.current=setTimeout(()=>{m(!1)},D*1e3+100)),()=>i.removeEventListener("animationend",T)},[Z]),Z?w.createElement(r,{ref:L,$isHiding:v}):null};g.Z=h},4763:function(U,g,e){"use strict";var C=e(63335),s=e(97737),p=e(38422),w=e(95936),D=e(35835),y=e(1109),r=e(81764),h=e.n(r),a=e(75271);const Z=(0,y.kc)(({token:v,css:I})=>({button:I`
    color: ${v.colorText};
    padding: 0 12px;
    cursor: pointer;
    .anticon {
      color: ${v.colorText};
    }
    &:hover {
      .anticon {
        color: ${v.colorTextTertiary};
      }
    }
  `})),m=()=>{const{styles:v}=Z(),L=(0,w.getAllLocales)().map(d=>({key:d,label:a.createElement("span",{className:"flex flex-center font-size-12",style:{paddingInline:8}},a.createElement("span",null,(0,r.get)(C.Z,[d,"label"]))),onClick:async()=>{await(0,s.B)(d)&&(0,w.setLocale)(d,!1)}}));return a.createElement(D.Z,{menu:{items:L}},a.createElement("span",{className:v.button},a.createElement(p.Z,null)))};g.Z=m},68432:function(U,g,e){"use strict";var C=e(63560),s=e(86979),p=e(46852),w=e(76473),D=e(95936),y=e(35835),r=e(1109),h=e(75271);const a=(0,r.kc)(({token:m,css:v})=>({inner:v`
    display: flex;
    align-items: center;
    cursor: pointer;
    color: ${m.colorText};
    font-size: var(--font-size-base);
    padding: 0 8px;
    &:hover {
      color: ${m.colorTextTertiary};
      .anticon {
        color: ${m.colorTextTertiary};
      }
    }
    .anticon {
      font-size: 16px;
      color: ${m.colorText};
    }
    .icon-auto {
      font-size: 20px;
    }
  `})),Z=()=>{const{setTheme:m,userSettings:v}=(0,C.Z)(),{styles:I}=a(),L=(0,D.useIntl)(),d=[{key:"light",label:L.formatMessage({id:"common.appearance.light"}),icon:h.createElement(s.Z,null)},{key:"realDark",label:L.formatMessage({id:"common.appearance.dark"}),icon:h.createElement(p.Z,null)},{key:"auto",label:L.formatMessage({id:"common.appearance.system"}),icon:h.createElement(w.Z,{type:"icon-dark_theme",className:"icon-auto"})}],Y=i=>{const T=i.key;m(T)};return h.createElement(y.Z,{menu:{items:d,onClick:Y}},h.createElement("div",{className:I.inner},v.mode==="auto"?h.createElement(w.Z,{type:"icon-dark_theme",className:"icon-auto"}):v.mode==="realDark"?h.createElement(p.Z,null):h.createElement(s.Z,null)))};g.Z=Z},80848:function(U,g,e){"use strict";e.d(g,{Z:function(){return Z},N:function(){return a}});var C=e(82536),s=e(64975),p=e(98922),w=e(63115),D=e(59362),y=e(60798),r=e(75271);const h=({intl:m})=>{const[v]=(0,y.KO)(s.jr),[I]=(0,y.KO)(s.LF),[L]=(0,y.KO)(s.yR),{version:d,git_commit:Y,isProd:i,isDev:T}=v,{sidebarLogo:se}=(0,w.u)(),{is_admin:ce}=I||{},{latest_version:X}=L,le=document.documentElement.getAttribute("data-version");return r.createElement("div",{className:"version-box"},r.createElement("div",{className:"img"},r.createElement("img",{src:se||C,alt:"logo"})),r.createElement("div",{className:"ver"},i&&r.createElement("span",{className:"label"},m.formatMessage({id:"common.footer.version"})),i?r.createElement("span",{className:"val"},d||Y):r.createElement("span",{className:"val dev"},r.createElement("span",{className:"item"},r.createElement("span",{className:"tl"}," ",m.formatMessage({id:"common.footer.version.server"})),T?Y:d),r.createElement("span",{className:"item"},r.createElement("span",{className:"tl"},"UI"),le))),ce&&i&&r.createElement("div",{className:"upgrade-text"},r.createElement("span",{className:"m-l-5"},X&&X!==d&&!T?m.formatMessage({id:"users.version.update"},{version:X}):m.formatMessage({id:"users.version.islatest"},{version:d})),r.createElement(D.ZP,{type:"link",href:p.Z.release,target:"_blank",style:{paddingInline:0}},m.formatMessage({id:"common.text.changelog"}))))},a={icon:null,centered:!1,mask:{closable:!0},footer:null,style:{top:"30%"},width:400};var Z=h},77045:function(U,g,e){"use strict";e.d(g,{o:function(){return C}});const C={home:"",faq:"faq/",imageSelector:"image-selector/",resetPassword:"troubleshooting/?h=reset#reset-admin-password",audioPermission:"user-guide/playground/audio/#provide-audio-file"}},98922:function(U,g){"use strict";const e={github:"https://github.com/gpustack/gpustack",discord:"https://discord.gg/VXYJzuaqwD",site:"https://gpustack.ai/",release:"https://github.com/gpustack/gpustack/releases",reportIssue:"https://github.com/gpustack/gpustack/issues/new/choose"};g.Z=e},63115:function(U,g,e){"use strict";e.d(g,{u:function(){return D}});var C=e(82536),s=e(34959),p=e(63560),w=e(19486);const D=()=>{var y,r;const{isDarkTheme:h,userSettings:a}=(0,p.Z)(),Z=(0,w.DA)(),m=((r=(y=Z==null?void 0:Z.branding)==null?void 0:y.resolveLogos)==null?void 0:r.call(y,a,h))??{};return{sidebarLogo:m.sidebarLogo||C,miniLogo:m.miniLogo||s}}},63335:function(U,g){"use strict";const e={"ar-EG":{lang:"ar-EG",label:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",icon:"\u{1F1EA}\u{1F1EC}",title:"\u0644\u063A\u0629"},"az-AZ":{lang:"az-AZ",label:"Az\u0259rbaycan dili",icon:"\u{1F1E6}\u{1F1FF}",title:"Dil"},"bg-BG":{lang:"bg-BG",label:"\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438 \u0435\u0437\u0438\u043A",icon:"\u{1F1E7}\u{1F1EC}",title:"\u0435\u0437\u0438\u043A"},"bn-BD":{lang:"bn-BD",label:"\u09AC\u09BE\u0982\u09B2\u09BE",icon:"\u{1F1E7}\u{1F1E9}",title:"\u09AD\u09BE\u09B7\u09BE"},"ca-ES":{lang:"ca-ES",label:"Catal\xE1",icon:"\u{1F1E8}\u{1F1E6}",title:"llengua"},"cs-CZ":{lang:"cs-CZ",label:"\u010Ce\u0161tina",icon:"\u{1F1E8}\u{1F1FF}",title:"Jazyk"},"da-DK":{lang:"da-DK",label:"Dansk",icon:"\u{1F1E9}\u{1F1F0}",title:"Sprog"},"de-DE":{lang:"de-DE",label:"Deutsch",icon:"\u{1F1E9}\u{1F1EA}",title:"Sprache"},"el-GR":{lang:"el-GR",label:"\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC",icon:"\u{1F1EC}\u{1F1F7}",title:"\u0393\u03BB\u03CE\u03C3\u03C3\u03B1"},"en-GB":{lang:"en-GB",label:"English",icon:"\u{1F1EC}\u{1F1E7}",title:"Language"},"en-US":{lang:"en-US",label:"English",icon:"\u{1F1FA}\u{1F1F8}",title:"Language"},"es-ES":{lang:"es-ES",label:"Espa\xF1ol",icon:"\u{1F1EA}\u{1F1F8}",title:"Idioma"},"et-EE":{lang:"et-EE",label:"Eesti",icon:"\u{1F1EA}\u{1F1EA}",title:"Keel"},"fa-IR":{lang:"fa-IR",label:"\u0641\u0627\u0631\u0633\u06CC",icon:"\u{1F1EE}\u{1F1F7}",title:"\u0632\u0628\u0627\u0646"},"fi-FI":{lang:"fi-FI",label:"Suomi",icon:"\u{1F1EB}\u{1F1EE}",title:"Kieli"},"fr-BE":{lang:"fr-BE",label:"Fran\xE7ais",icon:"\u{1F1E7}\u{1F1EA}",title:"Langue"},"fr-FR":{lang:"fr-FR",label:"Fran\xE7ais",icon:"\u{1F1EB}\u{1F1F7}",title:"Langue"},"ga-IE":{lang:"ga-IE",label:"Gaeilge",icon:"\u{1F1EE}\u{1F1EA}",title:"Teanga"},"he-IL":{lang:"he-IL",label:"\u05E2\u05D1\u05E8\u05D9\u05EA",icon:"\u{1F1EE}\u{1F1F1}",title:"\u05E9\u05E4\u05D4"},"hi-IN":{lang:"hi-IN",label:"\u0939\u093F\u0928\u094D\u0926\u0940, \u0939\u093F\u0902\u0926\u0940",icon:"\u{1F1EE}\u{1F1F3}",title:"\u092D\u093E\u0937\u093E: \u0939\u093F\u0928\u094D\u0926\u0940"},"hr-HR":{lang:"hr-HR",label:"Hrvatski jezik",icon:"\u{1F1ED}\u{1F1F7}",title:"Jezik"},"hu-HU":{lang:"hu-HU",label:"Magyar",icon:"\u{1F1ED}\u{1F1FA}",title:"Nyelv"},"hy-AM":{lang:"hu-HU",label:"\u0540\u0561\u0575\u0565\u0580\u0565\u0576",icon:"\u{1F1E6}\u{1F1F2}",title:"\u053C\u0565\u0566\u0578\u0582"},"id-ID":{lang:"id-ID",label:"Bahasa Indonesia",icon:"\u{1F1EE}\u{1F1E9}",title:"Bahasa"},"it-IT":{lang:"it-IT",label:"Italiano",icon:"\u{1F1EE}\u{1F1F9}",title:"Linguaggio"},"is-IS":{lang:"is-IS",label:"\xCDslenska",icon:"\u{1F1EE}\u{1F1F8}",title:"Tungum\xE1l"},"ja-JP":{lang:"ja-JP",label:"\u65E5\u672C\u8A9E",icon:"\u{1F1EF}\u{1F1F5}",title:"\u8A00\u8A9E"},"ku-IQ":{lang:"ku-IQ",label:"\u06A9\u0648\u0631\u062F\u06CC",icon:"\u{1F1EE}\u{1F1F6}",title:"Ziman"},"kn-IN":{lang:"kn-IN",label:"\u0C95\u0CA8\u0CCD\u0CA8\u0CA1",icon:"\u{1F1EE}\u{1F1F3}",title:"\u0CAD\u0CBE\u0CB7\u0CC6"},"ko-KR":{lang:"ko-KR",label:"\uD55C\uAD6D\uC5B4",icon:"\u{1F1F0}\u{1F1F7}",title:"\uC5B8\uC5B4"},"lv-LV":{lang:"lv-LV",label:"Latvie\u0161u valoda",icon:"\u{1F1F1}\u{1F1EE}",title:"Kalba"},"mk-MK":{lang:"mk-MK",label:"\u043C\u0430\u043A\u0435\u0434\u043E\u043D\u0441\u043A\u0438 \u0458\u0430\u0437\u0438\u043A",icon:"\u{1F1F2}\u{1F1F0}",title:"\u0408\u0430\u0437\u0438\u043A"},"mn-MN":{lang:"mn-MN",label:"\u041C\u043E\u043D\u0433\u043E\u043B \u0445\u044D\u043B",icon:"\u{1F1F2}\u{1F1F3}",title:"\u0425\u044D\u043B"},"ms-MY":{lang:"ms-MY",label:"\u0628\u0647\u0627\u0633 \u0645\u0644\u0627\u064A\u0648\u200E",icon:"\u{1F1F2}\u{1F1FE}",title:"Bahasa"},"nb-NO":{lang:"nb-NO",label:"Norsk",icon:"\u{1F1F3}\u{1F1F4}",title:"Spr\xE5k"},"ne-NP":{lang:"ne-NP",label:"\u0928\u0947\u092A\u093E\u0932\u0940",icon:"\u{1F1F3}\u{1F1F5}",title:"\u092D\u093E\u0937\u093E"},"nl-BE":{lang:"nl-BE",label:"Vlaams",icon:"\u{1F1E7}\u{1F1EA}",title:"Taal"},"nl-NL":{lang:"nl-NL",label:"Nederlands",icon:"\u{1F1F3}\u{1F1F1}",title:"Taal"},"pl-PL":{lang:"pl-PL",label:"Polski",icon:"\u{1F1F5}\u{1F1F1}",title:"J\u0119zyk"},"pt-BR":{lang:"pt-BR",label:"Portugu\xEAs",icon:"\u{1F1E7}\u{1F1F7}",title:"Idiomas"},"pt-PT":{lang:"pt-PT",label:"Portugu\xEAs",icon:"\u{1F1F5}\u{1F1F9}",title:"Idiomas"},"ro-RO":{lang:"ro-RO",label:"Rom\xE2n\u0103",icon:"\u{1F1F7}\u{1F1F4}",title:"Limba"},"ru-RU":{lang:"ru-RU",label:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",icon:"\u{1F1F7}\u{1F1FA}",title:"\u044F\u0437\u044B\u043A"},"sk-SK":{lang:"sk-SK",label:"Sloven\u010Dina",icon:"\u{1F1F8}\u{1F1F0}",title:"Jazyk"},"sr-RS":{lang:"sr-RS",label:"\u0441\u0440\u043F\u0441\u043A\u0438 \u0458\u0435\u0437\u0438\u043A",icon:"\u{1F1F8}\u{1F1F7}",title:"\u0408\u0435\u0437\u0438\u043A"},"sl-SI":{lang:"sl-SI",label:"Sloven\u0161\u010Dina",icon:"\u{1F1F8}\u{1F1F1}",title:"Jezik"},"sv-SE":{lang:"sv-SE",label:"Svenska",icon:"\u{1F1F8}\u{1F1EA}",title:"Spr\xE5k"},"ta-IN":{lang:"ta-IN",label:"\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD",icon:"\u{1F1EE}\u{1F1F3}",title:"\u0BAE\u0BCA\u0BB4\u0BBF"},"th-TH":{lang:"th-TH",label:"\u0E44\u0E17\u0E22",icon:"\u{1F1F9}\u{1F1ED}",title:"\u0E20\u0E32\u0E29\u0E32"},"tr-TR":{lang:"tr-TR",label:"T\xFCrk\xE7e",icon:"\u{1F1F9}\u{1F1F7}",title:"Dil"},"uk-UA":{lang:"uk-UA",label:"\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430",icon:"\u{1F1FA}\u{1F1F0}",title:"\u041C\u043E\u0432\u0430"},"vi-VN":{lang:"vi-VN",label:"Ti\u1EBFng Vi\u1EC7t",icon:"\u{1F1FB}\u{1F1F3}",title:"Ng\xF4n ng\u1EEF"},"zh-CN":{lang:"zh-CN",label:"\u7B80\u4F53\u4E2D\u6587",icon:"\u{1F1E8}\u{1F1F3}",title:"\u8BED\u8A00"},"zh-TW":{lang:"zh-TW",label:"\u7E41\u9AD4\u4E2D\u6587",icon:"\u{1F1ED}\u{1F1F0}",title:"\u8A9E\u8A00"}};g.Z=e},95623:function(U,g,e){"use strict";e.d(g,{Z:function(){return w}});var C="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAB4AAAAMgCAMAAAD1L48JAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyZpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCAyMi40IChNYWNpbnRvc2gpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjAzRjMxNjY5MzQ1MjExRUY4QTE4RDREMkFCQzcwRTUyIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjAzRjMxNjZBMzQ1MjExRUY4QTE4RDREMkFCQzcwRTUyIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6MDNGMzE2NjczNDUyMTFFRjhBMThENEQyQUJDNzBFNTIiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6MDNGMzE2NjgzNDUyMTFFRjhBMThENEQyQUJDNzBFNTIiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4jyJ6LAAAAsVBMVEXy+P/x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",s=e(75271),w=({isDarkTheme:D})=>s.createElement("div",{style:{position:"fixed",top:0,left:0,bottom:0,right:0,minHeight:"100vh",zIndex:-1,background:D?"radial-gradient(at 50% 20%, #383838 0%, #292929 40%, #000 100%)":`url(${C}) center center no-repeat`,backgroundSize:D?"contain":"cover",opacity:D?1:.6}})},53071:function(U,g,e){"use strict";e.r(g),e.d(g,{default:function(){return _e}});var C=e(82536),s=e(64975),p=e(41695),w=e(95299),D=e(60852),y=e(80848),r=e(77045),h=e(61221),a=e(95936),Z=e(26578),m=e(58230),v=e(46980),I=e(59362),L=e(1109),d=e(60798),Y=e(56965),i=e(75271);const T=Y.ZP.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding-inline: 0 8px;
`,se=(0,L.kc)(({token:t,css:n})=>({footer:n`
    bottom: 0;
    width: 100%;
    background-color: transparent;
    padding: 20px 0;
    text-align: center;
    font-size: var(--font-size-base);
    color: ${t.colorTextTertiary};
  `,"footer-content-left-text":{display:"flex",justifyContent:"center",alignItems:"center"}}));var X=()=>{const t=(0,a.useIntl)(),[n,o]=Z.Z.useModal(),{styles:l}=se(),A=(0,d.Dv)(s.jr),x=()=>{n.info({...y.N,width:460,content:i.createElement(y.Z,{intl:t})})};return i.createElement(i.Fragment,null,o,i.createElement("div",{className:l.footer},i.createElement("div",{className:"footer-content"},i.createElement("div",{className:"footer-content-left"},i.createElement("div",{className:l["footer-content-left-text"]},i.createElement(T,null,i.createElement("span",null,"\xA9"),i.createElement("span",null," ",new Date().getFullYear()),i.createElement(m.default.Link,{href:"https://gpustack.ai",target:"_blank",rel:"noopener noreferrer"},t.formatMessage({id:"settings.company"}))),i.createElement(v.Z,{orientation:"vertical"}),i.createElement(I.ZP,{type:"link",size:"small",href:(0,h.o)(r.o.home,t.locale),target:"_blank"},t.formatMessage({id:"common.button.help"})),i.createElement(v.Z,{orientation:"vertical"}),i.createElement(I.ZP,{type:"link",size:"small",onClick:x},A==null?void 0:A.version))))))},le=e(4763),Ie=e(68432),ge=e(24265),Me=e(63560),Fe=e(65724),me=e(19486),O=e(7104),we=e(39556),ye=e(83443),de=e(11129),xe=e(25778),$=e.n(xe),Q=e(75271),Ee=e(30967),_=e(60668),Qe=e(95623),fe=e(36685),j=e(68195),Pe=e(62067);const Be=({fetchUserInfo:t,onSuccess:n,onError:o})=>{const[l,A]=(0,d.KO)(s.SH),[x,P]=(0,Q.useState)(!1),M=B=>{var c,b;return(b=(c=$().AES)==null?void 0:c.encrypt)==null?void 0:b.call(c,B,O.S9).toString()};return(0,Q.useEffect)(()=>{(0,O.bs)(O.Ql)},[]),{handleLogin:async B=>{P(!0);try{await(0,_.x4)({username:B.username,password:B.password}),A(M(B.password));const c=await t();c!=null&&c.require_password_change||A(""),(0,p.wu)(),n==null||n(c)}catch(c){A(""),o==null||o(c)}finally{P(!1)}},submitLoading:x}};function ve({fetchUserInfo:t,onSuccess:n,onLoading:o,onError:l}){var A,x;const[P,M]=(0,Q.useState)({external_auth:null,first_time_setup:!1,get_initial_password_command:""}),N=(0,a.useIntl)(),{location:B}=a.history,b=new URLSearchParams(B.search).get("sso"),z=F=>{F&&(window.location.href=F.login_url)},k=async()=>{try{const{external_auth:F,...K}=await(0,_.$0)();M({...K,external_auth:F??null}),b&&(o==null||o(!0),F?z(F):(o==null||o(!1),l==null||l(new Error(N.formatMessage({id:"common.sso.noConfig"})))))}catch(F){M({external_auth:null,first_time_setup:!1,get_initial_password_command:""}),o==null||o(!1),l==null||l(F)}};return(0,Q.useEffect)(()=>{k()},[]),{isSSOLogin:!!b,options:P,displayName:((A=P.external_auth)==null?void 0:A.display_name)||((x=P.external_auth)==null?void 0:x.type)||"SSO",loginWithExternalAuth:()=>z(P.external_auth)}}var ee=e(3742),be=e(64271);const Le=async t=>{var n,o,l;try{return await((l=(o=(n=(0,me.DA)())==null?void 0:n.login)==null?void 0:o.resolveDefaultPath)==null?void 0:l.call(o,t,{request:a.request}))}catch{return null}},te=async(t,n)=>{const[o,l]=await Promise.all([(0,O.ek)(O.Kh),Le(t)]);if(o===null&&(0,be.Gg)()){(0,O.jz)(O.Kh,!0);const x=l||(t&&(t!=null&&t.is_admin)?ee.W5.adminForFirst:ee.W5.user);a.history.push(x);return}await(0,O.jz)(O.Kh,!1);const A=l||(t!=null&&t.is_admin?ee.W5.adminForNormal:ee.W5.user);a.history.push(A,{replace:n})};var Ye=e(99499),Oe=e(16610),re=e(66088),Ne=e(34837),Ue=e(76473),ne=e(77772),E=e(75271);const Ge=(0,L.kc)(({token:t,css:n})=>({commandInfo:n`
      .content {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin-bottom: 12px;
        .icon {
          padding-top: 2px;
          color: ${t.colorInfo};
          font-size: 16px;
        }
        .info {
          line-height: 1.5;
          color: ${t.colorTextSecondary};
          font-size: 14px;
        }
      }
    `,passwordWrapper:n`
      position: relative;
      .forgot-password {
        position: absolute;
        right: 0;
        top: 74px;
      }
    `}));var Se=t=>{const{handleLogin:n,form:o,loginOption:l}=t,A=(0,a.useIntl)(),{styles:x}=Ge(),P=()=>{const M=l==null?void 0:l.get_initial_password_command;return!(l!=null&&l.first_time_setup)||!M?null:E.createElement("div",{className:x.commandInfo},E.createElement(v.Z,{style:{marginTop:16,marginBottom:12}}),E.createElement("div",{className:"content"},E.createElement(Ye.Z,{className:"icon"}),E.createElement("span",{className:"info"},A.formatMessage({id:"users.login.getInitialPassword"}),M.startsWith("docker exec gpustack-server ")&&E.createElement(E.Fragment,null,E.createElement("br",null),A.formatMessage({id:"users.login.dockerContainerHint"})))),E.createElement(Ne.Z,{theme:"dark",code:M,copyValue:M,lang:"bash"}))};return E.createElement(j.Z,{form:o,layout:"vertical",requiredMark:!1,styles:{label:{width:"100%",lineHeight:"24px"}},style:{width:"360px",maxWidth:"100%",margin:"0 auto"},onFinish:n},E.createElement(j.Z.Item,{name:"username",label:A.formatMessage({id:"common.form.username"}),style:{marginBottom:20},rules:[{required:!0,message:A.formatMessage({id:"common.form.rule.input"},{name:A.formatMessage({id:"common.form.username"})})}]},E.createElement(ne.default,{autoComplete:"username",prefix:E.createElement(Oe.Z,null),style:{height:44},placeholder:A.formatMessage({id:"common.login.username.holder"})})),E.createElement("div",{className:`${x.passwordWrapper} password-wrapper`},E.createElement(j.Z.Item,{style:{marginBottom:20},name:"password",label:E.createElement(de.Z,{align:"center",justify:"space-between",style:{width:"100%"}},E.createElement("span",null,A.formatMessage({id:"common.form.password"}))),rules:[{required:!0,message:A.formatMessage({id:"common.form.rule.input"},{name:A.formatMessage({id:"common.form.password"})})}]},E.createElement(ne.default.Password,{autoComplete:"current-password",prefix:E.createElement(re.Z,null),style:{height:44},placeholder:A.formatMessage({id:"common.login.password.holder"})})),E.createElement(I.ZP,{type:"link",size:"small",className:"forgot-password",style:{fontSize:12,padding:0},href:(0,h.o)(r.o.resetPassword,A.locale),target:"_blank"},A.formatMessage({id:"common.button.forgotpassword"}))),E.createElement(I.ZP,{htmlType:"submit",type:"primary",block:!0,loading:t.loading,icon:E.createElement(Ue.Z,{type:"icon-login"}),style:{height:"44px",fontSize:"14px",marginTop:20}},A.formatMessage({id:"common.button.login"})),P())},f=e(75271);const Ze=Y.ZP.div`
  display: flex;
  flex-direction: column;
  height: 300px;
  .spin {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
  }
`,Re=Y.ZP.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  gap: 24px;
  width: 100%;
  max-width: 100%;
  margin-top: 52px;
`,ze=(0,Y.ZP)(I.ZP).attrs({type:"link",size:"small",block:!0})`
  margin-top: 20px;
`,Te=(0,Y.ZP)(I.ZP).attrs({type:"primary",block:!0})`
  height: 48px;
`,pe=Y.ZP.span`
  display: flex;
  align-items: center;
  gap: 8px;
`,et=(0,Y.ZP)(v.Z)`
  margin-block: 24px !important;
  .ant-divider-inner-text {
    color: var(--ant-color-text-secondary);
  }
`,We=(0,L.kc)(({token:t,css:n})=>({errorMessage:n`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    color: ${t.colorText};
    .title {
      font-weight: var(--font-weight-semibold);
    }
  `,welcome:n`
    display: flex;
    margin-bottom: 32px;
    font-size: 20px;
    justify-content: center;
    align-items: center;
    .text {
      color: ${t.colorText};
    }
  `}));var je=()=>{const[t,n]=fe.ZP.useMessage(),{styles:o}=We(),[,l]=(0,d.KO)(s.LF),{initialState:A,setInitialState:x}=(0,a.useModel)("@@initialState")||{},[P,M]=(0,Q.useState)(null),N=(0,a.useIntl)(),[B]=j.Z.useForm(),[c,b]=(0,Q.useState)(!1),[z,k]=(0,Q.useState)(!1),F=()=>f.createElement("div",{className:o.welcome},f.createElement("div",{className:"flex-center"},f.createElement("span",{className:"text"},N==null?void 0:N.formatMessage({id:"users.login.title"})),f.createElement("img",{src:C,alt:"logo",style:{height:"36px",marginLeft:10}}))),K=async u=>{te(u,!0)},Ae=async()=>{var u;const H=await((u=A==null?void 0:A.fetchUserInfo)==null?void 0:u.call(A));return H&&(0,Ee.flushSync)(()=>{x(De=>({...De,currentUser:H}))}),H},V=u=>{M(u),t.error({duration:5,content:f.createElement("div",{className:o.errorMessage},f.createElement("div",{className:"title"},N.formatMessage({id:"common.login.auth.failed"})),f.createElement("div",{className:"message"},(u==null?void 0:u.message)||"Unknown error"))})};(0,Q.useEffect)(()=>{const u=new URLSearchParams(window.location.search),H=u.get("error");if(!H)return;const he={source_conflict:"common.login.error.source_conflict",auth_failed:"common.login.error.auth_failed"}[H];he&&V(new Error(N.formatMessage({id:he}))),u.delete("error");const Ce=u.toString();a.history.replace(window.location.pathname+(Ce?`?${Ce}`:""))},[]);const{handleLogin:ae,submitLoading:q}=Be({fetchUserInfo:Ae,form:B,onSuccess:async u=>{l(u),u!=null&&u.require_password_change||K(u)},onError:u=>{}}),W=ve({fetchUserInfo:Ae,onSuccess:u=>{l(u),K({})},onLoading:u=>{k(u)},onError:V}),ie=()=>{b(!0)},oe=()=>{W.loginWithExternalAuth(),k(!0),M(null)},J=!!W.options.external_auth,ue=(0,Q.useMemo)(()=>z&&!P,[z,P]),S=()=>!J||c?null:f.createElement(Re,null,W.options.external_auth&&f.createElement(Te,{onClick:W.loginWithExternalAuth},f.createElement(pe,null,N.formatMessage({id:"common.external.login"},{type:W.displayName}))),f.createElement(I.ZP,{type:"link",block:!0,onClick:ie},f.createElement(pe,null,N.formatMessage({id:"common.login.password"}))));return f.createElement("div",null,n,f.createElement("div",null,ue?f.createElement(Ze,null,F(),f.createElement("div",{className:"spin"},f.createElement(Pe.Z,{description:N.formatMessage({id:"common.login.auth"}),size:"middle"},f.createElement("div",{style:{width:300}})))):f.createElement(f.Fragment,null,F(),S(),(!J||c)&&f.createElement(Se,{handleLogin:ae,form:B,loading:q,loginOption:W.options}),J&&c&&f.createElement(ze,{onClick:oe},N.formatMessage({id:"common.external.login"},{type:W.displayName})))))},R=e(75271),ke=()=>{const t=(0,a.useIntl)(),[n]=j.Z.useForm(),[o,l]=(0,d.KO)(s.LF),[A,x]=(0,d.KO)(s.SH),P=async B=>{te(B,!1)},M=B=>{var c,b;return((b=(c=$().AES)==null?void 0:c.decrypt)==null?void 0:b.call(c,B,O.S9)).toString($().enc.Utf8)},N=async B=>{try{await(0,_.gQ)({new_password:B.new_password,current_password:M(A)}),await l({...o||{},require_password_change:!1}),x(""),(0,p.ne)(),(0,O.jz)(O.Kh,null),P(o),fe.ZP.success(t.formatMessage({id:"common.message.success"}))}catch{}};return R.createElement("div",null,R.createElement(j.Z,{layout:"vertical",requiredMark:!1,form:n,style:{margin:"0 auto"},onFinish:N},R.createElement("h2",{className:"justify-center m-b-20 flex-column flex-center"},R.createElement("span",null,t.formatMessage({id:"users.password.modify.title"})),R.createElement("span",{style:{padding:"6px 0",fontSize:"var(--font-size-base)",fontWeight:"var(--font-weight-normal)",color:"var(--ant-color-text-tertiary)"}},t.formatMessage({id:"users.password.modify.description"}))),R.createElement(j.Z.Item,{name:"new_password",style:{marginBottom:20},label:t.formatMessage({id:"users.form.newpassword"}),rules:[{required:!0,pattern:ge.tb,message:t.formatMessage({id:"users.form.rule.password"})}]},R.createElement(ne.default.Password,{style:{height:44},autoComplete:"new-password",placeholder:t.formatMessage({id:"common.login.newpassword.holder"}),prefix:R.createElement(re.Z,null)})),R.createElement(j.Z.Item,{style:{marginBottom:20},name:"confirm_password",label:t.formatMessage({id:"users.password.confirm"}),dependencies:["new_password"],rules:[{required:!0,message:t.formatMessage({id:"users.password.confirm.empty"})},({getFieldValue:B})=>({validator(c,b){return!b||B("new_password")===b?Promise.resolve():Promise.reject(new Error(t.formatMessage({id:"users.password.confirm.error"})))}})]},R.createElement(ne.default.Password,{style:{height:44},autoComplete:"new-password",placeholder:t.formatMessage({id:"common.login.confirm.holder"}),prefix:R.createElement(re.Z,null)})),R.createElement(I.ZP,{htmlType:"submit",type:"primary",block:!0,style:{height:"44px",fontSize:"14px",marginTop:8}},t.formatMessage({id:"common.button.submit"}))))},Ke=e(96397);const He=()=>{const[t,n]=(0,Q.useState)(()=>{const o=Ke.mp.getItem(s.Ee,null),l=p.B2.getItem(s.qV,"");return!!(o!=null&&o.require_password_change)&&!l});return(0,Q.useEffect)(()=>{t&&(0,_.kS)().finally(()=>{n(!1)})},[]),t};var G=e(75271);const Ve=(0,L.kc)(({token:t,css:n})=>({header:n`
    display: flex;
    align-items: center;
    gap: 8px;
    position: fixed;
    right: 0;
    top: 0;
    height: 60px;
    padding: 20px;
    z-index: 100;
    .anticon-global {
      color: ${t.colorText};
    }
    .anticon:hover {
      color: ${t.colorTextTertiary};
    }
  `,formContainer:n`
    flex: 1;
    padding-top: 64px;
    width: 100%;
  `})),Je=Y.ZP.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100vh;
  .ant-form-item-label {
    line-height: 1;
    padding-bottom: 4px;
  }
  .ant-form-item-label > label:after {
    display: none;
  }
  .ant-form-item-label > label {
    height: auto !important;
  }
`,Xe=Y.ZP.div`
  margin: 0 auto;
  width: 400px;
  position: relative;
  z-index: 999;
  border-radius: var(--border-radius-modal);
  height: max-content;
  padding: 40px;
  background-color: var(--color-modal-content-bg);
  box-shadow: var(--color-modal-box-shadow);
  .field-wrapper {
    background-color: transparent !important;
  }

  .ant-input-outlined.ant-input-status-error:not(.ant-input-disabled) {
    background-color: transparent !important;
  }
`,$e=t=>{var n,o;return((o=(n=$().AES)==null?void 0:n.decrypt)==null?void 0:o.call(n,t,O.S9)).toString($().enc.Utf8)};var _e=()=>{var t,n;const{styles:o}=Ve(),l=(0,a.useIntl)(),A=(0,a.useNavigate)(),x=(0,Fe.Z)(),{themeData:P,userSettings:M,isDarkTheme:N}=(0,Me.Z)(),B=(0,w.K)(M,l),[c,b]=(0,d.KO)(s.LF),[z,k]=(0,d.KO)(s.SH),{initialState:F,setInitialState:K}=(0,a.useModel)("@@initialState")||{},Ae=He(),V=(0,me.DA)(),ae=(t=V==null?void 0:V.login)==null?void 0:t.CustomLoginComponent,q=(n=V==null?void 0:V.login)==null?void 0:n.shouldUseCustomLogin,W=(0,Q.useMemo)(()=>q==null?void 0:q(M),[q,M]),ie=async S=>{!S||S!=null&&S.require_password_change||(te(S,!0),F!=null&&F.currentUser||K(u=>({...u,currentUser:S})))};(0,Q.useEffect)(()=>{ie(c)},[c]);const oe=(0,Q.useCallback)(async()=>{var S;const u=await((S=F==null?void 0:F.fetchUserInfo)==null?void 0:S.call(F));return u&&(0,Ee.flushSync)(()=>{K(H=>({...H,currentUser:u}))}),u},[F,K]),J=(0,Q.useCallback)(()=>{(0,p.ne)(),(0,O.jz)(O.Kh,null)},[]),ue=(0,Q.useMemo)(()=>({useLocalAuth:Be,useSSOAuth:ve,userInfo:c,setUserInfo:b,fetchUserInfo:oe,checkDefaultPage:te,initialPassword:z,setInitialPassword:k,decryptInitialPassword:$e,updatePassword:_.gQ,passwordReg:ge.tb,onPasswordChanged:J,resetPasswordUrl:(0,h.o)(r.o.resetPassword,l.locale),formLogoUrl:C}),[c,b,oe,z,k,J,l.locale]);return G.createElement(ye.ZP,{componentSize:"large",theme:P},G.createElement(we.o,{...B,hooks:{...B.hooks,useUserSettingsStorage:()=>x},services:{request:a.request,router:{push:S=>A(S),replace:S=>A(S,{replace:!0}),goBack:()=>A(-1)}}},G.createElement("div",{className:o.header},G.createElement(Ie.Z,null),G.createElement(le.Z,null)),G.createElement(D.Z,null),G.createElement(Qe.Z,{isDarkTheme:N}),W&&ae?G.createElement(ae,{kit:ue}):G.createElement(Je,null,G.createElement(de.Z,{align:"center",className:o.formContainer},G.createElement(Xe,null,c!=null&&c.require_password_change&&!Ae?G.createElement(ke,null):G.createElement(je,null))),G.createElement(X,null))))}},61221:function(U,g,e){"use strict";e.d(g,{o:function(){return s}});const C=new Map([["en-US","en"],["zh-CN","zh"],["ja-JP","ja"],["ru-RU","ru"],["tr-TR","tr"]]),s=(p="",w="en-US")=>{const D=C.get(w)??"en";return`/help/${D==="en"?"":`${D}/`}${p}`}},82536:function(U,g,e){"use strict";U.exports=e.p+"static/gpustack-logo.170e4fba.png"},34959:function(U,g,e){"use strict";U.exports=e.p+"static/small-logo-200x200.cf14a378.png"},96581:function(){}}]);
