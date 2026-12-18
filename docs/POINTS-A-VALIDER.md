## Trois objets simplifiés pour les PJ — v0.1.38 (18 décembre 2026)

- **Ceinture de soin de Helix** : 3 charges ; 1 action standard pour **1d6 PV OU stabilisation automatique** d'une cible mourante, sur soi-même ou un allié adjacent. Aucune macro ni jet de Soins ajouté. Réapprovisionnement médical possible ; coût et composants exacts **non fixés**. Objet destiné à Helix, sans attribution automatique.
- **Pendentif de la Femme en Blanc** : symbole stylisé, **+2 circonstanciel** aux interactions / identifications liées au symbole ou au Culte du Renouveau quand le contexte l'autorise. Aucune preuve d'appartenance, aucun pouvoir surnaturel ni révélation sur l'identité de la Femme en Blanc ; provenance inconnue.
- **Bonbonne de combustible** : 3 charges, transformable en torche ; éclairage, embrasement d'objets inflammables, arme improvisée légère. Durée de flamme, temps de transformation, type de combustible et dégâts éventuels **non définis** et gérés par le MJ.
- Les trois nouveaux objets sont créables manuellement via Equipment Builder, hors stocks standard et aléatoires ; prix, valeur de troc, rareté, recettes et distribution marchande inconnus. Les valeurs techniques de charge unitaire 1 / 0,25 / 1 sont des **calibrages pour le template**, pas des valeurs historiques.
- Aucun doublon avec Trousse de soins tribale, Talisman de route ou Torche chimique antique ; aucun changement à ces fiches.
- Si une tarification ou un usage automatisé est demandé plus tard, l'arbitrer **sans** introduire de prix 0 ni altérer les stocks existants.

## Quatre armes à distance intégrées — v0.1.37 (9 décembre 2026)

- **Décision MJ** : `arbalete-legere`, `arc-tribal`, `arc-court` ont désormais critique **19–20/×3**. `fronde` reste **20/×2**. Ne pas modifier par analogie les arcs/arbalètes déjà présents dans le Catalogue.
- Quatre références distinctes issues de l'ancien Builder, avec portées documentées **20 m, 12 m, 9 m, 15 m** dans cet ordre. Aucune fusion nominale avec `arbalete-de-poignet`, `arc-de-chasse-renforce` ou `fronde-de-chasse`.
- Munitions harmonisées : Arbalète légère = `Carreau`/Chargeur, arcs = `Fleche`/Direct, Fronde = `Projectile`/Chargeur (avec FOR aux dégâts). Consommation 1 munition par attaque, recharges calées sur les références existantes.
- Arcs historiques passés à 2 mains et charge 1 ; arbalète 1 main et charge 1 ; fronde 1 main et charge 0. Comparaisons indiquées dans chaque fiche.
- Les **+1 historiques** de la Fronde et de l'Arc court sont conservés sans preuve de leur origine (arme ou bonus de PNJ) : arbitrage éventuel ultérieur, **non bloquant** pour la génération manuelle MJ.
- Les différentes portées PNJ à 18 m restent celles des actions NPC ; ne pas assimiler sans preuve une arbalète pliable 18 m à l'Arbalète légère historique 20 m ou un Arc court de guetteur à 18 m à l'Arc court historique 15 m.
- Pas de prix ni de recettes inventés ; quatre références `pret_pour_builder:true` mais `visible_au_stock_standard:false` et `generable_stock_aleatoire:false`.

## Brok — tarifs de 15 composants complétés (v0.1.36, 9 décembre 2026)

- Les 15 références `kind:resource` dont `disponibilite.brok="oui"` et `prix_ressources:null` ont désormais un prix de référence en ressources, calibré sur leur **valeur de troc déjà validée** et sur les **5 correspondances vérifiables prix/troc** parmi les 7 ressources déjà tarifées dans le même catalogue.
- Tarifs : 5 composants à **1**, 1 à **2**, 3 à **5**, 4 à **10**, 2 à **20**. Correspondance exacte dans `data/catalogue-objets-artefacts.json`, champ `catalogue.calibrage_prix_brok`.
- **Économie inchangée** : ni nouvelle valeur de troc, ni commission de revente, ni conversion des jetons de Senn, ni modification du prix des autres équipements.
- **Reste à déterminer au besoin** : quantités réelles en rayon chez Brok, conditions de réservation/commande des pièces rares et éventuels plafonds de vente. Ne pas traiter la disponibilité catégorielle comme un stock illimité.
- L'audit économique figé du 8 novembre conserve ses chiffres **historiques** ; les tests corrigent seulement les compteurs d'état courant (-15 tarifs manquants).

## Lot de trois armes historiques — v0.1.35 (7 décembre 2026)

- Trois références nouvelles `lance-courte`, `hache-ferraille`, `dague-rituelle` dans `data/catalogue-armes-historiques-v1.json`, accessibles par génération MJ et **jamais en stock standard ni aléatoire**.
- Formules sources préservées : Lance courte 1d6 Perforant ; Hache de ferraille 1d6+1 Tranchant ; Dague rituelle 1d4+1 Perforant. Les +1 historiques sont conservés dans le champ bonus des fiches de génération, avec provenance explicite **à vérifier** (arme ou bonus de PNJ). En jeu, la FOR normale de mêlée suit le canon H0D.
- Encombrement : Lance courte 1, Hache de ferraille 1, Dague rituelle 0, par comparaison avec les références Catalogue.
- Aucune association nominale avec la Lance de chasse courte, la Hache de chasse ou la Lame rituelle.
- Prix, recettes, disponibilité des marchands : non déterminés. Le champ `H0D_Arme_Cout` est vide, pas à zéro.
- Le prochain lot classé par priorité dans `docs/AUDIT-ARMES-2026-12-07.md` porte sur quatre armes à distance et leurs munitions.

## État actuel des six lames — v0.1.34 (7 décembre 2026)

- **Les six lames sont générables manuellement** par Equipment Builder : `pret_pour_builder:true`. Ne pas les maintenir bloquées pour des prix, recettes ou alimentations inconnus.
- Toujours hors stock standard et hors tirage aléatoire : `visible_au_stock_standard:false`, `generable_stock_aleatoire:false`. Prix de ressources `null`, champ Coût vide — jamais une valeur gratuite déduite.
- Effets Feu des deux lames solaires appliqués manuellement. Coût énergétique, cellules et recharge éventuels : **non fixés** ; ils n'empêchent pas de créer une lame utilisable par le MJ.
- À rapprocher ultérieurement : l'action PNJ Lame courte de fosse (1d6+1) face à la définition canonique (1d8+1), et la mention « lame ou hallebarde » de l'Inquisiteur. Aucune action PNJ n'est réécrite.
- Les passages antérieurs ci-dessous étaient des **états historiques** avant le déblocage.

# Points explicitement laissés à valider

Ces décisions ne doivent PAS être tranchées par le module, car les sources ne les fixent pas ou des versions plus récentes des templates existent.

1. Coûts en ressources des douze objets exclusifs de Senn : **inconnus**.
2. Valeur variable d'une pièce rare : conserver une fourchette, ne pas en tirer un prix fixe.
3. Épaulières de route : -1 dégâts **une seule fois avant la fin du Prologue**, sans bonus permanent de DEF ; valorisation possible 2 PM.
4. Genouillères : +1 narratif dans un contexte pertinent, ou 1 PM + 1 FS ; prix **1 à 2 jetons** selon la négociation, sans arbitrage automatique.
5. Cape de poussière renforcée / Cape de voyage du Builder : rapprochement possible, mais aucun bonus chiffré commun validé.
6. Lentille fissurée / lentille rayée : l'équivalence de stock reste à confirmer.
7. Rations épicées P-03 / rations 2 jours : la durée exacte des rations épicées n'est pas précisée.
8. Flèches renforcées : leur bonus de combat précis n'est pas défini dans le Compendium PDF fourni.
9. Prix et recettes des 28 armes de faction intégrés par calibrage Commerce v2 (et non présents dans le Compendium). L'Arc tribal déjà dans le Builder attend sa correction de portée à 12 m ; d'autres équipements restent à rapprocher.
10. Module de visée commercial / Viseur du Chasseur validé : ne pas fusionner sans décision MJ.
11. Modification technique des armes CSB et application automatique des quatre fabrications : hors périmètre.
12. Quantités de Senn non spécifiées : `null` signifie **inconnu**, pas stock illimité.

## Sources directes

- `Zero_Dawn_Commerce_v2(1).pdf` p.1 à 4.
- `Fiche_MJ_Prologue_3_Preparatifs_du_Sud(1).pdf` p.5.
- `Compendium_Foundry_Armes_Armures_Zero_Dawn-1.pdf` p.3.
- Décisions de campagne : Pointe du Prédateur, Veilleur du Scrapper, Viseur du Chasseur, Capsules incendiaires.

Voir aussi la liste `a_valider` conservée dans `data/catalogue-objets-artefacts.json`.


## Armures — v0.1.1

- La résistance Choc +2 du harnais de dompteur était provisoire ; elle n'est pas activée.
- La Veste de récupérateur itinérant conserve un malus indicatif de 0, en attente de bilan.
- Vitesse, DEX maximum et prérequis de Force des tableaux historiques sont uniquement mentionnés dans les descriptions.
- Pillards Rouges : casques, tassettes et genouillères dans les assemblages de base, sans cumul défensif. Pièces exceptionnelles à effets particuliers reportées.
- HELIOS, ELYSIUM et Culte du Renouveau V1/V2 réservés à une validation ultérieure.
- Les 18 prix d'armures de factions principales sont validés en v0.1.9 ; les recettes détaillées de fabrication restent inconnues.


## Culte du Renouveau V1/V2 (v0.1.2)

- Les 7 armures/protections sont enregistrées dans le Catalogue. Les Élus de Zalem relèvent du Bestiaire et n'ont **aucune référence item-armure**.
- Greffés : Enc. 2 pour les blindages léger et lourd ; vitesse respectivement −1,5 m et −3 m ; cette vitesse n'est pas automatisée par le Builder actuel.
- L'exo-armure des Inquisiteurs annule la charge effective, les malus et le ralentissement des greffes. Ni Force ni capacité de transport accrue ne sont accordées.
- Les fiches de blindages greffés sont utilisables comme références dans le Builder mais **ne sont pas des objets portable standard**. `generable_stock_aleatoire` est informatif, sans filtre automatique au sein du Builder v0.1.1.
- Un ralentissement additionnel pour le Zélote n'est pas automatisé ; l'ancien compendium documente 7,5 m comme vitesse indicative.
- Recettes, coûts et disponibilité dans le commerce : non définis (jamais gratuits).


## Forge ECHO / HelioSium (v0.1.3)

- Pour les quinze plans d'armures ECHO : fixer DEF totale, encombrement, malus, spécialité chiffrée, composants et coût/recette à chaque palier +1/+2/+3.
- Le sens exact du +1/+2/+3 est un palier de perfectionnement ; pas un bonus total de DEF connu à appliquer dans le template.
- Pour les quatre plans de modules énergétiques : définir bouclier (capacité, recharge), résistance élémentaire (niveau, élément), plaques mouvantes (interception), assistance IA (bonus, contraintes), ainsi que nombre d'emplacements et cumul.
- Phase 2 de la Forge ECHO : les trois noyaux Griffe, Œil, Soleil Brisé conditionnent l'accès, mais Foundry ne les suit pas automatiquement ; activation de l'offre par le MJ.
- L'armure blanche HelioSium relève de l'Acte V ; régénération et confusion sont enregistrées comme règles descriptives, pas des automatismes CSB/Builder.
- Une procédure future est nécessaire pour rendre les plans ECHO importables lorsque leurs valeurs ont été validées, sans permettre l'apparition de prototypes incomplets dans les stocks.
- La phase 2 du boss HelioSium par fusion de Machines Blanches est une idée validée comme piste, pas une création d'équipement.


## Objets caravaniers (validation v0.1.4)

- Les sept objets et leurs sept recettes sont validés par le MJ ; aucun coût,
  DD ou effet de cette série n'attend encore son accord.
- Les effets tactiques restent manuels dans le Builder et dans Foundry :
  couvert, décrochage, grappin de sauvetage, leurre, largage, amortissement et fouille.
- Si les règles de poursuite sont développées, les DD du crochet de sauvetage
  pourront être revus au cas par cas, sans remettre en cause l'approbation de ses valeurs actuelles.
- Aucun des sept objets n'a été inséré dans les 21 offres du stock fixe Senn P-03.


## Armes de faction — v0.1.5

- Les 28 armes et leurs recettes sont intégrées au Catalogue.
- Traction (Vigueur DD 15, 3 m), renversement (Vigueur DD 15) et
  entrave légère lance-câble (Réflexes DD 14, -3 m, un round) :
  valeurs indicatives d'arbitrage, non entièrement ratifiées, non automatisées.
- Chaîne-crochet jusqu'à 9 m : proposition ; fouet électrique 6 m : validé.
- Surcharge volontaire des armes pillardes : aucun bonus, coût ou
  risque chiffré validé ; ne rien déclencher en usage normal.
- Double réserve flèche + énergie des arcs à suivi manuel et bascule
  d'effet physique/énergétique manuelle.
- Arc tribal reste à corriger dans Equipment Builder : portée 12 m.
  Ce Catalogue ne modifie pas la définition Builder de même clé.
- 15 armes spéciales protégées contre le pont automatique ; attention
  aux stocks aléatoires du Builder après leur import ciblé.
- Les munitions n'ont pas toutes encore de définition Item autonome.
- Pas de modification des 21 offres Senn ; artillerie pillarde lourde hors lot.


## Munitions — v0.1.6

- +1d6/+2d6/+3d6 élémentaires : **manuels** tant que
  `H0D_Objet_Munition_Bonus_Degats` n'accepte pas une expression à dés.
- La valeur unitaire de certains lots est fractionnaire ; le champ
  Foundry entier a 0 (« non renseigné ») mais le prix légal **par lot**
  est `catalogue.prix_ressources.base`.
- Historiquement, `Projectile` regroupait le javelot et les billes de fronde. Depuis le lot **v0.1.26**, les **nouvelles définitions** utilisent une famille dédiée `Javelot`. Les anciennes fiches Foundry doivent être migrées **explicitement** : l'installation ne remplace pas les valeurs déjà enregistrées. Les billes demeurent `Projectile`.
- Choc sur machine : uniquement module scanné/exposé/détachable ;
  pas de décrochage automatique. Application d'état manuelle.
- Un fluide correct est nécessaire : Blaze référencé pour Feu,
  fluide-elementaire générique pour les trois autres substances.
- Paliers II et III protégés du pont standard ; imports ciblés MJ.
- Stock Senn de 21 offres et demi-lot x5 de flèches renforcées inchangés.
- Les anciennes capsules incendiaires +1d4 restent une recette distincte.
- Chargeurs, câbles, filets, cordes-harpons seront traités séparément.

## Économie — v0.1.9
- Tarifs des 18 armures des factions principales : validés ; matériaux requis inclus dans les coûts.
- Même principe de pondération matérielle pour armes et pièges, sans changer leurs prix validés.
- Jetons non convertibles depuis les ressources ; les Caravanes Libres peuvent les accorder en récompense d'aide apportée. Le repère 1 jeton ≈ 2 ressources est indicatif.
- À préciser : compositions exactes des recettes, prix des objets artisanaux, protections du Renouveau et plans ECHO.

## Rapprochement des lames — v0.1.29

- Six fiches partiellement consolidées et indexées dans `data/catalogue-armes-consolidees.json`, toutes `pret_pour_builder:false` (aucune génération d'Item à partir de champs incomplets).
- Alias de `lame-masquee` : `Couteau de contrat dissimulé` (une seule référence canonique).
- `Lame courte de fosse` : validation MJ 1d8+1 tranchant ; anciennes actions de PNJ 1d6+1 dans le Faction Builder, écart explicitement suivi, sans migration.
- `Lame d’Inquisition` : dégâts physiques **Tranchant** validés le 7 décembre 2026 ; source « Lame ou hallebarde d'Inquisition » ne prouve pas une équivalence.
- `Lame solaire` / `Lame solaire lourde` : dégâts physiques Tranchant validés par règle générale du 7 décembre 2026, dés Feu retenus ; gestion d'énergie et autres champs CSB non finalisés.
- Principe ELYSIUM : +1d6 électrique sur arme standard, identique pour protocoles 9 et 10, non automatisé.

## Armes — convention technique confirmée (v0.1.30)

- `H0D_Arme v3.0` : pour une arme en catégorie `melee`, `Carac_Attaque=aucune` déclenche la FOR automatiquement (tooltip de la liste de choix). Le bonus aux dégâts physiques est FOR normale selon le canon.
- Les deux lames solaires disposent désormais du trait descriptif `Énergétique` au format `autre` / `Perso`, sans bonus technique en plus du Feu déjà écrit dans l'effet spécial.
- Mains, critiques et encombrements désormais renseignés en v0.1.33 ; restent à contrôler les autres champs CSB, notamment les éventuels détails énergétiques. Toutes les six restent `pret_pour_builder:false`.

## Lame d’Inquisition — type physique validé (v0.1.31)

- `H0D_Arme_Type_Degats = Tranchant`, décision MJ du 7 décembre 2026. Aucun autre champ ou effet modifié.
- Encombrement fixé à 2 par comparaison en v0.1.33. Restent à contrôler les autres caractéristiques CSB encore absentes ; l’ambiguïté « lame ou hallebarde » reste distincte.

## Dégâts physiques des lames — règle générale MJ (v0.1.32)

- **Toutes les armes de type lame sont Tranchantes**, décision MJ du 7 décembre 2026. Pour les fiches du Catalogue : `H0D_Arme_Type_Degats = Tranchant`.
- Huit armes nommées « Lame » indexées dans le Catalogue ont été contrôlées ; les six lames consolidées et les deux lames précédemment intégrées respectent la règle. Les deux lames solaires sont désormais corrigées.
- Les dégâts énergétiques Feu des lames solaires restent des bonus distincts ; rien n'est automatisé.
- Le principe s'applique aux futures lames du chantier de rapprochement, sans toucher aux audits historiques, sans fusion de noms arbitraire et sans présumer d'autres propriétés.

## Lot de finalisation des six lames — v0.1.33

- **Critique des six lames : 20/×2**, décision MJ du 7 décembre 2026.
- **Prise en main** : Lame courte, Lame courte de fosse et Lame silencieuse à une main ; Lame solaire à une main, Lame d’Inquisition et Lame solaire lourde à deux mains (déjà fixées auparavant).
- **Encombrements calibrés avec accord du MJ** : 1 pour chacune des quatre lames à une main, 2 pour les deux lames à deux mains. Références comparatives détaillées dans les fiches ; pas de nouveau trait « Léger » supposé.
- **À poursuivre** : contrôle des champs CSB manquants et des règles énergétiques non fixées. Les six armes restent non générables tant que ce contrôle n'est pas achevé.
