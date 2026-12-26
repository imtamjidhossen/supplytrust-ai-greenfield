"use client";
import React, {useEffect, useMemo, useState} from "react";
import * as D from "../lib/domain.mjs";
const fmtBDT=n=>"৳"+(n/10000000).toFixed(1)+" crore";
const pill=s=>{const red=["Critical","Expired","Rejected","Suspended","Overdue"];const amber=["High","Expiring within 30 days","Under review","Approved with conditions","Pending verification","In onboarding"];const green=["Low","Approved","Verified","Closed"];return "pill "+(red.includes(s)?"red":amber.includes(s)?"amber":green.includes(s)?"green":"grey");};
const P=({s})=><span className={pill(s)}>{s}</span>;
function download(name,text){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/csv"}));a.download=name;a.click();}
export default function Shell({view}){
  const [state,setState]=useState(()=>D.seedState());
  const [personaId,setPersonaId]=useState("u-reviewer");
  const [msg,setMsg]=useState(null);
  useEffect(()=>{try{const raw=localStorage.getItem("supplytrust-greenfield-v1");if(raw)setState(JSON.parse(raw));const p=localStorage.getItem("supplytrust-persona");if(p)setPersonaId(p);}catch(e){}},[]);
  const persona=D.PERSONAS.find(p=>p.id===personaId)||D.PERSONAS[1];
  const save=(next,note,err=false)=>{setState(next);try{localStorage.setItem("supplytrust-greenfield-v1",JSON.stringify(next));}catch(e){} if(note)setMsg({text:note,err});};
  const audit=(s,action,detail,actor=persona.id)=>{s.audit.push({id:"a"+(++s.seq),at:D.DEMO_TODAY+"T10:00:00",actor,action,detail});};
  const mutate=(fn,note)=>{const s=structuredClone(state);const out=fn(s);save(s,typeof note==="function"?note(out):note);return out;};
  const reset=()=>{localStorage.removeItem("supplytrust-greenfield-v1");save(D.seedState(),"Demo data reset to the exact seed: 12 vendors, 40 documents, 6 contracts, 15 tasks.");};
  const ctx={state,save,mutate,audit,persona,setMsg,reset,download};
  const appViews=["app","vendors","vendor-new","documents","questionnaire","contracts","renewals","tasks","analytics"];
  const isApp=appViews.includes(view);
  return <div>
    <header className="top"><a href="/" style={{color:"#fff"}}><b>SupplyTrust AI</b></a>
      <nav><a href="/features">Features</a><a href="/security">Security</a><a href="/architecture">Architecture</a><a href="/presentation">Presentation</a><a href="/pitchdeck">Pitch deck</a><a href="/app">Open app</a><a href="/demo-user">Demo (user)</a><a href="/demo-admin">Demo (admin)</a></nav>
      <span style={{marginLeft:"auto",fontSize:13}}>Demo persona (not production auth):{" "}
      <select aria-label="Demo persona" value={personaId} onChange={e=>{setPersonaId(e.target.value);localStorage.setItem("supplytrust-persona",e.target.value);setMsg({text:"Persona switched to "+D.PERSONAS.find(p=>p.id===e.target.value).name+" — "+D.PERSONAS.find(p=>p.id===e.target.value).role+" (demonstration only, not production authentication)."});}} style={{width:"auto",padding:"6px"}}>
      {D.PERSONAS.map(p=><option key={p.id} value={p.id}>{p.name} — {p.role}</option>)}</select></span>
    </header>
    <div className="demo"><b>Demo Data — synthetic only.</b> Fixed demo date {D.DEMO_TODAY}. No real vendors, bank details, certifications, customers or partnerships. AI agents are clearly labelled <b>simulated</b> (no AI provider connected). সরবরাহকারী ঝুঁকি ও কমপ্লায়েন্স — vendor risk &amp; compliance.</div>
    <main className="wrap">
      {msg&&<div className={"toast"+(msg.err?" err":"")} role="status">{msg.text} <button onClick={()=>setMsg(null)} style={{float:"right",background:"none",border:0,color:"#fff",cursor:"pointer"}} aria-label="Dismiss">✕</button></div>}
      {isApp?<div className="side"><aside className="sidenav">
        {[["/app","Executive dashboard"],["/app/vendors","Vendors"],["/app/vendors/new","New vendor (F1)"],["/app/documents","Documents"],["/app/questionnaire","Questionnaire"],["/app/contracts","Contracts"],["/app/renewals","Renewal Radar"],["/app/tasks","Remediation tasks"],["/app/analytics","Analytics"],["/audit","Audit log"],["/data","Data & reset"],["/admin","Admin & agents"]].map(l=><a key={l[0]} href={l[0]}>{l[1]}</a>)}
        <button className="btn alt" style={{marginTop:10,width:"100%"}} onClick={reset}>Reset demo data</button>
      </aside><section>{renderView(view,ctx)}</section></div>:renderView(view,ctx)}
    </main>
    <footer>SupplyTrust AI (greenfield demo) · Every vendor, document, risk decision and compliance action visible, explainable, evidenced and auditable · Demo data only · <a href="/security">Security &amp; honest limitations</a> · <a href="/data">Data</a> · <a href="/audit">Audit</a></footer>
  </div>;
}
function renderView(view,ctx){
  switch(view){
    case "home":return <Home ctx={ctx}/>;case "features":return <Features ctx={ctx}/>;case "security":return <Security/>;
    case "architecture":return <Architecture/>;case "presentation":return <Deck ctx={ctx} pitch={false}/>;case "pitchdeck":return <Deck ctx={ctx} pitch={true}/>;
    case "app":return <Dashboard ctx={ctx}/>;case "vendors":return <Vendors ctx={ctx}/>;case "vendor-new":return <VendorNew ctx={ctx}/>;
    case "documents":return <Documents ctx={ctx}/>;case "questionnaire":return <Questionnaire ctx={ctx}/>;case "contracts":return <Contracts ctx={ctx}/>;
    case "renewals":return <Renewals ctx={ctx}/>;case "tasks":return <Tasks ctx={ctx}/>;case "analytics":return <Analytics ctx={ctx}/>;
    case "demo-user":return <DemoGuide ctx={ctx} admin={false}/>;case "demo-admin":return <DemoGuide ctx={ctx} admin={true}/>;
    case "admin":return <Admin ctx={ctx}/>;case "data":return <DataPage ctx={ctx}/>;case "audit":return <Audit ctx={ctx}/>;
    default:return <Home ctx={ctx}/>;
  }
}
function Home({ctx}){const a=D.analytics(ctx.state);return <div>
  <div className="hero"><span className="pill">Vendor Risk &amp; Procurement Intelligence · Demo</span>
  <h1>Every vendor, document, risk decision and compliance action — visible, explainable, evidenced, auditable.</h1>
  <p>Built for garment manufacturers and exporters, buying houses, procurement and compliance teams, logistics businesses and enterprise procurement in Bangladesh and beyond. Trade licences, tax certificates, social compliance audits, fire-safety documents, insurance, bank details and buyer requirements — in one governed workspace.</p>
  <div className="row"><a className="btn" href="/app">Open executive dashboard</a><a className="btn alt" href="/demo-user">Run the 10 demo scenarios</a><a className="btn alt" href="/pitchdeck">Pitch deck</a></div></div>
  <div className="grid">
    <div className="card"><div className="big">{a.counts.vendors}</div><h3>Demo vendors</h3><p className="muted">{a.bands.Critical} critical · {a.bands.High} high · {a.bands.Medium} medium · {a.bands.Low} low risk (computed, never hardcoded).</p></div>
    <div className="card"><div className="big">{a.counts.documents}</div><h3>Demo documents</h3><p className="muted">Mandatory-document compliance {a.complianceRate}% ({a.mandatoryVerified}/{a.mandatoryTotal} verified).</p></div>
    <div className="card"><div className="big">{a.overdueTasks}</div><h3>Overdue tasks</h3><p className="muted">Of {a.counts.tasks} remediation tasks. Closing requires evidence.</p></div>
    <div className="card"><div className="big">{a.counts.contracts}</div><h3>Demo contracts</h3><p className="muted">Extraction shown beside source sentences; human confirmation required.</p></div>
  </div>
  <h2>The problems this solves</h2><div className="grid">{["Scattered supplier documents","Expired certificates going unnoticed","Manual, inconsistent risk assessments","Weak audit trails","Bank-change fraud","Difficult buyer-audit preparation","Missed contract renewals"].map(x=><div className="card" key={x}><h3>{x}</h3><p className="muted">Addressed by a connected workflow — not disconnected screens. See <a href="/features">Features</a>.</p></div>)}</div>
  <Pricing/>
</div>;}
function Pricing(){return <section><h2>Business model — proposed pricing (assumptions, not actuals)</h2>
  <div className="grid">
    {[["Starter","$49/month","Up to 25 vendors"],["Growth","$199/month","Up to 200 vendors"],["Enterprise","$999/month","Unlimited vendors subject to agreement"],["Implementation","$1,500","One-time onboarding (proposed)"],["Optional verification report","$25","Per report (proposed)"]].map(x=><div className="card" key={x[0]}><h3>{x[0]}</h3><div className="big" style={{fontSize:26}}>{x[1]}</div><p className="muted">{x[2]}. Proposed assumption.</p></div>)}
  </div>
  <div className="card"><h3>Illustrative financial scenarios (not revenue, not a forecast guarantee)</h3>
  <ul><li>Year 1: 300 customers × $1,800 annual revenue = <b>$540,000</b>.</li>
  <li>Year 3: 4,000 × $3,600 = <b>$14.4M</b>, plus 200,000 reports × $25 = <b>$5M</b>.</li>
  <li>Year 5: 12,000 × $6,000 = <b>$72M</b>, plus 800,000 reports × $25 = <b>$20M</b>, plus 40 buyer portals × $200,000 = <b>$8M</b>. Illustrative total: <b>$100M</b>.</li></ul>
  <p className="muted">Initial markets: Dhaka and Gazipur, then Chattogram; potential expansion to Vietnam, India, Cambodia and Pakistan. No existing partnerships, customers or traction are claimed.</p></div></section>;}
function Features({ctx}){return <div><h1>Features</h1><p className="muted">All figures below are computed live from the demo dataset ({ctx.state.vendors.length} vendors, {ctx.state.documents.length} documents, {ctx.state.contracts.length} contracts, {ctx.state.tasks.length} tasks).</p>
  <div className="grid">{[["Executive dashboard","/app","Status, risk, expiring documents, overdue tasks, renewals, spend by category, recent audit events."],
  ["Vendor lifecycle","/app/vendors","Invited → In onboarding → Under review → Approved / conditional / Suspended / Rejected / Expired, with mandatory decision reasons."],
  ["Document management","/app/documents","Mandatory sets by category, verification, rejection, version history, expiry processing with duplicate prevention."],
  ["Deterministic risk engine","/app/vendors","0–100, higher is safer. Documents 30 · Questionnaire 25 · Audit/certification 20 · Financial/bank 15 · Delivery/quality 10. Bands: 85+ Low, 70+ Medium, 50+ High, below 50 Critical."],
  ["12-question questionnaire","/app/questionnaire","Labour, child/forced labour, safety, fire, environment, waste, data, privacy, anti-bribery, subcontracting, regulatory. Critical flags on child labour, forced labour, bribery."],
  ["Bank-change fraud prevention","/app/vendors","Masked details, payment-ready freeze, finance task, second-person verification, self-verification rejected. No AI may verify bank details."],
  ["Contract intelligence","/app/contracts","Parties, dates, notice, payment, liability, termination, governing law, auto-renewal — beside source sentences, human-confirmed."],
  ["Renewal Radar","/app/renewals","90 / 60 / 30-day and overdue tracking with owners, next actions and deduped task generation."],
  ["Remediation tasks","/app/tasks","Evidence-required closure with audit events."],
  ["Analytics","/app/analytics","Risk distribution, expiring documents, overdue tasks, spend, top-5 riskiest, approval cycle time, compliance rate — reconciling with records."],
  ["Five bounded AI agents","/admin","Intake, Risk, Contract, Renewal, Audit & Governance — simulated in this demo, strictly permissioned, every run logged."],
  ["Audit & governance","/audit","Append-only audit history in the application; production schema revokes UPDATE/DELETE."]].map(x=><div className="card" key={x[0]}><h3><a href={x[1]}>{x[0]}</a></h3><p className="muted">{x[2]}</p></div>)}</div><Pricing/></div>;}
function Security(){return <div><h1>Security &amp; governance</h1>
  <div className="grid">{[["Segregation of duties","Requesters cannot approve their own vendors. Bank-change requesters cannot verify their own changes. Only Reviewers approve/reject; Finance Verifiers control bank verification; Executives view reports but cannot bypass controls. Enforced in domain logic, API-route validation, and the UI."],
  ["AI boundaries","AI never independently approves/rejects vendors or verifies bank details. Suggestions are labelled simulated in this demo and distinguished from verified facts. Low-confidence results require human review."],
  ["Masked bank data","Only masked account numbers are stored or shown. No real bank details anywhere in the demo."],
  ["Append-only audit","Every important action writes an audit event. The production PostgreSQL schema revokes UPDATE/DELETE on audit_events."],
  ["File validation","Uploads validate type (PDF/PNG/JPG) and size (≤10 MB) before metadata is recorded. Production requires private object storage."],
  ["Honest limitations","This deployed demo has no production authentication (persona switcher is demonstration only), no hosted PostgreSQL connected, and no real AI provider. See Architecture for the production design and what is simulated vs implemented."],
  ["Retention & residency (proposed)","Proposed default: contract life plus seven years, then anonymization/deletion per applicable law and customer policy. Bangladesh data residency preferred where available; cross-border processing must be disclosed."],
  ["No false claims","No certifications, regulatory compliance, customers, partnerships or traction are claimed."]].map(x=><div className="card" key={x[0]}><h3>{x[0]}</h3><p className="muted">{x[1]}</p></div>)}</div></div>;}
function Architecture(){return <div><h1>Architecture</h1>
  <div className="card"><h3>This deployed greenfield build (verified)</h3><ul>
  <li>Next.js App Router + TypeScript pages, React client application, custom enterprise CSS.</li>
  <li>Pure deterministic domain module (<span className="kbd">lib/domain.mjs</span>) shared by UI, API routes and tests — risk engine, expiry, bank SoD, contract extraction, renewals, analytics.</li>
  <li>API routes <span className="kbd">/api/state</span> and <span className="kbd">/api/action</span> validate approval/bank/task rules server-side.</li>
  <li>Persistence in this demo: seeded state + browser localStorage with one-click reset. <b>No hosted PostgreSQL is connected</b> (no credentials were provided for this build).</li>
  <li>AI agents: simulated, labelled, replaceable integration layer; every run logged.</li></ul></div>
  <div className="card"><h3>Production target (schema included in repo: <span className="kbd">db/schema.sql</span>)</h3><ul>
  <li>PostgreSQL with normalized tables: users, roles, permissions, vendors, contacts, categories, documents, document versions, verification records, questionnaires, questions, answers, risk assessments, score components, risk flags, bank change requests, bank verification records, contracts, contract extractions, renewal events, tasks, evidence, AI agent runs, audit events, notifications, system configuration.</li>
  <li>Private object storage for documents, Redis/background workers for expiry &amp; renewal scans, encryption in transit and at rest, rate limiting, secure secrets management.</li>
  <li>Vercel hosts the frontend; backend, database, workers and storage are separately hosted as required — Vercel is not assumed to provide persistent processes, databases or private file storage.</li>
  <li>Environment variables: <span className="kbd">DATABASE_URL</span>, <span className="kbd">AI_PROVIDER_API_KEY</span> (server-side only), <span className="kbd">STORAGE_BUCKET</span>. See <span className="kbd">.env.example</span>.</li></ul></div>
  <h2>Five bounded AI agents (simulated here)</h2><div className="grid">{D.AGENTS.map(a=><div className="card" key={a.name}><h3>{a.name}</h3><p className="muted"><b>Can:</b> {a.can}</p><p className="muted"><b>Cannot:</b> {a.cannot}</p></div>)}</div></div>;}
function RiskBox({ctx,vendor}){const r=D.computeRisk(vendor,ctx.state.documents,ctx.state.bankChanges);
  return <div className="card"><div className="spread"><h3>Risk score — {vendor.name}</h3><span><span className="big" style={{fontSize:28}}>{r.total}</span>/100 <P s={r.band}/></span></div>
  {[["Document completeness",r.components.documents,30],["Questionnaire",r.components.questionnaire,25],["Audit & certification",r.components.audit,20],["Financial & bank verification",r.components.financial,15],["Delivery & quality history",r.components.delivery,10]].map(x=><div key={x[0]} style={{margin:"8px 0"}}><div className="spread"><span>{x[0]}</span><b>{x[1]} / {x[2]}</b></div><div className="bar"><i style={{width:(x[1]/x[2]*100)+"%"}}/></div></div>)}
  <p className="muted">Components sum to the total. Model {r.modelVersion}, calculated {r.calculatedAt} (demo date). Bands: 85–100 Low · 70–84 Medium · 50–69 High · below 50 Critical.</p>
  <p className="muted">{r.explanation}</p><p className="muted">{r.historyNote}</p>
  {r.missingMandatory.length>0&&<p><b>Missing/unverified mandatory:</b> {r.missingMandatory.join(", ")}</p>}
  {r.evidenceGaps.length>0&&<p className="muted"><b>Evidence gaps:</b> {r.evidenceGaps.join("; ")}</p>}
  {r.criticalFlags.length>0&&<p><P s="Critical"/> <b>Critical flags:</b> {r.criticalFlags.join(", ")}</p>}
  {r.pendingBank&&<p><P s="Pending verification"/> Bank change pending — payment-ready frozen, no verified financial points for the pending change.</p>}
  </div>;}
function Dashboard({ctx}){const s=ctx.state,a=D.analytics(s);const renewals=D.renewalItems(s);
  return <div><h1>Executive dashboard</h1><p className="muted">Demo data · {D.DEMO_TODAY} · all figures computed from the underlying records and reconcile with Analytics and Data pages.</p>
  <div className="grid">
    {[["Total vendors",a.counts.vendors,"/app/vendors"],["Awaiting review",s.vendors.filter(v=>v.status==="Under review").length,"/app/vendors"],["Approved",a.statuses["Approved"]||0,"/app/vendors"],["Approved with conditions",a.statuses["Approved with conditions"]||0,"/app/vendors"],
    ["Suspended",a.statuses["Suspended"]||0,"/app/vendors"],["Rejected",a.statuses["Rejected"]||0,"/app/vendors"],["Expired vendors",a.statuses["Expired"]||0,"/app/vendors"],
    ["Critical-risk suppliers",a.bands.Critical,"/app/analytics"],["High-risk suppliers",a.bands.High,"/app/analytics"],
    ["Missing documents",a.docStatus["Missing"]||0,"/app/documents"],["Expiring ≤30 days",a.docStatus["Expiring within 30 days"]||0,"/app/documents"],["Expired documents",a.docStatus["Expired"]||0,"/app/documents"],
    ["Overdue remediation tasks",a.overdueTasks,"/app/tasks"],["Upcoming renewals (≤90d)",renewals.length,"/app/renewals"]].map(x=><a className="card" key={x[0]} href={x[2]} style={{color:"inherit"}}><div className="big">{x[1]}</div><h3>{x[0]}</h3></a>)}
  </div>
  <div className="grid"><div className="card"><h3>Spend by vendor category (demo, BDT)</h3>{Object.entries(a.spend).map(([k,v])=><div key={k} style={{margin:"8px 0"}}><div className="spread"><span>{k}</span><b>{fmtBDT(v)}</b></div><div className="bar"><i style={{width:(v/Math.max(...Object.values(a.spend))*100)+"%"}}/></div></div>)}</div>
  <div className="card"><h3>Top 5 riskiest vendors</h3>{a.topRisky.map(({vendor,risk})=><p key={vendor.id}><a href="/app/vendors">{vendor.name}</a> — {risk.total}/100 <P s={risk.band}/></p>)}</div></div>
  <div className="card"><h3>Recent activity &amp; audit events</h3>{[...s.audit].slice(-8).reverse().map(e=><p key={e.id} className="muted">{e.at.slice(0,10)} · <b>{e.action}</b> · {e.detail}</p>)}<a className="btn alt" href="/audit">Full audit log</a></div>
  </div>;}
function Vendors({ctx}){const s=ctx.state;const [q,setQ]=useState("");const [fStatus,setFStatus]=useState("All");const [fBand,setFBand]=useState("All");const [sort,setSort]=useState("risk-asc");const [sel,setSel]=useState("demo-knitwear");const [reason,setReason]=useState("");const [bankReason,setBankReason]=useState("Branch change (demo)");
  const rows=s.vendors.map(v=>({v,r:D.computeRisk(v,s.documents,s.bankChanges)})).filter(({v,r})=>(v.name+v.category+v.city).toLowerCase().includes(q.toLowerCase())&&(fStatus==="All"||v.status===fStatus)&&(fBand==="All"||r.band===fBand))
    .sort((a,b)=>sort==="risk-asc"?a.r.total-b.r.total:sort==="risk-desc"?b.r.total-a.r.total:sort==="spend"?b.v.spendBDT-a.v.spendBDT:a.v.name.localeCompare(b.v.name));
  const vendor=s.vendors.find(v=>v.id===sel)||s.vendors[0];const risk=D.computeRisk(vendor,s.documents,s.bankChanges);
  const decide=(approve)=>{const check=D.approvalCheck(vendor,risk,ctx.persona,reason);
    if(approve&&!check.ok){ctx.setMsg({text:"Approval blocked — "+check.rule,err:true});return;}
    if(!approve&&(!["Reviewer","Administrator"].includes(ctx.persona.role)||ctx.persona.id===vendor.requestedBy||reason.trim().length<5)){ctx.setMsg({text:"Rejection blocked — only an authorized Reviewer who is not the requester may reject, with a mandatory reason (min. 5 characters).",err:true});return;}
    ctx.mutate(st=>{const v=st.vendors.find(x=>x.id===vendor.id);
      v.status=approve?(check.conditional?"Approved with conditions":"Approved"):"Rejected";v.decisionReason=reason;if(approve)v.approvedAt=D.DEMO_TODAY;
      ctx.audit(st,approve?(check.conditional?"vendor.conditional":"vendor.approved"):"vendor.rejected",`${v.name} ${approve?(check.conditional?"conditionally approved":"approved"):"rejected"} by ${ctx.persona.name} (${ctx.persona.role}). Reason: ${reason}${check.conditional?" Remediation owner: "+v.reviewer:""}`);
      if(approve&&check.conditional)st.tasks.push({id:"t"+(++st.seq),title:"High-risk remediation — "+v.name,description:"Conditional approval remediation (demo).",vendorId:v.id,priority:"High",owner:v.reviewer,due:"2027-01-25",status:"Open",source:"Manual reviewer decision",evidenceRequired:"Remediation evidence",evidence:"",created:D.DEMO_TODAY,closedAt:null});
      st.snapshots.push({id:"snap"+(++st.seq),vendorId:v.id,total:risk.total,band:risk.band,components:risk.components,at:D.DEMO_TODAY,modelVersion:D.MODEL_VERSION});
    },approve?(check.conditional?"Conditionally approved (High risk): remediation task created with named owner. "+check.rule:"Approved. Decision, reason and risk snapshot recorded in audit history."):"Rejected with mandatory reason recorded.");setReason("");};
  const requestBank=()=>{ctx.mutate(st=>{const v=st.vendors.find(x=>x.id===vendor.id);const id="bc"+(++st.seq);
    st.bankChanges.push({id,vendorId:v.id,requestedBy:ctx.persona.id,oldMasked:v.bank.accountMasked,newMasked:"•••• •••• "+String(1000+(st.seq%9000)),bank:v.bank.bank,reason:bankReason,status:"Pending verification",created:D.DEMO_TODAY,verifiedBy:null});
    v.paymentReady=false;st.tasks.push({id:"t"+(++st.seq),title:"Verify bank change — "+v.name,description:"Finance verification task (demo).",vendorId:v.id,priority:"Critical",owner:"u-finance",due:"2026-12-29",status:"Open",source:"Bank change request",evidenceRequired:"Callback verification note",evidence:"",created:D.DEMO_TODAY,closedAt:null});
    ctx.audit(st,"bank.change_requested",`${v.name} bank change requested by ${ctx.persona.name}; payment-ready frozen; finance task created.`);},
    "Bank change requested: payment-ready FROZEN, finance verification task created, audit event recorded. Switch persona to Finance Verifier (a different person) to verify — self-verification will be rejected.");};
  const verifyBank=(bc,approve)=>{const check=D.bankVerifyCheck(bc,ctx.persona);if(!check.ok){ctx.setMsg({text:"Bank verification blocked — "+check.rule,err:true});return;}
    ctx.mutate(st=>{const c=st.bankChanges.find(x=>x.id===bc.id);const v=st.vendors.find(x=>x.id===bc.vendorId);
      c.status=approve?"Verified":"Rejected";c.verifiedBy=ctx.persona.id;
      if(approve){v.bank.accountMasked=c.newMasked;v.bankVerified=true;v.paymentReady=true;}else{v.paymentReady=v.bankVerified;}
      ctx.audit(st,approve?"bank.verified":"bank.rejected",`${v.name} bank change ${approve?"verified":"rejected"} by ${ctx.persona.name} (Finance). Payment-ready: ${v.paymentReady?"yes":"frozen/no"}.`);},
    approve?"Bank change verified by second authorized person. Payment-ready restored.":"Bank change rejected. Audit event recorded.");};
  const exportCsv=()=>ctx.download("vendors-demo.csv","name,category,status,city,risk,band,spend_bdt\n"+rows.map(({v,r})=>[v.name,v.category,v.status,v.city,r.total,r.band,v.spendBDT].join(",")).join("\n"));
  return <div><div className="spread"><h1>Vendors</h1><span className="row"><a className="btn" href="/app/vendors/new">New vendor</a><button className="btn alt" onClick={exportCsv}>Export CSV</button></span></div>
  <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}}>
    <div><label>Search</label><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Name, category, city"/></div>
    <div><label>Status</label><select value={fStatus} onChange={e=>setFStatus(e.target.value)}>{["All","Invited","In onboarding","Under review","Approved","Approved with conditions","Suspended","Rejected","Expired"].map(x=><option key={x}>{x}</option>)}</select></div>
    <div><label>Risk band</label><select value={fBand} onChange={e=>setFBand(e.target.value)}>{["All","Low","Medium","High","Critical"].map(x=><option key={x}>{x}</option>)}</select></div>
    <div><label>Sort</label><select value={sort} onChange={e=>setSort(e.target.value)}><option value="risk-asc">Riskiest first</option><option value="risk-desc">Safest first</option><option value="spend">Spend</option><option value="name">Name</option></select></div>
  </div>
  <div style={{overflowX:"auto"}}><table><thead><tr><th>Vendor</th><th>Category / city</th><th>Status</th><th>Risk</th><th>Spend (demo)</th><th>Payment-ready</th><th></th></tr></thead>
  <tbody>{rows.map(({v,r})=><tr key={v.id} style={v.id===sel?{background:"#eef6f6"}:{}}><td><b>{v.name}</b><br/><span className="muted">{v.contact} · {v.email}</span></td><td>{v.category}<br/><span className="muted">{v.city}, {v.country}</span></td><td><P s={v.status}/></td><td><b>{r.total}</b>/100 <P s={r.band}/></td><td>{fmtBDT(v.spendBDT)}</td><td>{v.paymentReady?<P s="Verified"/>:<span className="pill red">Frozen / not ready</span>}</td><td><button className="btn alt" onClick={()=>setSel(v.id)}>View</button></td></tr>)}</tbody></table></div>
  {rows.length===0&&<p className="muted">No vendors match these filters.</p>}
  <h2>{vendor.name}</h2><p className="muted">{vendor.category} · {vendor.city} · Status <P s={vendor.status}/> · Requested by {D.PERSONAS.find(p=>p.id===vendor.requestedBy)?.name} · Reviewer {D.PERSONAS.find(p=>p.id===vendor.reviewer)?.name} · Bank {vendor.bank.bank} {vendor.bank.accountMasked} (masked) · Bank verified: {vendor.bankVerified?"yes":"no"}</p>
  {vendor.decisionReason&&<p className="muted"><b>Decision reason:</b> {vendor.decisionReason}</p>}
  <RiskBox ctx={ctx} vendor={vendor}/>
  <div className="grid"><div className="card"><h3>Approval decision (Reviewer only)</h3>
    <label>Mandatory reason</label><textarea value={reason} onChange={e=>setReason(e.target.value)} placeholder="e.g. Evidence reviewed; conditions and owner recorded" rows={2}/>
    <div className="row" style={{marginTop:10}}><button className="btn" onClick={()=>decide(true)}>Approve</button><button className="btn danger" onClick={()=>decide(false)}>Reject</button></div>
    <p className="muted">Acting as {ctx.persona.name} ({ctx.persona.role}). Critical vendors cannot be approved. High-risk = conditional approval + remediation + named owner. Requesters cannot approve their own submissions.</p></div>
  <div className="card"><h3>Bank change &amp; fraud prevention (F6)</h3>
    <label>Reason for bank change</label><input value={bankReason} onChange={e=>setBankReason(e.target.value)}/>
    <button className="btn warn" style={{marginTop:10}} onClick={requestBank}>Request bank change (freezes payment-ready)</button>
    {s.bankChanges.filter(b=>b.vendorId===vendor.id).map(bc=><div key={bc.id} style={{borderTop:"1px solid #e4ebf0",paddingTop:10,marginTop:10}}>
      <p>{bc.oldMasked} → {bc.newMasked} · <P s={bc.status}/><br/><span className="muted">Requested by {D.PERSONAS.find(p=>p.id===bc.requestedBy)?.name} · {bc.reason}</span></p>
      {bc.status==="Pending verification"&&<div className="row"><button className="btn" onClick={()=>verifyBank(bc,true)}>Verify (Finance, 2nd person)</button><button className="btn danger" onClick={()=>verifyBank(bc,false)}>Reject change</button></div>}
    </div>)}
    <p className="muted">No AI agent may verify bank details. Self-verification is rejected by rule.</p></div></div>
  <div className="card"><h3>Documents for this vendor</h3>{s.documents.filter(d=>d.vendorId===vendor.id).map(d=><p key={d.id}>{d.type} — <P s={d.status}/> <span className="muted">expiry {d.expiry||"—"} · v{d.version} · {d.fileName}</span></p>)||null}
  {s.documents.filter(d=>d.vendorId===vendor.id).length===0&&<p className="muted">No documents yet — mandatory set: {(D.MANDATORY[vendor.category]||[]).join(", ")}.</p>}
  <a className="btn alt" href="/app/documents">Manage documents</a> <a className="btn alt" href="/app/questionnaire">Questionnaire</a></div>
  </div>;}
function VendorNew({ctx}){const [form,setForm]=useState({name:"New Garment Factory Ltd (Demo)",category:"Garment factory",city:"Gazipur",contact:"Demo Contact",email:"contact@new-factory.example.com",spend:"50000000"});
  const [created,setCreated]=useState(null);
  const submit=()=>{if(form.name.trim().length<3){ctx.setMsg({text:"Vendor name is required.",err:true});return;}
    const id="vendor-"+Date.now();const mandatory=D.MANDATORY[form.category];
    ctx.mutate(st=>{st.vendors.push({id,name:form.name,category:form.category,status:"In onboarding",city:form.city,country:"Bangladesh",contact:form.contact,email:form.email,spendBDT:Number(form.spend)||0,requestedBy:ctx.persona.id,reviewer:"u-reviewer",owner:"u-reviewer",created:D.DEMO_TODAY,approvedAt:null,bank:{bank:"Demo Bank Ltd",accountMasked:"•••• •••• 0000",branch:"Dhaka (demo)"},bankVerified:false,paymentReady:false,performance:null,answers:D.QUESTIONS.map(()=>({a:"unanswered",evidence:"",comment:""})),decisionReason:""});
      mandatory.forEach((t,i)=>st.documents.push({id:id+"-doc"+i,vendorId:id,type:t,status:"Missing",expiry:null,issued:null,version:1,fileName:"",sizeKB:0,reviewerNote:"",uploadedBy:ctx.persona.id}));
      ctx.audit(st,"vendor.created",`${form.name} created by ${ctx.persona.name}; status In onboarding; ${mandatory.length} mandatory documents marked Missing.`);
      st.agentRuns.push({id:"ag"+(++st.seq),agent:"Vendor Intake Agent",at:D.DEMO_TODAY+"T10:00:00",trigger:"Vendor created",input:form.name,output:`Missing: ${mandatory.join(", ")}; questionnaire unanswered (simulated)`,confidence:null,review:"Pending human review"});},
    `F1 complete: ${form.name} created with status “In onboarding” and ${mandatory.length} mandatory documents marked Missing. Intake Agent run logged (simulated).`);
    setCreated({id,mandatory});};
  return <div><h1>New vendor — F1 onboarding</h1><p className="muted">Prefilled garment factory. Creating it adds the vendor plus its mandatory documents marked Missing, an audit event, and a simulated Vendor Intake Agent run. Reset demo data afterwards to restore the exact seed.</p>
  <div className="card">{[["name","Vendor name"],["city","City"],["contact","Contact"],["email","Contact email"],["spend","Annual spend BDT (demo)"]].map(([k,l])=><div key={k}><label>{l}</label><input value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>)}
  <label>Category</label><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{Object.keys(D.MANDATORY).map(c=><option key={c}>{c}</option>)}</select>
  <p className="muted">Mandatory documents for {form.category}: {D.MANDATORY[form.category].join(", ")}.</p>
  <button className="btn" onClick={submit}>Create vendor (In onboarding)</button>
  {created&&<div style={{marginTop:14}}><p><b>Created.</b> Status: <P s="In onboarding"/></p>{created.mandatory.map(t=><p key={t}>{t} — <P s="Missing"/></p>)}<a className="btn alt" href="/app/vendors">View in Vendors</a></div>}
  </div></div>;}
function Documents({ctx}){const s=ctx.state;const [f,setF]=useState("All");const [note,setNote]=useState("Reviewed against demo evidence");
  const docs=s.documents.filter(d=>f==="All"||d.status===f);
  const runExpiry=()=>{const r=D.runExpiry(s);ctx.save(r.state,r.events.length?`F4 expiry processing complete: ${r.events.length} event(s) — `+r.events.map(e=>e.detail).join(" · ")+" Risk snapshots recalculated; audit events written. Run it again: no duplicate tasks.":"Expiry processing run: no new expiries and no duplicate tasks created (idempotent).");};
  const decide=(d,ok)=>{if(!["Reviewer","Administrator"].includes(ctx.persona.role)){ctx.setMsg({text:"Only Reviewers may verify/reject documents. Current role: "+ctx.persona.role+".",err:true});return;}
    ctx.mutate(st=>{const doc=st.documents.find(x=>x.id===d.id);doc.status=ok?"Verified":"Rejected";doc.reviewerNote=note;const v=st.vendors.find(x=>x.id===d.vendorId);
      ctx.audit(st,ok?"document.verified":"document.rejected",`${v.name}: ${d.type} ${ok?"verified":"rejected"} by ${ctx.persona.name}. Note: ${note}`);
      const r=D.computeRisk(v,st.documents,st.bankChanges);st.snapshots.push({id:"snap"+(++st.seq),vendorId:v.id,total:r.total,band:r.band,components:r.components,at:D.DEMO_TODAY,modelVersion:D.MODEL_VERSION});},
    `Document ${ok?"verified":"rejected"}; risk recalculated and snapshot stored; audit event written.`);};
  const upload=(d,file)=>{if(!file)return;const okType=/\.(pdf|png|jpe?g)$/i.test(file.name);if(!okType||file.size>10*1024*1024){ctx.setMsg({text:"Upload rejected: only PDF/PNG/JPG up to 10 MB are accepted.",err:true});return;}
    ctx.mutate(st=>{const doc=st.documents.find(x=>x.id===d.id);doc.status="Uploaded";doc.fileName=file.name;doc.sizeKB=Math.round(file.size/1024);doc.version=(doc.version||1)+1;if(!doc.expiry)doc.expiry="2027-12-31";
      ctx.audit(st,"document.uploaded",`${st.vendors.find(x=>x.id===d.vendorId).name}: ${d.type} uploaded (${file.name}, v${doc.version}) by ${ctx.persona.name}.`);},
    "Document uploaded (metadata recorded in demo; production uses private object storage). Version incremented; audit event written.");};
  return <div><div className="spread"><h1>Documents</h1><button className="btn warn" onClick={runExpiry}>Run expiry processing (F4)</button></div>
  <p className="muted">{s.documents.length} documents in current dataset (seed: 40). Mandatory sets — Garment factory: {D.MANDATORY["Garment factory"].join(", ")}. Fabric/trims, Logistics and IT/services sets are enforced per category. Expired mandatory documents downgrade Approved → Approved with conditions, recalculate risk, create deduped remediation tasks and audit events.</p>
  <div className="row"><label style={{margin:0}}>Filter status</label><select style={{width:"auto"}} value={f} onChange={e=>setF(e.target.value)}>{["All","Missing","Uploaded","Verified","Rejected","Expiring within 30 days","Expired"].map(x=><option key={x}>{x}</option>)}</select>
  <span className="muted">Reviewer note:</span><input style={{width:280}} value={note} onChange={e=>setNote(e.target.value)}/></div>
  <div style={{overflowX:"auto",marginTop:12}}><table><thead><tr><th>Vendor</th><th>Document</th><th>Status</th><th>Expiry</th><th>File / version</th><th>Actions</th></tr></thead><tbody>
  {docs.map(d=>{const v=s.vendors.find(x=>x.id===d.vendorId);return <tr key={d.id}><td>{v?.name}</td><td>{d.type}{(D.MANDATORY[v?.category]||[]).includes(d.type)?" *":""}</td><td><P s={d.status}/>{d.reviewerNote&&<div className="muted">{d.reviewerNote}</div>}</td><td>{d.expiry||"—"}{d.expiry&&<div className="muted">{D.daysUntil(d.expiry)} days</div>}</td><td className="muted">{d.fileName||"—"} · v{d.version} · {d.sizeKB} KB</td>
  <td><div className="row"><button className="btn alt" onClick={()=>decide(d,true)}>Verify</button><button className="btn alt" onClick={()=>decide(d,false)}>Reject</button>
  <label className="btn alt" style={{margin:0,cursor:"pointer"}}>Upload<input type="file" accept=".pdf,.png,.jpg,.jpeg" style={{display:"none"}} onChange={e=>upload(d,e.target.files[0])}/></label></div></td></tr>;})}
  </tbody></table></div><p className="muted">* mandatory for the vendor category.</p></div>;}
function Questionnaire({ctx}){const s=ctx.state;const [vid,setVid]=useState("shitalakshya-dyeing");const vendor=s.vendors.find(v=>v.id===vid)||s.vendors[0];const risk=D.computeRisk(vendor,s.documents,s.bankChanges);
  const update=(i,field,value)=>ctx.mutate(st=>{const v=st.vendors.find(x=>x.id===vendor.id);v.answers[i][field]=value;},"Answer saved. Score, evidence gaps and critical flags recalculated live.");
  const saveAll=()=>ctx.mutate(st=>{const v=st.vendors.find(x=>x.id===vendor.id);const r=D.computeRisk(v,st.documents,st.bankChanges);
    ctx.audit(st,"questionnaire.updated",`${v.name} questionnaire saved by ${ctx.persona.name}; questionnaire score ${r.components.questionnaire}/25; critical flags: ${r.criticalFlags.join(", ")||"none"}.`);
    st.snapshots.push({id:"snap"+(++st.seq),vendorId:v.id,total:r.total,band:r.band,components:r.components,at:D.DEMO_TODAY,modelVersion:D.MODEL_VERSION});},
    "Questionnaire saved with audit event and risk snapshot.");
  return <div><h1>Vendor questionnaire — F5</h1><p className="muted">Exactly 12 questions. Yes with evidence = full points, Yes without evidence = half, No/unanswered = zero (25 points total). Negative child labour, forced labour or anti-bribery answers trigger a Critical flag.</p>
  <label>Vendor</label><select value={vid} onChange={e=>setVid(e.target.value)}>{s.vendors.map(v=><option key={v.id} value={v.id}>{v.name} ({v.status})</option>)}</select>
  <div className="grid" style={{marginTop:14}}><div className="card"><div className="big">{risk.components.questionnaire}<span style={{fontSize:16}}>/25</span></div><h3>Questionnaire score contribution</h3><p className="muted">Total risk {risk.total}/100 <P s={risk.band}/></p></div>
  <div className="card"><h3>Critical flags</h3>{risk.criticalFlags.length?risk.criticalFlags.map(f=><p key={f}><P s="Critical"/> {f}</p>):<p className="muted">None for this vendor.</p>}</div>
  <div className="card"><h3>Evidence gaps</h3>{risk.evidenceGaps.length?risk.evidenceGaps.map(g=><p key={g} className="muted">{g}</p>):<p className="muted">No gaps.</p>}</div></div>
  {D.QUESTIONS.map((q,i)=>{const a=vendor.answers[i];const crit=D.CRITICAL_Q.includes(q[0])&&a.a==="no";return <div className="card" key={q[0]} style={{marginBottom:10}}>
    <b>{i+1}. {q[1]}</b> {crit&&<P s="Critical"/>}<p className="muted">{q[2]}</p>
    <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))"}}>
    <div><label>Answer</label><select value={a.a} onChange={e=>update(i,"a",e.target.value)}><option value="yes">Yes</option><option value="no">No</option><option value="unanswered">Unanswered</option></select></div>
    <div><label>Evidence</label><input value={a.evidence} onChange={e=>update(i,"evidence",e.target.value)} placeholder="Evidence reference (demo)"/></div>
    <div><label>Reviewer comment</label><input value={a.comment} onChange={e=>update(i,"comment",e.target.value)} placeholder="Reviewer comment"/></div></div></div>;})}
  <button className="btn" onClick={saveAll}>Save questionnaire + audit event</button></div>;}
function Contracts({ctx}){const s=ctx.state;const sample="This Agreement is between the Buyer and Demo Supplier Ltd. The term runs from 2026-01-01 to 2027-06-30. Either party may decline renewal by giving 60 days written notice. Payment terms: Net 45 days. Liability is capped at USD 500,000. Termination requires 90 days notice for convenience. This Agreement is governed by the laws of Bangladesh. This Agreement renews automatically for successive terms.";
  const [text,setText]=useState(sample);const [result,setResult]=useState(null);
  const analyze=()=>{const r=D.extractContract(text);setResult(r);
    ctx.mutate(st=>{st.agentRuns.push({id:"ag"+(++st.seq),agent:"Contract Intelligence Agent",at:D.DEMO_TODAY+"T10:00:00",trigger:"Sample contract analysis",input:"Pasted demo contract text ("+text.length+" chars)",output:`Notice ${r.noticeDays??"missing"} days; auto-renew ${r.autoRenew?"yes":"no"}; human confirmation required (simulated extraction)`,confidence:null,review:"Pending human review"});
    ctx.audit(st,"contract.analyzed","Sample contract analyzed by Contract Intelligence Agent (simulated); pending human confirmation.");},
    "F7: simulated extraction complete — fields shown beside source sentences. Not legal advice; human confirmation required.");};
  const confirm=c=>ctx.mutate(st=>{const x=st.contracts.find(y=>y.id===c.id);x.reviewState="Human confirmed";x.confirmedBy=ctx.persona.id;ctx.audit(st,"contract.confirmed",`${x.title} extraction human-confirmed by ${ctx.persona.name}.`);},"Contract extraction human-confirmed; audit event written.");
  const correct=c=>{const v=prompt("Correct renewal notice days for "+c.title+" (current: "+(c.noticeDays??"missing")+")");if(!v)return;const n=Number(v);if(!n){ctx.setMsg({text:"Enter a number of days.",err:true});return;}
    ctx.mutate(st=>{const x=st.contracts.find(y=>y.id===c.id);x.noticeDays=n;x.reviewState="Human corrected";x.confirmedBy=ctx.persona.id;ctx.audit(st,"contract.corrected",`${x.title} notice period corrected to ${n} days by ${ctx.persona.name}.`);},"Notice period corrected by human reviewer; flags recalculated.");};
  return <div><h1>Contract intelligence — F7</h1><p className="muted">{s.contracts.length} demo contracts (seed: 6). Extracted fields are shown beside their original source sentence. Uncertain extraction is never presented as verified legal advice.</p>
  {s.contracts.map(c=>{const v=s.vendors.find(x=>x.id===c.vendorId);const flags=D.contractFlags(c);return <div className="card" key={c.id} style={{marginBottom:14}}>
    <div className="spread"><h3>{c.title}</h3><span className="pill grey">{c.reviewState}</span></div><p className="muted">{v?.name} · {c.currency} {c.value.toLocaleString("en-US")} · {c.start} → {c.end} ({D.daysUntil(c.end)} days)</p>
    <table><tbody>{[["Parties",v?.name,c.sources.parties],["Term",c.start+" → "+c.end,c.sources.dates],["Renewal notice",c.noticeDays?c.noticeDays+" days":"MISSING",c.sources.notice],["Payment terms",c.paymentTerms,c.sources.payment],["Liability cap",c.currency+" "+c.liabilityCap.toLocaleString("en-US"),c.sources.liability],["Termination",c.termination,c.sources.termination],["Governing law",c.law,c.sources.law],["Auto-renewal",c.autoRenew?"Yes":"No",c.sources.autoRenew]].map(r=><tr key={r[0]}><th style={{width:150}}>{r[0]}</th><td>{r[1]}</td><td className="muted">“{r[2]}”</td></tr>)}</tbody></table>
    {flags.length>0&&<p>{flags.map(f=><span key={f} className="pill amber" style={{marginRight:6}}>{f}</span>)}</p>}
    <div className="row"><button className="btn" onClick={()=>confirm(c)}>Human confirm extraction</button><button className="btn alt" onClick={()=>correct(c)}>Correct notice period</button></div></div>;})}
  <div className="card"><h3>Analyze a sample contract (simulated extraction)</h3><textarea rows={6} value={text} onChange={e=>setText(e.target.value)}/>
  <button className="btn" style={{marginTop:10}} onClick={analyze}>Analyze sample contract</button>
  {result&&<div style={{marginTop:12}}><table><tbody>{[["Parties",result.parties,""],["Term",result.start+" → "+result.end,""],["Renewal notice",result.noticeDays?result.noticeDays+" days":"MISSING",result.sources.notice],["Payment terms",result.paymentTerms,result.sources.payment],["Liability cap",result.liabilityCap,result.sources.liability],["Termination",result.termination,result.sources.termination],["Governing law",result.law,result.sources.law],["Auto-renewal",result.autoRenew?"Yes":"No",result.sources.autoRenew]].map(r=><tr key={r[0]}><th style={{width:150}}>{r[0]}</th><td>{r[1]}</td><td className="muted">{r[2]&&"“"+r[2]+"”"}</td></tr>)}</tbody></table><p className="muted">{result.note}</p></div>}
  </div></div>;}
function Renewals({ctx}){const s=ctx.state;const items=D.renewalItems(s);const [bucket,setBucket]=useState("All");
  const shown=items.filter(i=>bucket==="All"||i.bucket===bucket);
  const gen=()=>{const r=D.generateRenewalTasks(s);ctx.save(r.state,`Renewal Radar generated ${r.created} new task(s). Dedupe keys prevent duplicate reminders — run again and 0 new tasks are created.`);};
  return <div><div className="spread"><h1>Renewal Radar — F8</h1><button className="btn" onClick={gen}>Generate renewal tasks (deduped)</button></div>
  <p className="muted">Documents and contracts at 90 / 60 / 30 days and overdue, computed from expiry dates against the fixed demo date {D.DEMO_TODAY}.</p>
  <div className="grid">{["Overdue","30 days","60 days","90 days"].map(b=><button key={b} className="card" style={{cursor:"pointer",textAlign:"left"}} onClick={()=>setBucket(b)}><div className="big">{items.filter(i=>i.bucket===b).length}</div><h3>{b}</h3></button>)}
  <button className="card" style={{cursor:"pointer",textAlign:"left"}} onClick={()=>setBucket("All")}><div className="big">{items.length}</div><h3>All ≤90 days</h3></button></div>
  <div style={{overflowX:"auto"}}><table><thead><tr><th>Bucket</th><th>Vendor</th><th>Item</th><th>Expiry</th><th>Value at risk</th><th>Owner</th><th>Status</th><th>Next action</th></tr></thead><tbody>
  {shown.map((i,idx)=>{const v=s.vendors.find(x=>x.id===i.vendorId);return <tr key={idx}><td><P s={i.bucket==="Overdue"?"Overdue":"Expiring within 30 days"}/><div className="muted">{i.bucket}</div></td><td>{v?.name}</td><td>{i.kind}: {i.label}</td><td>{i.expiry}<div className="muted">{i.days} days</div></td><td>{i.value||"—"}</td><td>{D.PERSONAS.find(p=>p.id===v?.reviewer)?.name}</td><td>{i.status}</td><td>{i.bucket==="Overdue"?"Escalate now; renew or suspend reliance":"Start renewal; collect evidence"}</td></tr>;})}
  </tbody></table></div>{shown.length===0&&<p className="muted">Nothing in this bucket.</p>}</div>;}
function Tasks({ctx}){const s=ctx.state;const [f,setF]=useState("All");const [evidence,setEvidence]=useState({});
  const tasks=s.tasks.filter(t=>f==="All"||t.status===f);
  const close=t=>{const ev=evidence[t.id]||"";const check=D.closeTaskCheck(t,ev);if(!check.ok){ctx.setMsg({text:"Task closure blocked — "+check.rule,err:true});return;}
    ctx.mutate(st=>{const x=st.tasks.find(y=>y.id===t.id);x.status="Closed";x.evidence=ev;x.closedAt=D.DEMO_TODAY;
      ctx.audit(st,"task.closed",`Task closed: ${x.title}. Evidence: ${ev} (closed by ${ctx.persona.name}).`);},
    "F9 complete: task closed with evidence and an audit event. See Audit log.");};
  const reopen=t=>ctx.mutate(st=>{const x=st.tasks.find(y=>y.id===t.id);x.status="Open";x.closedAt=null;ctx.audit(st,"task.reopened","Task reopened: "+x.title);},"Task reopened; audit event written.");
  return <div><h1>Remediation tasks — F9</h1><p className="muted">{s.tasks.length} tasks in current dataset (seed: 15) · {D.analytics(s).overdueTasks} overdue · closing a compliance task requires evidence text and writes an audit event.</p>
  <div className="row">{["All","Open","Overdue","Closed"].map(x=><button key={x} className={"btn "+(f===x?"":"alt")} onClick={()=>setF(x)}>{x}</button>)}</div>
  {tasks.map(t=>{const v=s.vendors.find(x=>x.id===t.vendorId);return <div className="card" key={t.id} style={{marginTop:12}}>
    <div className="spread"><b>{t.title}</b><span><P s={t.priority==="Critical"?"Critical":t.status}/> <span className="pill grey">{t.priority}</span></span></div>
    <p className="muted">{v?.name} · Owner {D.PERSONAS.find(p=>p.id===t.owner)?.name||t.owner} · Due {t.due} · Source: {t.source} · Evidence required: {t.evidenceRequired}</p>
    {t.status==="Closed"?<p className="muted">Closed {t.closedAt} · Evidence: {t.evidence} <button className="btn alt" onClick={()=>reopen(t)}>Reopen</button></p>
    :<div className="row"><input style={{flex:1,minWidth:240}} placeholder="Evidence text (required to close)" value={evidence[t.id]||""} onChange={e=>setEvidence({...evidence,[t.id]:e.target.value})}/><button className="btn" onClick={()=>close(t)}>Close with evidence</button></div>}
  </div>;})}{tasks.length===0&&<p className="muted">No tasks in this state.</p>}</div>;}
function Analytics({ctx}){const s=ctx.state,a=D.analytics(s);
  const exportCsv=()=>ctx.download("analytics-demo.csv","metric,value\nvendors,"+a.counts.vendors+"\ndocuments,"+a.counts.documents+"\ncontracts,"+a.counts.contracts+"\ntasks,"+a.counts.tasks+"\ncompliance_rate,"+a.complianceRate+"\noverdue_tasks,"+a.overdueTasks+"\n"+Object.entries(a.bands).map(([k,v])=>"risk_"+k+","+v).join("\n"));
  const Bar=({label,value,max,suffix})=> <div style={{margin:"8px 0"}}><div className="spread"><span>{label}</span><b>{value}{suffix||""}</b></div><div className="bar"><i style={{width:(max?value/max*100:0)+"%"}}/></div></div>;
  return <div><div className="spread"><h1>Analytics — F10</h1><button className="btn alt" onClick={exportCsv}>Export CSV</button></div>
  <p className="muted">Reconciliation: {a.counts.vendors} vendors = {Object.values(a.bands).reduce((x,y)=>x+y,0)} across risk bands · {a.counts.documents} documents = {Object.values(a.docStatus).reduce((x,y)=>x+y,0)} across document statuses · {a.counts.contracts} contracts · {a.counts.tasks} tasks.</p>
  <div className="grid">
  <div className="card"><h3>Risk distribution</h3>{Object.entries(a.bands).map(([k,v])=><Bar key={k} label={k} value={v} max={a.counts.vendors}/>)}</div>
  <div className="card"><h3>Document compliance rate</h3><div className="big">{a.complianceRate}%</div><p className="muted">{a.mandatoryVerified} of {a.mandatoryTotal} mandatory documents verified (incl. expiring-but-valid).</p><h3>Approval cycle time</h3><div className="big">{a.approvalCycleDays} days</div><p className="muted">Mean, created → approved, demo vendors with both dates.</p></div>
  <div className="card"><h3>Tasks</h3><Bar label="Overdue" value={a.overdueTasks} max={a.counts.tasks}/><Bar label="Open (incl. overdue)" value={a.openTasks} max={a.counts.tasks}/><Bar label="Closed" value={a.counts.tasks-a.openTasks} max={a.counts.tasks}/></div>
  <div className="card"><h3>Spend by category (BDT crore, demo)</h3>{Object.entries(a.spend).map(([k,v])=><Bar key={k} label={k} value={Math.round(v/10000000*10)/10} max={Math.max(...Object.values(a.spend))/10000000}/>)}</div>
  <div className="card"><h3>Documents expiring by month</h3>{a.expiringByMonth.map(([m,n])=><Bar key={m} label={m} value={n} max={Math.max(...a.expiringByMonth.map(x=>x[1]))}/>)}</div>
  <div className="card"><h3>Top 5 riskiest vendors</h3>{a.topRisky.map(({vendor,risk})=><p key={vendor.id}><a href="/app/vendors">{vendor.name}</a> — {risk.total}/100 <P s={risk.band}/></p>)}
  <h3>Risk trend (snapshots)</h3><p className="muted">{s.snapshots.length} stored scoring snapshot(s) in this session. Run expiry processing or save a questionnaire to add snapshots; each records total, band, components, model version and date.</p>
  {s.snapshots.slice(-5).reverse().map(x=><p key={x.id} className="muted">{x.at} · {s.vendors.find(v=>v.id===x.vendorId)?.name} · {x.total}/100 {x.band} · {x.modelVersion}</p>)}</div>
  </div></div>;}
function DemoGuide({ctx,admin}){const s=ctx.state;
  const attemptCritical=()=>{const v=s.vendors.find(x=>x.id==="shitalakshya-dyeing");const r=D.computeRisk(v,s.documents,s.bankChanges);
    const actor={id:"u-admin",name:"System Administrator (Demo)",role:"Administrator"};const check=D.approvalCheck(v,r,actor,"Admin override attempt (demo)");
    ctx.setMsg({text:check.ok?"Unexpected: approval permitted.":"F3 approval blocked — exact rule: "+check.rule,err:!check.ok});};
  const scenarios=[
    ["F1 — Vendor onboarding","/app/vendors/new","Create the prefilled garment factory: status In onboarding, five mandatory documents Missing."],
    ["F2 — Risk assessment","/app/vendors","Demo Knitwear Ltd is preselected: computed score, component breakdown, missing social-compliance verification, evidence gaps, band."],
    ["F3 — Approval restriction","/demo-admin","Attempt to approve a Critical vendor below; the exact blocking rule is displayed."],
    ["F4 — Expiry","/app/documents","Run expiry processing: expired documents, Approved → Approved with conditions, score snapshots, deduped tasks, audit events. Run twice to prove no duplicates."],
    ["F5 — Questionnaire","/app/questionnaire","Sample answers, score contribution /25, evidence gaps and Critical flags (Shitalakshya Dyeing preselected)."],
    ["F6 — Bank change","/app/vendors","In the vendor detail: request a bank change (payment-ready freezes, finance task created), then try verifying as the same person — rejected; switch to Finance Verifier to verify."],
    ["F7 — Contract intelligence","/app/contracts","Extracted fields beside source sentences, risk flags, human confirm/correct, plus sample-text analysis."],
    ["F8 — Renewal radar","/app/renewals","90/60/30-day and overdue buckets, owners, next actions, deduped task generation."],
    ["F9 — Task closure","/app/tasks","Close an overdue task — evidence text is required — then check the audit event."],
    ["F10 — Analytics","/app/analytics","Charts and figures reconciling with the underlying records, with CSV export."]];
  return <div><h1>{admin?"Demo — admin & governance":"Demo — user guide"}</h1>
  <p className="muted">Judge-facing demo, no login wall. Sensitive actions still respect role permissions via the demo persona switcher (demonstration only, not production authentication). Current persona: <b>{ctx.persona.name} — {ctx.persona.role}</b>. Reset before/after scenarios so the seed is never corrupted: seed is exactly 12 vendors, 40 documents, 6 contracts, 15 tasks. Current dataset: {s.vendors.length}/{s.documents.length}/{s.contracts.length}/{s.tasks.length}.</p>
  <div className="row"><button className="btn warn" onClick={ctx.reset}>Reset demo data to exact seed</button><a className="btn alt" href="/audit">Audit log</a><a className="btn alt" href="/admin">Admin & agents</a></div>
  {admin&&<div className="card" style={{marginTop:16}}><h3>F3 — Attempt to approve a Critical vendor (as Administrator)</h3>
  <p className="muted">Shitalakshya Dyeing Ltd (Demo) has Critical flags for child labour, forced labour and anti-bribery. Even an Administrator cannot bypass this control.</p>
  <button className="btn danger" onClick={attemptCritical}>Attempt approval of Critical vendor</button></div>}
  <div className="grid">{scenarios.map(x=><div className="card" key={x[0]}><h3>{x[0]}</h3><p className="muted">{x[2]}</p><a className="btn alt" href={x[1]}>Open scenario</a></div>)}</div>
  <div className="card"><h3>Roles</h3><p className="muted">Requester · Reviewer · Finance Verifier · Vendor Contact · Executive · Administrator. Requesters cannot approve their own vendors; bank-change requesters cannot verify their own changes; only Reviewers approve/reject; Finance Verifiers control bank verification; Executives view reports but cannot bypass controls; sensitive admin actions are audited.</p></div>
  </div>;}
function Admin({ctx}){const s=ctx.state;
  const runAgent=a=>ctx.mutate(st=>{st.agentRuns.push({id:"ag"+(++st.seq),agent:a.name,at:D.DEMO_TODAY+"T10:00:00",trigger:"Manual demo run by "+ctx.persona.name,input:"Current demo dataset ("+st.vendors.length+" vendors)",output:"Simulated run complete. Boundary respected: "+a.cannot,confidence:null,review:"Pending human review"});
    ctx.audit(st,"agent.run",a.name+" simulated run by "+ctx.persona.name+"; pending human review.");},a.name+" simulated run logged with trigger, input summary, output and human-review status. No real AI provider is connected.");
  const sodCheck=()=>{const violations=s.bankChanges.filter(b=>b.verifiedBy&&b.verifiedBy===b.requestedBy).length;
    ctx.mutate(st=>{st.agentRuns.push({id:"ag"+(++st.seq),agent:"Audit and Governance Agent",at:D.DEMO_TODAY+"T10:00:00",trigger:"Governance scan",input:st.audit.length+" audit events, "+st.bankChanges.length+" bank changes",output:violations+" segregation-of-duties violation(s) found (simulated scan over real demo records)",confidence:null,review:"Pending human review"});},
    "Governance scan complete (simulated agent over real demo records): "+violations+" SoD violation(s). Audit history was not modified.");};
  return <div><h1>Admin &amp; AI agents</h1><p className="muted">Acting as {ctx.persona.name} ({ctx.persona.role}) — demo persona, not production authentication. Sensitive actions are audited. Agents are <b>simulated</b> with a replaceable integration layer; confidence is shown only when genuinely available (none claimed here).</p>
  <div className="grid">{D.AGENTS.map(a=><div className="card" key={a.name}><h3>{a.name}</h3><p className="muted"><b>Can:</b> {a.can}</p><p className="muted"><b>Cannot:</b> {a.cannot}</p><button className="btn alt" onClick={()=>runAgent(a)}>Run (simulated)</button></div>)}</div>
  <button className="btn" onClick={sodCheck}>Run governance / SoD scan</button>
  <h2>Agent run log</h2><div style={{overflowX:"auto"}}><table><thead><tr><th>When</th><th>Agent</th><th>Trigger</th><th>Input summary</th><th>Output</th><th>Confidence</th><th>Human review</th></tr></thead><tbody>
  {[...s.agentRuns].reverse().map(r=><tr key={r.id}><td>{r.at.slice(0,10)}</td><td>{r.agent}</td><td>{r.trigger}</td><td className="muted">{r.input}</td><td className="muted">{r.output}</td><td>{r.confidence??"—"}</td><td>{r.review}</td></tr>)}
  </tbody></table></div></div>;}
function DataPage({ctx}){const s=ctx.state,a=D.analytics(s);
  const exportJson=()=>ctx.download("supplytrust-demo-data.json",JSON.stringify(s,null,2));
  return <div><h1>Data</h1><p className="muted">Synthetic demo data only, fixed demo date {D.DEMO_TODAY}, BDT and USD where relevant. Persistence in this deployment: seeded state + browser localStorage. Production target: PostgreSQL (<span className="kbd">db/schema.sql</span> in the repository) — no hosted database is connected to this demo, and that is stated honestly rather than faked.</p>
  <div className="grid">{[["Vendors",s.vendors.length,"seed 12"],["Documents",s.documents.length,"seed 40"],["Contracts",s.contracts.length,"seed 6"],["Tasks",s.tasks.length,"seed 15"],["Bank changes",s.bankChanges.length,"seed 2 pending"],["Audit events",s.audit.length,"append-only"],["Agent runs",s.agentRuns.length,"simulated, logged"],["Risk snapshots",s.snapshots.length,"this session"]].map(x=><div className="card" key={x[0]}><div className="big">{x[1]}</div><h3>{x[0]}</h3><p className="muted">{x[2]}</p></div>)}</div>
  <div className="row"><button className="btn warn" onClick={ctx.reset}>Reset to exact seed (12/40/6/15)</button><button className="btn alt" onClick={exportJson}>Export current dataset (JSON)</button><a className="btn alt" href="/api/state">View API state summary</a></div>
  <div className="card" style={{marginTop:16}}><h3>Reconciliation</h3><p className="muted">Risk bands sum to {Object.values(a.bands).reduce((x,y)=>x+y,0)} vendors. Document statuses sum to {Object.values(a.docStatus).reduce((x,y)=>x+y,0)} documents. Mandatory compliance {a.complianceRate}% ({a.mandatoryVerified}/{a.mandatoryTotal}).</p></div>
  </div>;}
function Audit({ctx}){const s=ctx.state;const [q,setQ]=useState("");
  const rows=[...s.audit].reverse().filter(e=>(e.action+e.detail+e.actor).toLowerCase().includes(q.toLowerCase()));
  return <div><h1>Audit log</h1><p className="muted">Append-only in the application — there is no edit or delete control for normal users or AI agents. Production schema revokes UPDATE/DELETE on audit_events. {s.audit.length} events.</p>
  <input placeholder="Filter audit events" value={q} onChange={e=>setQ(e.target.value)}/>
  <div style={{overflowX:"auto",marginTop:12}}><table><thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Detail</th></tr></thead><tbody>
  {rows.map(e=><tr key={e.id}><td>{e.at.replace("T"," ").slice(0,16)}</td><td>{D.PERSONAS.find(p=>p.id===e.actor)?.name||e.actor}</td><td><span className="kbd">{e.action}</span></td><td className="muted">{e.detail}</td></tr>)}
  </tbody></table></div>{rows.length===0&&<p className="muted">No audit events match.</p>}</div>;}
function Deck({ctx,pitch}){const a=D.analytics(ctx.state);const slides=[
  ["The problem","Garment exporters and buying houses manage trade licences, tax certificates, social compliance audits, fire-safety documents, insurance, bank details and buyer requirements across scattered files. Certificates expire unnoticed, risk assessment is manual and inconsistent, audit trails are weak, bank-change fraud is a real exposure, buyer-audit preparation is painful, and contract renewals are missed."],
  ["Market opportunity","Primary user: a procurement or compliance manager at a Bangladesh-based garment exporter or buying house. Initial markets Dhaka and Gazipur, then Chattogram; potential expansion to Vietnam, India, Cambodia and Pakistan. No customers, partnerships or traction are claimed."],
  ["The solution","SupplyTrust AI: vendor onboarding, compliance documents, deterministic risk assessment, contracts, renewals, remediation and procurement governance in one connected, auditable workspace. Live demo dataset: "+a.counts.vendors+" vendors, "+a.counts.documents+" documents, "+a.counts.contracts+" contracts, "+a.counts.tasks+" tasks (synthetic)."],
  ["Core workflows","F1 onboarding with mandatory documents → F2 explainable risk → F3 approval controls → F4 expiry processing → F5 questionnaire critical flags → F6 bank-change freeze and second-person verification → F7 contract intelligence with source sentences → F8 Renewal Radar → F9 evidence-required task closure → F10 reconciling analytics."],
  ["Explainable risk engine","0–100, higher is safer. Documents 30, Questionnaire 25, Audit/certification 20, Financial/bank 15, Delivery/quality 10. Bands 85+ Low, 70+ Medium, 50+ High, below 50 Critical. Critical vendors cannot be approved; High-risk requires conditional approval, remediation and a named owner. Components always sum to the total; scores are computed, never hardcoded."],
  ["AI agent architecture","Five bounded agents — Intake, Risk Intelligence, Contract Intelligence, Renewal Monitoring, Audit & Governance — each with explicit can/cannot permissions. AI never approves vendors or verifies bank details. In this demo the agents are simulated and labelled; every run is logged with human-review status."],
  ["Security & governance","Role-based access (Requester, Reviewer, Finance Verifier, Vendor Contact, Executive, Administrator), segregation of duties, masked bank data, append-only audit, file validation, proposed retention of contract life plus seven years, Bangladesh residency preferred. No certifications are claimed."],
  ["Business model (proposed)","Starter $49/month (25 vendors) · Growth $199/month (200 vendors) · Enterprise $999/month (unlimited subject to agreement) · Implementation $1,500 · Optional verification report $25. All prices are proposed assumptions."],
  ["Illustrative scenarios","Year 1: 300 × $1,800 = $540,000. Year 3: 4,000 × $3,600 = $14.4M + 200,000 reports × $25 = $5M. Year 5: 12,000 × $6,000 = $72M + 800,000 × $25 = $20M + 40 buyer portals × $200,000 = $8M; illustrative total $100M. Scenarios, not revenue or guaranteed forecasts."],
  ["Roadmap & differentiation","Roadmap: hosted PostgreSQL + private document storage, production authentication, real AI provider behind the same bounded-agent layer, buyer-audit packs, Bangla/English labels throughout. Differentiation: deterministic explainable scoring, evidence-linked decisions, bank-change fraud controls and an append-only audit trail — governance first, AI second."]];
  return <div><h1>{pitch?"Pitch deck":"Presentation"}</h1><p className="muted">Consistent with the live application data. No testimonials, customers, partnerships or traction are invented.</p>
  {slides.map((x,i)=><div className="slide" key={x[0]}><span className="pill">{i+1} / {slides.length}</span><h2>{x[0]}</h2><p>{x[1]}</p></div>)}
  <div className="row"><a className="btn" href="/app">Open the live app</a><a className="btn alt" href="/demo-user">Run F1–F10</a></div></div>;}
