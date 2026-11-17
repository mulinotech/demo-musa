import{c as A,M as Ye,C as Ze,D as Ne,A as ea,S as ke,G as O,u as oe,j as e,a as aa,p as ta,r as l,l as oa,X as te,R as sa,N as na,b as ra,d as we,e as ve,f as ee,O as ia,g as la}from"./index-D27fune7.js";import{m as ae}from"./react-45oNr2M3.js";import{C as da}from"./calendar-days-4Hn8reNb.js";import{U as ca}from"./users-gEqe2smi.js";import{C as pa}from"./calculator-BlBlC5l_.js";import{B as ma}from"./boxes-Fl4R9Pum.js";import{F as Se}from"./file-text-BEEYEEYg.js";import{S as ha}from"./settings-D_CbMPz7.js";import{M as xa}from"./message-circle-6RB7eO-i.js";import{A as ye}from"./index-mOwW8fRb.js";import{P as je}from"./pencil-C2tvIhHp.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ba=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]],ua=A("layout-dashboard",ba);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],$e=A("log-out",fa);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ga=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]],wa=A("panel-left-close",ga);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const va=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m14 9 3 3-3 3",key:"8010ee"}]],ya=A("panel-left-open",va);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ja=[["path",{d:"M10 15H6a4 4 0 0 0-4 4v2",key:"1nfge6"}],["path",{d:"m14.305 16.53.923-.382",key:"1itpsq"}],["path",{d:"m15.228 13.852-.923-.383",key:"eplpkm"}],["path",{d:"m16.852 12.228-.383-.923",key:"13v3q0"}],["path",{d:"m16.852 17.772-.383.924",key:"1i8mnm"}],["path",{d:"m19.148 12.228.383-.923",key:"1q8j1v"}],["path",{d:"m19.53 18.696-.382-.924",key:"vk1qj3"}],["path",{d:"m20.772 13.852.924-.383",key:"n880s0"}],["path",{d:"m20.772 16.148.924.383",key:"1g6xey"}],["circle",{cx:"18",cy:"15",r:"3",key:"gjjjvw"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Na=A("user-cog",ja);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ka=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],Sa=A("wallet",ka),$a=["admin","gerente","gerente_admin","gerente_comercial","profissional","vendedor"],M=$a.concat(["secretaria"]),Ce=[{to:"/crm",fim:!0,label:"Visão Geral",icon:ua,papeis:O.concat(["profissional"],Ne)},{to:"/crm/agenda",fim:!1,label:"Agenda",icon:da,papeis:M},{to:"/crm/pacientes",fim:!1,label:"Pacientes",icon:ca,papeis:M},{to:"/crm/atendimento",fim:!1,label:"Atendimento",icon:Ye,papeis:M},{to:"/crm/funil",fim:!1,label:"Funil & Leads",icon:Ze,papeis:M}],Ee=[{to:"/crm/financeiro",fim:!1,label:"Financeiro",icon:Sa,papeis:Ne},{to:"/crm/precificacao",fim:!1,label:"Precificação",icon:pa,papeis:["admin","gerente","gerente_admin","financeiro"]},{to:"/crm/estoque",fim:!1,label:"Estoque",icon:ma,papeis:["admin","gerente","gerente_admin","gerente_comercial","profissional","financeiro"]},{to:"/crm/fidelidade",fim:!1,label:"Fidelidade",icon:ea,papeis:["admin","gerente","gerente_admin","gerente_comercial","profissional"]},{to:"/crm/documentos",fim:!1,label:"Documentos",icon:Se,papeis:["admin","gerente","gerente_admin","gerente_comercial","profissional"]},{to:"/crm/cadastros",fim:!1,label:"Cadastros",icon:ha,papeis:O.concat(["profissional"])},{to:"/crm/whatsapp",fim:!1,label:"Integração WhatsApp",icon:xa,papeis:O.concat(["profissional","secretaria"])},{to:"/crm/usuarios",fim:!1,label:"Usuários",icon:Na,papeis:["admin"]},{to:"/crm/logs",fim:!1,label:"Logs do Sistema",icon:ke,papeis:O.concat(["profissional"])}],Ca=Ce.concat(Ee),Ea=n=>m=>m.papeis.length===0||m.papeis.includes(n),Pa=n=>{let m=null;for(const x of Ca)(x.fim?n===x.to:n===x.to||n.startsWith(x.to+"/"))&&(!m||x.to.length>m.to.length)&&(m=x);return m};function Aa({isAiConfigured:n,onAbrirMenu:m,onSair:x}){const C=oe(),j=Pa(C.pathname),y=j?j.icon:null;return e.jsx("header",{className:"bg-white border-b border-brand-gold/20 shadow-xs sticky top-0 z-50 shrink-0",children:e.jsxs("div",{className:"h-16 md:h-20 px-3 sm:px-5 lg:px-8 flex items-center justify-between gap-3",children:[e.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[e.jsx("button",{onClick:m,"aria-label":"Abrir menu",className:"lg:hidden p-2 -ml-1 rounded-xl text-brand-brown/70 hover:bg-brand-beige cursor-pointer shrink-0",children:e.jsx(aa,{className:"h-5 w-5"})}),e.jsxs("div",{className:"min-w-0",children:[e.jsxs("h2",{className:"text-base md:text-xl font-serif font-semibold tracking-wide text-brand-brown truncate flex items-center gap-2",children:[y&&e.jsx(y,{className:"h-4 w-4 md:h-5 md:w-5 text-brand-gold shrink-0"}),j?j.label:"Console"]}),e.jsx("p",{className:"text-[9px] font-sans tracking-wide uppercase text-brand-gold font-medium truncate lg:hidden",children:"Dra. Musa Estética de Elite"})]})]}),e.jsxs("div",{className:"flex items-center gap-2 sm:gap-4 shrink-0",children:[e.jsxs("div",{className:"hidden sm:flex items-center space-x-2 bg-brand-beige/50 border border-brand-gold/20 px-3 py-1.5 rounded-full",children:[e.jsx("span",{className:`h-2.5 w-2.5 rounded-full ${n?"bg-emerald-500 animate-pulse":"bg-amber-500"}`}),e.jsxs("span",{className:"text-xs font-medium text-brand-brown font-mono whitespace-nowrap",children:["IA SMART: ",n?"ONLINE":"DEMO MODE"]})]}),x&&e.jsx("button",{onClick:x,title:"Sair do console",className:"lg:hidden p-2 rounded-full text-brand-brown/60 hover:text-brand-brown hover:bg-brand-beige cursor-pointer",children:e.jsx($e,{className:"h-5 w-5"})})]})]})})}const Ta=sa;function Da(n){const m=ta(),x=oe(),C=Ea(m),j=Ce.filter(C),y=Ee.filter(C);l.useEffect(()=>{n.aoFechar()},[x.pathname]),l.useEffect(()=>{if(!n.aberta)return;const b=N=>{N.key==="Escape"&&n.aoFechar()};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[n.aberta,n]);const q=n.recolhida?"lg:w-[4.5rem]":"lg:w-60",z=b=>{const N=b.icon;return e.jsx(na,{to:b.to,end:b.fim,title:n.recolhida?b.label:void 0,className:({isActive:T})=>"group flex items-center gap-2.5 rounded-xl text-xs font-semibold transition-all duration-200 "+(n.recolhida?"lg:justify-center lg:px-0 px-3 py-2":"px-3 py-2")+" "+(T?"bg-brand-brown text-brand-beige shadow-sm":"text-brand-brown/80 hover:bg-brand-beige hover:text-brand-brown"),children:({isActive:T})=>e.jsxs(e.Fragment,{children:[e.jsx(N,{className:"h-4 w-4 shrink-0 "+(T?"text-brand-gold":"text-brand-gold/80")}),e.jsx("span",{className:"whitespace-nowrap "+(n.recolhida?"lg:hidden":""),children:b.label})]})},b.to)},R=(b,N)=>N.length===0?null:e.jsxs("div",{className:"space-y-1",children:[e.jsxs("p",{className:"text-[9px] uppercase tracking-[0.14em] font-bold text-brand-brown/40 px-3 pt-2 pb-0.5 "+(n.recolhida?"lg:text-center lg:px-0 lg:tracking-normal":""),children:[n.recolhida?e.jsx("span",{className:"hidden lg:inline",children:"·"}):null,e.jsx("span",{className:n.recolhida?"lg:hidden":"",children:b})]}),N.map(z)]});return e.jsxs(e.Fragment,{children:[n.aberta&&e.jsx("div",{onClick:n.aoFechar,className:"fixed inset-0 z-[60] bg-brand-brown/40 backdrop-blur-sm lg:hidden","aria-hidden":!0}),e.jsxs("aside",{className:"fixed inset-y-0 left-0 z-[61] w-64 bg-white border-r border-brand-gold/20 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 lg:transition-[width] "+q+" "+(n.aberta?"translate-x-0":"-translate-x-full"),children:[e.jsxs("div",{className:"flex items-center gap-2.5 px-4 h-20 shrink-0 border-b border-brand-gold/15",children:[e.jsx("div",{className:"bg-white p-2 rounded-full shadow-inner flex items-center justify-center shrink-0 border border-brand-gold/20",children:e.jsx("img",{src:oa,alt:"Musa CRM",className:"h-6 w-6 object-contain"})}),e.jsxs("div",{className:"min-w-0 "+(n.recolhida?"lg:hidden":""),children:[e.jsx("h1",{className:"text-sm font-serif font-semibold tracking-wide text-brand-brown leading-tight truncate",children:"Dra. Musa Estética"}),e.jsx("p",{className:"text-[9px] font-sans tracking-wide uppercase text-brand-gold font-medium leading-tight",children:"CRM Concierge & Skin AI"})]}),e.jsx("button",{onClick:n.aoFechar,className:"ml-auto p-2 rounded-full text-brand-brown/60 hover:bg-brand-beige cursor-pointer lg:hidden","aria-label":"Fechar menu",children:e.jsx(te,{className:"h-4 w-4"})})]}),e.jsxs("nav",{className:"flex-1 overflow-y-auto px-2.5 pb-3",children:[R("Dia a dia",j),R("Gestão",y)]}),e.jsxs("div",{className:"shrink-0 border-t border-brand-gold/15 p-2.5 space-y-1",children:[e.jsxs("div",{className:"px-3 py-1 "+(n.recolhida?"lg:hidden":""),children:[e.jsx("p",{className:"text-[9px] uppercase tracking-widest text-brand-brown/40 font-bold",children:"Acesso"}),e.jsx("p",{className:"text-[11px] text-brand-brown/70",children:Ta[m]||m||"—"})]}),e.jsxs("button",{onClick:n.aoRecolher,className:"hidden lg:flex items-center gap-2.5 w-full rounded-xl px-3 py-2 text-[11px] font-semibold text-brand-brown/60 hover:bg-brand-beige hover:text-brand-brown cursor-pointer transition-colors "+(n.recolhida?"justify-center px-0":""),title:n.recolhida?"Expandir menu":"Recolher menu",children:[n.recolhida?e.jsx(ya,{className:"h-4 w-4 shrink-0"}):e.jsx(wa,{className:"h-4 w-4 shrink-0"}),e.jsx("span",{className:n.recolhida?"hidden":"",children:"Recolher menu"})]}),n.onSair&&e.jsxs("button",{onClick:n.onSair,className:"flex items-center gap-2.5 w-full rounded-xl px-3 py-2 text-[11px] font-semibold text-brand-brown/70 hover:bg-red-50 hover:text-red-700 cursor-pointer transition-colors "+(n.recolhida?"lg:justify-center lg:px-0":""),title:"Sair do console",children:[e.jsx($e,{className:"h-4 w-4 shrink-0"}),e.jsx("span",{className:n.recolhida?"lg:hidden":"",children:"Sair"})]})]})]})]})}const Fa=["Preço","Sem retorno da paciente","Escolheu outra clínica","Sem horário compatível","Contraindicação / não indicada","Só pesquisando","Outro"],Ra={"/crm":{aba:"dashboard",titulo:"Painel de Visao Geral"},"/crm/funil":{aba:"pipeline",titulo:"Funil & Gestao de Leads"},"/crm/pacientes":{aba:"clients",titulo:"Diretorio de Pacientes"},"/crm/atendimento":{aba:"chat",titulo:"Central de Atendimento"}};function Qa({isOpen:n=!0,onClose:m,onUpdateLeadStatus:x}){var ge;const C=ra(),j=oe(),y=Ra[j.pathname.replace(/\/$/,"")||"/crm"],[q,z]=l.useState([]),[R,b]=l.useState([]),[N,T]=l.useState([]),[Pe,Ae]=l.useState([]),[se,Te]=l.useState([]),[L,De]=l.useState([]),[ne,Fe]=l.useState(!1),[La,Re]=l.useState(!1),[Le,re]=l.useState(!1),[Ie,ie]=l.useState(!1),[le,_e]=l.useState(()=>{try{return localStorage.getItem("musa_menu_recolhido")==="1"}catch{return!1}}),[d,D]=l.useState(null),de=a=>se.find(t=>t.id===a),[Ia,_a]=l.useState("crm"),[I,B]=l.useState(null),f=(a,t)=>{B({type:a,text:t}),window.setTimeout(()=>B(null),7e3)},[U,G]=l.useState(we),[V,H]=l.useState(""),[_,J]=l.useState(""),[E,W]=l.useState(!1),[P,Q]=l.useState(""),[ce,K]=l.useState(!1),[pe,X]=l.useState(!1),[me,he]=l.useState(!1),[Y,xe]=l.useState("");l.useEffect(()=>{d?(G(ve(d.phone||"")),H(d.email||""),J(d.salesNotes||""),W(!!d.qualified),Q(d.interest||""),K(!1),X(!1)):(G(we),H(""),J(""),W(!1),Q(""),K(!1),X(!1)),xe("")},[d==null?void 0:d.id]);const Z=()=>({"Content-Type":"application/json","x-user-role":localStorage.getItem("userRole")||"","x-salesperson-id":localStorage.getItem("salespersonId")||"","x-salesperson-name":localStorage.getItem("salespersonName")||(localStorage.getItem("userRole")==="admin"?"Proprietária (Master)":"")}),h=async(a=!1)=>{a||re(!0);try{const t=Date.now(),o={"x-user-role":localStorage.getItem("userRole")||"","x-salesperson-id":localStorage.getItem("salespersonId")||"","x-salesperson-name":localStorage.getItem("salespersonName")||(localStorage.getItem("userRole")==="admin"?"Proprietária (Master)":"")},[c,k,p,r,S,g,w]=await Promise.all([fetch(`/api/clients?_t=${t}`,{headers:o}),fetch(`/api/treatments?_t=${t}`,{headers:o}),fetch(`/api/interactions?_t=${t}`,{headers:o}),fetch(`/api/config?_t=${t}`,{headers:o}),fetch(`/api/leads?_t=${t}`,{headers:o}),fetch(`/api/treatment-catalog?_t=${t}`,{headers:o}),fetch(`/api/treatment-plans?_t=${t}`,{headers:o})]);if(c.ok&&k.ok&&p.ok&&r.ok&&S.ok&&g.ok&&w.ok){z(await c.json()),b(await k.json()),Ae(await p.json());const $=await g.json();De($.map(i=>({id:i.id,name:i.name,price:Number(i.price),packagePrice:i.package_price?Number(i.package_price):void 0,duration:i.duration?Number(i.duration):void 0,description:i.description||"",indicatedRegions:i.target_regions||"",restrictions:i.restrictions||""}))),T(await w.json());const v=(await S.json()).map(i=>({id:i.id,name:i.name,phone:i.whatsapp,email:i.email||"",interest:i.treatment,status:i.status||"new",source:i.source||"site",salespersonId:i.salesperson_id,lastEditedBy:i.last_edited_by,salesNotes:i.sales_notes||"",qualified:!!i.qualified,scoreResult:i.score_result,clientId:i.client_id||null,convertedAt:i.converted_at||null,createdAt:i.date||new Date().toISOString()}));Te(v);const s=await r.json();Fe(s.hasGemini),Re(s.hasEvolution)}}catch(t){console.error("Error loading CRM unifed data:",t)}finally{a||re(!1)}},be=async(a,t,o,c,k,p,r)=>{var S,g;try{const $={new:"novo",contacted:"contatado",proposal_sent:"agendado",converted:"arquivado",lost:"perdido"}[t]||t||"novo",u=await fetch(`/api/leads/${a}`,{method:"PUT",headers:Z(),body:JSON.stringify({status:$,whatsapp:o!==void 0?o:void 0,email:c!==void 0?c:void 0,salesNotes:k!==void 0?k:void 0,qualified:p!==void 0?p:void 0,treatment:r!==void 0?r:void 0})});if(u.ok){const v=await u.json().catch(()=>({})),s=(v==null?void 0:v.conversao)||null;return(s==null?void 0:s.acao)==="criar"?f("ok",`Venda fechada. Ficha de paciente criada para ${(S=s.cliente)==null?void 0:S.nome}.`):(s==null?void 0:s.acao)==="vincular"?f("ok",`Venda fechada. Vinculada à ficha que já existia de ${(g=s.cliente)==null?void 0:g.nome} — nenhuma ficha nova foi criada.`):(s==null?void 0:s.acao)==="ambiguo"&&f("warn",`Venda fechada, mas a ficha não foi vinculada: ${s.porque} Abra o lead para escolher.`),await h(),x&&x(a,t,o,c),!0}else{const v=await u.json().catch(()=>({}));return f("err",`Não foi possível salvar o lead: ${v.details||v.error||`erro ${u.status}`}`),!1}}catch(w){return console.error(w),f("err","Erro de conexão ao salvar o lead. Verifique sua internet e tente novamente."),!1}};l.useEffect(()=>{n&&h()},[n]);const ue=()=>{la(),localStorage.removeItem("userRole"),localStorage.removeItem("salespersonId"),localStorage.removeItem("salespersonName"),m?m():C("/",{replace:!0})},Me=async a=>{const t={new:"novo",contacted:"contatado",proposal_sent:"agendado",converted:"arquivado"};await fetch("/api/leads/manual",{method:"POST",headers:Z(),body:JSON.stringify({name:a.name,whatsapp:a.phone,email:a.email,treatment:a.interest,status:t[a.status]||a.status||"novo",source:a.source||"manual",salespersonId:a.salespersonId||void 0,message:"Paciente inserido manualmente pelo Kanban comercial."})}),await h()},Oe=async a=>{try{const t=await fetch("/api/clients",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(t.ok)return await h(!0),{ok:!0};const o=await t.json().catch(()=>({}));return{ok:!1,error:o.error||`erro ${t.status}`,duplicadas:o.duplicadas}}catch(t){return console.error(t),{ok:!1,error:"Sem conexão com o servidor."}}},qe=async a=>{try{const t=await fetch("/api/treatments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(t.ok){await h(!0);return}const o=await t.json().catch(()=>({}));throw new Error(o.error||`erro ${t.status}`)}catch(t){throw console.error(t),t}},ze=async(a,t)=>{try{(await fetch(`/api/treatments/${a}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).ok&&await h(!0)}catch(o){console.error(o)}},Be=async(a,t)=>{try{const o=await fetch("/api/interactions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clientId:a,type:"whatsapp",content:t,direction:"out"})}),c=await o.json();o.ok?(c.whatsappSent===!1&&f("warn",`Mensagem salva no CRM, mas não foi entregue pelo WhatsApp: ${c.whatsappError||"verifique se a instância está conectada no Gerenciador."}`),await h(!0)):f("err",c.error||"Erro ao registrar mensagem.")}catch(o){console.error(o),f("err","Erro de conexão ao enviar mensagem.")}},Ue=async(a,t)=>{try{(await fetch(`/api/clients/${a}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).ok&&await h(!0)}catch(o){console.error(o)}},Ge=async a=>{try{const t=await fetch(`/api/clients/${a}`,{method:"DELETE"});return t.ok?(await h(),{ok:!0}):{ok:!1,erro:(await t.json().catch(()=>({}))).error||"Não foi possível excluir a ficha."}}catch(t){return console.error(t),{ok:!1,erro:"Erro de conexão ao excluir a ficha."}}},Ve=async a=>{try{(await fetch(`/api/leads/${a}`,{method:"DELETE",headers:Z()})).ok&&await h()}catch(t){console.error(t)}},He=async a=>{try{const t=await fetch("/api/treatment-plans",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(t.ok){await h(!0);return}const o=await t.json().catch(()=>({}));throw Object.assign(new Error(o.error||`erro ${t.status}`),{contraindicacoes:o.contraindicacoes||null})}catch(t){throw console.error(t),t}},Je=async(a,t)=>{try{(await fetch(`/api/treatment-plans/${a}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)})).ok&&await h(!0)}catch(o){console.error(o)}},We=async a=>{try{(await fetch(`/api/treatment-plans/${a}`,{method:"DELETE"})).ok&&await h(!0)}catch(t){console.error(t)}},Qe=async(a,t)=>{try{const o=await fetch(`/api/treatment-sessions/${a}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)});if(o.ok){await h(!0);return}const c=await o.json().catch(()=>({}));throw new Error(c.error||`erro ${o.status}`)}catch(o){throw console.error(o),o}},fe=a=>`<span style="font-size:.7em;font-weight:400;color:#5A6478;">${a}</span>`,F=(a,t,o)=>a==null?fe(o):t(a),Ke=async a=>{try{const t=new URLSearchParams(window.location.search),o=t.get("de"),c=t.get("ate"),k=await fetch("/api/reports/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({aba:a,periodo:o&&c?{inicio:o,fim:c+"T23:59:59"}:void 0})});if(!k.ok){alert("Erro ao obter dados do relatório.");return}const p=await k.json(),{data:r,periodo:S}=p,g=window.open("","_blank");if(!g){alert("Por favor, permita popups para visualizar o relatório.");return}const w=new Date(S.inicio).toLocaleDateString("pt-BR"),$=new Date(S.fim).toLocaleDateString("pt-BR");let u="";p.aba==="VISÃO GERAL"?u=`
          <div class="report-header">
            <h2>Relatório de Gestão Comercial & Financeira</h2>
            <p class="subtitle">${p.clinica}</p>
            <p class="period">Período: ${w} a ${$}</p>
          </div>
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="label">Faturamento Total <em style="font-weight:400;color:#5A6478;">(${r.faturamentoFonte})</em></span>
              <span class="value font-serif">R$ ${r.faturamentoTotal.toLocaleString("pt-BR",{minimumFractionDigits:2})}</span>
            </div>
            <div class="metric-card">
              <span class="label">Ticket Médio por Paciente</span>
              <span class="value font-serif">${F(r.ticketMedio,s=>"R$ "+s.toLocaleString("pt-BR",{minimumFractionDigits:2}),"nenhuma paciente atendida no período")}</span>
            </div>
            <div class="metric-card">
              <span class="label">Conversão Geral <em style="font-weight:400;color:#5A6478;">(venda fechada ÷ leads do período)</em></span>
              <span class="value font-serif">${F(r.taxaConversao,s=>s.toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1})+"%","nenhum lead no período")}</span>
            </div>
            <div class="metric-card">
              <span class="label">Pacientes Ativos</span>
              <span class="value font-serif">${r.totalPacientesAtivos}</span>
            </div>
          </div>
          <div class="section-title">Top 3 Procedimentos por Faturamento</div>
          <p class="nota">Este quadro sai das <strong>sessões lançadas</strong>, e não do razão — o
          Financeiro não sabe qual procedimento gerou cada receita. Por isso a soma das três linhas
          não fecha com o Faturamento Total acima.</p>
          <table>
            <thead>
              <tr>
                <th>Procedimento / Tipo de Sessão</th>
                <th style="text-align: right;">Sessões</th>
                <th style="text-align: right;">Total das Sessões</th>
              </tr>
            </thead>
            <tbody>
              ${r.top3ProcedimentosPorFaturamento.length?r.top3ProcedimentosPorFaturamento.map(s=>`
                <tr>
                  <td style="font-weight: bold;">${s.nome}</td>
                  <td style="text-align: right;">${s.sessoes}</td>
                  <td style="text-align: right; color: #10B981; font-weight: bold;">R$ ${s.faturamento.toLocaleString("pt-BR",{minimumFractionDigits:2})}</td>
                </tr>
              `).join(""):'<tr><td colspan="3" style="color:#5A6478;">Nenhuma sessão realizada no período.</td></tr>'}
            </tbody>
          </table>
        `:p.aba==="FUNIL"?u=`
          <div class="report-header">
            <h2>Relatório de Leads & Funil de Atração</h2>
            <p class="subtitle">${p.clinica}</p>
            <p class="period">Período: ${w} a ${$}</p>
          </div>
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="label">Tempo Mediano até a Venda Fechada</span>
              <span class="value font-serif">${F(r.tempoMedioConversaoEmDias,s=>s.toLocaleString("pt-BR")+" dias","ainda não há venda fechada medida no período")}</span>
              ${r.tempoConversaoAmostra?`<span class="nota">medido sobre ${r.tempoConversaoAmostra} lead(s) fechado(s)</span>`:""}
            </div>
          </div>
          <div class="section-title">Distribuição de Leads por Estágio</div>
          <table>
            <thead>
              <tr>
                <th>Estágio do Funil</th>
                <th style="text-align: right;">Quantidade de Leads</th>
              </tr>
            </thead>
            <tbody>
              ${r.distribuicaoPorEstagio.map(s=>`
                <tr>
                  <td style="font-weight: bold; text-transform: uppercase;">${s.estagio}</td>
                  <td style="text-align: right;">${s.quantidade} leads</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="section-title">Performance por Canal de Aquisição</div>
          <table>
            <thead>
              <tr>
                <th>Canal / Origem</th>
                <th style="text-align: right;">Total Leads</th>
                <th style="text-align: right;">Vendas fechadas</th>
                <th style="text-align: right;">Taxa Conversão</th>
              </tr>
            </thead>
            <tbody>
              ${r.performancePorCanal.map(s=>{const i=s.leads>0?s.convertidos/s.leads*100:0;return`
                  <tr>
                    <td style="font-weight: bold;">${s.nome}</td>
                    <td style="text-align: right;">${s.leads}</td>
                    <td style="text-align: right;">${s.convertidos}</td>
                    <td style="text-align: right; color: #b45309; font-weight: bold;">${i.toLocaleString("pt-BR",{minimumFractionDigits:1,maximumFractionDigits:1})}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        `:p.aba==="PACIENTES"?u=`
          <div class="report-header">
            <h2>Relatório de Análise de Fichas & Retorno</h2>
            <p class="subtitle">${p.clinica}</p>
            <p class="period">Período: ${w} a ${$}</p>
          </div>
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="label">Taxa Geral de Retorno <em style="font-weight:400;color:#5A6478;">(pacientes com mais de um plano)</em></span>
              <span class="value font-serif">${F(r.taxaRetorno,s=>s.toLocaleString("pt-BR")+"%","nenhuma paciente com plano de tratamento")}</span>
              ${r.retornoDetalhe&&r.retornoDetalhe.total?`<span class="nota">${r.retornoDetalhe.comMaisDeUm} de ${r.retornoDetalhe.total} pacientes</span>`:""}
            </div>
          </div>
          <div class="section-title">Top 10 Pacientes com Maior Investimento no Período</div>
          <table>
            <thead>
              <tr>
                <th>Nome da Paciente</th>
                <th style="text-align: right;">Total Investido</th>
              </tr>
            </thead>
            <tbody>
              ${r.top10MaioresInvestidores.map(s=>`
                <tr>
                  <td style="font-weight: bold;">${s.nome}</td>
                  <td style="text-align: right; color: #10B981; font-weight: bold;">R$ ${s.totalInvestido.toLocaleString("pt-BR",{minimumFractionDigits:2})}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          <div class="section-title">Pacientes Inativos (Sem sessões nos últimos 60 dias)</div>
          <table>
            <thead>
              <tr>
                <th>Nome da Paciente</th>
                <th>WhatsApp</th>
                <th style="text-align: right;">Última Sessão</th>
              </tr>
            </thead>
            <tbody>
              ${r.listaInativos.map(s=>`
                <tr>
                  <td>${s.nome}</td>
                  <td style="font-family: monospace;">${s.telefone}</td>
                  <td style="text-align: right; font-weight: bold; color: #dc2626;">${s.ultimoAtendimento}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        `:p.aba==="ATENDIMENTO"&&(u=`
          <div class="report-header">
            <h2>Relatório de Conversas WhatsApp & SAC</h2>
            <p class="subtitle">${p.clinica}</p>
            <p class="period">Período: ${w} a ${$}</p>
          </div>
          <div class="metrics-grid">
            <div class="metric-card">
              <span class="label">Tempo Mediano de Resposta</span>
              <span class="value font-serif">${F(r.tempoMedioResposta,s=>s.toLocaleString("pt-BR")+" min","nenhuma mensagem respondida no período")}</span>
              ${r.respostaAmostra?`<span class="nota">medido sobre ${r.respostaAmostra} resposta(s)</span>`:""}
            </div>
            <div class="metric-card">
              <span class="label">Mensagens Trocadas</span>
              <span class="value font-serif">${r.totalMensagens}</span>
              <span class="nota">${r.recebidas} recebida(s) · ${r.enviadas} enviada(s)</span>
            </div>
            <div class="metric-card">
              <span class="label">Horário de Pico</span>
              <span class="value font-serif">${r.horarioPico||fe("nenhuma mensagem no período")}</span>
              ${r.horarioPicoMensagens?`<span class="nota">${r.horarioPicoMensagens} mensagem(ns) nessa faixa</span>`:""}
            </div>
            <div class="metric-card">
              <span class="label">Conversas sem Resposta</span>
              <span class="value font-serif" style="${r.conversasSemResposta?"color:#b45309;":""}">${r.conversasSemResposta}</span>
              <span class="nota">pacientes que escreveram e não foram respondidas</span>
            </div>
          </div>
        `);const v=`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Relatório ${p.clinica} - ${p.aba}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@600;700&family=Inter:wght@400;600&display=swap');
            body {
              font-family: Inter, Georgia, serif;
              color: #141E33;
              background-color: #ffffff;
              margin: 40px;
              padding: 0;
            }
            .font-serif {
              font-family: Poppins, Georgia, serif;
            }
            .report-header {
              text-align: center;
              border-bottom: 2px solid #0E7FA6;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .report-header h2 {
              font-family: Poppins, Georgia, serif;
              font-size: 24px;
              color: #141E33;
              margin: 0 0 5px 0;
            }
            .report-header .subtitle {
              font-size: 11px;
              text-transform: uppercase;
              letter-spacing: 2px;
              color: #0E7FA6;
              margin: 0 0 10px 0;
              font-weight: 600;
            }
            .report-header .period {
              font-size: 11px;
              color: #5A6478;
              margin: 0;
            }
            .metrics-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 20px;
              margin-bottom: 40px;
            }
            .metric-card {
              background: #F6F8FB;
              border: 1px solid #DCE6F0;
              border-radius: 12px;
              padding: 18px;
              text-align: center;
            }
            .metric-card .label {
              font-size: 10px;
              text-transform: uppercase;
              color: #5A6478;
              letter-spacing: 1px;
              display: block;
              margin-bottom: 6px;
            }
            .metric-card .value {
              font-size: 20px;
              color: #141E33;
              font-weight: bold;
            }
            /* A linha pequena que diz sobre quantos casos o numero foi medido,
               ou de onde ele vem. Ela e' o que impede um numero de ser lido
               como mais firme do que e'. */
            .nota {
              display: block;
              font-size: 10px;
              color: #5A6478;
              margin-top: 6px;
              line-height: 1.5;
            }
            p.nota { margin: -8px 0 12px; }
            .section-title {
              font-family: Poppins, Georgia, serif;
              font-size: 16px;
              border-bottom: 1px solid #DCE6F0;
              padding-bottom: 8px;
              margin: 30px 0 15px 0;
              font-weight: bold;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 30px;
            }
            th, td {
              padding: 10px 12px;
              text-align: left;
              font-size: 12px;
              border-bottom: 1px solid #EDF2F8;
            }
            th {
              background-color: #F6F8FB;
              color: #5A6478;
              text-transform: uppercase;
              font-size: 10px;
              letter-spacing: 1px;
            }
            tr:nth-child(even) {
              background-color: #F6F8FB;
            }
            .footer {
              text-align: center;
              font-size: 9px;
              color: #5A6478;
              margin-top: 50px;
              border-top: 1px dashed #DCE6F0;
              padding-top: 20px;
              opacity: 0.7;
            }
            @media print {
              body { margin: 20px; }
              .metric-card { background: #F6F8FB !important; -webkit-print-color-adjust: exact; }
              th { background: #F6F8FB !important; -webkit-print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          ${u}
          <div class="footer">
            <p>Relatório gerado pelo Musa CRM — ${p.clinica} — em ${new Date().toLocaleString("pt-BR")}. Documento confidencial.</p>
          </div>
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 500);
            };
          <\/script>
        </body>
        </html>
      `;g.document.open(),g.document.write(v),g.document.close()}catch(t){console.error(t),alert("Erro ao gerar PDF do relatório.")}};if(!n)return null;const Xe={clients:q,treatments:R,treatmentPlans:N,interactions:Pe,leads:se,treatmentCatalog:L,isAiConfigured:ne,atualizar:h,onAddClient:Oe,onUpdateClient:Ue,onDeleteClient:Ge,onAddTreatment:qe,onUpdateTreatment:ze,onAddTreatmentPlan:He,onUpdateTreatmentPlan:Je,onDeleteTreatmentPlan:We,onUpdateTreatmentSession:Qe,onAddLead:Me,onUpdateLeadStatus:be,onDeleteLead:Ve,onSelectLead:D,onSendMessage:Be};return e.jsxs("div",{className:"escala-crm fixed inset-0 z-50 flex bg-brand-beige animate-fade-in",children:[e.jsx(Da,{aberta:Ie,recolhida:le,aoFechar:()=>ie(!1),aoRecolher:()=>{const a=!le;_e(a);try{localStorage.setItem("musa_menu_recolhido",a?"1":"0")}catch{}},onSair:ue}),e.jsx("div",{className:"relative flex-1 min-w-0 h-full overflow-hidden flex flex-col justify-between bg-brand-beige",children:e.jsxs("div",{className:"flex-1 flex flex-col overflow-hidden",children:[e.jsx(Aa,{isAiConfigured:ne,onAbrirMenu:()=>ie(!0),onSair:ue}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-4 md:p-6 bg-brand-beige/50",children:[y&&e.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6 bg-white border border-brand-gold/15 p-4 rounded-2xl shadow-xs",children:[e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("h3",{className:"text-xs font-serif font-bold text-brand-brown uppercase tracking-wider",children:y.titulo}),e.jsx("p",{className:"text-[10px] text-brand-brown/65",children:y.aba==="dashboard"?e.jsxs(e.Fragment,{children:["O PDF segue o ",e.jsx("strong",{children:"filtro de período"})," desta tela e usa o mesmo faturamento do Financeiro."]}):e.jsxs(e.Fragment,{children:["Esta tela não tem filtro de período; o PDF consolida o ",e.jsx("strong",{children:"mês atual"}),"."]})})]}),e.jsxs("button",{onClick:()=>Ke(y.aba),className:"flex items-center space-x-1.5 bg-brand-brown hover:bg-brand-brown/95 text-brand-beige px-4 py-2 rounded-xl text-xxs font-bold transition-all shadow-sm font-serif border border-brand-gold/20",children:[e.jsx(Se,{className:"h-3.5 w-3.5 text-brand-gold"}),e.jsx("span",{children:"Gerar Relatorio PDF"})]})]}),Le?e.jsxs("div",{className:"flex flex-col items-center justify-center h-full py-16",children:[e.jsx(ee,{className:"h-8 w-8 text-brand-gold animate-spin mb-2"}),e.jsx("p",{className:"text-[11px] font-mono text-brand-brown tracking-widest uppercase",children:"Atualizando base CRM..."})]}):e.jsx("div",{className:"h-full",children:e.jsx(l.Suspense,{fallback:e.jsxs("div",{className:"flex flex-col items-center justify-center h-full py-16",children:[e.jsx(ee,{className:"h-8 w-8 text-brand-gold animate-spin mb-2"}),e.jsx("p",{className:"text-[11px] font-mono text-brand-brown tracking-widest uppercase",children:"Carregando a tela..."})]}),children:e.jsx(ia,{context:Xe})})})]})]})}),e.jsx(ye,{children:d&&e.jsxs("div",{className:"fixed inset-0 z-50 overflow-hidden",children:[e.jsx(ae.div,{initial:{opacity:0},animate:{opacity:.4},exit:{opacity:0},onClick:()=>D(null),className:"absolute inset-0 bg-brand-brown/40 backdrop-blur-xs"}),e.jsx("div",{className:"absolute inset-y-0 right-0 max-w-full flex pl-10",children:e.jsxs(ae.div,{initial:{x:"100%"},animate:{x:0},exit:{x:"100%"},transition:{type:"spring",damping:25,stiffness:200},className:"w-screen max-w-md bg-white border-l border-brand-gold/25 shadow-2xl flex flex-col h-full",children:[e.jsxs("div",{className:"p-6 border-b border-brand-beige flex justify-between items-center bg-brand-cream/15",children:[e.jsxs("div",{children:[e.jsx("span",{className:"text-[10px] tracking-widest uppercase font-semibold text-brand-gold font-mono",children:"Ficha do Lead"}),e.jsx("h3",{className:"font-serif font-bold text-brand-brown text-base",children:d.name})]}),e.jsx("button",{onClick:()=>D(null),className:"p-2 text-brand-brown/60 hover:text-brand-brown rounded-full",children:e.jsx(te,{className:"h-4 w-4"})})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-6 space-y-6",children:[e.jsxs("button",{type:"button",onClick:()=>W(a=>!a),className:`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${E?"bg-emerald-50 border-emerald-300 hover:border-emerald-400":"bg-brand-beige/50 border-brand-gold/20 hover:border-brand-gold/40"}`,children:[e.jsxs("span",{className:`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${E?"text-emerald-700":"text-brand-brown/60"}`,children:[e.jsx(ke,{className:`h-4 w-4 ${E?"text-emerald-600":"text-brand-brown/40"}`}),E?"Lead Qualificado":"Lead Não Qualificado"]}),e.jsx("span",{className:`relative inline-flex h-5 w-9 items-center rounded-full transition-colors shrink-0 ${E?"bg-emerald-500":"bg-brand-brown/20"}`,children:e.jsx("span",{className:`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform ${E?"translate-x-[18px]":"translate-x-1"}`})})]}),e.jsxs("div",{className:"bg-brand-beige border border-brand-gold/15 p-4 rounded-xl space-y-4",children:[e.jsx("h4",{className:"text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider",children:"Contato"}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("label",{className:"block text-[10px] font-semibold text-brand-brown/70 uppercase",children:"Telefone"}),e.jsx("button",{type:"button",onClick:()=>K(!ce),className:"p-1 text-brand-brown/60 hover:text-brand-brown hover:bg-brand-beige/50 rounded-md transition-colors cursor-pointer",title:"Editar Telefone",children:e.jsx(je,{className:"h-3.5 w-3.5 text-brand-gold"})})]}),ce?e.jsx("input",{type:"tel",value:U,onChange:a=>G(ve(a.target.value)),className:"w-full px-3 py-2 border border-brand-gold/30 rounded-xl text-xs text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white font-mono",autoFocus:!0}):e.jsx("p",{className:"text-xs text-brand-brown font-mono",children:U||"Sem telefone"})]}),e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("label",{className:"block text-[10px] font-semibold text-brand-brown/70 uppercase",children:"E-mail"}),e.jsx("button",{type:"button",onClick:()=>X(!pe),className:"p-1 text-brand-brown/60 hover:text-brand-brown hover:bg-brand-beige/50 rounded-md transition-colors cursor-pointer",title:"Editar E-mail",children:e.jsx(je,{className:"h-3.5 w-3.5 text-brand-gold"})})]}),pe?e.jsx("input",{type:"email",value:V,onChange:a=>H(a.target.value),className:"w-full px-3 py-2 border border-brand-gold/30 rounded-xl text-xs text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white",placeholder:"Ex: paciente@email.com",autoFocus:!0}):e.jsx("p",{className:"text-xs text-brand-brown",children:V||"Sem e-mail cadastrado"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider",children:"Procedimento Desejado"}),e.jsxs("select",{value:P,onChange:a=>Q(a.target.value),className:"w-full p-3.5 rounded-xl bg-brand-beige border border-brand-gold/20 text-xs text-brand-brown font-serif font-semibold focus:outline-none focus:ring-2 focus:ring-brand-gold cursor-pointer",children:[P&&!L.some(a=>a.name===P)&&e.jsxs("option",{value:P,children:["✨ ",P]}),L.length===0&&!P&&e.jsx("option",{value:"",children:"Nenhum tratamento cadastrado"}),L.map(a=>e.jsxs("option",{value:a.name,children:["✨ ",a.name]},a.id))]}),e.jsx("p",{className:"text-xxs text-brand-brown/50 px-1",children:"Lista sincronizada com Cadastros → Catálogo e Valores"})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider",children:"Última Edição"}),e.jsxs("div",{className:"p-3 rounded-xl bg-brand-beige/50 border border-brand-gold/20 text-xs text-brand-brown font-medium flex items-center gap-2",children:[e.jsx("span",{className:"text-brand-gold",children:"👤"}),e.jsx("span",{children:d.lastEditedBy?`Última edição por: ${d.lastEditedBy}`:String(d.source||"site")==="site"?"Lead cadastrado pelo site":"Sem edições desde o cadastro"})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider",children:"Mudar Estágio"}),e.jsx("div",{className:"grid grid-cols-2 gap-2",children:[{id:"novo",label:"Lead Novo"},{id:"contatado",label:"Pré-Agendado"},{id:"agendado",label:"Proposta Enviada"},{id:"arquivado",label:"Venda Fechada"},{id:"perdido",label:"Perdido"}].map(a=>{const t=d.status===a.id;return e.jsx("button",{onClick:()=>{D(o=>o?{...o,status:a.id}:null)},className:`px-3 py-2 rounded-lg text-xxs font-medium transition-all text-center border ${t?"bg-brand-brown border-brand-brown text-brand-beige font-semibold shadow-xs":"bg-white border-brand-gold/10 hover:border-brand-gold text-brand-brown/80"}`,children:a.label},a.id)})})]}),d.status==="perdido"&&((ge=de(d.id))==null?void 0:ge.status)!=="perdido"&&e.jsxs("div",{className:"space-y-2",children:[e.jsx("h4",{className:"text-[9px] font-mono font-bold text-red-600 uppercase tracking-wider",children:"Motivo da perda *"}),e.jsxs("select",{value:Y,onChange:a=>xe(a.target.value),className:"w-full p-2.5 border border-red-200 rounded-xl text-xs text-brand-brown bg-white focus:outline-none focus:ring-2 focus:ring-red-300",children:[e.jsx("option",{value:"",children:"Selecione o motivo…"}),Fa.map(a=>e.jsx("option",{value:a,children:a},a))]})]}),e.jsxs("div",{className:"space-y-2 pt-2",children:[e.jsx("h4",{className:"text-[9px] font-mono font-bold text-brand-gold uppercase tracking-wider",children:"Comentários vendas"}),e.jsx("textarea",{rows:3,value:_,onChange:a=>J(a.target.value),placeholder:"Escreva observações importantes da negociação, preferências da cliente, etc...",className:"w-full p-3 border border-brand-gold/30 rounded-xl text-xs text-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-gold bg-white resize-y"})]}),e.jsx("div",{className:"pt-6 border-t border-brand-gold/15 flex justify-end",children:e.jsxs("button",{disabled:me,onClick:async()=>{var c;if(!d)return;const a=d.status==="perdido"&&((c=de(d.id))==null?void 0:c.status)!=="perdido";if(a&&!Y){f("warn","Informe o motivo da perda antes de salvar.");return}const t=a?`[Perdido em ${new Date().toLocaleDateString("pt-BR")}] Motivo: ${Y}`+(_?`
`+_:""):_;he(!0);const o=await be(d.id,d.status,U,V,t,E,P);he(!1),o&&(f("ok","Lead atualizado com sucesso."),D(null))},className:"bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md transition-all flex items-center space-x-2 cursor-pointer",children:[e.jsx(ee,{className:"h-4 w-4"}),e.jsx("span",{children:me?"Salvando...":"Salvar e Fechar"})]})})]})]})})]})}),e.jsx(ye,{children:I&&e.jsx(ae.div,{initial:{opacity:0,y:14},animate:{opacity:1,y:0},exit:{opacity:0,y:14},className:`fixed bottom-6 right-6 z-[80] max-w-sm px-4 py-3 rounded-xl shadow-2xl border text-xs leading-relaxed ${I.type==="ok"?"bg-emerald-50 border-emerald-200 text-emerald-800":I.type==="warn"?"bg-amber-50 border-amber-200 text-amber-800":"bg-red-50 border-red-200 text-red-700"}`,children:e.jsxs("div",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"flex-1",children:I.text}),e.jsx("button",{onClick:()=>B(null),className:"opacity-60 hover:opacity-100 cursor-pointer shrink-0","aria-label":"Fechar aviso",children:e.jsx(te,{className:"h-3.5 w-3.5"})})]})})})]})}export{Qa as default};
