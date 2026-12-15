// Custody-side scoring only; not an agent runner. Node 18+.
import { readFileSync } from "node:fs";
function auditManifest(rows) {
  if (!Array.isArray(rows)) throw Error("Manifest must be an array");
  const expected={development:30,validation:20,test:20}, counts={development:0,validation:0,test:0};
  const ids=new Set(),families=new Set(),variants=new Set(),hashes=new Set(),near=new Set();
  for (const row of rows) {
    if (!row || !Object.hasOwn(expected,row.split)) throw Error("Invalid split");
    for (const key of ["id","family_key","variant_key","sha256","near_duplicate_group"]) {
      if (typeof row[key]!=="string"||!row[key].trim()) throw Error("Missing "+key);
    }
    if (!/^[a-f0-9]{64}$/i.test(row.sha256)) throw Error("Invalid SHA-256");
    for (const [set,value,label] of [[ids,row.id,"case"],[families,row.family_key,"family"],[variants,row.variant_key,"variant"],[hashes,row.sha256,"photo hash"],[near,row.near_duplicate_group,"near duplicate group"]]) {
      const normalized=value.trim().toLowerCase();
      if (set.has(normalized)) throw Error("Duplicate "+label+": "+value);
      set.add(normalized);
    }
    counts[row.split]++;
  }
  for(const s of Object.keys(expected)) if(counts[s]!==expected[s]) throw Error("Wrong count for "+s);
  return counts;
}
function scoreHoldout(rows,judgments) {
  auditManifest(rows);
  if (!Array.isArray(judgments)) throw Error("Judgments must be an array");
  const ids=new Set(rows.filter(r=>r.split==="test").map(r=>r.id)), byId=new Map();
  const keys=["identity_correct","photo_correct","direct_asset_verified","provenance_verified","hard_preference_met"];
  for (const j of judgments) {
    if (!j || !ids.has(j.id)||byId.has(j.id)) throw Error("Unknown or duplicate test judgment");
    for(const k of keys) if(typeof j[k]!=="boolean") throw Error("Missing strict boolean: "+k);
    byId.set(j.id,j);
  }
  const n=ids.size, records=[...ids].map(id=>({id,judged:byId.has(id),identity:byId.get(id)?.identity_correct===true,success:keys.every(k=>byId.get(id)?.[k]===true)}));
  const successes=records.filter(r=>r.success).length, identityCorrect=records.filter(r=>r.identity).length, p=successes/n, z=1.959963984540054;
  const center=(p+z*z/(2*n))/(1+z*z/n), half=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/(1+z*z/n);
  return {successes,total:n,judged:byId.size,identityCorrect,accuracy:p,wilson95:[Math.max(0,center-half),Math.min(1,center+half)],meetsNumericThreshold:successes>=18,records};
}
const [manifestPath,judgmentsPath]=process.argv.slice(2);
if(!manifestPath||!judgmentsPath) throw Error("Usage: node evaluate.mjs manifest.json judgments.json");
console.log(JSON.stringify(scoreHoldout(JSON.parse(readFileSync(manifestPath,"utf8")),JSON.parse(readFileSync(judgmentsPath,"utf8"))),null,2));
