#!/usr/bin/env node
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const read=path=>JSON.parse(readFileSync(new URL("../"+path,import.meta.url),"utf8"));
const index=read("data/index.json");
const audit=read("data/audits/rapprochement-builders-2026-11-08.json");
const allDefinitions=index.catalogues.flatMap(path=>read(path).definitions);
const newLootResources=allDefinitions.filter(x=>x.catalogue?.statut==="integre-h0d-loot-2026-11-12");
assert.equal(newLootResources.length,31);
const councilHammer=allDefinitions.find(x=>x.key==="marteau-de-brok");
assert.ok(councilHammer && councilHammer.catalogue.statut==="validee_mj");
assert.equal(councilHammer.catalogue.prix_ressources,null);
const councilAxe=allDefinitions.find(x=>x.key==="hache-de-recuperation-brok");
assert.ok(councilAxe&&councilAxe.catalogue.statut==="validee_mj");
assert.equal(councilAxe.catalogue.prix_ressources,null);
const councilApron=allDefinitions.find(x=>x.key==="tablier-plaques-forgeron-brok");
assert.ok(councilApron&&councilApron.catalogue.statut==="validee_mj");
assert.equal(councilApron.catalogue.prix_ressources,null);
const eronStaff=allDefinitions.find(x=>x.key==="baton-de-marche-eron");
assert.ok(eronStaff&&eronStaff.catalogue.statut==="validee_mj");
assert.equal(eronStaff.catalogue.prix_ressources,null);
const eronSpear=allDefinitions.find(x=>x.key==="lance-courte-secours-eron");
assert.ok(eronSpear&&eronSpear.catalogue.statut==="validee_mj");
assert.equal(eronSpear.catalogue.prix_ressources,null);
const nouvellesReferences=new Set([...read("data/catalogue-equipements-conseil.json").definitions.map(x=>x.key),"lance-de-chasse-longue"]);
const definitions=allDefinitions.filter(x=>x.catalogue?.statut!=="integre-h0d-loot-2026-11-12"&&!nouvellesReferences.has(x.key)&&!x.catalogue?.etiquettes?.includes("objets_2026_11_17")&&x.key!=="javelot-de-rechange"&&!x.catalogue?.etiquettes?.includes("arme_faction_consolidee_2026_11_22")&&!x.catalogue?.etiquettes?.includes("arme_historique_2026_12_07")&&!x.catalogue?.etiquettes?.includes("arme_historique_2026_12_09")&&!x.catalogue?.etiquettes?.includes("objets_joueurs_2026_12_18")&&!x.catalogue?.etiquettes?.includes("materiaux_speciaux_2026_12_18"));
// Le rapport figé du 8 novembre porte sur les 199 équipements d\'origine : exclure aussi le nouveau javelot et les jetons.
const equipmentDefinitions=definitions.filter(x=>x.key!=="jeton-reconnaissance");
assert.equal(definitions.length,200);
assert.equal(allDefinitions.length,298);

assert.ok(!index.catalogues.some(path=>path.startsWith("data/audits/")),
 "Le rapport d'audit ne doit jamais devenir une table de génération.");
assert.equal(audit.importPolicy,"NO_IMPORT_UNTIL_VALIDATED");
assert.equal(audit.importedCount,0);
assert.equal(equipmentDefinitions.length,audit.catalogue.definitions);
assert.equal(equipmentDefinitions.length,199,"Aucun import effectué avant l'arbitrage.");
assert.equal(equipmentDefinitions.filter(x=>x.catalogue?.pret_pour_builder===false).length,audit.catalogue.unfinished);
assert.equal(equipmentDefinitions.filter(x=>x.catalogue?.visible_au_stock_standard===false).length,audit.catalogue.protectedFromStandardStock);
// Audit v0.1.8 conservé comme état historique ; 18 prix ajoutés en v0.1.9.
assert.equal(equipmentDefinitions.filter(x=>["dent-ambre","caravanes-libres","pillards-rouges","heritiers-soleil"].includes(x.originKey)&&x.kind==="armor"&&x.catalogue?.prix_ressources?.base!=null).length,18);
assert.equal(equipmentDefinitions.filter(x=>x.catalogue?.prix_ressources?.base==null).length,audit.catalogue.missingResourcePrice-18-15);
assert.equal(equipmentDefinitions.filter(x=>x.catalogue?.rarete==null||x.catalogue?.rarete==="").length,audit.catalogue.missingRarity-1); // Œil optique intact fixé Rare en v0.1.16.
assert.equal(equipmentDefinitions.filter(x=>x.catalogue?.visible_au_stock_standard===true&&x.catalogue?.prix_ressources?.base==null).length,audit.catalogue.standardStockUnknownPrice.length-18-15);
// L'audit du 8 novembre demeure immuable : deux protections de la séance P-03
// ont été reclassées d'Objet vers Armure, sans créer/supprimer de référence ni de prix.
const protectionReclassification={armor:2,object:-2};
for(const kind of ["weapon","armor","object","resource"]){
 const shifted=protectionReclassification[kind]||0;
 assert.equal(equipmentDefinitions.filter(x=>x.kind===kind).length,audit.catalogue.byKind[kind]+shifted);
 assert.equal(equipmentDefinitions.filter(x=>x.kind===kind&&x.catalogue?.prix_ressources?.base==null).length,
   audit.catalogue.unknownPriceByKind[kind]-(kind==="armor"?18:0)-(kind==="resource"?15:0)+shifted);
}
assert.equal(audit.equipmentBuilder.total,33);
assert.equal(audit.equipmentBuilder.records.length,33);
assert.equal(audit.equipmentBuilder.ready,0);
const legacy=new Set();
for(const r of audit.equipmentBuilder.records){
 assert.ok(r.id&&r.name&&r.kind&&r.templateKey&&r.source);
 assert.ok(!legacy.has(r.id),"Doublon dans l'audit : "+r.id);legacy.add(r.id);
 assert.equal(r.importReady,false,"Import non validé : "+r.id);
 assert.equal(r.decision,"audit_en_attente");
 assert.ok(r.fieldReview.includes("catalogue-metadata-missing"));
 const promuesDecembre=new Set(["lance-courte","hache-ferraille","dague-rituelle","arbalete-legere","arc-tribal","fronde","arc-court"]);
 if(promuesDecembre.has(r.id)){
   const item=allDefinitions.find(d=>d.key===r.id);
   assert.ok(item?.catalogue?.etiquettes?.includes(["arbalete-legere","arc-tribal","fronde","arc-court"].includes(r.id)?"arme_historique_2026_12_09":"arme_historique_2026_12_07"),"Promotion avec source manquante : "+r.id);
   assert.ok(item?.catalogue?.references_source?.some(v=>v.includes(r.id)),"Provenance historique absente : "+r.id);
 }else assert.ok(!allDefinitions.some(d=>d.key===r.id),"Référence historique promue sans audit : "+r.id);
}
assert.equal(audit.equipmentBuilder.records.filter(x=>x.kind==="weapon").length,13);
assert.equal(audit.equipmentBuilder.records.filter(x=>x.kind==="object").length,13);
assert.equal(audit.equipmentBuilder.records.filter(x=>x.kind==="armor").length,7);
assert.equal(audit.equipmentBuilder.records.filter(x=>x.fieldReview.includes("distance-range-zero-unverified")).length,5);
assert.equal(audit.equipmentBuilder.records.filter(x=>x.fieldReview.includes("zero-defense-needs-interpretation")).length,7);
assert.equal(audit.factions.length,6);
assert.equal(audit.factions.reduce((n,f)=>n+f.profiles,0),69);
assert.equal(audit.factions.reduce((n,f)=>n+f.mentions,0),392);
assert.equal(audit.factions.reduce((n,f)=>n+f.exactNameMatches,0),9);
assert.ok(audit.provenance.every(s=>/^[a-f0-9]{40}$/.test(s.sourceCommit)),"Sources liées à des commits immuables.");
console.log("OK — Audit historique 199/33/392 conservé ; 15 tarifs de ressources Brok ajoutés dans le présent, six lames, sept armes historiques et trois objets joueurs et dix matériaux spéciaux intégrés en supplément.");
