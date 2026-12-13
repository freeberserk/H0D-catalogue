/** Pure helpers; no Foundry access, I/O, network, timers or global state. */
export const LIBRARY_VERSION = '1.0.0-rc.1';
export const CONTRACT_VERSION = '1.0.0'; // specification, not a provider capability
export const STATES = Object.freeze(['initializing','ready','degraded','failed']);
export const RESULTS = Object.freeze(['success','partial','failed','blocked','cancelled']);
export const CODES = Object.freeze(['DEPENDENCY_MISSING','DEPENDENCY_DISABLED','API_INCOMPATIBLE','API_NOT_READY','API_UNAVAILABLE','CAPABILITY_UNIMPLEMENTED','PROFILE_NOT_FOUND','REFERENCE_NOT_FOUND','REFERENCE_AMBIGUOUS','CANONICAL_CONFLICT','TEMPLATE_MISMATCH','REQUIRED_DATA_MISSING','STALE_PLAN','PERMISSION_DENIED','OPERATION_IN_PROGRESS','DUPLICATE_UNIQUE_ACTOR','VERIFICATION_FAILED','ROLLBACK_FAILED','DOCUMENT_IN_USE','INVALID_CONTRACT']);
export const CLASSIFICATIONS = Object.freeze(['canonical','structural','individual','custom','historical','computed','unknown','not-applicable']);
export const PURPOSES = Object.freeze(['consult','prepare','validate','create-independent','reuse-persistent','maintain','replace']);
export const ENTRY_STATES = Object.freeze(['planned','blocked','creating','verifying','verified','failed','quarantined','cancelled']);
export const TRANSACTION_STATES = Object.freeze(['planned','executing','verifying','committed','compensating','compensated','failed','uncertain']);
const own = (o,k) => Object.hasOwn(o ?? {},k);
const obj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const nonempty = x => typeof x === 'string' && x.length > 0 && x.trim() === x;
const strings = x => Array.isArray(x) && x.every(nonempty) && new Set(x).size===x.length;
const exact = (x, allowed) => obj(x) && Object.keys(x).every(k=>allowed.includes(k));
const nullableString = x=>x===null||nonempty(x);
const version = x=>typeof x==='string' && /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(x);
export function compatible(actual, minimum) {
  // Only stable SemVer core accepted; prerelease and malformed versions fail closed.
  if(!version(actual)||!version(minimum)) return false;
  const a=actual.split('.').map(BigInt), b=minimum.split('.').map(BigInt);
  return a[0]===b[0] && (a[1]>b[1] || (a[1]===b[1]&&a[2]>=b[2]));
}
export function issue(code,message,details={}) {
  if(!CODES.includes(code)||!nonempty(message)||!obj(details)) throw new TypeError('Invalid issue');
  return {code,message,details:structuredClone(details)};
}
export function validateIssue(x) {return exact(x,['code','message','details'])&&CODES.includes(x.code)&&nonempty(x.message)&&obj(x.details);}
export function validateStatus(x) {
  return exact(x,['moduleId','state','moduleVersion','contractVersion','capabilities','unavailableCapabilities','errors'])&&nonempty(x.moduleId)&&STATES.includes(x.state)&&nonempty(x.moduleVersion)&&version(x.contractVersion)&&strings(x.capabilities)&&strings(x.unavailableCapabilities)&&!x.capabilities.some(c=>x.unavailableCapabilities.includes(c))&&Array.isArray(x.errors)&&x.errors.every(validateIssue)&&(!['initializing','failed'].includes(x.state)||x.capabilities.length===0);
}
export function result(status,{operationId=null,data=null,warnings=[],errors=[],createdUuids=[],updatedUuids=[]}={}) {
  const r={ok:status==='success',status,operationId,data,warnings,errors,createdUuids,updatedUuids};
  if(!validateResult(r)) throw new TypeError('Invalid operation result');
  return structuredClone(r);
}
export function validateResult(x) {
  return exact(x,['ok','status','operationId','data','warnings','errors','createdUuids','updatedUuids'])&&RESULTS.includes(x.status)&&x.ok===(x.status==='success')&&nullableString(x.operationId)&&own(x,'data')&&Array.isArray(x.warnings)&&x.warnings.every(validateIssue)&&Array.isArray(x.errors)&&x.errors.every(validateIssue)&&strings(x.createdUuids)&&strings(x.updatedUuids)&&(!['failed','blocked','partial'].includes(x.status)||x.errors.length>0)&& (x.status!=='success'||x.errors.length===0);
}
// Do not coerce missing, null, empty, boolean, Infinity or mechanical text such as "1+".
export function numeric(value,{present=true,applicable=true}={}) {
  if(!applicable) return {state:'not-applicable',value:null};
  if(!present||value===undefined) return {state:'absent',value:null};
  if(value===null||typeof value==='string'&&value.trim()==='') return {state:'unknown',value:null};
  if(typeof value==='number'&&Number.isFinite(value)) return {state:'known',value};
  if(typeof value==='string'&&/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value.trim())) {
    const n=Number(value); if(Number.isFinite(n))return {state:'known',value:n};
  }
  return {state:'invalid',value:null};
}
export function profileId(kind,key) {
  if(!['machine','creature','faction'].includes(kind)||!nonempty(key)||/[:\x00-\x1f]/.test(key)) throw new TypeError('Invalid profile key');
  return `${kind}:${key}`;
}
export function parseProfileId(id) {
  if(!nonempty(id))throw new TypeError('Invalid profile ID');
  const i=id.indexOf(':'); const kind=id.slice(0,i),key=id.slice(i+1);
  if(profileId(kind,key)!==id)throw new TypeError('Invalid profile ID');
  return {kind,key};
}
export function resolveKey(key,entries) {
  // Exact canonical keys win; explicit aliases only; no silent normalization.
  if(!nonempty(key)||!Array.isArray(entries))throw new TypeError('Invalid lookup');
  const direct=entries.filter(x=>x.key===key);
  const matches=direct.length?direct:entries.filter(x=>Array.isArray(x.aliases)&&x.aliases.includes(key));
  return {status:matches.length===1?(direct.length?'key':'alias'):matches.length?'ambiguous':'missing',key:matches.length===1?matches[0].key:null,candidates:matches.map(x=>x.key)};
}
export function entryIdentity(encounterId,entryId) {
  if(!nonempty(encounterId)||!nonempty(entryId))throw new TypeError('Missing encounter/entry identity');
  return JSON.stringify([encounterId,entryId]); // collision-free tuple encoding
}
export function indexEntries(entries) {
  const map=new Map();
  for(const entry of entries){const key=entryIdentity(entry.encounterId,entry.entryId);if(map.has(key))throw new Error('DUPLICATE_ENTRY');map.set(key,entry);}
  return map;
}
export function itemIdentity(kind,entryKey,occurrence='1') {
  if(![kind,entryKey,occurrence].every(nonempty))throw new TypeError('Invalid item identity');
  return JSON.stringify([kind,entryKey,occurrence]);
}
export function matchItems(expected,actual) {
  const index=(rows)=>{const m=new Map();for(const r of rows){const key=itemIdentity(r.kind,r.entryKey,r.occurrence??'1');if(m.has(key))throw new Error('DUPLICATE_ITEM_IDENTITY');m.set(key,r);}return m;};
  const e=index(expected),a=index(actual);
  return {matches:[...e].filter(([k])=>a.has(k)).map(([k,v])=>({source:v,actual:a.get(k)})),missing:[...e.keys()].filter(k=>!a.has(k)),unexpected:[...a.keys()].filter(k=>!e.has(k))};
}
export function resumeEntries(entries,existing) {
  const old=indexEntries(existing);indexEntries(entries);
  return entries.map(e=>{const found=old.get(entryIdentity(e.encounterId,e.entryId));
    if(found?.state==='verified'&&nonempty(found.actorUuid))return {entry:e,action:'preserve',actorUuid:found.actorUuid};
    if(found?.actorUuid||(found&&!['planned','blocked','failed','cancelled'].includes(found.state)))return {entry:e,action:'inspect',actorUuid:found?.actorUuid??null};
    return {entry:e,action:e.state==='cancelled'||found?.state==='cancelled'?'skip':'prepare',actorUuid:null};});
}
// Read-only compatibility adapter. Legacy API is deliberately NOT advertised as contract 1.0.0.
export function resolveProvider(modules,{moduleId,legacyApi=null,minimumContract=CONTRACT_VERSION,capability,required=true,legacyMethod=null}={}) {
  const fail=(code,message,extra={})=>({available:false,blocking:required,code,message,api:null,...extra});
  const mod=modules?.get?.(moduleId);
  if(!mod)return fail('DEPENDENCY_MISSING','Module absent');
  if(!mod.active)return fail('DEPENDENCY_DISABLED','Module désactivé');
  const api=mod.api??legacyApi;
  if(!api)return fail('API_UNAVAILABLE','API absente');
  if(typeof api.getStatus==='function'){
    let status;try{status=api.getStatus();}catch{return fail('API_UNAVAILABLE','Diagnostic fournisseur en erreur');}
    if(validateStatus(status)){
      if(status.moduleId!==moduleId||!compatible(status.contractVersion,minimumContract))return fail('API_INCOMPATIBLE','Contrat incompatible');
      if(status.state==='initializing')return fail('API_NOT_READY','Initialisation en cours');
      if(status.state==='failed')return fail('API_UNAVAILABLE','Fournisseur en échec');
      if(capability&&(!status.capabilities.includes(capability)||typeof api[capability]!=='function'))return fail('CAPABILITY_UNIMPLEMENTED','Capacité indisponible');
      return {available:true,blocking:false,code:null,api,legacy:false,status};
    }
    if(status?.contractVersion!==undefined)return fail('INVALID_CONTRACT','Statut contractuel invalide');
  }
  if(api.contractVersion!==undefined)return fail('INVALID_CONTRACT','Statut contractuel absent');
  if(!legacyMethod||typeof api[legacyMethod]!=='function')return fail('CAPABILITY_UNIMPLEMENTED','API historique non adaptée');
  return {available:true,blocking:false,code:null,api,legacy:true,status:null};
}
// Host injects deadline runner; no timer or Foundry global in library.
export async function awaitProvider(modules,options,withDeadline) {
  const first=resolveProvider(modules,options);
  const api=modules?.get?.(options.moduleId)?.api??options.legacyApi;
  if(first.code!=='API_NOT_READY'&&!(first.available&&first.legacy&&typeof api?.whenReady==='function'))return first;
  if(typeof api?.whenReady!=='function'||typeof withDeadline!=='function')return {...first,available:false,blocking:options.required??true,code:'API_NOT_READY',api:null};
  try{await withDeadline(()=>api.whenReady());}catch{return {available:false,blocking:options.required??true,code:'API_NOT_READY',message:'Initialisation échouée ou délai dépassé',api:null};}
  return resolveProvider(modules,options);
}
// Explicit presence envelope preserves absence vs null. Equal only JSON values.
export function snapshotValue(record,key) {
  if(!own(record,key))return {present:false};
  const value=record[key];
  // JSON persistence cannot distinguish a present undefined from a missing key.
  // Refuse rather than silently erase or convert it into null.
  if(!isJsonValue(value))throw new TypeError('Value is not losslessly JSON serializable');
  return {present:true,value:structuredClone(value)};
}
function isJsonValue(value,seen=new Set()){
  if(value===null||typeof value==='string'||typeof value==='boolean'||typeof value==='number'&&Number.isFinite(value))return true;
  if(typeof value!=='object'||seen.has(value))return false;
  const proto=Object.getPrototypeOf(value);if(!Array.isArray(value)&&proto!==Object.prototype&&proto!==null)return false;
  seen.add(value);
  const ok=Array.isArray(value)?Object.keys(value).length===value.length&&Array.from(value).every(v=>isJsonValue(v,seen)):Reflect.ownKeys(value).every(k=>typeof k==='string'&&Object.prototype.propertyIsEnumerable.call(value,k)&&isJsonValue(value[k],seen));
  seen.delete(value);return ok;
}
function jsonEqual(a,b){if(Object.is(a,b))return true;if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>jsonEqual(v,b[i]));if(obj(a)&&obj(b)){const k=Object.keys(a);return k.length===Object.keys(b).length&&k.every(x=>own(b,x)&&jsonEqual(a[x],b[x]));}return false;}
export function compareValues({baseline,current,canonical,classification,baselineKnown=false}) {
  if(!CLASSIFICATIONS.includes(classification))throw new TypeError('Invalid classification');
  if(!['canonical','structural','historical'].includes(classification))return 'protected';
  if(jsonEqual(current,canonical))return 'conform';
  if(!baselineKnown)return 'unknown-origin';
  if(jsonEqual(baseline,current))return 'obsolete-candidate';
  if(jsonEqual(baseline,canonical))return 'custom-candidate';
  return 'conflict';
}
export function cleanupEligibility({role,checks,backupVerified=false,mjEnabled=false}={}) {
  const required=['scene','combat','loot','transaction','unique','merchant','player','otherReference'];
  const blockers=[];
  if(!mjEnabled)blockers.push('disabled');
  if(role!=='individual')blockers.push('protected-role');
  for(const key of required)if(checks?.[key]!==false)blockers.push(key); // unknown blocks
  if(!backupVerified)blockers.push('backup');
  return {eligible:blockers.length===0,blockers}; // no delete capability
}
export function interrupted(transaction) {return ['executing','verifying','compensating','uncertain'].includes(transaction?.state);}
export function sharedFlagPatch(section,value,{bacValidated=false}={}) {
  // No reserved shared scope assumed to work; host must validate in BAC first.
  if(!bacValidated)throw new Error('SHARED_SCOPE_NOT_VALIDATED');
  if(!['identity','provenance','generation'].includes(section)||!obj(value))throw new TypeError('Invalid shared section');
  return {[`flags.h0d.${section}`]:structuredClone(value)};
}

/** Produce truthful status for a future provider without changing its historical API. */
export function describeProvider({moduleId,moduleVersion,state,api,declaredCapabilities,errors=[]}){
  if(!strings(declaredCapabilities)||!STATES.includes(state))throw new TypeError('Invalid capability declaration');
  const capabilities=['ready','degraded'].includes(state)?declaredCapabilities.filter(name=>typeof api?.[name]==='function'):[];
  const unavailableCapabilities=declaredCapabilities.filter(name=>!capabilities.includes(name));
  const status={moduleId,moduleVersion,contractVersion:CONTRACT_VERSION,state:state==='ready'&&unavailableCapabilities.length?'degraded':state,capabilities,unavailableCapabilities,errors};
  if(!validateStatus(status))throw new TypeError('Invalid provider status');
  return structuredClone(status);
}
