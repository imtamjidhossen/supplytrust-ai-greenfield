// @ts-ignore - shared pure domain module
import * as D from "../../../lib/domain.mjs";
export function GET(){
  const s=D.seedState();const a=D.analytics(s);
  return Response.json({demo:true,note:"Synthetic demo data. Server-side summary computed from the seed with the same deterministic domain module as the UI and tests.",demoDate:D.DEMO_TODAY,counts:a.counts,bands:a.bands,complianceRate:a.complianceRate,overdueTasks:a.overdueTasks,modelVersion:D.MODEL_VERSION});
}
