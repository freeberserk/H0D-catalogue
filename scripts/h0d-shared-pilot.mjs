// H0D-01B: read-only pilot, not a certified provider contract. No Foundry Document writes.
import { LIBRARY_VERSION, CONTRACT_VERSION, describeProvider, issue } from '../vendor/h0d-shared/src/index.mjs';
const MODULE_ID='h0d-catalogue';
// Only these existing, read-only catalogue methods are tested by this pilot.
const CAPABILITIES=Object.freeze(['getDefinition','resolveDefinition','getDefinitions']);
export function inspectCatalogueShared(module){
  const report={libraryVersion:LIBRARY_VERSION,specificationVersion:CONTRACT_VERSION,contractCertified:false,candidateStatus:null};
  if(typeof module?.version!=='string'||!module.version.trim())return {...report,diagnostic:'Module version unavailable'};
  const api=module.api;
  let state='initializing',errors=[];
  if(module.active===false){state='failed';errors=[issue('DEPENDENCY_DISABLED','Catalogue module disabled')];}
  else if(api){
    try{
      if(typeof api.getStatus!=='function')throw new Error('Legacy getStatus unavailable');
      const legacy=api.getStatus();
      if(legacy?.error){state='failed';errors=[issue('API_UNAVAILABLE','Catalogue initialization failed',{reason:String(legacy.error)})];}
      else if(legacy?.ready===true)state='ready';
      else if(legacy?.ready!==false)throw new Error('Invalid legacy readiness');
    }catch(error){state='failed';errors=[issue('API_UNAVAILABLE','Legacy catalogue status unavailable',{reason:String(error?.message??error)})];}
  }
  return {...report,candidateStatus:describeProvider({moduleId:MODULE_ID,moduleVersion:module.version,state,api,declaredCapabilities:CAPABILITIES,errors})};
}
// Do not mutate the frozen historical API, overwrite game.h0dCatalogue, or advertise
// api.contractVersion. Read the API lazily to tolerate either ready-hook order.
if(globalThis.Hooks?.once)Hooks.once('ready',()=>{
  const module=globalThis.game?.modules?.get(MODULE_ID);
  if(!module)return;
  // Use the established game.h0d... extension convention for this diagnostic.
  // Do not rely on arbitrary properties on Foundry's Module document.
  if(Object.hasOwn(game,'h0dCatalogueSharedPilot')){console.warn('H0D Shared pilot: existing diagnostic preserved');return;}
  game.h0dCatalogueSharedPilot=Object.freeze({getStatus:()=>inspectCatalogueShared(module)});
});
