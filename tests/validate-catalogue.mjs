#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const load = rel => JSON.parse(readFileSync(path.join(root, rel), "utf8"));
const index = load("data/index.json");
const manifest = load("module.json");
assert.equal(manifest.id,"h0d-catalogue");
assert.equal(manifest.version,index.version);
assert.equal(index.format,"H0D_CATALOGUE_INDEX");
assert.equal(index.formatVersion,1);
assert.ok(index.catalogues.length >= 1);
const defs = [];
for (const p of index.catalogues) {
  const file = load(p);
  assert.equal(file.format,"H0D_EQUIPMENT_CATALOG");
  assert.equal(file.formatVersion,1);
  assert.ok(Array.isArray(file.definitions));
  defs.push(...file.definitions);
}
const keys = new Set();
const kinds = {object:"item-objet",resource:"item-ressource",weapon:"item-arme",armor:"item-armure"};
for (const d of defs) {
  assert.match(d.key,/^[a-z0-9][a-z0-9-]*$/);
  assert.ok(!keys.has(d.key),`Doublon de référence ${d.key}`);
  keys.add(d.key);
  assert.ok(d.name && d.kind && d.templateKey && d.props && d.catalogue);
  assert.equal(d.templateKey,kinds[d.kind],`Template incorrect pour ${d.key}`);
  assert.ok(d.tier >= 1);
  const c = d.catalogue;
  if (c.prix_ressources !== null && c.prix_ressources !== undefined) {
    if (c.prix_ressources.base !== null && c.prix_ressources.base !== undefined)
      assert.ok(Number.isFinite(c.prix_ressources.base) && c.prix_ressources.base >= 0,`Prix invalide ${d.key}`);
  }
  if (c.fabrication) {
    for (const key of Object.keys(c.fabrication.composants ?? {})) {
      assert.ok(key !== d.key,`Fabrication circulaire ${key}`);
    }
    for (const option of c.fabrication.composants_alternatifs || []) {
      assert.ok(option.quantite>0,`Quantité alternative invalide ${d.key}`);
    }
  }
}

// Le premier équipement du Conseil est canonique et réservé à Brok.
const councilHammer=load("data/catalogue-equipements-conseil.json").definitions;
assert.equal(councilHammer.length,33);
const hammer=councilHammer[0];
assert.equal(hammer.key,"marteau-de-brok");
assert.equal(hammer.name,"Marteau de Brok");
assert.equal(hammer.kind,"weapon");
assert.equal(hammer.templateKey,"item-arme");
assert.equal(hammer.props.H0D_Arme_Degats,"1d8");
assert.equal(hammer.props.H0D_Arme_Type_Degats,"Contondant");
assert.equal(hammer.props.H0D_Arme_Mains,"1");
assert.equal(hammer.props.H0D_Arme_Encombrement,"1");
assert.equal(hammer.props.H0D_Arme_Carac_Attaque,"FOR");
assert.equal(hammer.props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(hammer.props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"outil");
assert.equal(hammer.props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Valeur,0);
assert.equal(hammer.catalogue.prix_ressources,null);
assert.equal(hammer.catalogue.fabrication,undefined);
assert.equal(hammer.catalogue.visible_au_stock_standard,false);
assert.equal(hammer.catalogue.generable_stock_aleatoire,false);
assert.equal(hammer.catalogue.pret_pour_builder,true);
const axe=councilHammer.find(x=>x.key==="hache-de-recuperation-brok");
assert.ok(axe,"Hache de récupération absente du Catalogue");
assert.equal(axe.name,"Hache de récupération");
assert.equal(axe.kind,"weapon");
assert.equal(axe.templateKey,"item-arme");
assert.equal(axe.props.H0D_Arme_Degats,"1d8");
assert.equal(axe.props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(axe.props.H0D_Arme_Carac_Attaque,"FOR");
assert.equal(axe.props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(axe.props.H0D_Arme_Mains,"1");
assert.equal(axe.props.H0D_Arme_Encombrement,"1");
assert.equal(axe.props.H0D_Arme_Critique_Seuil,"20");
assert.equal(axe.props.H0D_Arme_Critique_Multiplicateur,"2");
assert.equal(axe.props.H0D_Arme_Bonus_Degats,"0");
assert.equal(axe.props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"outil");
assert.equal(axe.props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Valeur,0);
assert.equal(axe.props.H0D_Arme_Equipee,false);
assert.equal(axe.props.H0D_Arme_Active,false);
assert.equal(axe.catalogue.prix_ressources,null);
assert.equal(axe.catalogue.fabrication,undefined);
assert.equal(axe.catalogue.visible_au_stock_standard,false);
assert.equal(axe.catalogue.generable_stock_aleatoire,false);
assert.equal(axe.catalogue.pret_pour_builder,true);
assert.ok(!index.stocks.includes("data/catalogue-equipements-conseil.json"));

// Validation spécifique du tablier : armure distincte, mêmes contraintes que le cuir renforcé, DEF +3.
const forgeron= councilHammer.find(d=>d.key==="tablier-plaques-forgeron-brok");
const cuir=load("data/catalogue-armures-factions.json").definitions.find(d=>d.key==="cuir-renforce-machine");
assert.ok(forgeron&&cuir);
assert.equal(forgeron.name,"Tablier de plaques du forgeron");
assert.equal(forgeron.kind,"armor");
assert.equal(forgeron.templateKey,"item-armure");
assert.equal(forgeron.props.H0D_Armure_Type,"armure");
assert.equal(forgeron.props.H0D_Armure_Zone,"corps");
assert.equal(forgeron.props.H0D_Armure_Bonus_Defense,3);
assert.equal(cuir.props.H0D_Armure_Bonus_Defense,2);
assert.equal(forgeron.props.H0D_Armure_Encombrement,2);
assert.equal(forgeron.props.H0D_Armure_Malus,cuir.props.H0D_Armure_Malus);
assert.deepEqual(forgeron.props.H0D_Armure_Traits_Table,cuir.props.H0D_Armure_Traits_Table);
assert.equal(forgeron.props.H0D_Armure_Active,false);
assert.equal(forgeron.catalogue.prerequis_port.force_minimale,14);
assert.equal(forgeron.catalogue.malus_vitesse_metres,-1.5);
assert.equal(forgeron.catalogue.emplacements_amelioration_max,cuir.catalogue.emplacements_amelioration_max);
assert.deepEqual(forgeron.catalogue.resistances_validees,cuir.catalogue.resistances_validees);
assert.equal(forgeron.catalogue.prix_ressources,null);
assert.equal(forgeron.catalogue.fabrication,undefined);
assert.equal(forgeron.catalogue.visible_au_stock_standard,false);
assert.equal(forgeron.catalogue.generable_stock_aleatoire,false);
assert.equal(forgeron.catalogue.pret_pour_builder,true);
// Bâton d'Eron : avantage modeste validé pour un maître non-combattant.
const eronStaff=councilHammer.find(d=>d.key==="baton-de-marche-eron");
assert.ok(eronStaff);
assert.equal(eronStaff.name,"Bâton de marche d’Eron");
assert.equal(eronStaff.kind,"weapon");
assert.equal(eronStaff.templateKey,"item-arme");
assert.equal(eronStaff.props.H0D_Arme_Categorie,"melee");
assert.equal(eronStaff.props.H0D_Arme_Degats,"1d6");
assert.equal(eronStaff.props.H0D_Arme_Bonus_Degats,"1");
assert.equal(eronStaff.props.H0D_Arme_Type_Degats,"Contondant");
assert.equal(eronStaff.props.H0D_Arme_Carac_Attaque,"FOR");
assert.equal(eronStaff.props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(eronStaff.props.H0D_Arme_Bonus_Attaque,"0");
assert.equal(eronStaff.props.H0D_Arme_Mains,"2");
assert.equal(eronStaff.props.H0D_Arme_Encombrement,"1");
assert.equal(eronStaff.props.H0D_Arme_Critique_Seuil,"20");
assert.equal(eronStaff.props.H0D_Arme_Critique_Multiplicateur,"2");
assert.deepEqual(eronStaff.props.H0D_Arme_Traits_Table,{});
assert.equal(eronStaff.props.H0D_Arme_Effet_Special,"");
assert.equal(eronStaff.props.H0D_Arme_Equipee,false);
assert.equal(eronStaff.props.H0D_Arme_Active,false);
assert.equal(eronStaff.catalogue.prix_ressources,null);
assert.equal(eronStaff.catalogue.fabrication,undefined);
assert.equal(eronStaff.catalogue.visible_au_stock_standard,false);
assert.equal(eronStaff.catalogue.generable_stock_aleatoire,false);
assert.equal(eronStaff.catalogue.pret_pour_builder,true);
// Eron : arme de secours supérieure à la lance standard, type secondaire corrigé.
const eronSpear=councilHammer.find(d=>d.key==="lance-courte-secours-eron");
assert.ok(eronSpear);
assert.equal(eronSpear.name,"Lance courte de secours");
assert.equal(eronSpear.kind,"weapon");assert.equal(eronSpear.templateKey,"item-arme");
assert.equal(eronSpear.props.H0D_Arme_Degats,"1d8");
assert.equal(eronSpear.props.H0D_Arme_Bonus_Degats,"1");
assert.equal(eronSpear.props.H0D_Arme_Type_Degats,"Perforant");
assert.equal(eronSpear.props.H0D_Arme_Mains,"1");
assert.equal(eronSpear.props.H0D_Arme_Encombrement,"1");
assert.equal(eronSpear.props.H0D_Arme_Carac_Attaque,"FOR");
assert.equal(eronSpear.props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(eronSpear.props.H0D_Arme_Critique_Seuil,"20");
assert.equal(eronSpear.props.H0D_Arme_Critique_Multiplicateur,"2");
const polyvalent=eronSpear.props.H0D_Arme_Traits_Table["0"];
assert.equal(polyvalent.H0D_Arme_Trait_Type,"polyvalent");
assert.equal(polyvalent.H0D_Arme_Trait_Parametre,"Tranchant");
assert.equal(polyvalent.H0D_Arme_Trait_Valeur,0);
assert.equal(eronSpear.props.H0D_Arme_Effet_Special,"");
assert.equal(eronSpear.props.H0D_Arme_Equipee,false);
assert.equal(eronSpear.props.H0D_Arme_Active,false);
assert.equal(eronSpear.catalogue.prix_ressources,null);
assert.equal(eronSpear.catalogue.fabrication,undefined);
assert.equal(eronSpear.catalogue.visible_au_stock_standard,false);
assert.equal(eronSpear.catalogue.generable_stock_aleatoire,false);
assert.equal(eronSpear.catalogue.pret_pour_builder,true);


 // Lot des objets du Conseil : 9 Focus, 8 kits / 7 références, 4 dotations de munitions.
const focusCanon=defs.find(d=>d.key==="focus-personnel");
assert.ok(focusCanon&&focusCanon.kind==="object");
assert.equal(focusCanon.props.H0D_Objet_Type,"Focus");
assert.equal(focusCanon.props.H0D_Objet_Sous_Type,"Focus du clan");
assert.equal(focusCanon.props.H0D_Objet_Effet,"");
assert.equal(focusCanon.catalogue.pret_pour_builder,true);
const kitRefs=["kit-de-forge-itinerant","trousse-de-soins-tribale","kit-de-garde-conseil","kit-de-pisteur-maela",
 "necessaire-des-yeux-bleus","kit-des-enclos","kit-de-recuperation-sava"];
for(const key of kitRefs){
 const d=defs.find(x=>x.key===key);
 assert.ok(d&&d.kind==="object","Kit absent : "+key);
 assert.equal(d.props.H0D_Objet_Type,"Kit");
 assert.equal(d.props.H0D_Objet_Charge_Unitaire,"1");
 assert.equal(d.catalogue.prix_ressources,null);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.equal(d.catalogue.pret_pour_builder,true);
}
assert.equal(defs.find(x=>x.key==="trousse-de-soins-tribale").props.H0D_Objet_Utilisations_Max,"3");
assert.equal(defs.find(x=>x.key==="fronde-mecanique").props.H0D_Arme_Type_Munition,"Bombe");
assert.equal(defs.find(x=>x.key==="fronde-mecanique").props.H0D_Arme_Degats,"1d6");
assert.equal(defs.find(x=>x.key==="fronde-mecanique").props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(defs.find(x=>x.key==="fronde-simple-isha").props.H0D_Arme_Type_Munition,"Projectile");
const iemCanon=defs.find(x=>x.key==="grenade-iem-simple");
assert.ok(iemCanon&&iemCanon.props.H0D_Objet_Munition_Famille==="Bombe");
assert.equal(iemCanon.catalogue.grenade.rayon_splash_metres,1.5);
assert.equal(iemCanon.catalogue.grenade.zone.degats,"1d4");
assert.equal(iemCanon.catalogue.grenade.zone.dd_etat,12);
assert.equal(iemCanon.catalogue.grenade.zone.duree_etat_rounds,1);
assert.equal(iemCanon.catalogue.grenade.zone.sauvegarde_reduit_degats,false);
assert.equal(iemCanon.catalogue.grenade.zone.type_jet_sauvegarde,null);
for(const el of ["Feu","Gel","Choc","Acide"]){
 const g=defs.find(x=>x.key==="grenade-elementaire-"+el.toLowerCase()+"-simple");
 assert.ok(g,"Grenade manquante "+el);
 assert.equal(g.props.H0D_Objet_Munition_Famille,"Bombe");
 assert.equal(g.props.H0D_Objet_Munition_Element,el);
 assert.equal(g.catalogue.grenade.rayon_splash_metres,1.5);
 assert.equal(g.catalogue.grenade.zone.degats,"1d6");
 assert.equal(g.catalogue.grenade.zone.etat_persistant,false);
}
for(const d of defs.filter(x=>x.key.startsWith("billes-")&&x.props.H0D_Objet_Compatibilite)){
 assert.ok(!/^Frondes de chasse et frondes mécaniques/.test(d.props.H0D_Objet_Compatibilite),"Bille compatible lance-grenades : "+d.key);
}

// Conseil : 26 armes/protections personnelles, plus 7 kits ; deux armes standards.
const byCouncil = Object.fromEntries(councilHammer.map(d=>[d.key,d]));
assert.equal(new Set(councilHammer.map(d=>d.key)).size,33);
assert.ok(councilHammer.every(d=>d.catalogue.pret_pour_builder===true));
assert.ok(councilHammer.every(d=>d.catalogue.visible_au_stock_standard===false&&d.catalogue.generable_stock_aleatoire===false));
assert.ok(councilHammer.every(d=>d.catalogue.prix_ressources===null&&!d.catalogue.fabrication));
const eronHealing=byCouncil["tenue-renforcee-soigneur-eron"];
assert.equal(eronHealing.props.H0D_Armure_Bonus_Defense,2);
assert.equal(eronHealing.catalogue.bonus_vitesse_metres,3);
assert.equal(byCouncil["fronde-simple-isha"].props.H0D_Arme_Mains,"1");
assert.equal(byCouncil["lance-chasse-longue-maela"].props.H0D_Arme_Degats,"1d10");
assert.equal(byCouncil["lance-chasse-longue-maela"].props.H0D_Arme_Bonus_Degats,"1");
assert.equal(byCouncil["arc-bobine-maela"].props.H0D_Arme_Portee,"18");
assert.equal(byCouncil["tenue-yeux-bleus-nerys"].props.H0D_Armure_Bonus_Defense,1);
assert.equal(byCouncil["tenue-yeux-bleus-nerys"].catalogue.protection_reactive.defense_conditionnelle,1);
assert.equal(byCouncil["baton-cable-odran"].catalogue.fonction_choc.bonus_degats_choc,0);
assert.equal(byCouncil["baton-cable-odran"].catalogue.fonction_choc.dd,null);
assert.equal(byCouncil["fronde-recuperation-sava"].catalogue.specialite_grenades.elementaire,"1d6");
assert.equal(byCouncil["fronde-recuperation-sava"].catalogue.specialite_grenades.effet_persistant,false);
assert.equal(byCouncil["fronde-recuperation-sava"].props.H0D_Arme_Type_Munition,"Bombe");
assert.ok(byCouncil["armure-recuperatrice-sava"].props.H0D_Armure_Description.includes("crochets"));
const pavois=byCouncil["bouclier-lourd-mur-de-fer-tarek"];
assert.equal(pavois.props.H0D_Armure_Bonus_Defense,2);
assert.equal(pavois.catalogue.couverture.malus_toucher_ennemis,-2);
assert.equal(pavois.catalogue.couverture.action_deploiement,null);
for(const element of ["Feu","Gel","Choc","Acide"])assert.equal(pavois.props["H0D_Armure_Resistance_"+element],1);
const lanceLongue=defs.find(d=>d.key==="lance-de-chasse-longue");
assert.ok(lanceLongue);
assert.equal(lanceLongue.props.H0D_Arme_Degats,"1d10");
assert.equal(lanceLongue.props.H0D_Arme_Mains,"2");
assert.equal(lanceLongue.props.H0D_Arme_Encombrement,"2");
assert.equal(lanceLongue.catalogue.prix_ressources,null);
assert.equal(lanceLongue.catalogue.visible_au_stock_standard,false);

const armures = defs.filter(d=>d.kind === "armor");
assert.equal(armures.length,54);
// Les protections corporelles portées relèvent du template Armure, même sans DEF.
// Les effets provisoires du Prologue restent manuels ; ne jamais inventer une résistance permanente.
for (const [key,zone,effect] of [
  ["epaulieres-de-route","bras","Réduit 1 dégât physique ou de chute une fois avant la fin du Prologue ; ou vaut 2 PM"],
  ["genouilleres-de-caravane-depareillees","jambes","+1 narratif sur un test de déplacement difficile ; ou vaut 1 PM + 1 FS"]
]) {
  const protection=armures.find(d=>d.key===key);
  assert.ok(protection, "Protection absente des armures : "+key);
  assert.equal(protection.templateKey,"item-armure");
  assert.equal(protection.kindLabel,"Armure");
  assert.equal(protection.catalogue.categorie,"Armure");
  assert.equal(protection.props.H0D_Armure_Type,"armure");
  assert.equal(protection.props.H0D_Armure_Zone,zone);
  assert.equal(protection.props.H0D_Armure_Bonus_Defense,0);
  assert.equal(protection.props.H0D_Armure_Active,false);
  assert.equal(protection.props.H0D_Armure_Description,effect);
  assert.deepEqual(protection.props.H0D_Armure_Traits_Table,{});
}
const prixValidesV019 = {
  "tenue-chasseur-dent": 6,
  "armure-recuperateur-dent": 13,
  "armure-gardien-dent": 18,
  "tenue-maitre-cercle": 8,
  "cuir-renforce-machine": 12,
  "tenue-soigneur-dent": 8,
  "armure-rapide-dent": 7,
  "tenue-caravanier": 6,
  "armure-garde-caravane": 14,
  "veste-recuperateur-itinerant": 8,
  "armure-maraudeur-rouge": 13,
  "armure-briseur-rouge": 19,
  "harnais-dompteur-rouge": 16,
  "protection-eclaireur-rouge": 8,
  "armure-soldat-solaire": 18,
  "armure-artilleur-solaire": 28,
  "armure-capitaine-solaire": 30,
  "tenue-technicien-solaire": 22
};
for (const a of armures) {
  if (Object.hasOwn(prixValidesV019,a.key)) {
    assert.equal(a.catalogue.prix_ressources?.base,prixValidesV019[a.key],a.key);
    assert.deepEqual(a.catalogue.prix_ressources?.supplements,{});
    assert.equal(a.catalogue.fabrication,undefined,"Recette inventée : "+a.key);
  }
}
assert.equal(defs.filter(d=>d.key!=="jeton-reconnaissance"&&d.catalogue?.prix_ressources?.base==null).length,63 + 31 + 26 + 1 + 13 + 1 + 6 + 3 + 4 + 3 - 15 + 10);
assert.equal(defs.length,200 + 31 + 26 + 1 + 13 + 1 + 6 + 3 + 4 + 3 + 10);
const echo = defs.filter(x=>x.originKey==="forge-echo");
assert.equal(echo.length,19);
const plansEcho=echo.filter(x=>x.kind==="armor");
assert.equal(plansEcho.length,15);
assert.ok(plansEcho.every(x=>x.catalogue.pret_pour_builder===false && x.catalogue.visible_au_stock_standard===false));
assert.ok(plansEcho.every(x=>x.props.H0D_Armure_Bonus_Defense===null && x.props.H0D_Armure_Encombrement===null));
assert.deepEqual([...new Set(plansEcho.map(x=>x.catalogue.palier_amelioration))],[1,2,3]);
for (const fam of ["traqueur","bastion","isolateur","recuperateur-avance","veilleur"])
  assert.equal(plansEcho.filter(x=>x.catalogue.etiquettes.includes(fam)).length,3);
const modulesEcho=echo.filter(x=>x.kind==="object");
assert.equal(modulesEcho.length,4);
assert.ok(modulesEcho.every(x=>x.catalogue.deblocage.trois_noyaux_requis===true));
assert.ok(modulesEcho.every(x=>x.catalogue.deblocage.noyaux.join(",")==="Griffe,Œil,Soleil Brisé"));
assert.ok(modulesEcho.every(x=>x.catalogue.pret_pour_builder===false));
const blancs=defs.filter(x=>x.originKey==="heliosium");
assert.equal(blancs.length,1);
const blanc=blancs[0];
assert.equal(blanc.key,"armure-blanche-heliosium");
assert.equal(blanc.props.H0D_Armure_Bonus_Defense,2);
assert.equal(blanc.props.H0D_Armure_Encombrement,0);
assert.equal(blanc.catalogue.regeneration.points_vie_par_round,"1d4");
assert.equal(blanc.catalogue.regeneration.rounds_par_activation,3);
assert.equal(blanc.catalogue.regeneration.activations_par_combat,1);
assert.equal(blanc.catalogue.instabilite.points_par_pv_regeneres,4);
assert.equal(blanc.catalogue.instabilite.seuils[2].dd,15);
assert.equal(blanc.catalogue.instabilite.seuils[3].dd,18);
assert.equal(blanc.catalogue.deblocage.pas_avant_acte_v,true);
assert.equal(blanc.catalogue.pret_pour_builder,true);
assert.equal(blanc.catalogue.visible_au_stock_standard,false);

const caravanes=defs.filter(d=>d.catalogue?.etiquettes?.includes("objet_caravane_valide"));
const ids=["bouclier-bache-renforce","crochet-de-decrochage","crochet-de-sauvetage-caravanier","caisse-leurre","attaches-de-largage-rapide","amortisseur-de-harnais-nomade","coffret-a-double-fond"];
assert.equal(caravanes.length,7);
assert.deepEqual(caravanes.map(x=>x.key).sort(),ids.slice().sort());
const objFields=[
"H0D_Objet_Type","H0D_Objet_Sous_Type","H0D_Objet_Quantite","H0D_Stockage",
"H0D_Objet_Actif","H0D_Objet_Identifie","H0D_Objet_Charge_Unitaire","H0D_Objet_Valeur",
"H0D_Objet_Utilisations","H0D_Objet_Utilisations_Max","H0D_Objet_Recharge","H0D_Objet_Etat",
"H0D_Objet_Origine","H0D_Objet_Compatibilite","H0D_Objet_Effet","H0D_Objet_Description",
"H0D_Objet_Traits_Table","H0D_Objet_Munition_Active","H0D_Objet_Munition_Famille","H0D_Objet_Munition_Element",
"H0D_Objet_Munition_Recuperable","H0D_Objet_Munition_Bonus_Attaque","H0D_Objet_Munition_Bonus_Degats",
"H0D_Objet_Munition_Type_Degats","H0D_Objet_Munition_Anti_Blindage","H0D_Objet_Munition_Effet_Court"
];
for(const d of caravanes){
 assert.equal(d.kind,"object");
 assert.equal(d.templateKey,"item-objet");
 assert.equal(d.originKey,"caravanes-libres");
 assert.deepEqual(Object.keys(d.props).sort(),objFields.slice().sort());
 assert.ok(d.props.H0D_Objet_Effet && d.props.H0D_Objet_Description);
 assert.ok(Number.isFinite(Number(d.props.H0D_Objet_Charge_Unitaire)));
 assert.ok(Number.isFinite(Number(d.props.H0D_Objet_Valeur)));
 assert.equal(d.catalogue.statut,"validee_mj");
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,true);
 assert.equal(d.catalogue.generable_stock_aleatoire,true);
 assert.equal(d.catalogue.fabrication.statut,"validee_mj");
 assert.ok(d.catalogue.etiquettes.includes("fabrication_validee"));
 assert.ok(!d.catalogue.etiquettes.includes("proposition_mj"));
}
const hook=caravanes.find(d=>d.key==="crochet-de-sauvetage-caravanier");
assert.ok(hook.props.H0D_Objet_Effet.includes("DD 18"));
assert.ok(hook.props.H0D_Objet_Effet.includes("Athlétisme DD 12"));
assert.ok(hook.props.H0D_Objet_Effet.includes("9 m"));
assert.equal(hook.catalogue.fabrication.dd,12);


// Munitions v0.1.6 : 40 nouvelles + 1 fiche historique actualisee, 12 profils x 3 formats.
const munitions=defs.filter(x=>x.catalogue?.etiquettes?.includes("munition_v016"));
assert.equal(munitions.length,41);
assert.equal(load("data/catalogue-munitions.json").definitions.length,46);
assert.equal(munitions.filter(x=>x.catalogue.elementaire).length,36);
assert.equal(munitions.filter(x=>x.catalogue.visible_au_stock_standard===false).length,24);
const profiles=new Map();
for(const d of munitions){
 assert.equal(d.kind,"object");assert.equal(d.templateKey,"item-objet");
 assert.deepEqual(Object.keys(d.props).sort(),objFields.slice().sort());
 assert.equal(d.props.H0D_Objet_Type,"Munition");
 assert.equal(d.props.H0D_Objet_Munition_Active,false);
 assert.equal(d.catalogue.statut,"validee_mj");
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.fabrication.statut,"validee_mj");
 assert.ok(d.catalogue.etiquettes.includes("fabrication_validee"));
 assert.equal(+d.props.H0D_Objet_Quantite,d.catalogue.conditionnement.quantite_par_lot);
 assert.equal(d.catalogue.fabrication.rendement,d.catalogue.conditionnement.quantite_par_lot);
 assert.equal(d.catalogue.prix_ressources.base,d.catalogue.conditionnement.prix_par_lot);
 assert.equal(d.catalogue.visible_au_stock_standard,d.catalogue.generable_stock_aleatoire);
 assert.equal(d.props.H0D_Objet_Munition_Recuperable,d.catalogue.munitions.recuperable);
 assert.ok(["Fleche","Carreau","Projectile"].includes(d.props.H0D_Objet_Munition_Famille));
 if(d.catalogue.elementaire){
  const p=d.catalogue.elementaire,s=p.palier;
  assert.ok([1,2,3].includes(s));
  assert.equal(p.degats_bonus,s+"d6");
  assert.equal(p.duree_rounds,s===1?0:s);
  assert.equal(p.dd_etat,s===1?null:s===2?15:18);
  assert.equal(+d.props.H0D_Objet_Quantite,({1:5,2:3,3:2})[s]);
  assert.equal(d.catalogue.prix_ressources.base,({1:10,2:18,3:24})[s]);
  assert.equal(d.catalogue.fabrication.dd,({1:12,2:15,3:18})[s]);
  assert.equal(d.props.H0D_Objet_Munition_Bonus_Degats,"0");
  assert.equal(d.props.H0D_Objet_Munition_Recuperable,false);
  assert.equal(d.catalogue.visible_au_stock_standard,s===1);
  if(!profiles.has(p.profil))profiles.set(p.profil,new Set());
  profiles.get(p.profil).add(d.props.H0D_Objet_Munition_Famille);
 }
}
assert.equal(profiles.size,12);
for(const set of profiles.values())assert.deepEqual([...set].sort(),["Carreau","Fleche","Projectile"].sort());
const ammoKey=Object.fromEntries(munitions.map(x=>[x.key,x]));
assert.equal(ammoKey["fleches-renforcees"].props.H0D_Objet_Quantite,"10");
assert.equal(ammoKey["fleches-renforcees"].props.H0D_Objet_Munition_Bonus_Attaque,"1");
assert.equal(ammoKey["fleches-renforcees"].props.H0D_Objet_Munition_Recuperable,true);
assert.equal(ammoKey["fleches-renforcees"].catalogue.prix_ressources.base,8);
assert.equal(ammoKey["billes-renforcees-anti-blindage"].props.H0D_Objet_Munition_Anti_Blindage,"2");
assert.equal(ammoKey["billes-renforcees-anti-blindage"].catalogue.munitions.bonus_detachement_piece,1);
assert.equal(ammoKey["fleches-de-chasse"].props.H0D_Objet_Quantite,"20");
assert.equal(ammoKey["billes-de-fronde"].props.H0D_Objet_Quantite,"20");
assert.equal(ammoKey["carreaux-courts"].props.H0D_Objet_Quantite,"10");
assert.ok(ammoKey["carreaux-elementaires-feu-palier-3"]);
const sennAmmo=load("data/stocks/longue-corde-p03.json").offres.find(x=>x.reference==="fleches-renforcees");
assert.equal(sennAmmo.quantite_par_achat,5);
assert.equal(sennAmmo.prix_jetons,2);
assert.equal(sennAmmo.nom_pour_la_scene,"Flèches renforcées ×5");

const personalKeys = new Set(councilHammer.map(d=>d.key));
const weapons=defs.filter(d=>d.kind==="weapon" && !personalKeys.has(d.key) && d.key!=="lance-de-chasse-longue" && d.catalogue?.statut==="integree_v015");
assert.equal(defs.filter(d=>d.kind==="weapon").length,57);
assert.equal(weapons.length,28);
const expected={ "dent-ambre":11,"caravanes-libres":3,"pillards-rouges":8,"culte-renouveau":2,"heritiers-soleil":4 };
for(const [origin,count] of Object.entries(expected)) assert.equal(weapons.filter(w=>w.originKey===origin).length,count);
assert.ok(!keys.has("arc-simple"),"L'arc simple est l'Arc tribal du Builder.");
const wByKey=Object.fromEntries(weapons.map(w=>[w.key,w]));
assert.equal(wByKey["lance-de-chasse-courte"].props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"polyvalent");
assert.equal(wByKey["lance-de-chasse-courte"].props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Parametre,"Tranchant");
assert.equal(wByKey["lance-de-chasse-courte"].props.H0D_Arme_Degats,"1d8");
assert.equal(wByKey["lance-de-chasse-courte"].props.H0D_Arme_Bonus_Degats,"0");
assert.equal(wByKey["lance-de-chasse-courte"].catalogue.prix_ressources.base,5);
const wFields=["H0D_Arme_Categorie","H0D_Arme_Carac_Attaque","H0D_Arme_Carac_Degats","H0D_Arme_Bonus_Attaque",
"H0D_Arme_Degats","H0D_Arme_Bonus_Degats","H0D_Arme_Type_Degats","H0D_Arme_Portee","H0D_Arme_Mains",
"H0D_Arme_Critique_Seuil","H0D_Arme_Critique_Multiplicateur","H0D_Arme_Equipee","H0D_Stockage","H0D_Arme_Active",
"H0D_Arme_Encombrement","H0D_Arme_Zone","H0D_Arme_Mode_Munition","H0D_Arme_Type_Munition","H0D_Arme_Consommation_Munition",
"H0D_Arme_Recharge","H0D_Arme_Munitions","H0D_Arme_Munitions_Max","H0D_Arme_Element","H0D_Arme_Origine",
"H0D_Arme_Cout","H0D_Arme_Traits_Table","H0D_Arme_Effet_Special","H0D_Arme_Notes"];
for(const w of weapons){
 assert.equal(w.templateKey,"item-arme");
 assert.deepEqual(Object.keys(w.props).sort(),wFields.slice().sort());
 assert.equal(w.catalogue.statut,"integree_v015");
 assert.equal(w.catalogue.pret_pour_builder,true);
 assert.equal(w.catalogue.visible_au_stock_standard,w.catalogue.generable_stock_aleatoire);
 assert.equal(w.catalogue.fabrication.statut,"integree_v015");
 assert.ok(w.catalogue.etiquettes.includes("fabrication_validee"));
 assert.equal(Number(w.props.H0D_Arme_Cout),w.catalogue.prix_ressources.base);
 assert.ok(Object.values(w.props.H0D_Arme_Traits_Table).every(t=>Number.isFinite(t.H0D_Arme_Trait_Valeur)));
}
assert.equal(weapons.filter(w=>w.catalogue.visible_au_stock_standard===false).length,15);
assert.equal(wByKey["arbalete-de-poignet"].props.H0D_Arme_Degats,"1d4");
for(const k of ["arc-a-bobine","arc-solaire","arbalete-de-poignet","lance-cable"])
 assert.equal(wByKey[k].props.H0D_Arme_Carac_Degats,"aucune");
for(const k of ["fronde-de-chasse","fronde-mecanique","javelot-de-chasse"])
 assert.equal(wByKey[k].props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(wByKey["fouet-electrique-pillards"].props.H0D_Arme_Portee,"3");
assert.equal(Object.values(wByKey["fouet-electrique-pillards"].props.H0D_Arme_Traits_Table)[0].H0D_Arme_Trait_Valeur,3);
assert.equal(wByKey["fouet-electrique-pillards"].catalogue.alimentation.degats_physiques_sans_energie_valides,"1d4");
for(const k of ["arc-a-bobine","arc-solaire"])
 assert.equal(wByKey[k].catalogue.alimentation.degats_physiques_sans_energie_valides,"1d6");
for(const w of weapons.filter(w=>w.catalogue.risque_batterie_pillarde))
 assert.ok(!w.catalogue.risque_batterie_pillarde.table_d6,"Une table de surcharge non validée est encore active.");
const culte = armures.filter(x=>x.originKey==="culte-renouveau");
assert.equal(culte.length,7);
assert.equal(defs.length,200 + 31 + 26 + 1 + 13 + 1 + 6 + 3 + 4 + 3 + 10);
const byKey = Object.fromEntries(culte.map(d=>[d.key,d]));
for (const a of culte) {
  assert.equal(a.templateKey,"item-armure");
  assert.equal(a.catalogue.prix_ressources,null);
  assert.equal(a.catalogue.disponibilite.brok,"indisponible");
  assert.equal(a.catalogue.resistances_validees.feu,0);
}
const greffeLegere = byKey["blindage-greffe-leger-renouveau"];
const greffeLourde = byKey["blindage-greffe-lourd-renouveau"];
for (const b of [greffeLegere,greffeLourde]) {
  assert.equal(b.props.H0D_Armure_Encombrement,2);
  assert.equal(b.catalogue.type_protection,"greffe_permanente");
  assert.equal(b.catalogue.utilisable_comme_item_pj,false);
  assert.equal(b.catalogue.generable_stock_aleatoire,false);
}
assert.equal(greffeLegere.props.H0D_Armure_Bonus_Defense,1);
assert.equal(greffeLegere.catalogue.malus_vitesse_metres,-1.5);
assert.equal(greffeLourde.props.H0D_Armure_Bonus_Defense,2);
assert.equal(greffeLourde.catalogue.malus_vitesse_metres,-3);
const exo=byKey["exo-armure-transfiguration-renouveau"];
assert.equal(exo.props.H0D_Armure_Bonus_Defense,3);
assert.equal(exo.props.H0D_Armure_Encombrement,0);
assert.equal(exo.props.H0D_Armure_Malus,"0");
assert.equal(exo.catalogue.malus_vitesse_metres,0);
assert.equal(byKey["harnais-converti-renouveau"].props.H0D_Armure_Bonus_Defense,2);
assert.equal(byKey["harnais-converti-renouveau"].props.H0D_Armure_Encombrement,2);
assert.equal(byKey["armure-zelote-renouveau"].props.H0D_Armure_Malus,"-2 aux tests physiques concernés");
assert.ok(!armures.some(d=>d.key.includes("elu-zalem")));
for (const a of armures) {
  assert.ok(["armure","bouclier"].includes(a.props.H0D_Armure_Type),`Type de protection invalide : ${a.key}`);
  assert.ok(["corps","tete","torse","bras","jambes","autre"].includes(a.props.H0D_Armure_Zone));
  if (a.catalogue?.pret_pour_builder===false) {
    assert.equal(a.props.H0D_Armure_Bonus_Defense,null,`Plan non chiffré DEF ${a.key}`);
    assert.equal(a.props.H0D_Armure_Encombrement,null,`Plan non chiffré Enc. ${a.key}`);
    assert.equal(a.catalogue.visible_au_stock_standard,false);
  } else {
    assert.ok(Number.isInteger(a.props.H0D_Armure_Bonus_Defense));
    assert.ok(Number.isInteger(a.props.H0D_Armure_Encombrement));
  }
  assert.ok(Object.values(a.props.H0D_Armure_Traits_Table).every(row=>
    typeof row.H0D_Armure_Trait_Type==="string" && Number.isFinite(row.H0D_Armure_Trait_Valeur)));
}
for (const d of defs) {
  const craft = d.catalogue.fabrication;
  if (!craft) continue;
  for (const key of Object.keys(craft.composants || {})) assert.ok(keys.has(key),`Composant manquant ${d.key} -> ${key}`);
  for (const group of craft.composants_alternatifs || []) for (const ref of group.references)
    assert.ok(keys.has(ref),`Alternative absente ${d.key} -> ${ref}`);
  for (const linked of d.catalogue.proche_de || []) assert.ok(keys.has(linked.key),`Doublon référencé absent : ${linked.key}`);
}
let offers = 0;
for (const p of index.stocks) {
  const stock = load(p);
  assert.equal(stock.format,"H0D_EQUIPMENT_STOCK");
  assert.equal(stock.formatVersion,1);
  assert.ok(stock.key && Array.isArray(stock.offres));
  for (const offer of stock.offres) {
    assert.ok(keys.has(offer.reference),`Offre sans référence : ${offer.reference}`);
    assert.ok(typeof offer.prix_jetons === "number" ||
      (Number.isInteger(offer.prix_jetons?.min) && Number.isInteger(offer.prix_jetons?.max) && offer.prix_jetons.min<=offer.prix_jetons.max));
    assert.ok(offer.quantite_disponible === null ||
      (Number.isInteger(offer.quantite_disponible) && offer.quantite_disponible>=0));
    assert.ok(offer.quantite_par_achat>=1);
  }
  offers += stock.offres.length;
}
for (const f of ["scripts/h0d-catalogue.js","styles/h0d-catalogue.css","README.md","schemas/catalogue.schema.json","schemas/stock.schema.json"])
  assert.ok(existsSync(path.join(root,f)),`Fichier manquant : ${f}`);
const crafted = defs.filter(d=>d.catalogue?.etiquettes?.includes("fabrication_validee"));
const privateDefs = defs.filter(d=>d.catalogue?.visible_au_stock_standard===false);
assert.equal(crafted.length,80);
assert.equal(privateDefs.length,81 + 15 + 26 + 1 + 13 + 1 + 6 + 3 + 4 + 3 + 10);
console.log(`OK — ${defs.length} références (${defs.filter(x=>x.kind==="object").length} objets ; ${defs.filter(x=>x.kind==="resource").length} ressources ; ${armures.length} armures), ${crafted.length} fabrications, ${offers} offres, ${privateDefs.length} références protégées, ${armures.length} armures.`);

// La monnaie de scène n'est pas une ressource de récupération ni un stock marchand.
const jeton=defs.find(d=>d.key==="jeton-reconnaissance");
assert.equal(jeton.kind,"resource");
assert.equal(jeton.templateKey,"item-ressource");
assert.equal(jeton.props.H0D_Ressource_Type,"Jeton");
assert.equal(jeton.props.H0D_Ressource_Quantite,"1");
assert.equal(jeton.props.H0D_Ressource_Valeur_Unitaire,"0");
assert.equal(jeton.props.H0D_Ressource_Charge_Unitaire,"0");
assert.equal(jeton.catalogue.non_marchand,true);
assert.equal(jeton.catalogue.visible_au_stock_standard,false);
assert.equal(jeton.catalogue.generable_stock_aleatoire,false);
assert.equal(jeton.catalogue.pret_pour_builder,true);
assert.equal(jeton.catalogue.prix_ressources,null);
assert.equal(load("data/stocks/longue-corde-p03.json").offres.length,21);


// Récupération validée 2026-11-09 : charge unitaire indépendante du prix de troc.
const chargesRessources={
  "batterie-vide":0.5,"cellule-faible-chargee":0.5,"cellule-solaire":1,"cellule-stable":1,
  "circuit-ancien-abime":0.25,"circuit-ancien-intact":0.25,"circuit-brule":0.25,
  "faisceau-de-fibres-intactes":0.25,"fluide-elementaire":0.5,
  "fluide-elementaire-blaze":0.5,"lentille-optique-intacte":0.25,
  "lentille-rayee":0.25,"noyau-lourd":8,"noyau-moyen":4,
  "petit-noyau-de-machine":2,"plaque-de-machine-propre":1,"oeil-optique-intact":0.25
};
for(const [key,charge] of Object.entries(chargesRessources)){
  const resource=defs.find(d=>d.key===key);
  assert.ok(resource && resource.kind==="resource",key);
  assert.equal(Number(resource.props.H0D_Ressource_Charge_Unitaire),charge,key+" : charge");
  assert.equal(resource.catalogue.charge_statut,"bareme-valide-2026-11-09");
}
for(const d of defs.filter(d=>d.kind==="resource"&&d.catalogue?.charge_statut==="a-valider-piece-speciale")){
  assert.equal(d.props.H0D_Ressource_Charge_Unitaire,undefined,d.key+": charge exceptionnelle non inventée");
}
for(const munition of defs.filter(d=>d.kind==="object"&&d.props?.H0D_Objet_Type==="Munition"&&"H0D_Objet_Charge_Unitaire" in d.props))
  assert.equal(Number(munition.props.H0D_Objet_Charge_Unitaire),0,munition.key+": munitions sans charge");

// Vérification du référentiel historique H0D Loot v0.6.28 (45 ressources).
const legacyLoot=load("data/legacy-h0d-loot-resources.json");
assert.equal(legacyLoot.count,45);
assert.equal(legacyLoot.resources.length,45);
const ressourcesByKey=new Map(defs.filter(d=>d.kind==="resource").map(d=>[d.key,d]));
const normaliserLoot=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ").replace(/[^a-zA-Z0-9]+/g," ").trim().toLowerCase();
for(const r of legacyLoot.resources){
 const d=ressourcesByKey.get(r.catalogueKey);
 assert.ok(d,"Ressource historique introuvable : "+r.name);
 assert.ok([d.name,...(d.catalogue.alias||[])].some(x=>normaliserLoot(x)===normaliserLoot(r.name)),r.name+": nom manquant");
 assert.equal(Number(d.props.H0D_Ressource_Charge_Unitaire),r.charge,r.name+": charge");
 assert.equal(Number(d.props.H0D_Ressource_Valeur_Unitaire),r.barterValue,r.name+": troc");
}
for(const d of ressourcesByKey.values()){
 const jeton=d.key==="jeton-reconnaissance";
 const c=Number(d.props.H0D_Ressource_Charge_Unitaire),v=Number(d.props.H0D_Ressource_Valeur_Unitaire);
 assert.ok(Number.isFinite(c)&&(jeton?c===0:c>0),d.key+": charge manquante");
 assert.ok(Number.isFinite(v)&&(jeton?v===0:v>0),d.key+": valeur manquante");
 assert.notEqual(d.catalogue.charge_statut,"a-valider-piece-speciale",d.key+": statut de charge");
}
for(const k of ["noyau-lourd","noyau-moyen","petit-noyau-de-machine"])
 assert.equal(ressourcesByKey.get(k).props.H0D_Ressource_Qualite,"Rare",k+": qualité noyau");
for(const element of ["Blaze","Chillwater","Metalburn","Sparker"])
 assert.equal(legacyLoot.resources.find(r=>r.name==="Fluide élémentaire — "+element)?.barterValue,2,element+": troc");
assert.equal(load("data/stocks/longue-corde-p03.json").offres.length,21);
console.log("OK — 45/45 ressources Loot couvertes, 68 ressources catalogue avec charges et troc fixés.");

// Inventaire des équipements externes : donnée d'audit non importée automatiquement.
const externalAuditPath="data/audits/candidats-equipement-externes-2026-11-16.json";
const external=load(externalAuditPath);
assert.equal(external.format,"H0D_EXTERNAL_EQUIPMENT_AUDIT");
assert.equal(external.formatVersion,1);
assert.equal(external.summary.entries,82);
assert.equal(external.summary.sourceBuilder,33);
assert.equal(external.summary.sourceCouncil,49);
assert.equal(external.summary.sourceFactionMentionsPreviouslyAudited,392);
assert.equal(external.summary.nameCandidateOccurrences,3);
assert.equal(external.summary.exactCatalogueKeys,0);
assert.equal(external.candidates.length,82);
const byRepo=external.candidates.reduce((groups,d)=>(groups[d.originRepo]=(groups[d.originRepo]??0)+1,groups),{});
assert.equal(byRepo["freeberserk/h0d-equipment-builder"],33);
assert.equal(byRepo["freeberserk/h0d-faction-builder"],49);
const knownKeys=new Set(defs.map(d=>d.key));
const externalKeys=new Set();
for(const d of external.candidates){
 assert.equal(d.decision,"a-arbitrer",d.key);
 assert.equal(d.importReady,false,d.key+" ne doit pas devenir générable sans validation.");
 assert.equal(d.exactCatalogueKey,null,d.key);
 assert.ok(["weapon","armor","object","resource"].includes(d.kind),d.key);
 assert.ok(d.sourceProps&&typeof d.sourceProps==="object"&&!Array.isArray(d.sourceProps),d.key);
 assert.ok(d.sourceFile&&d.sourceRef&&d.originRepo,d.key+": provenance requise");
 // Rapport de novembre historique ; trois références promues en décembre conservent leur traçabilité.
 const promuesDecembre=new Set(["lance-courte","hache-ferraille","dague-rituelle","arbalete-legere","arc-tribal","fronde","arc-court"]);
 if(promuesDecembre.has(d.key)){
   const item=defs.find(x=>x.key===d.key);
   assert.ok(item&&item.kind==="weapon");
   assert.ok(item.catalogue.etiquettes.includes(["arbalete-legere","arc-tribal","fronde","arc-court"].includes(d.key)?"arme_historique_2026_12_09":"arme_historique_2026_12_07"));
   assert.ok(item.catalogue.references_source.some(ref=>ref.includes(d.key)));
 }else{
   assert.ok(!knownKeys.has(d.key),d.key+": aucune promotion non auditée");
 }
 assert.ok(!externalKeys.has(d.key),d.key+": doublon dans l'audit");
 externalKeys.add(d.key);
}
assert.ok(!index.catalogues.includes(externalAuditPath),"Les candidats non arbitrés ne doivent pas être des articles.");
assert.equal(external.candidates.filter(x=>x.nameCandidatesOnly.length).length,3);
console.log("OK — 82 candidats externes enregistrés hors runtime : 33 historiques, 49 Conseil ; 392 mentions de factions suivies séparément.");

// Complément à l'audit : 392 mentions de six factions, sans props techniques.
const factionMentionPath="data/audits/mentions-equipement-factions-2026-11-16.json";
const factionMentions=load(factionMentionPath);
assert.equal(factionMentions.format,"H0D_FACTION_EQUIPMENT_MENTIONS_AUDIT");
assert.equal(factionMentions.formatVersion,1);
assert.equal(factionMentions.summary.profiles,69);
assert.equal(factionMentions.summary.mentions,392);
assert.equal(factionMentions.summary.imported,0);
assert.equal(factionMentions.summary.nameCandidateOccurrences,10);
assert.equal(factionMentions.mentions.length,392);
assert.equal(factionMentions.summary.byFaction.reduce((n,f)=>n+f.mentions,0),392);
assert.ok(!index.catalogues.includes(factionMentionPath),"Mentions de factions hors index exécutable.");
for(const m of factionMentions.mentions){
 assert.equal(m.decision,"a-arbitrer");
 assert.equal(m.importReady,false);
 assert.equal(m.itemKind,"non-specifie-dans-cette-liste");
 assert.equal(m.itemProps,null);
 assert.ok(m.sourceFile&&m.profileId&&m.sourceName);
}
console.log("OK — 392 mentions des six factions conservées comme audit, jamais comme fiches Item implicites.");

// v0.1.26 — Une famille de javelots autonome, sans prix inventé ni stock générable.
const spearWeapon=defs.find(x=>x.key==="javelot-de-chasse");
const spearAmmo=defs.find(x=>x.key==="javelot-de-rechange");
const slingWeapon=defs.find(x=>x.key==="fronde-de-chasse");
const slingAmmo=defs.find(x=>x.key==="billes-de-fronde");
assert.ok(spearWeapon&&spearAmmo&&slingWeapon&&slingAmmo);
assert.equal(spearWeapon.props.H0D_Arme_Type_Munition,"Javelot");
assert.equal(spearWeapon.props.H0D_Arme_Categorie,"jet");
assert.equal(spearWeapon.props.H0D_Arme_Degats,"1d6");
assert.equal(spearAmmo.props.H0D_Objet_Type,"Munition");
assert.equal(spearAmmo.props.H0D_Objet_Munition_Famille,"Javelot");
assert.equal(spearAmmo.props.H0D_Objet_Quantite,"1");
assert.equal(spearAmmo.catalogue.prix_ressources,null);
assert.equal(spearAmmo.catalogue.visible_au_stock_standard,false);
assert.equal(spearAmmo.catalogue.generable_stock_aleatoire,false);
assert.equal(spearAmmo.catalogue.pret_pour_builder,true);
assert.equal(slingWeapon.props.H0D_Arme_Type_Munition,"Projectile");
assert.equal(slingAmmo.props.H0D_Objet_Munition_Famille,"Projectile");
assert.equal(slingWeapon.props.H0D_Arme_Degats,"1d6");
assert.equal(slingWeapon.props.H0D_Arme_Carac_Degats,"FOR");
assert.equal(slingWeapon.props.H0D_Arme_Mode_Munition,"Chargeur");

// v0.1.29 — Consolidation de six lames : valeurs MJ conservées, fiches CSB incomplètes protégées.
const lamesConsolidees=load("data/catalogue-armes-consolidees.json");
assert.equal(lamesConsolidees.definitions.length,6);
assert.deepEqual(lamesConsolidees.definitions.map(d=>d.key),[
  "lame-courte","lame-courte-de-fosse","lame-silencieuse","lame-inquisition","lame-solaire","lame-solaire-lourde"
]);
for(const d of lamesConsolidees.definitions){
  assert.equal(d.kind,"weapon");
  assert.equal(d.catalogue.prix_ressources,null);
  assert.equal(d.catalogue.pret_pour_builder,true);
  assert.equal(d.catalogue.visible_au_stock_standard,false);
  assert.equal(d.catalogue.generable_stock_aleatoire,false);
  assert.ok(d.catalogue.references_source.length>0);
  assert.ok(defs.some(x=>x.key===d.key));
}
const dByKey=Object.fromEntries(lamesConsolidees.definitions.map(d=>[d.key,d]));
assert.equal(dByKey["lame-courte"].props.H0D_Arme_Degats,"1d8");
assert.equal(dByKey["lame-courte-de-fosse"].props.H0D_Arme_Bonus_Degats,"1");
assert.equal(dByKey["lame-courte-de-fosse"].catalogue.divergence_source.actions_npc,"1d6+1 tranchant");
assert.equal(dByKey["lame-silencieuse"].catalogue.variante_de,"lame-courte");
assert.equal(dByKey["lame-silencieuse"].props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"secret");
assert.equal(dByKey["lame-inquisition"].props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(dByKey["lame-inquisition"].props.H0D_Arme_Traits_Table["0"].H0D_Arme_Trait_Type,"lourd");
assert.equal(dByKey["lame-inquisition"].catalogue.validation_type_degats.valeur,"Tranchant");
assert.equal(dByKey["lame-inquisition"].catalogue.pret_pour_builder,true);
// v0.1.32 — Règle générale : toutes les lames du catalogue sont Tranchantes.
const indexedBlades=defs.filter(d=>d.kind==="weapon" && /lame/i.test(d.name));
assert.equal(indexedBlades.length,8);
assert.ok(indexedBlades.every(d=>d.props.H0D_Arme_Type_Degats==="Tranchant"),"Une lame du Catalogue n'est pas Tranchante.");
assert.equal(lamesConsolidees.principes.regle_types_degats_lames.regle,"Toutes les armes de type lame infligent des dégâts physiques Tranchant.");
assert.equal(dByKey["lame-solaire"].props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(dByKey["lame-solaire-lourde"].props.H0D_Arme_Type_Degats,"Tranchant");
assert.equal(dByKey["lame-solaire"].catalogue.validation_type_degats.valeur,"Tranchant");
assert.equal(dByKey["lame-solaire-lourde"].catalogue.validation_type_degats.valeur,"Tranchant");
assert.equal(dByKey["lame-solaire"].catalogue.degats_elementaires_valides,"1d6 Feu");
assert.equal(dByKey["lame-solaire-lourde"].catalogue.degats_elementaires_valides,"1d8 Feu");
// v0.1.33 — Mains, critique et encombrement : valeurs MJ et calibrage comparatif sourcé.
const expectedBlades={"lame-courte":["1","1"],"lame-courte-de-fosse":["1","1"],"lame-silencieuse":["1","1"],"lame-inquisition":["2","2"],"lame-solaire":["1","1"],"lame-solaire-lourde":["2","2"]};
for(const [key,[hands,enc]] of Object.entries(expectedBlades)){
 const blade=dByKey[key];
 assert.ok(blade,key);
 assert.equal(blade.props.H0D_Arme_Mains,hands);
 assert.equal(blade.props.H0D_Arme_Encombrement,enc);
 assert.equal(blade.props.H0D_Arme_Critique_Seuil,"20");
 assert.equal(blade.props.H0D_Arme_Critique_Multiplicateur,"2");
 assert.equal(blade.catalogue.pret_pour_builder,true);
 assert.ok(blade.catalogue.validation_mains_critiques_encombrement.references_existantes);
}

assert.equal(defs.find(d=>d.key==="lame-masquee").catalogue.alias.includes("Couteau de contrat dissimulé"),true);
assert.equal(lamesConsolidees.principes.regle_armes_elysium.statut,"Conservé comme contrainte de consolidation, pas encore automatisé.");
for(const d of lamesConsolidees.definitions){
  assert.equal(d.props.H0D_Arme_Categorie,"melee");
  assert.equal(d.props.H0D_Arme_Carac_Attaque,"aucune");
  assert.equal(d.props.H0D_Arme_Carac_Degats,"FOR");
  assert.equal(d.props.H0D_Arme_Mode_Munition,"Aucune");
  assert.equal(d.props.H0D_Arme_Consommation_Munition,"0");
  assert.equal(d.props.H0D_Arme_Portee,"0");
  assert.equal(d.catalogue.pret_pour_builder,true);
}
for(const key of ["lame-solaire","lame-solaire-lourde"]){
  const d=dByKey[key];
  const energetic=Object.values(d.props.H0D_Arme_Traits_Table).find(row=>row.H0D_Arme_Trait_Perso==="Énergétique");
  assert.ok(energetic,key+" doit afficher son trait Énergétique");
  assert.equal(energetic.H0D_Arme_Trait_Type,"autre");
  assert.ok(d.props.H0D_Arme_Effet_Special.includes("Feu"));
}


// v0.1.34 — Les armes restent hors stock, mais leur génération manuelle n'est plus bloquée.
const expectedKeys=["lame-courte","lame-courte-de-fosse","lame-silencieuse","lame-inquisition","lame-solaire","lame-solaire-lourde"];
for(const key of expectedKeys){
 const d=dByKey[key];
 assert.equal(d.catalogue.statut,"validee_mj_generation_manuelle");
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.equal(d.catalogue.generable_stock_aleatoire,false);
 assert.equal(d.catalogue.prix_ressources,null);
 assert.equal(d.props.H0D_Arme_Cout,"");
 assert.equal(d.props.H0D_Arme_Bonus_Attaque,"0");
 assert.equal(d.props.H0D_Arme_Bonus_Degats,key==="lame-courte-de-fosse"?"1":"0");
 assert.equal(d.props.H0D_Arme_Equipee,false);
 assert.equal(d.props.H0D_Arme_Active,false);
 assert.equal(d.props.H0D_Arme_Mode_Munition,"Aucune");
 assert.equal(d.props.H0D_Arme_Origine,d.origin);
 assert.ok(d.props.H0D_Arme_Notes.includes("Génération manuelle MJ"));
}
assert.equal(dByKey["lame-solaire"].props.H0D_Arme_Element,"Feu");
assert.equal(dByKey["lame-solaire-lourde"].props.H0D_Arme_Element,"Feu");
assert.equal(dByKey["lame-solaire"].catalogue.degats_elementaires_valides,"1d6 Feu");
assert.equal(dByKey["lame-solaire-lourde"].catalogue.degats_elementaires_valides,"1d8 Feu");

// v0.1.35 — Trois armes historiques structurées, générables pour le MJ et exclues des stocks.
const nouvellesMelee=load("data/catalogue-armes-historiques-v1.json");
assert.equal(nouvellesMelee.version,"0.1.37");
const expectedNouvelles={"lance-courte":["1d6","0","Perforant","1"],"hache-ferraille":["1d6","1","Tranchant","1"],"dague-rituelle":["1d4","1","Perforant","0"]};
assert.deepEqual(nouvellesMelee.definitions.filter(d=>Object.hasOwn(expectedNouvelles,d.key)).map(d=>d.key),Object.keys(expectedNouvelles));
for(const d of nouvellesMelee.definitions.filter(d=>Object.hasOwn(expectedNouvelles,d.key))){
  const [deg,bonus,type,charge]=expectedNouvelles[d.key];
  assert.equal(d.kind,"weapon");
  assert.equal(d.templateKey,"item-arme");
  assert.equal(d.props.H0D_Arme_Degats,deg);
  assert.equal(d.props.H0D_Arme_Bonus_Degats,bonus);
  assert.equal(d.props.H0D_Arme_Type_Degats,type);
  assert.equal(d.props.H0D_Arme_Encombrement,charge);
  assert.equal(d.props.H0D_Arme_Mains,"1");
  assert.equal(d.props.H0D_Arme_Critique_Seuil,"20");
  assert.equal(d.props.H0D_Arme_Critique_Multiplicateur,"2");
  assert.equal(d.props.H0D_Arme_Carac_Degats,"FOR");
  assert.equal(d.props.H0D_Arme_Mode_Munition,"Aucune");
  assert.equal(d.props.H0D_Arme_Consommation_Munition,"0");
  assert.equal(d.props.H0D_Arme_Cout,"");
  assert.equal(d.catalogue.prix_ressources,null);
  assert.equal(d.catalogue.pret_pour_builder,true);
  assert.equal(d.catalogue.visible_au_stock_standard,false);
  assert.equal(d.catalogue.generable_stock_aleatoire,false);
  assert.ok(d.catalogue.references_source.length>0);
  assert.ok(d.catalogue.normalisation_template);
}

// v0.1.36 — Tarification de Brok : 15 composantes auparavant sans prix, valeur de troc inchangée.
const artefactsBrok=load("data/catalogue-objets-artefacts.json");
const nouveauxPrixBrok={
 "batterie-vide":1,"canon-de-ravager-intact":20,"circuit-brule":1,"faisceau-de-fibres-intactes":1,
 "generateur-de-bouclier":10,"generateur-furtif-de-stalker":10,"lentille-rayee":1,"noyau-lourd":20,
 "noyau-moyen":10,"petit-noyau-de-machine":5,"plaque-de-machine-propre":1,"radar-de-scrapper-intact":5,
 "reservoir-blaze-intact":10,"reservoir-de-fluide-intact":2,"il-de-watcher-intact":5
};
assert.equal(Object.keys(nouveauxPrixBrok).length,15);
const pricedBrok=artefactsBrok.definitions.filter(d=>d.catalogue?.calibrage_prix_brok?.date==="2026-12-09");
assert.equal(pricedBrok.length,15);
for(const item of pricedBrok){
 assert.ok(Object.hasOwn(nouveauxPrixBrok,item.key),"Nouvelle référence inattendue : "+item.key);
 const price=nouveauxPrixBrok[item.key];
 assert.equal(item.kind,"resource");
 assert.equal(item.catalogue.disponibilite.brok,"oui");
 assert.equal(item.catalogue.prix_ressources.base,price);
 assert.equal(item.catalogue.prix_ressources.texte,String(price));
 assert.deepEqual(item.catalogue.prix_ressources.supplements,{});
 assert.equal(item.catalogue.valeur_troc.base,price);
 assert.equal(Number(item.props.H0D_Ressource_Valeur_Unitaire),price);
 assert.equal(item.catalogue.calibrage_prix_brok.prix_unitaire_ressources,price);
 assert.equal(item.catalogue.visible_au_stock_standard,true);
}
assert.equal(artefactsBrok.definitions.filter(d=>d.kind==="resource"&&d.catalogue?.disponibilite?.brok==="oui"&&d.catalogue?.prix_ressources===null).length,0);

// v0.1.37 — Quatre armes à distance ; critique MJ de 19–20/×3 pour trois seulement.
const expectedDistance={
 "arbalete-legere":{deg:"1d6",bonus:"0",portee:"20",crit:["19","3"],mains:"1",enc:"1",mode:"Chargeur",munition:"Carreau",recharge:"Mouvement",max:"1",stat:"aucune"},
 "arc-tribal":{deg:"1d6",bonus:"0",portee:"12",crit:["19","3"],mains:"2",enc:"1",mode:"Direct",munition:"Fleche",recharge:"Libre",max:"0",stat:"aucune"},
 "fronde":{deg:"1d4",bonus:"1",portee:"9",crit:["20","2"],mains:"1",enc:"0",mode:"Chargeur",munition:"Projectile",recharge:"Mouvement",max:"1",stat:"FOR"},
 "arc-court":{deg:"1d6",bonus:"1",portee:"15",crit:["19","3"],mains:"2",enc:"1",mode:"Direct",munition:"Fleche",recharge:"Libre",max:"0",stat:"aucune"}
};
assert.equal(nouvellesMelee.definitions.length,7);
for(const [key,c] of Object.entries(expectedDistance)){
 const d=nouvellesMelee.definitions.find(x=>x.key===key);
 assert.ok(d,key);
 assert.equal(d.props.H0D_Arme_Categorie,"distance");
 assert.equal(d.props.H0D_Arme_Degats,c.deg);
 assert.equal(d.props.H0D_Arme_Bonus_Degats,c.bonus);
 assert.equal(d.props.H0D_Arme_Portee,c.portee);
 assert.equal(d.props.H0D_Arme_Critique_Seuil,c.crit[0]);
 assert.equal(d.props.H0D_Arme_Critique_Multiplicateur,c.crit[1]);
 assert.equal(d.props.H0D_Arme_Mains,c.mains);
 assert.equal(d.props.H0D_Arme_Encombrement,c.enc);
 assert.equal(d.props.H0D_Arme_Type_Munition,c.munition);
 assert.equal(d.props.H0D_Arme_Mode_Munition,c.mode);
 assert.equal(d.props.H0D_Arme_Consommation_Munition,"1");
 assert.equal(d.props.H0D_Arme_Recharge,c.recharge);
 assert.equal(d.props.H0D_Arme_Munitions_Max,c.max);
 assert.equal(d.props.H0D_Arme_Carac_Degats,c.stat);
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.equal(d.catalogue.generable_stock_aleatoire,false);
 assert.equal(d.catalogue.prix_ressources,null);
 assert.equal(d.props.H0D_Arme_Cout,"");
 assert.equal(d.catalogue.valeurs_source.critique,"20/×2"); // Source antérieure, pas critique actuel.
 assert.ok(d.catalogue.references_source.length>0);
 assert.ok(d.catalogue.normalisation_template);
}
for(const key of ["arbalete-de-poignet","arc-de-chasse-renforce","fronde-de-chasse"]){
 const d=defs.find(x=>x.key===key);
 assert.ok(d && !d.catalogue.etiquettes?.includes("arme_historique_2026_12_09"));
}

// v0.1.38 — Trois objets de joueurs simplifiés : champs CSB, effets, charges et restrictions.
const objetsJoueurs=load("data/catalogue-objets-joueurs-v1.json");
assert.equal(objetsJoueurs.version,"0.1.38");
assert.equal(objetsJoueurs.definitions.length,3);
const objetsAttendus={
 "ceinture-de-soin-helix":{nom:"Ceinture de soin de Helix",type:"Kit",usages:"3",charge:"1",extraits:["Action standard","1d6 PV","stabiliser automatiquement"]},
 "pendentif-femme-en-blanc":{nom:"Pendentif de la Femme en Blanc",type:"Divers",usages:"0",charge:"0.25",extraits:["+2 circonstanciel","Culte du Renouveau"]},
 "bonbonne-combustible-torche":{nom:"Bonbonne de combustible",type:"Outil",usages:"3",charge:"1",extraits:["torche improvisée","éclairer","arme improvisée légère"]}
};
assert.deepEqual(objetsJoueurs.definitions.map(d=>d.key),Object.keys(objetsAttendus));
for(const d of objetsJoueurs.definitions){
 const x=objetsAttendus[d.key];
 assert.equal(d.name,x.nom);
 assert.equal(d.kind,"object");
 assert.equal(d.templateKey,"item-objet");
 assert.equal(d.props.H0D_Objet_Type,x.type);
 assert.equal(d.props.H0D_Objet_Utilisations,x.usages);
 assert.equal(d.props.H0D_Objet_Utilisations_Max,x.usages);
 assert.equal(d.props.H0D_Objet_Charge_Unitaire,x.charge);
 assert.equal(d.props.H0D_Objet_Quantite,"1");
 assert.equal(d.props.H0D_Objet_Actif,false);
 assert.equal(d.props.H0D_Objet_Valeur,"0"); // Technique, PAS un tarif d'achat.
 assert.equal(d.catalogue.prix_ressources,null);
 assert.equal(d.catalogue.valeur_troc,null);
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.equal(d.catalogue.generable_stock_aleatoire,false);
 assert.ok(d.catalogue.etiquettes.includes("objets_joueurs_2026_12_18"));
 assert.equal(d.catalogue.regles_manuel,true);
 for(const excerpt of x.extraits)assert.ok(d.props.H0D_Objet_Effet.includes(excerpt),d.key+" : "+excerpt);
}
assert.equal(objetsJoueurs.definitions[0].catalogue.destinataire_prevu,"Helix");
assert.equal(objetsJoueurs.definitions[1].catalogue.destinataire_prevu,null);
assert.equal(objetsJoueurs.definitions[2].catalogue.destinataire_prevu,null);
for(const key of ["trousse-de-soins-tribale","talisman-de-route","torche-chimique-antique"]){
 assert.ok(defs.some(d=>d.key===key),"Référence canonique proche disparue : "+key);
}

// v0.1.39 — Matériaux spéciaux validés : inventaire, économie, effets et exclusions.
const specialMaterials=load("data/catalogue-materiaux-speciaux.json");
const expectedMaterials={
  "bois-de-nanomachines": [
    "Autre",
    5,
    0.5,
    "Rare"
  ],
  "fibres-contractiles": [
    "Fibre",
    5,
    0.25,
    "Rare"
  ],
  "roche-filtrante": [
    "Autre",
    4,
    1,
    "Rare"
  ],
  "gel-hydroretenteur": [
    "Fluide",
    4,
    0.5,
    "Rare"
  ],
  "ceramique-thermoregulatrice": [
    "Plaque",
    5,
    0.5,
    "Rare"
  ],
  "alliage-a-memoire-de-forme": [
    "Plaque",
    5,
    1,
    "Rare"
  ],
  "resine-cicatrisante": [
    "Autre",
    5,
    0.25,
    "Rare"
  ],
  "verre-photosensible": [
    "Antique",
    5,
    0.5,
    "Rare"
  ],
  "fibres-amortissantes": [
    "Fibre",
    5,
    0.25,
    "Rare"
  ],
  "plastracier-blanc": [
    "Plaque",
    10,
    0.5,
    "Ancien"
  ]
};
assert.equal(specialMaterials.version,"0.1.39");
assert.deepEqual(specialMaterials.definitions.map(d=>d.key),Object.keys(expectedMaterials));
assert.equal(ressourcesByKey.size,68);
for(const d of specialMaterials.definitions){
 const [type,troc,charge,rarete]=expectedMaterials[d.key];
 assert.equal(d.kind,"resource");
 assert.equal(d.templateKey,"item-ressource");
 assert.equal(d.tier,1);
 assert.equal(d.props.H0D_Ressource_Type,type);
 assert.equal(d.props.H0D_Ressource_Qualite,"Rare");
 assert.equal(d.props.H0D_Ressource_Quantite,"1");
 assert.equal(Number(d.props.H0D_Ressource_Valeur_Unitaire),troc);
 assert.equal(Number(d.props.H0D_Ressource_Charge_Unitaire),charge);
 assert.equal(d.catalogue.rarete,rarete);
 assert.equal(d.catalogue.valeur_troc.base,troc);
 assert.equal(d.catalogue.prix_ressources,null);
 assert.equal(d.catalogue.visible_au_stock_standard,false);
 assert.equal(d.catalogue.generable_stock_aleatoire,false);
 assert.equal(d.catalogue.pret_pour_builder,true);
 assert.ok(Object.values(d.catalogue.disponibilite).every(x=>x==="indisponible"));
 assert.equal(d.catalogue.regles_manuel,true);
 assert.equal(d.catalogue.bonus_personnage_au_transport,false);
 assert.equal(d.props.H0D_Ressource_Trait_Actif,false);
 assert.deepEqual(d.props.H0D_Ressource_Traits_Table,{});
 assert.ok(d.catalogue.effet_artisanat && d.catalogue.evolution_echo.statut==="pistes_a_debloquer_non_finalisees");
 assert.ok(!d.catalogue.fabrication && !d.catalogue.etiquettes.includes("fabrication_validee"));
}
const matKey=key=>specialMaterials.definitions.find(d=>d.key===key);
const nanoWood=matKey("bois-de-nanomachines");
assert.equal(nanoWood.originKey,"zone-auster");
for(const s of ["instantanée","mémoire de forme","enlèvement de matière","aucune reconstruction"]) assert.ok(nanoWood.props.H0D_Ressource_Notes.toLowerCase().includes(s.toLowerCase()),s);
assert.ok(nanoWood.props.H0D_Ressource_Usage.includes("flèches impossible"));
assert.equal(matKey("fibres-contractiles").catalogue.propriete_artisanat.valeur,2);
assert.equal(matKey("gel-hydroretenteur").catalogue.propriete_artisanat.valeur,1);
assert.deepEqual(matKey("ceramique-thermoregulatrice").catalogue.propriete_artisanat.options,["ResistanceFeu","ResistanceGel"]);
assert.equal(matKey("ceramique-thermoregulatrice").catalogue.propriete_artisanat.choix_unique,true);
assert.equal(matKey("resine-cicatrisante").catalogue.propriete_artisanat.cout_unites,1);
assert.equal(matKey("fibres-amortissantes").catalogue.propriete_artisanat.type_degats,"Contondant");
assert.equal(matKey("fibres-amortissantes").catalogue.propriete_artisanat.valeur,1);
const plastracier=matKey("plastracier-blanc");
assert.equal(plastracier.props.H0D_Ressource_Trait_Effet,"DEF");
assert.equal(plastracier.props.H0D_Ressource_Trait_Valeur,"1");
assert.equal(plastracier.catalogue.propriete_artisanat.maximum_par_armure,1);
const composantBlanc=defs.find(d=>d.key==="composant-blanc-elysium");
assert.equal(composantBlanc.name,"Composant blanc ELYSIUM");
assert.equal(composantBlanc.catalogue.valeur_troc.base,10);
assert.equal(composantBlanc.props.H0D_Ressource_Charge_Unitaire,"0.5");
assert.ok(!composantBlanc.catalogue.etiquettes.includes("materiaux_speciaux_2026_12_18"));
for(const p of index.stocks) assert.ok(load(p).offres.every(o=>!Object.hasOwn(expectedMaterials,o.reference)));
console.log("OK — 10 matériaux spéciaux : troc, charge, effets manuels, aucun stock et aucune fusion du composant blanc.");
