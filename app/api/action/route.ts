// @ts-ignore - shared pure domain module
import * as D from "../../../lib/domain.mjs";
// Server-side enforcement of the same rules the UI applies. The demo has no
// production authentication or hosted database; this endpoint validates
// decisions against the seeded records and returns the exact rule.
export async function POST(req:Request){
  const body=await req.json().catch(()=>({}));
  const s=D.seedState();
  const actor=D.PERSONAS.find((p:any)=>p.id===body.actorId);
  if(body.action==="approve"){
    const v=s.vendors.find((x:any)=>x.id===body.vendorId);
    if(!v)return Response.json({ok:false,rule:"Vendor not found."},{status:404});
    const r=D.computeRisk(v,s.documents,s.bankChanges);
    const check=D.approvalCheck(v,r,actor,body.reason||"");
    return Response.json({ok:check.ok,conditional:!!check.conditional,rule:check.rule,risk:{total:r.total,band:r.band,components:r.components}});
  }
  if(body.action==="bank-verify"){
    const bc=s.bankChanges.find((x:any)=>x.id===body.changeId);
    if(!bc)return Response.json({ok:false,rule:"Bank change not found."},{status:404});
    const check=D.bankVerifyCheck(bc,actor);
    return Response.json({ok:check.ok,rule:check.rule});
  }
  if(body.action==="close-task"){
    const t=s.tasks.find((x:any)=>x.id===body.taskId);
    if(!t)return Response.json({ok:false,rule:"Task not found."},{status:404});
    const check=D.closeTaskCheck(t,body.evidence||"");
    return Response.json({ok:check.ok,rule:check.rule});
  }
  return Response.json({ok:false,rule:"Unknown action. Use approve, bank-verify or close-task."},{status:400});
}
