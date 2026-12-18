#!/usr/bin/env node
// Test d'API avec faux environnement Foundry (sans lancement de Foundry lui-même).
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const callbacks = {};
const accepted = new Map();
const builder = {
  getDefinition:key=>accepted.get(key),
  registerDefinition:def=>{accepted.set(def.key,structuredClone(def));return def;}
};
// 33 références existantes, dont une clé conflictuelle hypothétique : ne pas l'écraser.
accepted.set("billes-de-fuite",{key:"billes-de-fuite",name:"DÉFINITION EXISTANTE À PRÉSERVER"});
const manifest=JSON.parse(readFileSync(path.join(root,"module.json"),"utf8"));
const mod={version:manifest.version};
const context={
  console:{log(){},info(){},warn(){},error:console.error},
  Hooks:{once:(event,fn)=>{callbacks[event]=fn;},callAll:()=>{}},
  // Pendant le chargement du script, la collection game.modules n'est pas encore garantie.
  // Cette simulation reproduit la panne de v0.1.14 (API jamais publiée).
  game:{h0dEquipmentBuilder:builder},
  fetch:async url=>{
    const rel=url.replace(/^modules\/h0d-catalogue\//,"").split("?")[0];
    return {ok:true,json:async()=>JSON.parse(readFileSync(path.join(root,rel),"utf8"))};
  },
  foundry:{utils:{deepClone:structuredClone,escapeHTML:(s)=>s}},
  structuredClone
};
context.globalThis=context;
vm.createContext(context);
vm.runInContext(readFileSync(path.join(root,"scripts/h0d-catalogue.js"),"utf8"),context);
assert.ok(callbacks.ready,"Le chargement précoce doit enregistrer le hook ready même sans game.modules.");
assert.equal(context.game.h0dCatalogue,undefined,"API publiée seulement lors du ready.");
context.game.modules=new Map([["h0d-catalogue",mod]]);
callbacks.ready();
assert.equal(mod.api,context.game.h0dCatalogue,"Les deux points d'accès doivent référencer la même API.");
const api=context.game.h0dCatalogue;
await api.whenReady();
const s=api.getStatus();
assert.equal(s.version,manifest.version);
assert.equal(api.version,manifest.version);
assert.equal(s.references,298);
// Les 15 tarifs de Brok sont dans les définitions chargées, sans modifier la taille du Catalogue.
assert.equal(api.getDefinition("batterie-vide").catalogue.prix_ressources.base,1);
assert.equal(api.getDefinition("canon-de-ravager-intact").catalogue.prix_ressources.base,20);
assert.equal(api.getDefinition("noyau-moyen").catalogue.prix_ressources.base,10);
assert.equal(api.getDefinition("il-de-watcher-intact").catalogue.prix_ressources.base,5);
assert.equal(api.getDefinition("il-de-watcher-intact").catalogue.valeur_troc.base,5);
assert.equal(api.resolveDefinition({key:"couteau-de-depecage",kind:"weapon"}).status,"key");
assert.equal(api.resolveDefinition({name:"Couteau de dépeçage",kind:"weapon"}).key,"couteau-de-depecage");
assert.equal(api.resolveDefinition({name:"COUTEAU DE DEPECAGE",kind:"weapon"}).status,"name");
assert.equal(api.resolveDefinition({name:"Couteau de contrat dissimulé",kind:"weapon"}).key,"lame-masquee");
assert.equal(api.getDefinition("lame-courte-de-fosse").catalogue.pret_pour_builder,true);
assert.equal(api.getDefinition("lame-courte").props.H0D_Arme_Carac_Attaque,"aucune");
assert.equal(api.getDefinition("lame-solaire").props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Perso,"Énergétique");
assert.equal(api.getDefinition("lame-inquisition").props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(api.getDefinition("lame-solaire").props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(api.getDefinition("lame-solaire-lourde").props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(api.getDefinition("lame-inquisition").catalogue.pret_pour_builder,true);
for(const [key,mains,enc] of [["lame-courte","1","1"],["lame-courte-de-fosse","1","1"],["lame-silencieuse","1","1"],["lame-inquisition","2","2"],["lame-solaire","1","1"],["lame-solaire-lourde","2","2"]]){
  const a=api.getDefinition(key);
  assert.equal(a.props.H0D_Arme_Mains,mains);
  assert.equal(a.props.H0D_Arme_Encombrement,enc);
  assert.equal(a.props.H0D_Arme_Critique_Seuil,"20");
  assert.equal(a.props.H0D_Arme_Critique_Multiplicateur,"2");
  assert.equal(a.catalogue.pret_pour_builder,true);
}

assert.equal(api.getDefinition("lame-solaire-lourde").props.H0D_Arme_Traits_Table["1"].H0D_Arme_Trait_Perso,"Énergétique");
assert.ok(!api.getStockEligibleDefinitions().some(d=>d.key==="lame-courte-de-fosse"));
assert.equal(api.resolveDefinition({key:"couteau-de-depecage",kind:"armor"}).status,"kind-mismatch");
assert.equal(api.resolveDefinition({name:"Inconnu sans correspondance",kind:"weapon"}).status,"missing");
assert.ok(api.getStockEligibleDefinitions().every(x=>x.catalogue.visible_au_stock_standard===true));
assert.ok(api.getStockEligibleDefinitions().every(x=>x.catalogue.generable_stock_aleatoire!==false));
assert.ok(!api.getStockEligibleDefinitions().some(x=>x.catalogue.pret_pour_builder===false));

assert.equal(s.stocks,1);
assert.equal(s.protected,163);
assert.equal(s.bridge.added,134); // 16 nouvelles ressources standard.
assert.equal(s.bridge.skipped,1);
assert.equal(s.bridge.protected,163);
assert.equal(builder.getDefinition("billes-de-fuite").name,"DÉFINITION EXISTANTE À PRÉSERVER");
assert.equal(api.getStockResolved("longue-corde-senn-p03").offres.length,21);
assert.equal(api.getRecipes().length,80);
// Objets des Caravanes, validés, présents dans le pont conservateur.
const caravanes=api.getDefinitions({tag:"objet_caravane_valide"});
assert.equal(caravanes.length,7);
assert.equal(api.getRecipes().filter(x=>caravanes.some(c=>c.key===x.key)).length,7);
for(const d of caravanes){
 assert.equal(d.originKey,"caravanes-libres");
 assert.equal(d.props.H0D_Stockage,"PJ");
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.ok(builder.getDefinition(d.key),`Objet non synchronisé : ${d.key}`);
}
assert.equal(builder.getDefinition("crochet-de-sauvetage-caravanier").props.H0D_Objet_Charge_Unitaire,"1");

assert.equal(api.getRecipes({includeRestricted:true}).length,80);
assert.equal(api.getRecipes({includeRestricted:false}).length,37);
assert.equal(api.getDefinitions({kind:"weapon",includeRestricted:false}).length,13);
assert.equal(api.getDefinitions({kind:"weapon",includeRestricted:true}).length,57);
assert.equal(api.getDefinition("marteau-de-brok").props.H0D_Arme_Degats,"1d8");
assert.equal(api.getDefinition("marteau-de-brok").props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"outil");
assert.ok(!api.getStockEligibleDefinitions().some(d=>d.key==="marteau-de-brok"));
assert.equal(api.getDefinition("hache-de-recuperation-brok").props.H0D_Arme_Degats,"1d8");
assert.equal(api.getDefinition("hache-de-recuperation-brok").props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(api.getDefinition("hache-de-recuperation-brok").props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"outil");
assert.ok(!api.getStockEligibleDefinitions().some(d=>d.key==="hache-de-recuperation-brok"));
const eron=api.getDefinition("baton-de-marche-eron");
assert.equal(eron.props.H0D_Arme_Degats,"1d6");
assert.equal(eron.props.H0D_Arme_Bonus_Degats,"1");
assert.equal(eron.props.H0D_Arme_Mains,"2");
assert.deepEqual(Object.keys(eron.props.H0D_Arme_Traits_Table),[]);
assert.ok(!api.getStockEligibleDefinitions().some(d=>d.key==="baton-de-marche-eron"));
const spear=api.getDefinition("lance-courte-secours-eron");
assert.equal(spear.props.H0D_Arme_Degats,"1d8");
assert.equal(spear.props.H0D_Arme_Bonus_Degats,"1");
assert.equal(spear.props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"polyvalent");
assert.equal(spear.props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Parametre,"Tranchant");
assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key==="lance-courte-secours-eron"));
assert.equal(api.getDefinition("lance-de-chasse-courte").props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Parametre,"Tranchant");
assert.equal(api.getDefinition("arbalete-de-poignet").props.H0D_Arme_Degats,"1d4");
assert.equal(api.getDefinition("fouet-electrique-pillards").props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Valeur,3);
assert.equal(api.getStockResolved("longue-corde-senn-p03").offres.length,21);
assert.ok(!builder.getDefinition("fouet-electrique-pillards"));
assert.ok(!builder.getDefinition("arc-a-bobine"));
for(const w of api.getDefinitions({kind:"weapon",includeRestricted:false})) assert.ok(builder.getDefinition(w.key));
const targetedWeapon=api.syncSelectedToEquipmentBuilder(["fouet-electrique-pillards"]);
assert.equal(targetedWeapon.added,1);
assert.ok(builder.getDefinition("fouet-electrique-pillards"));

const allAmmo=api.getDefinitions({tag:"munition_v016",includeRestricted:true});
assert.equal(allAmmo.length,41);
assert.equal(api.getDefinitions({tag:"munition_elementaire",includeRestricted:true}).length,36);
assert.equal(api.getDefinitions({tag:"munition_elementaire",includeRestricted:false}).length,12);
assert.equal(api.getDefinition("fleches-renforcees").props.H0D_Objet_Munition_Bonus_Attaque,"1");
assert.equal(api.getDefinition("billes-renforcees-anti-blindage").props.H0D_Objet_Munition_Anti_Blindage,"2");
assert.equal(api.getDefinition("billes-renforcees-anti-blindage").catalogue.munitions.bonus_detachement_piece,1);
assert.equal(api.getDefinition("fleches-elementaires-feu-palier-2").catalogue.elementaire.dd_etat,15);
assert.equal(api.getDefinition("carreaux-elementaires-gel-palier-3").catalogue.elementaire.duree_rounds,3);
assert.ok(!builder.getDefinition("fleches-elementaires-feu-palier-2"));
assert.ok(builder.getDefinition("fleches-elementaires-feu-palier-1"));
assert.ok(builder.getDefinition("billes-de-fronde"));
assert.equal(api.getStockResolved("longue-corde-senn-p03").offres.find(x=>x.reference==="fleches-renforcees").quantite_par_achat,5);
// Armures validées et résistances spécialisées.
const armors=api.getDefinitions({kind:"armor"});
assert.equal(armors.length,54);
const tablier=api.getDefinition("tablier-plaques-forgeron-brok");
assert.ok(tablier && tablier.kind==="armor");
assert.equal(tablier.props.H0D_Armure_Bonus_Defense,3);
assert.equal(tablier.props.H0D_Armure_Encombrement,2);
assert.equal(tablier.props.H0D_Armure_Malus,"-1,5 m déplacement (réf. Template Manager)");
assert.equal(tablier.catalogue.prerequis_port.force_minimale,14);
assert.equal(tablier.catalogue.emplacements_amelioration_max,3);
assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key==="tablier-plaques-forgeron-brok"));
assert.equal(armors.filter(a=>["dent-ambre","caravanes-libres","pillards-rouges","heritiers-soleil"].includes(a.originKey)&&a.catalogue.prix_ressources?.base!=null).length,18);
assert.equal(api.getDefinition("armure-gardien-dent").catalogue.prix_ressources.base,18);
assert.equal(api.getDefinition("tenue-technicien-solaire").catalogue.prix_ressources.base,22);
assert.equal(api.getDefinition("echo-armure-traqueur-plus-1").catalogue.prix_ressources,null);
const tech=api.getDefinition("tenue-technicien-solaire");
assert.equal(tech.props.H0D_Armure_Bonus_Defense,1);
assert.equal(tech.props.H0D_Armure_Encombrement,1);
assert.deepEqual(Object.values(tech.props.H0D_Armure_Traits_Table).map(x=>[x.H0D_Armure_Trait_Type,x.H0D_Armure_Trait_Valeur]),[["ignifuge",3],["anti_choc",3]]);
const recup=api.getDefinition("armure-recuperateur-dent");
assert.equal(recup.props.H0D_Armure_Bonus_Defense,2);
assert.equal(recup.props.H0D_Armure_Encombrement,1);
assert.equal(api.getDefinition("harnais-dompteur-rouge").catalogue.resistances_validees.choc,0);

// Armures du Culte v0.1.2 : pas de profil d'Élu ni de cumul de DEF.
const cult=api.getDefinitions({kind:"armor",originKey:"culte-renouveau"});
assert.equal(cult.length,7);
assert.ok(cult.every(x=>builder.getDefinition(x.key)));
const greffeL=api.getDefinition("blindage-greffe-leger-renouveau");
const greffeH=api.getDefinition("blindage-greffe-lourd-renouveau");
assert.equal(greffeL.props.H0D_Armure_Encombrement,2);
assert.equal(greffeH.props.H0D_Armure_Encombrement,2);
assert.equal(greffeL.catalogue.malus_vitesse_metres,-1.5);
assert.equal(greffeH.catalogue.malus_vitesse_metres,-3);
assert.equal(greffeH.catalogue.utilisable_comme_item_pj,false);
const exo=api.getDefinition("exo-armure-transfiguration-renouveau");
assert.equal(exo.props.H0D_Armure_Bonus_Defense,3);
assert.equal(exo.props.H0D_Armure_Encombrement,0);
assert.equal(exo.props.H0D_Armure_Malus,"0");
assert.equal(exo.catalogue.malus_vitesse_metres,0);
assert.equal(api.getDefinition("robe-armure-initie-renouveau").props.H0D_Armure_Bonus_Defense,1);
assert.ok(!cult.some(x=>/elu-zalem/i.test(x.key)));
assert.equal(api.getRecipes().length,80);

// v0.1.34 : import manuel ciblé autorisé pour les six lames, sans entrée dans les stocks.
const lamesManuelles=["lame-courte","lame-courte-de-fosse","lame-silencieuse","lame-inquisition","lame-solaire","lame-solaire-lourde"];
for(const key of lamesManuelles){
 const ref=api.getDefinition(key);
 assert.equal(ref.catalogue.pret_pour_builder,true);
 assert.equal(ref.catalogue.visible_au_stock_standard,false);
 assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key===key));
 assert.ok(!builder.getDefinition(key));
}
const importLames=api.syncSelectedToEquipmentBuilder(lamesManuelles);
assert.equal(importLames.added,6);
assert.equal(importLames.protected,0);
assert.equal(importLames.errors.length,0);
for(const key of lamesManuelles){
 assert.equal(builder.getDefinition(key).key,key);
 assert.equal(builder.getDefinition(key).props.H0D_Arme_Cout,"");
}

// v0.1.35 — Les nouvelles armes sont générables manuellement, sans éligibilité au stock.
const nouvellesMeleeKeys=["lance-courte","hache-ferraille","dague-rituelle"];
for(const key of nouvellesMeleeKeys){
 const d=api.getDefinition(key);
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key===key));
 assert.ok(!builder.getDefinition(key));
}
const importNouvelles=api.syncSelectedToEquipmentBuilder(nouvellesMeleeKeys);
assert.equal(importNouvelles.added,3);
assert.equal(importNouvelles.errors.length,0);
for(const key of nouvellesMeleeKeys){
 assert.equal(builder.getDefinition(key).key,key);
 assert.equal(builder.getDefinition(key).props.H0D_Arme_Cout,"");
}

// v0.1.37 — Nouveau lot à distance : import MJ seul, limites de munitions et critiques.
const distanceKeys=["arbalete-legere","arc-tribal","fronde","arc-court"];
const critAttendus={"arbalete-legere":["19","3"],"arc-tribal":["19","3"],"fronde":["20","2"],"arc-court":["19","3"]};
for(const key of distanceKeys){
 const d=api.getDefinition(key);
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key===key));
 assert.deepEqual([d.props.H0D_Arme_Critique_Seuil,d.props.H0D_Arme_Critique_Multiplicateur],critAttendus[key]);
 assert.ok(!builder.getDefinition(key));
}
const importDistance=api.syncSelectedToEquipmentBuilder(distanceKeys);
assert.equal(importDistance.added,4);
assert.equal(importDistance.errors.length,0);
for(const key of distanceKeys)assert.equal(builder.getDefinition(key).key,key);
assert.equal(api.getDefinition("arbalete-de-poignet").props.H0D_Arme_Critique_Seuil,"19");
assert.equal(api.getDefinition("arbalete-de-poignet").props.H0D_Arme_Critique_Multiplicateur,"2");
assert.equal(api.getDefinition("arc-de-chasse-renforce").props.H0D_Arme_Critique_Seuil,"20");

// // v0.1.38 — Trois objets joueurs créés en import MJ ciblé ; jamais en stock général.
const objetsPersoKeys=["ceinture-de-soin-helix","pendentif-femme-en-blanc","bonbonne-combustible-torche"];
for(const key of objetsPersoKeys){
 const d=api.getDefinition(key);
 assert.equal(d.kind,"object");
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key===key));
 assert.ok(!builder.getDefinition(key));
}
const importObjetsJoueurs=api.syncSelectedToEquipmentBuilder(objetsPersoKeys);
assert.equal(importObjetsJoueurs.added,3);
assert.equal(importObjetsJoueurs.errors.length,0);
for(const key of objetsPersoKeys)assert.equal(builder.getDefinition(key).key,key);
assert.equal(builder.getDefinition("ceinture-de-soin-helix").props.H0D_Objet_Utilisations,"3");
assert.equal(builder.getDefinition("bonbonne-combustible-torche").props.H0D_Objet_Utilisations_Max,"3");
assert.equal(builder.getDefinition("pendentif-femme-en-blanc").props.H0D_Objet_Utilisations_Max,"0");

// v0.1.39 — Matériaux spéciaux : chargement local, aucun stock ni import automatique.
const materialKeys=["bois-de-nanomachines","fibres-contractiles","roche-filtrante","gel-hydroretenteur","ceramique-thermoregulatrice","alliage-a-memoire-de-forme","resine-cicatrisante","verre-photosensible","fibres-amortissantes","plastracier-blanc"];
for(const key of materialKeys){
 const d=api.getDefinition(key);
 assert.equal(d.kind,"resource");
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.props.H0D_Ressource_Trait_Actif,false);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.equal(d.catalogue.generable_stock_aleatoire,false);
 assert.ok(!api.getStockEligibleDefinitions().some(x=>x.key===key));
 assert.ok(!api.getDefinitions({includeRestricted:false}).some(x=>x.key===key));
 assert.ok(!builder.getDefinition(key));
}
const importMaterials=api.syncSelectedToEquipmentBuilder(materialKeys);
assert.equal(importMaterials.added,10);
assert.equal(importMaterials.errors.length,0);
for(const key of materialKeys)assert.equal(builder.getDefinition(key).key,key);
assert.equal(builder.getDefinition("plastracier-blanc").props.H0D_Ressource_Trait_Actif,false);
assert.equal(api.getDefinition("composant-blanc-elysium").name,"Composant blanc ELYSIUM");
assert.equal(api.syncSelectedToEquipmentBuilder(materialKeys).skipped,10);

// // Plans ECHO : consultables mais interdits au Builder, y compris en mode includeRestricted.
const plans=api.getDefinitions({originKey:"forge-echo"});
assert.equal(plans.length,19);
assert.equal(plans.filter(x=>x.kind==="armor").length,15);
assert.equal(plans.filter(x=>x.kind==="object").length,4);
assert.ok(!builder.getDefinition("echo-armure-traqueur-plus-1"));
assert.ok(!builder.getDefinition("echo-module-bouclier"));
const includeReserved=api.syncToEquipmentBuilder({includeRestricted:true});
assert.equal(includeReserved.protected,19);
assert.ok(!builder.getDefinition("echo-armure-traqueur-plus-1"));
assert.ok(!builder.getDefinition("echo-module-bouclier"));
// Le MJ peut cibler uniquement l'armure blanche de fin de campagne.
const select=api.syncSelectedToEquipmentBuilder(["armure-blanche-heliosium"]);
assert.equal(select.added,0); // Déjà ajoutée par includeRestricted dans ce test.
assert.equal(select.skipped,1);
const denied=api.syncSelectedToEquipmentBuilder(["echo-armure-traqueur-plus-1"]);
assert.equal(denied.protected,1);
assert.equal(denied.added,0);
assert.ok(denied.errors.length);
// Restaurer le cas d'usage du bridge pour ses compteurs post-synchronisation.
const noOp=api.syncToEquipmentBuilder();
assert.equal(noOp.added,0);
assert.equal(noOp.skipped,135);
assert.equal(noOp.protected,163);

// Robustesse: modifications client n'affectent pas l'état du catalogue.
const original=api.getDefinition("rations-2-jours");
original.name="MUTÉ";
assert.notEqual(api.getDefinition("rations-2-jours").name,"MUTÉ");
// Synchronisation idempotente.
const after=api.syncToEquipmentBuilder();
assert.equal(after.added,0);
assert.equal(after.skipped,135);
assert.equal(after.protected,163);
console.log("OK — API Foundry simulée, 298 références, 57 armes, 3 objets joueurs manuels et 10 matériaux spéciaux, 41 munitions concernées, 21 offres, 80 fabrications (37 standards), import non destructif, aucun doublon.");
