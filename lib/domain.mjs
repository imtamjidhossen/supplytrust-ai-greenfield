// SupplyTrust AI — deterministic domain logic (pure, testable, shared by UI + API routes)
// Demo data only. Fixed demo date for repeatable scenarios.
export const DEMO_TODAY = "2026-12-26";
export const MODEL_VERSION = "risk-model-v1.0";
export const MANDATORY = {
  "Garment factory": ["Trade licence","Tax certificate","Social compliance audit","Fire-safety certificate","Bank proof"],
  "Fabric and trims": ["Trade licence","Tax certificate","Quality certificate","Bank proof"],
  "Logistics": ["Trade licence","Insurance","Vehicle/route permit","Bank proof"],
  "IT and services": ["Trade licence","Tax certificate","Data Processing Agreement","Bank proof"],
};
export const DOC_TYPES = ["Trade licence","Tax certificate","Social compliance audit","Fire-safety certificate","Insurance","Bank proof","Quality certificate","Vehicle/route permit","Data Processing Agreement","Environmental clearance","Export registration"];
export const QUESTIONS = [
  ["labour","Labour practices","Are wages, working hours and overtime compliant with Bangladesh labour law and buyer codes?"],
  ["child","Child labour","Do you prohibit child labour and verify worker age at hiring?"],
  ["forced","Forced labour","Do you prohibit forced labour, document retention and recruitment fees charged to workers?"],
  ["safety","Workplace safety","Is there a functioning safety committee, PPE programme and incident log?"],
  ["fire","Fire safety","Are fire exits, alarms, extinguishers and drills maintained and documented?"],
  ["environment","Environmental compliance","Do you hold valid environmental clearance and monitor effluent where applicable?"],
  ["waste","Waste management","Is solid and chemical waste segregated, stored and disposed of through authorised channels?"],
  ["datasec","Data security","Are access controls, backups and endpoint protection in place for business data?"],
  ["privacy","Personal data protection","Is personal data collected, stored and shared under a documented privacy process?"],
  ["bribery","Anti-bribery","Do you prohibit bribery and facilitation payments, with a reporting channel?"],
  ["subcontract","Subcontracting","Is all subcontracting disclosed and approved before production moves?"],
  ["regulatory","Regulatory compliance","Are licences, tax filings and statutory registrations current?"],
];
export const CRITICAL_Q = ["child","forced","bribery"];
export const PERSONAS = [
  {id:"u-requester",name:"Nusrat Rahman",role:"Requester"},
  {id:"u-reviewer",name:"Arif Chowdhury",role:"Reviewer"},
  {id:"u-finance",name:"Sharmin Akter",role:"Finance Verifier"},
  {id:"u-vendor",name:"Vendor Contact (Demo)",role:"Vendor Contact"},
  {id:"u-exec",name:"Tanvir Ahmed",role:"Executive"},
  {id:"u-admin",name:"System Administrator (Demo)",role:"Administrator"},
];
const A=(a,e)=>({a,evidence:e||"",comment:""});
const ans=(spec)=>QUESTIONS.map((q,i)=>{const s=spec[i]||"u";return s==="y"?A("yes","Evidence on file (demo)"):s==="n"?A("no"):s==="p"?A("yes"):A("unanswered");});
// spec chars: y=yes+evidence p=yes no evidence n=no u=unanswered
const V=(id,name,category,status,city,spend,requestedBy,reviewer,bankVerified,perf,spec,extra={})=>({
  id,name,category,status,city,country:"Bangladesh",contact:extra.contact||"Demo Contact",email:extra.email||`contact@${id}.example.com`,
  spendBDT:spend,requestedBy,reviewer,created:extra.created||"2026-09-01",approvedAt:extra.approvedAt||null,
  bank:{bank:extra.bank||"Demo Bank Ltd",accountMasked:extra.acct||"•••• •••• 4821",branch:extra.branch||"Dhaka (demo)"},
  bankVerified,paymentReady:extra.paymentReady??bankVerified,performance:perf,answers:ans(spec),
  decisionReason:extra.decisionReason||"",owner:extra.owner||reviewer,
});
export function seedState(){
  const vendors=[
    V("demo-knitwear","Demo Knitwear Ltd","Garment factory","Under review","Gazipur",185000000,"u-requester","u-reviewer",true,{onTime:92,quality:94,orders:48},"yyyyyyyyyypp",{contact:"Demo Compliance Manager",created:"2026-11-18"}),
    V("padma-apparels","Padma Apparels Ltd (Demo)","Garment factory","Approved","Dhaka",240000000,"u-requester","u-reviewer",true,{onTime:95,quality:96,orders:72},"yyyyyyyyyyyy",{approvedAt:"2026-10-04",created:"2026-08-12"}),
    V("jamuna-textiles","Jamuna Textiles Ltd (Demo)","Fabric and trims","Approved","Narayanganj",96000000,"u-requester","u-reviewer",true,{onTime:90,quality:91,orders:40},"yyyyyyyyyyyp",{approvedAt:"2026-09-20",created:"2026-08-20"}),
    V("surma-logistics","Surma Logistics Ltd (Demo)","Logistics","Approved with conditions","Chattogram",54000000,"u-admin","u-reviewer",true,{onTime:84,quality:86,orders:35},"yyypnnppypnp",{approvedAt:"2026-10-11",created:"2026-09-02",decisionReason:"Conditional: renew insurance evidence within 30 days."}),
    V("cloudbyte","CloudByte Services Ltd (Demo)","IT and services","Approved","Dhaka",18000000,"u-requester","u-reviewer",true,{onTime:97,quality:95,orders:22},"yyyyyyyyyyyy",{approvedAt:"2026-10-19",created:"2026-09-15"}),
    V("meghna-garments","Meghna Garments Ltd (Demo)","Garment factory","Under review","Gazipur",132000000,"u-requester","u-reviewer",false,null,"yyyppnpyppuu",{created:"2026-12-02"}),
    V("delta-trims","Delta Trims & Accessories (Demo)","Fabric and trims","In onboarding","Dhaka",27000000,"u-requester","u-reviewer",false,null,"yyppuuuuuuuu",{created:"2026-12-15"}),
    V("buriganga-freight","Buriganga Freight Ltd (Demo)","Logistics","Suspended","Dhaka",39000000,"u-admin","u-reviewer",false,{onTime:61,quality:58,orders:19},"yynypnnpyppn",{created:"2026-07-21",decisionReason:"Suspended: expired insurance and repeated late deliveries."}),
    V("shitalakshya-dyeing","Shitalakshya Dyeing Ltd (Demo)","Garment factory","Under review","Narayanganj",88000000,"u-requester","u-reviewer",false,null,"ynnppnnnpnnu",{created:"2026-11-27"}),
    V("haor-software","Haor Software Studio (Demo)","IT and services","Invited","Sylhet",6500000,"u-requester","u-reviewer",false,null,"uuuuuuuuuuuu",{created:"2026-12-20"}),
    V("karnaphuli-knit","Karnaphuli Knit Ltd (Demo)","Garment factory","Expired","Chattogram",71000000,"u-admin","u-reviewer",true,{onTime:78,quality:80,orders:28},"yyyyppyyyypp",{created:"2026-05-10",approvedAt:"2026-06-01",decisionReason:"Approval expired pending re-assessment."}),
    V("tista-fabrics","Tista Fabrics Ltd (Demo)","Fabric and trims","Rejected","Rangpur",12000000,"u-requester","u-reviewer",false,null,"ypnnppnnppnn",{created:"2026-10-28",decisionReason:"Rejected: unverifiable bank proof and missing quality evidence."}),
  ];
  const D=(id,vendorId,type,status,expiry,extra={})=>({id,vendorId,type,status,expiry,issued:extra.issued||"2026-01-15",version:extra.version||1,fileName:extra.fileName||`${type.toLowerCase().replace(/[^a-z]+/g,"-")}-demo.pdf`,sizeKB:extra.sizeKB||248,reviewerNote:extra.note||"",uploadedBy:extra.by||"u-vendor"});
  const documents=[
    // Demo Knitwear (5 mandatory: 4 verified, fire expiring)
    D("d01","demo-knitwear","Trade licence","Verified","2027-06-30"),D("d02","demo-knitwear","Tax certificate","Verified","2027-03-31"),
    D("d03","demo-knitwear","Social compliance audit","Uploaded","2027-02-14"),D("d04","demo-knitwear","Fire-safety certificate","Expiring within 30 days","2027-01-12"),
    D("d05","demo-knitwear","Bank proof","Verified","2027-12-31"),
    // Padma (5 verified; trade licence expiry already passed but still marked Verified -> F4 expiry processing flips it)
    D("d06","padma-apparels","Trade licence","Verified","2026-12-10"),D("d07","padma-apparels","Tax certificate","Verified","2027-03-31"),
    D("d08","padma-apparels","Social compliance audit","Verified","2027-05-20"),D("d09","padma-apparels","Fire-safety certificate","Verified","2027-04-01"),
    D("d10","padma-apparels","Bank proof","Verified","2027-12-31"),
    // Jamuna (4)
    D("d11","jamuna-textiles","Trade licence","Verified","2027-06-30"),D("d12","jamuna-textiles","Tax certificate","Verified","2027-03-31"),
    D("d13","jamuna-textiles","Quality certificate","Verified","2027-08-15"),D("d14","jamuna-textiles","Bank proof","Verified","2027-12-31"),
    // Surma (4; insurance expiring)
    D("d15","surma-logistics","Trade licence","Verified","2027-06-30"),D("d16","surma-logistics","Insurance","Expiring within 30 days","2027-01-08"),
    D("d17","surma-logistics","Vehicle/route permit","Verified","2027-03-01"),D("d18","surma-logistics","Bank proof","Verified","2027-12-31"),
    // CloudByte (4)
    D("d19","cloudbyte","Trade licence","Verified","2027-06-30"),D("d20","cloudbyte","Tax certificate","Verified","2027-03-31"),
    D("d21","cloudbyte","Data Processing Agreement","Verified","2027-10-01"),D("d22","cloudbyte","Bank proof","Verified","2027-12-31"),
    // Meghna (4 of 5 present, bank missing, fire uploaded)
    D("d23","meghna-garments","Trade licence","Verified","2027-06-30"),D("d24","meghna-garments","Tax certificate","Uploaded","2027-03-31"),
    D("d25","meghna-garments","Social compliance audit","Uploaded","2027-01-25"),D("d26","meghna-garments","Fire-safety certificate","Missing",null),
    // Delta (2)
    D("d27","delta-trims","Trade licence","Uploaded","2027-06-30"),D("d28","delta-trims","Tax certificate","Missing",null),
    // Buriganga (3; insurance expired)
    D("d29","buriganga-freight","Trade licence","Verified","2027-06-30"),D("d30","buriganga-freight","Insurance","Expired","2026-11-30"),
    D("d31","buriganga-freight","Vehicle/route permit","Rejected","2026-12-31",{note:"Permit copy illegible — re-upload required (demo)."}),
    // Shitalakshya (4; audit expired)
    D("d32","shitalakshya-dyeing","Trade licence","Verified","2027-06-30"),D("d33","shitalakshya-dyeing","Tax certificate","Verified","2027-03-31"),
    D("d34","shitalakshya-dyeing","Social compliance audit","Expired","2026-12-01"),D("d35","shitalakshya-dyeing","Bank proof","Uploaded","2027-12-31"),
    // Karnaphuli (3)
    D("d36","karnaphuli-knit","Trade licence","Expired","2026-11-15"),D("d37","karnaphuli-knit","Tax certificate","Verified","2027-03-31"),
    D("d38","karnaphuli-knit","Bank proof","Verified","2027-12-31"),
    // Tista (2)
    D("d39","tista-fabrics","Trade licence","Verified","2027-06-30"),D("d40","tista-fabrics","Bank proof","Rejected","2027-12-31",{note:"Account name mismatch (demo)."}),
  ];
  const C=(id,vendorId,title,value,currency,start,end,notice,payment,liability,termination,law,auto)=>({id,vendorId,title,value,currency,start,end,noticeDays:notice,paymentTerms:payment,liabilityCap:liability,termination,law,autoRenew:auto,reviewState:"Pending human confirmation",confirmedBy:null,
    sources:{parties:`This Agreement is made between the Buyer and ${vendors.find(v=>v.id===vendorId).name} (demo contract).`,dates:`The term runs from ${start} to ${end}.`,notice:notice?`Either party may decline renewal by giving ${notice} days' written notice before expiry.`:"(No renewal notice period found in the demo text.)",payment:`Payment terms: ${payment}.`,liability:`Liability is capped at ${currency} ${liability.toLocaleString("en-US")}.`,termination:`Termination: ${termination}.`,law:`This Agreement is governed by the laws of ${law}.`,autoRenew:auto?"This Agreement renews automatically for successive 12-month terms unless notice is given.":"This Agreement does not renew automatically."}});
  const contracts=[
    C("c1","padma-apparels","Master Supply Agreement (Demo)",420000,"USD","2026-01-01","2027-01-20",60,"Net 60 days",420000,"90 days' notice for convenience; immediate for material breach","Bangladesh",true),
    C("c2","demo-knitwear","Knitwear Production Agreement (Demo)",260000,"USD","2026-03-01","2027-02-28",45,"Net 45 days",130000,"60 days' notice for convenience","Bangladesh",false),
    C("c3","jamuna-textiles","Fabric Supply Agreement (Demo)",95000000,"BDT","2026-04-01","2027-03-31",30,"Net 30 days",200000000,"Termination terms unclear — see source text","Bangladesh",false),
    C("c4","surma-logistics","Logistics Services Agreement (Demo)",48000000,"BDT","2026-02-01","2027-01-15",null,"Net 30 days",24000000,"30 days' notice","Bangladesh",true),
    C("c5","cloudbyte","SaaS & Support Agreement (Demo)",72000,"USD","2026-05-01","2027-04-30",90,"Annual in advance",72000,"90 days' notice; data return within 30 days","Bangladesh",true),
    C("c6","karnaphuli-knit","Legacy Supply Agreement (Demo)",150000,"USD","2025-06-01","2026-12-01",30,"Net 60 days",300000,"Immediate on insolvency; otherwise 60 days","Bangladesh",false),
  ];
  const T=(id,title,vendorId,priority,owner,due,status,source,evidenceReq)=>({id,title,description:title+" — demo task.",vendorId,priority,owner,due,status,source,evidenceRequired:evidenceReq,evidence:"",created:"2026-12-01",closedAt:null});
  const tasks=[
    T("t01","Renew expired insurance — Buriganga Freight","buriganga-freight","Critical","u-reviewer","2026-12-05","Overdue","Expiry checker","Upload renewed insurance certificate"),
    T("t02","Upload fire-safety certificate — Meghna Garments","meghna-garments","High","u-requester","2026-12-18","Overdue","Document gap","Fire-safety certificate copy"),
    T("t03","Verify bank change — Meghna Garments","meghna-garments","Critical","u-finance","2026-12-27","Open","Bank change request","Callback verification note"),
    T("t04","Renew social compliance audit — Shitalakshya Dyeing","shitalakshya-dyeing","High","u-reviewer","2026-12-20","Overdue","Expiry checker","New audit report"),
    T("t05","Collect bank proof — Meghna Garments","meghna-garments","High","u-requester","2026-12-29","Open","Document gap","Bank proof document"),
    T("t06","Fire-safety renewal — Demo Knitwear","demo-knitwear","Medium","u-reviewer","2027-01-05","Open","Renewal radar","Renewed certificate"),
    T("t07","Insurance renewal — Surma Logistics","surma-logistics","High","u-reviewer","2027-01-02","Open","Renewal radar","Renewed policy"),
    T("t08","Contract renewal decision — Padma Apparels","padma-apparels","High","u-exec","2026-12-30","Open","Renewal radar","Renewal decision record"),
    T("t09","Complete questionnaire evidence — Delta Trims","delta-trims","Medium","u-requester","2027-01-06","Open","Questionnaire","Evidence links for Yes answers"),
    T("t10","Re-assess expired vendor — Karnaphuli Knit","karnaphuli-knit","High","u-reviewer","2026-12-22","Overdue","Vendor lifecycle","Re-assessment record"),
    T("t11","Verify bank change — Surma Logistics","surma-logistics","Critical","u-finance","2026-12-28","Open","Bank change request","Callback verification note"),
    T("t12","Clarify termination clause — Jamuna Textiles contract","jamuna-textiles","Medium","u-reviewer","2027-01-10","Open","Contract intelligence","Legal review note"),
    T("t13","Close critical questionnaire flags — Shitalakshya Dyeing","shitalakshya-dyeing","Critical","u-reviewer","2026-12-24","Overdue","Questionnaire","Corrective action evidence"),
    T("t14","Onboarding documents — Haor Software Studio","haor-software","Low","u-requester","2027-01-12","Open","Vendor onboarding","Mandatory document set"),
    T("t15","Quarterly risk review — approved vendors","padma-apparels","Low","u-reviewer","2027-01-15","Open","Manual reviewer decision","Review summary"),
  ];
  const bankChanges=[
    {id:"bc1",vendorId:"meghna-garments",requestedBy:"u-requester",oldMasked:"•••• •••• 4821",newMasked:"•••• •••• 9073",bank:"Demo Bank Ltd",reason:"Branch change (demo)",status:"Pending verification",created:"2026-12-24",verifiedBy:null},
    {id:"bc2",vendorId:"surma-logistics",requestedBy:"u-admin",oldMasked:"•••• •••• 4821",newMasked:"•••• •••• 3310",bank:"Demo Bank Ltd",reason:"Account consolidation (demo)",status:"Pending verification",created:"2026-12-25",verifiedBy:null},
  ];
  // payment freeze while bank change pending
  vendors.forEach(v=>{if(bankChanges.some(b=>b.vendorId===v.id&&b.status==="Pending verification"))v.paymentReady=false;});
  const audit=[
    ["2026-12-20T09:00:00","u-requester","vendor.invited","Haor Software Studio invited (demo)"],["2026-12-18T10:30:00","u-reviewer","vendor.review_started","Demo Knitwear Ltd moved to Under review"],
    ["2026-12-15T11:00:00","u-requester","vendor.created","Delta Trims created; mandatory documents requested"],["2026-12-11T09:15:00","u-reviewer","vendor.suspended","Buriganga Freight suspended: expired insurance"],
    ["2026-12-10T14:00:00","system","document.expiring","Demo Knitwear fire-safety certificate expiring within 30 days"],["2026-12-02T09:00:00","u-requester","vendor.created","Meghna Garments created"],
    ["2026-12-24T12:00:00","u-requester","bank.change_requested","Meghna Garments bank change requested; payment-ready frozen"],["2026-12-25T12:00:00","u-admin","bank.change_requested","Surma Logistics bank change requested; payment-ready frozen"],
    ["2026-11-27T09:00:00","system","risk.critical_flag","Shitalakshya Dyeing: critical questionnaire flag raised"],["2026-10-19T10:00:00","u-reviewer","vendor.approved","CloudByte Services approved with reason recorded"],
    ["2026-10-11T10:00:00","u-reviewer","vendor.conditional","Surma Logistics approved with conditions"],["2026-10-04T10:00:00","u-reviewer","vendor.approved","Padma Apparels approved"],
    ["2026-09-20T10:00:00","u-reviewer","vendor.approved","Jamuna Textiles approved"],["2026-12-01T08:00:00","system","task.created","15 demo remediation tasks seeded"],
    ["2026-12-26T08:00:00","system","demo.seeded","Synthetic demo dataset loaded (12 vendors, 40 documents, 6 contracts, 15 tasks)"],
  ].map((r,i)=>({id:"a"+(i+1),at:r[0],actor:r[1],action:r[2],detail:r[3]}));
  const agentRuns=[
    {id:"ag1",agent:"Vendor Intake Agent",at:"2026-12-20T09:05:00",trigger:"Vendor invited",input:"Haor Software Studio invitation",output:"Missing fields: all 4 mandatory documents, questionnaire (simulated)",confidence:null,review:"Pending human review"},
    {id:"ag2",agent:"Risk Intelligence Agent",at:"2026-12-18T10:35:00",trigger:"Risk recalculation",input:"Demo Knitwear evidence set",output:"Score explained from deterministic components; fire-safety renewal recommended (simulated)",confidence:null,review:"Reviewed"},
    {id:"ag3",agent:"Contract Intelligence Agent",at:"2026-12-12T13:00:00",trigger:"Contract uploaded",input:"Jamuna Textiles fabric agreement (demo)",output:"Liability cap exceeds contract value; termination unclear (simulated extraction)",confidence:null,review:"Pending human review"},
    {id:"ag4",agent:"Renewal Monitoring Agent",at:"2026-12-26T08:05:00",trigger:"Daily renewal scan",input:"Documents + contracts",output:"90/60/30-day and overdue items listed on Renewal Radar (simulated)",confidence:null,review:"Reviewed"},
    {id:"ag5",agent:"Audit and Governance Agent",at:"2026-12-26T08:10:00",trigger:"Governance scan",input:"Audit history",output:"No segregation-of-duties violations found in demo history (simulated)",confidence:null,review:"Reviewed"},
  ];
  return {vendors,documents,contracts,tasks,bankChanges,audit,agentRuns,snapshots:[],seq:100};
}
export const daysUntil=(date,today=DEMO_TODAY)=>date?Math.round((new Date(date+"T00:00:00Z")-new Date(today+"T00:00:00Z"))/86400000):null;
export const bandFor=s=>s>=85?"Low":s>=70?"Medium":s>=50?"High":"Critical";
export function criticalFlags(vendor){return vendor.answers.map((a,i)=>CRITICAL_Q.includes(QUESTIONS[i][0])&&a.a==="no"?QUESTIONS[i][1]:null).filter(Boolean);}
export function computeRisk(vendor,documents,bankChanges=[],today=DEMO_TODAY){
  const mandatory=MANDATORY[vendor.category]||[];
  const docs=documents.filter(d=>d.vendorId===vendor.id);
  const verifiedMandatory=mandatory.filter(t=>docs.some(d=>d.type===t&&["Verified","Expiring within 30 days"].includes(d.status)&&(daysUntil(d.expiry,today)??1)>=0));
  const docScore=mandatory.length?verifiedMandatory.length/mandatory.length*30:0;
  const perQ=25/12;let qScore=0;const gaps=[];
  vendor.answers.forEach((a,i)=>{if(a.a==="yes"&&a.evidence)qScore+=perQ;else if(a.a==="yes"){qScore+=perQ/2;gaps.push(QUESTIONS[i][1]+" (Yes, no evidence)");}else gaps.push(QUESTIONS[i][1]+" ("+(a.a==="no"?"No":"unanswered")+")");});
  const certTypes=["Social compliance audit","Fire-safety certificate","Quality certificate","Insurance","Data Processing Agreement"];
  const expected=mandatory.filter(t=>certTypes.includes(t));
  const certOk=expected.filter(t=>docs.some(d=>d.type===t&&["Verified","Expiring within 30 days"].includes(d.status)&&(daysUntil(d.expiry,today)??1)>=0));
  const auditScore=expected.length?certOk.length/expected.length*20:10;
  const pendingBank=bankChanges.some(b=>b.vendorId===vendor.id&&b.status==="Pending verification");
  const bankProof=docs.some(d=>d.type==="Bank proof"&&d.status==="Verified");
  const finScore=(vendor.bankVerified&&!pendingBank?10:0)+(bankProof?5:0);
  const perf=vendor.performance;
  const delScore=perf?((perf.onTime+perf.quality)/2)/100*10:2;
  const r1=x=>Math.round(x*10)/10;
  const components={documents:r1(docScore),questionnaire:r1(qScore),audit:r1(auditScore),financial:r1(finScore),delivery:r1(delScore)};
  const total=r1(Object.values(components).reduce((a,b)=>a+b,0));
  const flags=criticalFlags(vendor);
  const missing=mandatory.filter(t=>!verifiedMandatory.includes(t));
  return {total,band:flags.length?"Critical":bandFor(total),components,missingMandatory:missing,evidenceGaps:gaps,criticalFlags:flags,
    historyNote:perf?`${perf.orders} recorded demo orders; on-time ${perf.onTime}%, quality ${perf.quality}%.`:"No delivery/quality history recorded — conservative 2/10 applied, not invented performance.",
    pendingBank,modelVersion:MODEL_VERSION,calculatedAt:today,
    explanation:`Documents ${verifiedMandatory.length}/${mandatory.length} verified × 30. Questionnaire scored per answer/evidence (25 max). Audit/certification ${certOk.length}/${expected.length} valid × 20. Financial: bank ${vendor.bankVerified&&!pendingBank?"verified":"not verified / pending change"} + bank proof ${bankProof?"verified":"not verified"} (15 max). Delivery/quality from recorded history (10 max).`};
}
export function approvalCheck(vendor,risk,actor,reason){
  if(!actor||!["Reviewer","Administrator"].includes(actor.role))return{ok:false,rule:"Only authorized Reviewers (or Administrator) may approve or reject vendors. Current role: "+(actor?actor.role:"none")+"."};
  if(actor.id===vendor.requestedBy)return{ok:false,rule:"Segregation of duties: requesters cannot approve their own submissions."};
  if(!reason||reason.trim().length<5)return{ok:false,rule:"A mandatory approval/rejection reason (min. 5 characters) is required."};
  if(risk.band==="Critical"||risk.criticalFlags.length)return{ok:false,rule:`Critical vendors cannot be approved (score ${risk.total}/100, band ${risk.band}${risk.criticalFlags.length?"; critical flags: "+risk.criticalFlags.join(", "):""}).`};
  if(risk.band==="High")return{ok:true,conditional:true,rule:"High-risk vendors require conditional approval, documented remediation, and a named owner."};
  return{ok:true,conditional:false,rule:"Approval permitted."};
}
export function runExpiry(state,today=DEMO_TODAY){
  const s=structuredClone(state);const events=[];
  for(const d of s.documents){
    const du=daysUntil(d.expiry,today);
    if(du!==null&&du<0&&d.status!=="Expired"&&d.status!=="Missing"&&d.status!=="Rejected"){
      d.status="Expired";const v=s.vendors.find(x=>x.id===d.vendorId);
      events.push({action:"document.expired",detail:`${v.name}: ${d.type} expired ${d.expiry}`});
      if(v.status==="Approved"){v.status="Approved with conditions";v.decisionReason="Downgraded: mandatory document expired ("+d.type+").";events.push({action:"vendor.conditional",detail:`${v.name} moved Approved → Approved with conditions (expired ${d.type})`});}
      const key=`expiry:${d.id}`;
      if(!s.tasks.some(t=>t.dedupeKey===key&&t.status!=="Closed")){s.tasks.push({id:"t"+(++s.seq),title:`Renew expired ${d.type} — ${v.name}`,description:"Generated by expiry processing (demo).",vendorId:v.id,priority:"High",owner:v.reviewer,due:today,status:"Open",source:"Expiry checker",evidenceRequired:"Renewed "+d.type,evidence:"",created:today,closedAt:null,dedupeKey:key});events.push({action:"task.created",detail:`Remediation task created for expired ${d.type} (${v.name})`});}
    } else if(du!==null&&du>=0&&du<=30&&d.status==="Verified"){d.status="Expiring within 30 days";events.push({action:"document.expiring",detail:`${s.vendors.find(x=>x.id===d.vendorId).name}: ${d.type} expiring within 30 days (${d.expiry})`});}
  }
  // risk snapshots for affected vendors
  const affected=[...new Set(events.map(e=>e.detail))];
  for(const v of s.vendors){const r=computeRisk(v,s.documents,s.bankChanges,today);s.snapshots.push({id:"snap"+(++s.seq),vendorId:v.id,total:r.total,band:r.band,components:r.components,at:today,modelVersion:MODEL_VERSION});}
  events.forEach(e=>s.audit.push({id:"a"+(++s.seq),at:today+"T09:00:00",actor:"system",action:e.action,detail:e.detail}));
  if(!events.length)s.audit.push({id:"a"+(++s.seq),at:today+"T09:00:00",actor:"system",action:"expiry.checked",detail:"Expiry processing run: no new expiries; no duplicate tasks created."});
  return {state:s,events};
}
export function bankVerifyCheck(change,actor){
  if(!actor||!["Finance Verifier","Administrator"].includes(actor.role))return{ok:false,rule:"Only Finance Verifiers (or Administrator) control bank verification. Current role: "+(actor?actor.role:"none")+"."};
  if(actor.id===change.requestedBy)return{ok:false,rule:"Segregation of duties: the bank-change requester cannot verify their own change. Self-verification rejected."};
  if(change.status!=="Pending verification")return{ok:false,rule:"This bank change is not pending verification."};
  return{ok:true,rule:"Verification permitted."};
}
export function contractFlags(c){
  const f=[];
  if(!c.noticeDays)f.push("Missing renewal notice period");
  if(c.autoRenew)f.push("Automatic renewal — diary the notice deadline");
  if(c.liabilityCap>c.value)f.push(`Liability cap (${c.currency} ${c.liabilityCap.toLocaleString("en-US")}) exceeds contract value (${c.currency} ${c.value.toLocaleString("en-US")})`);
  if(/unclear/i.test(c.termination))f.push("Unclear termination terms — human legal review required");
  const du=daysUntil(c.end);if(du!==null&&du<0)f.push("Contract expired "+c.end);
  return f;
}
export function extractContract(text){
  const grab=(re)=>{const m=text.match(re);return m?m[1].trim():null;};
  const sentence=(kw)=>{const s=text.split(/(?<=[.!])\s+/).find(x=>x.toLowerCase().includes(kw));return s?s.trim():"(not found in supplied text)";};
  const notice=grab(/(\d+)\s*days?'?\s*(?:written\s*)?notice/i);
  return {
    parties:grab(/between\s+(.+?)(?:\.| and |$)/i)||"(not found)",
    start:grab(/from\s+(\d{4}-\d{2}-\d{2})/i)||"(not found)",end:grab(/to\s+(\d{4}-\d{2}-\d{2})/i)||"(not found)",
    noticeDays:notice?Number(notice):null,paymentTerms:grab(/payment terms:?\s*([^.]+)/i)||"(not found)",
    liabilityCap:grab(/liability[^.]*?([\d,]{3,})/i)||"(not found)",termination:sentence("terminat"),
    law:grab(/laws of\s+([^.]+)/i)||"(not found)",autoRenew:/renew(s|al)? automatically|automatic renewal/i.test(text),
    sources:{notice:sentence("notice"),payment:sentence("payment"),liability:sentence("liability"),termination:sentence("terminat"),law:sentence("laws of"),autoRenew:sentence("automatically")},
    note:"Simulated extraction (regex over supplied text). Uncertain fields require human confirmation; not legal advice."};
}
export function renewalItems(state,today=DEMO_TODAY){
  const items=[];
  for(const d of state.documents){if(!d.expiry||d.status==="Missing")continue;const du=daysUntil(d.expiry,today);if(du<=90)items.push({kind:"Document",vendorId:d.vendorId,label:d.type,expiry:d.expiry,days:du,bucket:du<0?"Overdue":du<=30?"30 days":du<=60?"60 days":"90 days",status:d.status,value:null});}
  for(const c of state.contracts){const du=daysUntil(c.end,today);if(du<=90)items.push({kind:"Contract",vendorId:c.vendorId,label:c.title,expiry:c.end,days:du,bucket:du<0?"Overdue":du<=30?"30 days":du<=60?"60 days":"90 days",status:c.reviewState,value:`${c.currency} ${c.value.toLocaleString("en-US")}`});}
  return items.sort((a,b)=>a.days-b.days);
}
export function generateRenewalTasks(state,today=DEMO_TODAY){
  const s=structuredClone(state);let created=0;
  for(const it of renewalItems(s,today)){
    const key=`renewal:${it.vendorId}:${it.label}:${it.expiry}`;
    if(!s.tasks.some(t=>t.dedupeKey===key&&t.status!=="Closed")){
      const v=s.vendors.find(x=>x.id===it.vendorId);
      s.tasks.push({id:"t"+(++s.seq),title:`Renewal: ${it.label} — ${v.name}`,description:`${it.kind} expires ${it.expiry} (${it.bucket}). Generated by Renewal Radar (demo).`,vendorId:it.vendorId,priority:it.bucket==="Overdue"?"Critical":it.bucket==="30 days"?"High":"Medium",owner:v.reviewer,due:it.expiry<today?today:it.expiry,status:"Open",source:"Renewal radar",evidenceRequired:"Renewed "+it.label,evidence:"",created:today,closedAt:null,dedupeKey:key});
      created++;
    }
  }
  s.audit.push({id:"a"+(++s.seq),at:today+"T09:00:00",actor:"system",action:"renewal.tasks_generated",detail:`Renewal Radar generated ${created} new task(s); duplicates prevented by dedupe keys.`});
  return {state:s,created};
}
export function closeTaskCheck(task,evidence){
  if(task.status==="Closed")return{ok:false,rule:"Task is already closed."};
  if(!evidence||evidence.trim().length<5)return{ok:false,rule:"Closing a compliance task requires evidence text (min. 5 characters)."};
  return{ok:true,rule:"Closure permitted with evidence."};
}
export function analytics(state,today=DEMO_TODAY){
  const risks=state.vendors.map(v=>({vendor:v,risk:computeRisk(v,state.documents,state.bankChanges,today)}));
  const bands={Low:0,Medium:0,High:0,Critical:0};risks.forEach(r=>bands[r.risk.band]++);
  const statuses={};state.vendors.forEach(v=>statuses[v.status]=(statuses[v.status]||0)+1);
  const spend={};state.vendors.forEach(v=>spend[v.category]=(spend[v.category]||0)+v.spendBDT);
  const docStatus={};state.documents.forEach(d=>docStatus[d.status]=(docStatus[d.status]||0)+1);
  const mandatoryTotal=state.vendors.reduce((n,v)=>n+(MANDATORY[v.category]||[]).length,0);
  const mandatoryVerified=state.vendors.reduce((n,v)=>n+(MANDATORY[v.category]||[]).filter(t=>state.documents.some(d=>d.vendorId===v.id&&d.type===t&&["Verified","Expiring within 30 days"].includes(d.status))).length,0);
  const approved=state.vendors.filter(v=>v.approvedAt&&v.created);
  const cycle=approved.length?Math.round(approved.reduce((n,v)=>n+(new Date(v.approvedAt)-new Date(v.created))/86400000,0)/approved.length):0;
  const byMonth={};state.documents.forEach(d=>{if(d.expiry){const m=d.expiry.slice(0,7);byMonth[m]=(byMonth[m]||0)+1;}});
  return {risks,bands,statuses,spend,docStatus,mandatoryTotal,mandatoryVerified,
    complianceRate:mandatoryTotal?Math.round(mandatoryVerified/mandatoryTotal*1000)/10:0,
    overdueTasks:state.tasks.filter(t=>t.status==="Overdue"||(t.status!=="Closed"&&t.due<today)).length,
    openTasks:state.tasks.filter(t=>t.status!=="Closed").length,
    topRisky:[...risks].sort((a,b)=>a.risk.total-b.risk.total).slice(0,5),
    approvalCycleDays:cycle,expiringByMonth:Object.entries(byMonth).sort(),
    counts:{vendors:state.vendors.length,documents:state.documents.length,contracts:state.contracts.length,tasks:state.tasks.length}};
}
export const AGENTS=[
  {name:"Vendor Intake Agent",can:"Extract vendor/document information, identify missing fields, prepare onboarding summaries.",cannot:"Approve vendors or verify documents."},
  {name:"Risk Intelligence Agent",can:"Explain deterministic scores, summarise risk factors, recommend remediation.",cannot:"Change scoring rules or approve/reject vendors."},
  {name:"Contract Intelligence Agent",can:"Extract clauses, dates, terms and source references.",cannot:"Make final legal decisions or sign contracts."},
  {name:"Renewal Monitoring Agent",can:"Identify deadlines and suggest tasks.",cannot:"Contact suppliers or approve renewals without explicit authorization."},
  {name:"Audit and Governance Agent",can:"Detect missing audit records, SoD violations and suspicious patterns.",cannot:"Modify or delete audit history."},
];
