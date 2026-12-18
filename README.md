## v0.1.39 — Dix matériaux spéciaux (18 décembre 2026)

Dix ressources d'artisanat validées par le MJ dans `data/catalogue-materiaux-speciaux.json`, accessibles en création ciblée via H0D Equipment Builder. Toutes hors stock marchand standard et génération aléatoire, de tier 1, avec valeur de troc mais sans prix d'achat standard.

| Matériau | Type | Rareté catalogue | Troc unitaire | Charge unitaire |
|---|---|---|---:|---:|
| Bois de nanomachines | Autre | Rare | 5 | 0,5 |
| Fibres contractiles | Fibre | Rare | 5 | 0,25 |
| Roche filtrante | Autre | Rare | 4 | 1 |
| Gel hydrorétenteur | Fluide | Rare | 4 | 0,5 |
| Céramique thermorégulatrice | Plaque | Rare | 5 | 0,5 |
| Alliage à mémoire de forme | Plaque | Rare | 5 | 1 |
| Résine cicatrisante | Autre | Rare | 5 | 0,25 |
| Verre photosensible | Antique | Rare | 5 | 0,5 |
| Fibres amortissantes | Fibre | Rare | 5 | 0,25 |
| Plastracier blanc | Plaque | Ancien | 10 | 0,5 |

**Effets d'artisanat (MJ) :**
- **Bois de nanomachines** : Autoréparation et mémoire de forme ; aucun bonus de DEF, d'attaque, de dégâts ni soin de PV. Les effets de l'autoréparation sont arbitrés par le MJ.
- **Fibres contractiles** : +2 aux tests de Force directement assistés par un mécanisme utilisant ces fibres, si alimenté ; aucun bonus automatique aux attaques ou aux dégâts.
- **Roche filtrante** : Filtration de certains contaminants de l'eau dans un dispositif compatible. Saturation progressive ; capacité et contaminants précis à définir.
- **Gel hydrorétenteur** : Stockage d'une ration d'eau par unité de matériau hydraté ; à recharger auprès d'une source d'eau.
- **Céramique thermorégulatrice** : Une protection intégrant le matériau reçoit une résistance Feu OU Gel de 1, choix lors de la fabrication, pas les deux simultanément. Aucun effet par simple transport.
- **Alliage à mémoire de forme** : Reprise de la géométrie prédéfinie au seuil thermique d'activation ; seuil non chiffré.
- **Résine cicatrisante** : Une unité consommée colmate une fissure ou répare une détérioration mineure d'un équipement compatible ; aucun soin de PV.
- **Verre photosensible** : Production énergétique faible et recharge lente sous exposition lumineuse ; débit et capacité non définis, aucune recharge automatique.
- **Fibres amortissantes** : Une protection intégrant ces fibres réduit de 1 les dégâts Contondants subis ; aucun effet sur les autres types de dégâts.
- **Plastracier blanc** : +1 DEF pour une armure renforcée par intégration artisanale adaptée ; non cumulable plusieurs fois sur la même armure, aucun bonus par simple transport.

Les traits de ressource sont inactifs à la possession ; les bonus sont à appliquer aux équipements fabriqués par décision MJ, jamais à l'inventaire brut. La céramique propose un choix Feu/Gel, pas deux résistances cumulées. Aucune recette ni variante ECHO jouable n'est ajoutée ; les pistes d'évolution restent documentaires et les origines GAIA/Berceaux non confirmées. Le bois a été découvert dans la zone dégagée par AUSTER ; ses nanomachines restent fonctionnelles après récolte, réparent instantanément les entailles superficielles et ne recréent pas la matière retirée. Le **Composant blanc ELYSIUM** existant (modules spécifiques) reste indépendant du **Plastracier blanc** (revêtement).

Le catalogue actif passe à **298 références, dont 68 ressources, 57 armes et 163 références hors stock standard**. Les 21 offres existantes, 80 fabrications, données historiques et Items existants restent inchangés.

## v0.1.38 — Trois objets simplifiés pour les joueurs (18 décembre 2026)

Trois créations **manuelles MJ** dans `data/catalogue-objets-joueurs-v1.json`, compatibles avec `H0D_Objet v3.0` et H0D Equipment Builder :

- **Ceinture de soin de Helix** (`ceinture-de-soin-helix`) : **3 charges**. Action standard : 1 charge pour rendre **1d6 PV** à soi-même ou une cible adjacente **OU** stabiliser automatiquement une cible mourante. Rechargement par réapprovisionnement médical ; coût et recette non définis.
- **Pendentif de la Femme en Blanc** (`pendentif-femme-en-blanc`) : gravure stylisée ; **+2 circonstanciel** pour les interactions ou identifications directement liées au symbole ou au Culte du Renouveau lorsque pertinent. Pas de sort, de relance, d'activation de réseau ou de révélation sur l'identité de la Femme en Blanc.
- **Bonbonne de combustible** (`bonbonne-combustible-torche`) : **3 charges**. Peut être convertie en **torche improvisée** pour éclairer, enflammer des matières inflammables ou servir d'arme improvisée légère. Dégâts, durée et conversion détaillée non inventés : arbitrage MJ manuel.

Les trois Items sont **distincts** des `trousse-de-soins-tribale`, `talisman-de-route` et `torche-chimique-antique` déjà existants. `pret_pour_builder:true` autorise leur création individuelle, mais `visible_au_stock_standard:false` et `generable_stock_aleatoire:false` les excluent des stocks marchands et tirages aléatoires. Le prix de commerce et la valeur de troc restent `null` ; `H0D_Objet_Valeur:"0"` est le **champ technique du template** et ne signifie pas gratuité. Aucune dotation automatique à l'Actor Helix ou aux PJ.

Les charges unitaires techniques de transport (1 / 0,25 / 1) sont de petits **calibrages de ce lot**, analogues aux autres kits et objets du Catalogue ; pas des données historiques. Les effets et charges sont gérés manuellement par le MJ, sans macro de soin ni bonus Focus automatique. Aucun Item existant n'est écrasé.

La table active compte désormais **288 références**, dont **57 armes** et **153 références hors stock standard**. Les tests de cohérence et le pont de synchronisation Foundry sont mis à jour.

## v0.1.37 — Quatre armes à distance rapprochées du Catalogue (9 décembre 2026)

Le MJ fixe un critique **19–20/×3 pour l'Arbalète légère, l'Arc tribal et l'Arc court** du lot historique, en remplacement de leurs anciens 20/×2. **La Fronde conserve 20/×2.** Aucun autre arc ni aucune autre arbalète du Catalogue existant n'est modifié.

Les quatre fiches ont été ajoutées à `data/catalogue-armes-historiques-v1.json` à partir de l'archive `data/audits/candidats-equipement-externes-2026-11-16.json`, sans fusion avec les autres références canoniques :
- **Arbalète légère** : 1d6 Perforant, portée 20 m, 1 main, encombrement 1, **19–20/×3**, carreaux, chargeur 1, recharge mouvement.
- **Arc tribal** : 1d6 Perforant, portée 12 m, 2 mains, encombrement 1, **19–20/×3**, flèches directes, recharge libre.
- **Fronde** : 1d4+1 Contondant (valeur historique), portée 9 m, 1 main, encombrement 0, **20/×2**, projectiles, chargeur 1, recharge mouvement. **FOR aux dégâts** selon la règle des objets propulsés.
- **Arc court** : 1d6+1 Perforant (valeur historique), portée 15 m, 2 mains, encombrement 1, **19–20/×3**, flèches directes, recharge libre.

En cas de +1 dans l'ancienne formule, le champ CSB sépare le dé et le bonus. Sa provenance exacte (propriété intrinsèque ou éventuel modificateur de PNJ) reste **à arbitrer**, tracée dans chaque fiche, sans modifier les attaques PNJ. Les mains/encombrements/types de munitions/modes/recharges ont été **harmonisés par comparaison** avec les références fonctionnelles du Catalogue ; ce ne sont pas des validations historiques fictives.

Les quatre nouvelles armes sont générables **manuellement par le MJ** (`pret_pour_builder:true`) et **hors commerce/stocks aléatoires**. Prix, recettes, quantités et éventuelles variantes de PNJ restent non définis. Les autres portées des profils PNJ (18 m) ne sont pas remplacées silencieusement.

**Après ce lot : 285 références, dont 57 armes** ; aucun changement des prix Brok, des stocks Senn, ni migration d'Items existants.

## v0.1.36 — Brok : 15 tarifs de composants de récupération (9 décembre 2026)

Le MJ autorise le calibrage des prix manquants de **15 composants disponibles chez Brok**. Leur **valeur de troc était déjà fixée** dans `data/catalogue-objets-artefacts.json`. Sur les sept ressources déjà tarifées dans ce fichier, **cinq possèdent aussi une valeur de troc explicite** ; pour ces cinq références, **prix et valeur de troc coïncident**. Cette convention locale est appliquée aux 15 entrées, sans majoration inventée. Les deux autres ressources déjà tarifées ont une valeur de troc non renseignée, et ne prouvent donc aucune parité.

- Ressources à **1** : batterie vide, circuit brûlé, faisceau de fibres intactes, lentille rayée, plaques métalliques.
- Ressource à **2** : réservoir de fluide intact.
- Ressources à **5** : petit noyau de machine, radar dorsal de Scrapper, œil de Watcher intact.
- Ressources à **10** : générateur de bouclier Shell-Walker, générateur de camouflage Stalker, noyau moyen, réservoir Blaze intact.
- Ressources à **20** : canon de Ravager intact, noyau lourd.

**Champs modifiés seulement** : `catalogue.prix_ressources` sur les 15 composants, métadonnées de traçabilité du calibrage et documentation/tests/version. Aucune valeur de troc, propriété CSB, disponibilité des autres marchands, recette, stock physique, prix en jetons ou autre objet modifiés. **Le prix d'achat égal à la valeur de troc ne devient pas une règle universelle de revente.** Les pièces rares restent soumises à l'inventaire réel choisi par le MJ, même si `disponibilite.brok="oui"` dans le commerce théorique.

## v0.1.35 — Trois armes historiques intégrées pour la génération manuelle MJ (7 décembre 2026)

Le Catalogue contient les fiches distinctes de **Lance courte** (1d6 Perforant), **Hache de ferraille** (1d6+1 Tranchant dans l'ancienne source) et **Dague rituelle** (1d4+1 Perforant dans l'ancienne source). Les références proviennent des 13 armes structurées du `STARTER_CATALOG` historique d'Equipment Builder v0.2.6, conservé dans `data/audits/candidats-equipement-externes-2026-11-16.json`. Les valeurs historiques sont conservées et les champs CSB modernes sont séparés entre dés, bonus et FOR de mêlée.

- Nouvelle table : `data/catalogue-armes-historiques-v1.json`. Les trois entrées sont **créables manuellement** (`pret_pour_builder:true`), mais restent **hors stocks standard et aléatoires** et sans prix, troc ni recette inventés.
- Encombrement : Lance courte **1** (comparaison avec les lances courtes du Catalogue), Hache de ferraille **1** (haches de chasse/récupération), Dague rituelle **0** (couteau de dépeçage et lame rituelle). Aucun trait supplémentaire présumé.
- Les bonus fixes historiques +1 sont enregistrés séparément du dé de base pour le template H0D_Arme. Leur éventuelle provenance comme bonus de personnage n'est **pas tranchée** ; vérifier avant un usage comme propriété générale des objets. Aucune action PNJ existante ne change.
- **Aucune fusion par nom** avec les références `lance-de-chasse-courte`, `hache-de-chasse`, `lame-rituelle-renouveau`.
- Tests actualisés : 281 définitions, 53 armes ; import manuel ciblé, exclusion des stocks et audits historiques intacts.

## v0.1.34 — Six lames désormais générables manuellement (7 décembre 2026)

**Correctif du chantier** : les six lames (Lame courte, Lame courte de fosse, Lame silencieuse, Lame d'Inquisition, Lame solaire, Lame solaire lourde) possédaient déjà les caractéristiques de combat nécessaires, mais le verrou `pret_pour_builder:false` empêchait artificiellement leur génération par Equipment Builder.

Leurs définitions contiennent maintenant des valeurs techniques **neutres** conformes au template `H0D_Arme v3.0` : bonus d'attaque 0, bonus de dégâts 0 sauf Lame de fosse +1 déjà validé, états inactif/non équipé, emplacement PJ, aucune recharge ou munition en mêlée, tableau de traits vide si aucun trait. La case de valeur d'arme est **vide** (pas `0`), et les **prix en ressources restent `null`**. Les bonus et traits de combat validés sont inchangés.

**Les six armes sont désormais `pret_pour_builder:true`** et peuvent être créées individuellement par le MJ avec Equipment Builder, mais restent **`visible_au_stock_standard:false` et `generable_stock_aleatoire:false`**. Elles ne s'ajoutent pas aux offres marchandes ni aux tirages aléatoires. L'effet Feu des lames solaires reste décrit, non automatisé ; aucune consommation de cellule non définie n'est inventée. Aucun Actor, inventaire de joueur ou Item Foundry existant n'est migré ou remplacé automatiquement.

Les précédentes sections v0.1.29 à v0.1.33 décrivent l'état **historique** de ces six armes avant ce déblocage.

## v0.1.33 — Lames : mains, critiques, encombrement (7 décembre 2026)

Le MJ valide un **critique 20/×2 pour les six lames** et **une main pour Lame courte, Lame courte de fosse et Lame silencieuse**. Les autres prises en main (Lame d’Inquisition 2 mains, Lame solaire 1 main, Lame solaire lourde 2 mains) sont conservées.

L'encombrement est calibré avec l'autorisation du MJ à partir des armes canoniques déjà présentes : **1 charge pour les quatre lames à une main ; 2 charges pour les deux grandes lames à deux mains**. Points de comparaison : Hache de récupération (1d8, 1 main, charge 1), Lance de chasse courte (1d8, 1 main, charge 1), Lance de chasse longue (1d10, 2 mains, charge 2, Lourd) et Hache de carcasse (2 mains, charge 2, Lourd). Chaque fiche conserve le détail de ses références de calibrage.

Les six entrées restent **hors stock et non importables** (`pret_pour_builder:false`) en attendant la revue des autres champs CSB et, pour les lames solaires, de la gestion éventuelle de l'énergie. Les dégâts et traits validés restent inchangés ; aucune mise à jour des armes actuellement présentes sur des acteurs Foundry.

## v0.1.32 — Règle générale MJ : toutes les lames sont tranchantes (7 décembre 2026)

**Décision permanente : toutes les armes de type lame infligent des dégâts physiques Tranchant.** Les huit références d'armes contenant « Lame » actuellement indexées dans H0D Catalogue respectent cette règle. Les deux seules fiches dont le type physique était absent, `lame-solaire` et `lame-solaire-lourde`, ont été complétées avec `H0D_Arme_Type_Degats = Tranchant` ; leurs bonus de **+1d6 Feu** et **+1d8 Feu** sont inchangés.

Cette règle servira également lors du rapprochement des futures lames du Faction Builder ou des anciennes entrées auditées. Elle ne modifie ni les données historiques des audits ni les armes d'autres formes ou les actions des PNJ. Les six lames consolidées restent `pret_pour_builder:false` : leurs autres champs techniques et restrictions sont conservés sans supposition.

## v0.1.31 — Lame d’Inquisition : type Tranchant validé (7 décembre 2026)

Le MJ valide **Tranchant** comme type de dégâts physiques de la Lame d’Inquisition. Sa fiche dans `data/catalogue-armes-consolidees.json` indique donc **1d10 Tranchant**, deux mains, trait Lourd, critique 20/×2. Le reste des propriétés demeure inchangé et la fiche reste protégée de l’import automatique ou ciblé tant que ses paramètres non arbitrés manquent.

La mention historique « Lame ou hallebarde d’Inquisition » du Faction Builder reste une ambiguïté documentaire : aucune fusion implicite avec une éventuelle hallebarde. Aucun Actor, stock ni Item Foundry existant n’est modifié.

## v0.1.30 — Paramètres techniques communs des six lames (7 décembre 2026)

- Les six lames consolidées renseignent les conventions déjà définies dans H0D_Arme v3.0 : attaque de mêlée réglée sur `aucune` (FOR appliquée automatiquement), FOR aux dégâts, aucun mode de munition, aucune consommation et portée de base 0 (contact).
- Le trait validé **Énergétique** des deux Lames solaires est maintenant présent dans la table de traits, sous le type CSB `autre` / personnalisé, conformément aux options du Template Manager ; les dégâts Feu restent seulement dans l'effet spécial.
- **Aucune nouvelle propriété de combat ni prix inventé** : encombrements, critiques non spécifiés, mains des armes courtes, types de dégâts physiques encore inconnus et éventuelles alimentations restent à examiner. Les six armes demeurent bloquées pour l'import Builder ; les Items déjà créés dans Foundry ne sont pas modifiés.
- La consolidation des autres armes historiques du Faction Builder reste à poursuivre après ce lot.

## v0.1.29 — Consolidation des armes déjà arbitrées (22 novembre 2026)

Six définitions de lames sont désormais **consultables dans le Catalogue** : `lame-courte` (avec alias « Sabre court de capitaine » / « Lame de route usée »), `lame-courte-de-fosse` (alias « Machette courte »), `lame-silencieuse`, `lame-inquisition`, `lame-solaire` et `lame-solaire-lourde`. La référence existante `lame-masquee` reconnaît désormais l'alias « Couteau de contrat dissimulé », sans créer de doublon.

Ces six fiches sont **partielles** : seules les valeurs déjà arbitrées et les sources des Builders sont conservées ; aucun prix, portée, encombrement ni type de dégâts inconnu n'a été déduit. Elles restent **non importables dans Equipment Builder**, même par import ciblé, jusqu'à complétion de leurs champs CSB. La divergence entre l'ancienne action du Sang-neuf Rouge (1d6+1) et la Lame courte de fosse consolidée (1d8+1) est signalée, sans écraser l'action PNJ.

La règle générale des armes ELYSIUM (+1d6 électrique sur une arme standard, commune aux protocoles 9 et 10) est conservée **comme donnée de rapprochement**, sans créer d'arme fictive ni activer de dégâts automatiques. Aucun inventaire Foundry, stock Senn, recette ou acteur n'est modifié. Détails : [armes consolidées](data/catalogue-armes-consolidees.json).

## v0.1.27 — Décision MJ : Fronde de chasse à 1d6 + FOR (20 novembre 2026)

La référence Catalogue `fronde-de-chasse` inflige désormais **1d6 + FOR contondants** (anciennement 1d4 + FOR). Sa portée de 9 m, ses billes de famille `Projectile`, son mode `Chargeur` et ses paramètres de recharge restent inchangés. Le choix entre `Chargeur` et `Direct` est une question distincte, non tranchée ici. Les fiches d'acteur déjà importées dans Foundry ne sont pas migrées automatiquement : corriger l'arme concernée après sauvegarde. Cette décision ne modifie pas les autres armes utilisant 1d4.

## v0.1.26 — Javelots et billes de fronde séparés (20 novembre 2026)

- Le Javelot de chasse utilise désormais une famille de munition distincte `Javelot` (non compatible avec les billes `Projectile`).
- Nouvelle référence technique `javelot-de-rechange` dans les munitions, avec quantité par défaut d'une unité, **sans prix ni recette inventés**. Référence utilisable à la demande du MJ, absente des stocks marchands et des tirages aléatoires.
- Les fiches Foundry existantes ne sont **pas** corrigées automatiquement : mise à jour explicite des champs `H0D_Arme_Type_Munition` et `H0D_Objet_Munition_Famille` après installation des modèles Arme v2.9 et Objet v3.0.
- Les dégâts et le mode de chargement de la **Fronde de chasse** restent inchangés dans le Catalogue. Les valeurs de Fer-Hom divergent et seront arbitrées séparément.

## v0.1.24 — Conseil de la Dent d'Ambre : 28 équipements audités

Harmonisation de **28 armes et protections** des neuf Maîtres : 26 définitions individuelles référencées dans `data/catalogue-equipements-conseil.json` (dont cinq préexistantes), deux équipements standards partagés (Fronde mécanique de Nerys ; Lance de chasse courte d'Odran), et nouvelle **Lance de chasse longue** générique (1d10, 2 mains, encombrement 2, trait Lourd) sans prix ni recette inventés.

- Armes de mêlée : aucune consommation fictive ; bonus de FOR normal ; Fronde mécanique : DEX à l'attaque et FOR aux dégâts ; Lance de chasse courte : FOR à l'attaque.
- Nerys : protection physique +1 DEF et bouclier énergétique réactif +1 DEF, uniquement si agression détectée. Effet conditionnel MJ, surprise non définie.
- Odran : Choc non létal sur Bâton-câble, sans dégâts électriques additionnels. Jet de résistance, durée et alimentation non définis.
- Sava : composants de machines exploités dans la Fronde mécanique (une pièce par tir, +1d6 Feu/Gel/Choc/Acide si charge adaptée ; pas d'effet persistant).
- Tarek : bouclier lourd selon Template Manager, résistances +1, FOR minimale 14 et pavois déployé au sol donnant −2 au toucher aux adversaires visant les cibles protégées derrière ; temps de déploiement et cumul des protections non définis.
- Déplacements validés : Brok et Kael −1,5 m ; Eron +3 m ; Tarek −1,5 m avec pavois. La fiche Actor suit ces corrections dans Faction Builder.
- Les références personnelles sont hors marché, hors stock aléatoire, sans prix ni recette de fabrication présumés ; pas de changement des objets déjà présents dans les mondes Foundry.

**Limites :** Les effets conditionnels, variations d'énergie et manœuvres restent à appliquer manuellement par le MJ. Aucun automate ni changement de Template Manager requis. Les snapshots des anciens audits restent des documents historiques et ne sont pas réinterprétés comme des imports.

## Conseil — Lance courte de secours d'Eron (cinquième référence validée)

`lance-courte-secours-eron` est une arme distincte, **1d8+1 Perforant**, une main, encombrement 1, critique 20/×2, FOR attaque et dégâts. Trait **Polyvalent (Tranchant)** à valeur 0, sans effet supplémentaire. Eron la garde pour défendre les blessés ; ce n'est pas une amélioration de son rôle de combattant.

Correction parallèle demandée par le MJ : la **Lance de chasse courte** standard conserve 1d8 perforant et son prix/fabrication, mais son type secondaire `polyvalent` est désormais **Tranchant** plutôt que Contondant (ancienne proposition de frapper avec la hampe abandonnée). Les armes déjà présentes dans Foundry ne sont pas migrées automatiquement.

L'arme personnelle d'Eron reste exclue du commerce, hors stock aléatoire et sans prix ni recette inventés.

## Conseil — Bâton de marche d'Eron des Racines (quatrième référence validée)

`baton-de-marche-eron` reprend **strictement** la fiche du Maître des Remèdes, **1d6+1 Contondant**, deux mains, encombrement 1, attaque/dégâts FOR, critique 20/×2, sans nouveau trait ni effet. C'est une arme de marche utilisée uniquement en autodéfense ; Eron n'est pas un combattant, et son avantage modeste est validé par le MJ. Prix, rareté et recette non définis, hors stock standard. État du PNJ (équipé et actif) conservé exclusivement dans Faction Builder.

## Conseil — Tablier de plaques du forgeron de Brok (troisième référence validée)

`tablier-plaques-forgeron-brok` est une **armure distincte** de `cuir-renforce-machine`. Elle conserve la Défense **+3** de la fiche Brok (vs +2 pour le cuir), **encombrement 2**, type armure, zone corps et résistances élémentaires nulles. Elle reprend du Cuir renforcé : malus **−1,5 m de déplacement**, **FOR minimale 14** (règle documentée dans la source et **à contrôler manuellement**, non automatisée en CSB), **3 emplacements d'amélioration**, aucun trait chiffré. La source cuir n'a pas de trait dans `H0D_Armure_Traits_Table` ; aucun bonus ou effet feu n'a été inventé.

L'Item reste réservé au Conseil, exclu des stocks marchands/aléatoires et sans prix ni recette non documentés. Les Items Foundry déjà créés ne sont jamais modifiés automatiquement.

## Conseil — Hache de récupération de Brok (deuxième référence validée)

`hache-de-recuperation-brok` est une arme distincte de la Hache de chasse : **1d8 Tranchant, une main, FOR à l'attaque et aux dégâts, encombrement 1, critique 20/×2**, avec le trait **outil** à valeur **0**. Elle sert aussi au démontage et à la destruction de matériaux, sans bonus automatique créé. Cette arme de Brok est générable via Faction Builder mais **non marchande**, hors stock aléatoire, sans prix ni fabrication inventés. Le Catalogue possède ainsi deux équipements du Conseil validés (Marteau de Brok et Hache de récupération).

## Première incorporation validée du Conseil — Marteau de Brok

Référence `marteau-de-brok` dans `data/catalogue-equipements-conseil.json`. Le marteau de Brok reprend ses caractéristiques d'origine **1d8 Contondant, mêlée, une main, FOR aux attaques et dégâts, encombrement 1, critique 20/×2** avec le trait **outil** (aucun bonus de trait inventé). Nom validé par le MJ : **Marteau de Brok** ; l'ancien nom « Marteau de forge de Brok » reste un alias documentaire.

Cet Item est **générable pour Brok** mais exclu des stocks marchands et aléatoires. Prix, rareté et recette : inconnus ou non définis, jamais `0` ou gratuits. Aucun Item de PJ n'est migré, aucun stock Senn modifié. Les audits historiques demeurent figés pour les candidatures non validées.

## Inventaire des six autres factions — 392 mentions (16 novembre 2026)

L'audit [392 mentions sourcées](data/audits/mentions-equipement-factions-2026-11-16.json) recense exactement **69 profils**, **392 occurrences d'équipement** et **369 intitulés distincts après normalisation**. Le rapprochement strict donne **10 occurrences de nom commun ou d'alias documenté** (contre 9 dans l'audit historique du 8 novembre, après intégration des nouvelles ressources Loot). Ce sont des **candidats de rapprochement**, jamais des équivalences validées.

Chaque occurrence conserve sa faction, son profil, son libellé et sa position dans la liste du profil. Les fichiers source des factions fournissent principalement des **noms**, pas les `props` complètes de l'Item : ce second audit n'invente donc ni type CSB ni propriétés mécaniques.

L'étape suivante sera de confronter ces 392 mentions aux éventuels objets générés par Faction Builder et aux références canoniques, puis de promouvoir uniquement les définitions effectivement validées. Les 49 Items directement structurés des neuf membres du Conseil restent inventoriés [dans le dossier de 82 références](data/audits/candidats-equipement-externes-2026-11-16.json).

## Chantier prioritaire — intégrer les équipements externes (16 novembre 2026)

**Décision MJ : H0D Catalogue est l'unique source de vérité pour les équipements.** Aucun équipement ne doit rester défini indépendamment dans les modules consommateurs une fois sa référence canonique validée.

Premier inventaire conservateur, sans toucher aux objets du monde : [82 candidats externes](data/audits/candidats-equipement-externes-2026-11-16.json), provenant des **33 références** de H0D Equipment Builder v0.2.6 et des **49 Items embarqués** sur les neuf membres du Conseil dans H0D Faction Builder v0.6.10.

- **0 clé exacte** déjà présente au Catalogue ; **3 occurrences de nom potentiellement commun** (Fronde mécanique de Nerys, Lance de chasse courte d'Odran, Fronde mécanique de Sava) ne prouvent aucune équivalence.
- Les autres profils de six factions totalisent **392 mentions historiques** réparties sur 69 profils ; ces mentions font l'objet du dossier [audit initial](data/audits/rapprochement-builders-2026-11-08.json) et doivent être rapprochées avec les `props` des Items générés.
- Les **45 ressources H0D Loot** sont déjà couvertes par le Catalogue (31 nouvelles références, 14 rattachements) ; c'est le modèle technique à reprendre.
- **Chaque candidat** conserve le nom, le type, la provenance et les propriétés source. Son statut reste `a-arbitrer` et `importReady:false`. Aucun des 82 n'est intégré à `data/index.json` tant que son identité, les champs CSB, ses restrictions d'accès et ses éventuels écarts ne sont pas contrôlés.
- Lors de l'intégration, conserver les clés canoniques stables, marquer explicitement les prix inconnus `null`, interdire les stocks aléatoires et ne jamais fusionner sur une ressemblance de nom.
- **Migrer les modules consommateurs après validation** : lecture des propriétés via `getDefinition(key)` plutôt que copies, tout en préservant les paramètres propres aux Actors et les Items déjà possédés.

Ce dossier est **un inventaire auditable, pas 82 nouveaux équipements vendables**. La partie non vérifiable depuis GitHub (Items créés manuellement dans le monde ou compendiums privés) devra être obtenue par export d'audit Foundry plutôt que devinée.

## Correction de l'API au démarrage (v0.1.15)

Si H0D Catalogue est installé et activé mais que `game.h0dCatalogue` est `undefined`, une régression du chargement v0.1.14 peut être en cause : le script demandait la version du module avant que `game.modules` soit prêt. La lecture de la version est maintenant différée jusqu'à son utilisation. Le stock canonique de Senn, les prix et les références ne changent pas.

Après installation, **quitter puis relancer le monde**, puis vérifier dans la console MJ :
```js
const m=game.modules.get("h0d-catalogue");
console.log({active:m?.active,version:m?.version,
api:!!game.h0dCatalogue?.getStockResolved,
stock:game.h0dCatalogue?.getStockResolved?.("longue-corde-senn-p03")?.offres?.length});
```
Le résultat attendu pour le stock est **21 offres**. En cas d'échec, relever la première erreur rouge de console au chargement.

---

## Version de référence et protection du cache

H0D Catalogue est la **source unique** des définitions d'équipement. Les ressources JSON sont chargées depuis l'archive **installée localement** dans Foundry ; leur URL utilise la version réelle de `module.json` et non un numéro codé en dur. Le chargement est **refusé** si `data/index.json` annonce une autre version. Cette vérification évite de présenter un mélange de données de versions différentes ; elle ne télécharge pas automatiquement le dépôt GitHub pendant une partie.

Les modules consommateurs doivent utiliser `game.h0dCatalogue.getDefinition(key)` et `getStockResolved(key)` et bloquer la création si le Catalogue n'est pas prêt. Les Items déjà dans les inventaires ne sont pas modifiés silencieusement.

## Classement des protections corporelles dans Armures

- Convention MJ : genouillères, coudières, épaulières, spalières, plastrons, harnais **protecteurs**, tassettes et casques portés relèvent de **Armures & protections** même avec 0 DEF.
- Références corrigées : `epaulieres-de-route` (zone `bras`) et `genouilleres-de-caravane-depareillees` (zone `jambes`). Leurs effets provisoires du Prologue et leurs alternatives de récupération restent textuellement identiques, sans bonus automatique ni résistance inventée.
- Le changement du Catalogue affecte les **nouvelles générations d'Items**. Les Items déjà embarqués dans les inventaires Foundry ne sont **pas migrés automatiquement** : contrôler les quantités (par exemple une pile de deux épaulières) avant toute conversion.
- Les autres objets ayant une fonction protectrice mais une mécanique ou une valeur de troc spécifiques (boucliers tactiques, lunettes) nécessitent un examen dédié avant de changer leur template, pour ne pas perdre leurs usages, charges ou valeurs.

## Ressources — charges et récupération (9 novembre 2026)

Le Catalogue distingue désormais la **charge d'inventaire** de la **valeur de troc**. Le champ `H0D_Ressource_Charge_Unitaire` est renseigné pour 17 références communes, selon la règle validée :
- fibres, circuits et lentilles : **0,25** par unité ;
- fluides et cellules faibles : **0,5** ;
- cellules stables et solaires : **1** ;
- plaques métalliques : **1** ;
- noyaux petit / moyen / lourd : **2 / 4 / 8**.

Les **munitions restent sans charge**. Les pièces uniques (canon intact, générateur, réservoir complet, griffe rare, composant ELYSIUM, etc.) sont marquées `charge_statut:"a-valider-piece-speciale"` et n'ont pas reçu de valeur chiffrée inventée.

Les prix de troc, quantités et propriétés de combat sont inchangés. Le H0D Loot utilise les valeurs du Catalogue pour les nouveaux transferts et conserve les defaults du template pour éviter les erreurs de formule. Aucune migration d'inventaire n'est lancée automatiquement.

## v0.1.11 — Jeton de Reconnaissance (Caravanes Libres)

- Nouvelle référence `jeton-reconnaissance` (`kind: resource`, template `item-ressource`) pour l'inventaire H0D.
- Type `Jeton`, quantité empilable, charge unitaire et valeur de troc de ressources à zéro.
- Exclu des stocks standards, du butin aléatoire et de la revente : récompense attribuée uniquement selon le MJ.
- Aucun changement des 21 offres de Senn ni de leurs prix en jetons ; aucun taux de change universel avec les ressources.
- Requiert la catégorie `Jeton` du template Ressource v2.6 pour afficher correctement le type.

## Publication automatique — fichiers distribués et version unique

Le workflow de publication écoute tout changement dans le paquet Foundry : `module.json`, `scripts/**`, `styles/**`, `data/**`, `macros/**`, `schemas/**`, `docs/**`, `README.md` et `CHANGELOG.md`. Une modification de la politique de publication déclenche également son contrôle.

- Les trois tests de Catalogue existants et le test dédié de publication doivent réussir avant le packaging.
- Si la version de `module.json` possède déjà une release, le workflow incrémente automatiquement le **patch** (`0.1.9` → `0.1.10`), commite cette modification sur `main` et produit une **nouvelle release** avec un manifeste et une archive cohérents.
- Une version déclarée manuellement qui n'est pas encore publiée est conservée.
- La publication ne remplace plus silencieusement une archive sous une version inchangée. Ainsi, Foundry peut détecter la nouvelle version du module.
- Les push automatiques avec le jeton GitHub Actions ne déclenchent pas une boucle de publication. En cas d'échec de la mise à jour de `main`, aucune release erronée n'est annoncée.
- Les fichiers d'audit restent **hors index des articles** : être distribué dans un module ne signifie pas devenir un équipement générable.

# H0D Catalogue — audit des importations

## v0.1.9 — Économie et jetons (8 novembre 2026)
- Tarifs de **18 armures principales** fixés en ressources sans modifier leur mécanique ni inventer de recettes non validées.
- Les **21 offres en jetons de Senn** sont visibles dans le Catalogue à côté des prix en ressources ; leurs prix et lots restent inchangés.
- Les Caravanes Libres peuvent remettre des jetons aux PJ pour aide apportée ; ressources non convertibles automatiquement en jetons.
- **1 jeton ≈ 2 ressources** : repère pour de futurs tarifs, jamais taux de change.
- 63 références demeurent sans prix marchand en ressources, certaines volontairement ; audit v0.1.8 conservé tel quel.

Voir [les règles et 18 tarifs retenus](docs/ECONOMIE-CATALOGUE-2026-11-08.md).

---

## v0.1.8 — Audit des champs avant tout rapprochement

Les vérifications des sources GitHub sont consignées dans [l'audit du 8 novembre 2026](docs/AUDIT-HARMONISATION-2026-11-08.md), avec le [registre des candidats](data/audits/rapprochement-builders-2026-11-08.json).

**199 références publiées restent inchangées.** Les 33 anciennes entrées de l'Equipment Builder ont été vérifiées et restent **en attente** ; aucune création d'équivalence ni estimation de prix/portée/dégâts. Les 392 mentions d'équipement des six fichiers PDF du Faction Builder sont inventoriées par groupe. Les rapports d'audit sont hors `data/index.json` et ne peuvent donc pas être tirés comme des équipements.

Le test `node tests/audit-harmonisation.mjs` contrôle les comptes, les champs de validation, les décisions non approuvées et l'absence d'import implicite.

---

## v0.1.7 — H0D Catalogue autorité commune des Builders

Le référentiel reste la source canonique **unique** : identifiants stables, noms, propriétés CSB, prix, recettes, raretés, disponibilités, restrictions de scénario et de stock.

- `resolveDefinition({key,name,kind})` : résout d'abord la **clé exacte**, sinon un **nom ou alias explicitement documenté**, avec normalisation d'accents. Une ambiguïté reste signalée, sans rapprochement automatique.
- `getStockEligibleDefinitions({kind,originKey})` : ne retourne que les articles explicitement autorisés aux stocks ordinaires, jamais les plans ECHO incomplets ni les objets réservés.
- Aucune création, mise à jour ou migration d'Item ni de fiche au démarrage.
- Les définitions des autres modules non présentes sous la même clé restent **historiques/non rapprochées**. Les rapprocher requiert une comparaison et une validation MJ, sans confondre des objets similaires.
- **Le pont Catalogue → Equipment Builder demeure additif** pour respecter les anciennes versions. Le Builder 0.2.0 donne la priorité aux définitions canoniques lors de la lecture, sans que le Catalogue réécrive des Items.

# H0D Catalogue — Objets & Artefacts

**Version du module : 0.1.9** · **Objets et ressources : v0.1.0-draft ; armures des factions : v0.1.2 ; Forge ECHO / HelioSium : v0.1.3**  
**Cible : Foundry VTT 14 + Custom System Builder 6.0.2+**  
**Compatible de manière facultative avec H0D Equipment Builder v0.1.0.**

Dépôt officiel : `https://github.com/freeberserk/H0D-catalogue`.

## Rôle

Ce module est **la source centralisée des données H0D**, pas un second générateur d'équipement.

Il embarque :

- **199 références** : 104 objets/plans de modules (dont 40 nouvelles munitions), 26 ressources, 41 armures/plans et 28 armes de faction ;
- **80 fabrications enregistrées** (37 standards, 43 réservées) dans ces références ;
- **21 offres de la Longue-Corde (Senn, Prologue P-03)** ;
- **80 références protégées** des stocks aléatoires standards (objets spéciaux de scénario, fabrication, ou réservés MJ) ;
- les valeurs sources conservées et, pour les armes ajoutées, des prix/recettes calibrés sur Commerce v2 et non présentés comme des chiffres originels du Compendium.

Les armes de faction sont intégrées en v0.1.5 ; les protections et armes HELIOS/ELYSIUM spécifiques restent à traiter. Les 18 armures des premières factions se trouvent dans `data/catalogue-armures-factions.json` ; les 7 protections du Culte dans `data/catalogue-armures-renouveau.json` ; et les 20 nouvelles références ECHO/HelioSium dans `data/catalogue-forge-echo-heliosium.json`. Les Élus de Zalem relèvent du Bestiaire, pas d'un item-armure. Les résistances Feu et Choc des Héritiers utilisent la table de traits H0D Armure v2.0.

Les clés des définitions déjà présentes dans Equipment Builder sont préservées. La mise à jour de `fleches-renforcees` ne remplace pas automatiquement une même clé déjà importée dans Builder.

## Installation

### A. Installation locale — utilisable immédiatement

1. Arrêter Foundry ou désactiver le monde pendant la copie.
2. Créer le répertoire `FoundryVTT/Data/modules/h0d-catalogue/`.
3. Décompresser **`h0d-catalogue.zip`** directement dedans : le fichier `module.json` doit être à la racine de ce dossier.
4. Relancer Foundry, activer **H0D Catalogue — Objets & Artefacts** dans le monde Custom System Builder.
5. Ouvrir la console (F12), saisir `game.h0dCatalogue.getStatus()` : le résultat doit indiquer `ready: true`, `references: 199`, `stocks: 1`.

Aucun Item, aucune macro et aucun dossier ne sont créés automatiquement lors de l'activation.

### B. Installation depuis GitHub

Depuis la release **v0.1.6**, installer dans Foundry avec ce manifeste :

`https://github.com/freeberserk/H0D-catalogue/releases/latest/download/module.json`

Les releases sont construites par GitHub Actions, à partir du code validé dans la branche `main`.

## Lien avec Equipment Builder

Le pont d'intégration est **facultatif et conservateur** :

- à l'initialisation, les **119 références non protégées** sont transmises à `game.h0dEquipmentBuilder` si le Builder est actif ;
- une définition possédant déjà la même clé dans le Builder n'est **jamais remplacée** ;
- les **80 références protégées** ne sont **pas** transmises par défaut, car le Builder v0.1 ne peut pas encore les exclure de ses tirages aléatoires ;
- aucune synchronisation ne crée ni ne modifie les Items du monde ou des fiches de PJ.

On peut lancer une synchronisation idempotente :

```js
await game.h0dCatalogue.whenReady();
game.h0dCatalogue.syncToEquipmentBuilder(); // 119 références standards synchronisées
// Quand le MJ autorise explicitement l'armure de fin de campagne :
game.h0dCatalogue.syncSelectedToEquipmentBuilder(['armure-blanche-heliosium']);
// Ne pas appeler includeRestricted:true en partie ordinaire ; cela inclut aussi des objets de scénario.
```

Le mode `includeRestricted:true` existe pour le développement, mais **ne doit pas être activé dans un monde de partie** tant que le Builder v0.1 n'exclut pas les références réservées de ses stocks aléatoires.

Le stock exact de Senn est disponible dans l'API, mais **n'est pas encore créé en tant que dossier d'Items**. Le futur Builder v0.2 pourra exploiter la description de ce stock ; aucune conversion automatique des jetons n'est prévue.

## API de lecture

L'API est exposée au `ready` sur `game.h0dCatalogue` et `game.modules.get('h0d-catalogue').api` :

```js
await game.h0dCatalogue.whenReady();

game.h0dCatalogue.getStatus();
game.h0dCatalogue.getDefinition('radar-de-scrapper-intact');
game.h0dCatalogue.getDefinitions({kind: 'resource'});
game.h0dCatalogue.getDefinitions({query: 'lentille'});
game.h0dCatalogue.getDefinitions({includeRestricted: false});
game.h0dCatalogue.getReferenceCatalog();     // définitions compatibles Equipment Builder

game.h0dCatalogue.getStocks();
game.h0dCatalogue.getStock('longue-corde-senn-p03');
game.h0dCatalogue.getStockResolved('longue-corde-senn-p03');
game.h0dCatalogue.getRecipes();                       // 80 recettes (avec réservées)
game.h0dCatalogue.getRecipes({includeRestricted:false}); // 37 recettes standards
game.h0dCatalogue.getDefinitions({originKey: 'forge-echo'}); // 15 plans d'armures + 4 plans de modules
game.h0dCatalogue.getDefinition('armure-blanche-heliosium');
// Import explicite et ciblé dans le Builder (réservé au MJ):
game.h0dCatalogue.syncSelectedToEquipmentBuilder(['armure-blanche-heliosium']);
game.h0dCatalogue.getWarnings();

game.h0dCatalogue.open();                // navigateur de référence en lecture seule
game.h0dCatalogue.openStock();           // tableau des 21 offres de Senn
```

Pour accéder plus facilement aux deux interfaces, tu peux copier le code des fichiers `macros/` dans des macros de type **Script** dans Foundry.

Les données sont **clonées** avant leur retour : un autre module ne peut pas modifier silencieusement le catalogue canonique en manipulant les réponses de l'API.

Un hook `h0dCatalogueReady` expose l'API dès que les données sont chargées, pour une intégration future côté Builder.

## Structure

```text
h0d-catalogue/
├── module.json
├── README.md
├── CHANGELOG.md
├── data/
│   ├── index.json
│   ├── catalogue-objets-artefacts.json  (79 références)
│   ├── catalogue-armures-factions.json  (18 armures)
│   ├── catalogue-armures-renouveau.json  (7 protections)
│   ├── catalogue-forge-echo-heliosium.json (15 plans ECHO, 4 modules, 1 armure HelioSium)
│   ├── catalogue-objets-caravanes.json (7 objets caravaniers validés)
│   ├── catalogue-armes-factions.json (28 armes des 5 factions)
│   ├── catalogue-munitions.json (40 nouvelles munitions)
│   └── stocks/
│       └── longue-corde-p03.json       (21 offres)
├── scripts/h0d-catalogue.js
├── styles/h0d-catalogue.css
├── macros/                          (macros facultatives)
├── schemas/                         (descriptions JSON Schema)
├── docs/                            (intégration, validation)
├── tests/                           (Node.js sans dépendances)
└── .github/workflows/release.yml    (publication des ZIPs)
```

Ajouter une nouvelle référence : l'insérer dans `data/catalogue-objets-artefacts.json` avec une clé unique. Ajouter un autre catalogue : déclarer son chemin dans `data/index.json`. Ajouter un stock : placer un JSON dans `data/stocks/` et le déclarer dans l'index.

## Contrôles

À partir de Node.js 20+ :

```bash
node tests/validate-catalogue.mjs
node tests/runtime-smoke.mjs
```

Le premier contrôle l'intégrité des références et les 21 offres. Le second teste le chargement, l'API, la protection des Items réservés, la non-écrasement des clés déjà présentes et l'idempotence du pont Builder, avec une **simulation** de l'environnement Foundry (pas un test de Foundry en conditions réelles).

## Invariants du projet

- L'origine technique / tribale d'un objet n'est **pas** équivalente au vendeur qui peut le proposer.
- Une même pièce fonctionnellement équivalente peut servir à plusieurs recettes d'un même équipement, après validation MJ.
- `prix_ressources:null` et `valeur_troc:null` signifient **prix inconnu**, jamais « gratuit ».
- `quantite_disponible:null` signifie **quantité non précisée**, jamais « illimitée ».
- Les Jetons de Reconnaissance de P-03 ne sont **pas convertis** automatiquement en ressources.
- Les quatre fabrications sont validées, **sans automatisation des bonus de combat** ni modification du template des armes.
- Les valeurs et effets non fixés restent signalés comme tels ; voir `docs/POINTS-A-VALIDER.md`.

## Dépôts voisins

- Equipment Builder : https://github.com/freeberserk/h0d-equipment-builder
- Template Manager : https://github.com/freeberserk/H0D-template-manager

## Licence

Aucune licence open source n'est attribuée automatiquement. Choisir une licence avant d'ouvrir éventuellement le code à des contributions externes.


## Armures des factions — v0.1.1

- Dent d'Ambre : 7, dont armure de récupérateur DEF +2 / Enc. 1.
- Caravanes Libres : 3, dont veste de récupérateur itinérant.
- Pillards Rouges : 4 assemblages fragmentaires ; genouillères et tassettes intégrées sans bonus de DEF cumulable.
- Héritiers du Soleil : 4 armures complètes, dont tenue de technicien Feu 3 / Choc 3.
- Les 3 emplacements d'amélioration du template H0D Armure v2.0 restent vides à la création.
- Aucun prix inconnu n'a été remplacé par zéro. HELIOS et ELYSIUM restent hors périmètre.

Avant le déploiement en partie, vérifier dans un monde test la lecture des traits de résistance par Custom System Builder.


## Culte du Renouveau — v0.1.2

Sept références `item-armure` figurent dans `data/catalogue-armures-renouveau.json` :
trois équipements V1 (Robe-armure d'initié, Armure de zélote, Tenue d'Oracle)
et quatre protections V2 (Harnais de converti augmenté, Blindage greffé léger,
Blindage greffé lourd, Exo-armure de Transfiguration).

| Référence | DEF | Encombrement | Malus | Vitesse |
|---|---:|---:|---|---|
| Robe-armure d'initié | +1 | 1 | 0 | pas de pénalité distincte |
| Armure de zélote | +2 | 2 | −2 tests | 7,5 m indicatifs dans l'ancien compendium |
| Tenue d'Oracle | +1 | 1 | 0 | pas de pénalité distincte |
| Harnais de converti augmenté | +2 | 2 | −1 tests | 0 |
| Blindage greffé léger | +1 | 2 | non défini pour tests | −1,5 m |
| Blindage greffé lourd | +2 | 2 | non défini pour tests | −3 m |
| Exo-armure de Transfiguration | +3 | **0 effectif** | **0** | **0** |

**Attention :** les blindages greffés sont permanents et **ne sont pas des armures amovibles**.
Leur enregistrement comme `item-armure` sert à la consultation des références PNJ
dans le Builder. Les attributs `utilisable_comme_item_pj: false` et
`generable_stock_aleatoire: false` sont pour l'instant informatifs :
**le Builder v0.1.1 ne les applique pas automatiquement aux tirages de stocks**.
N'utilisez pas ces blindages comme butin portable.

L'Equipment Builder n'a pas de champ natif de vitesse. Les malus des greffes
sont inscrits dans `H0D_Armure_Malus`, dans la description et dans
`catalogue.malus_vitesse_metres`, **sans automatisation de la vitesse dans Foundry**.

L'exo-armure neutralise la charge effective, les malus et le ralentissement
liés aux greffes du porteur. Elle n'octroie **ni bonus de Force ni capacité de portage supplémentaire**
sans règle validée. Les variantes fusionnées demandent un démontage spécialisé.
Les **Élus de Zalem** (humains augmentés, cyborgs, corps synthétiques)
relèvent de fiches PNJ dédiées et sont absents du catalogue d'armures.


## Forge ECHO et HelioSium — v0.1.3

**20 nouvelles références** sont intégrées au Catalogue, dans `data/catalogue-forge-echo-heliosium.json`.
Ce sont **15 plans d'armures spéciales ECHO** (5 familles × 3 paliers), **4 plans de modules énergétiques**
et **1 véritable armure blanche HelioSium**.

### Forge ECHO, phase 1 : avant les trois noyaux

Cinq familles : Traqueur (furtivité), Bastion (défense lourde), Isolateur (isolation élémentaire passive),
Récupérateur avancé (maintenance/démontage), Veilleur (observation/Focus).
Chaque famille dispose des paliers de qualité **+1 / +2 / +3**.

**ATTENTION : plans validés, caractéristiques non finalisées.** Le palier +N est enregistré
comme `catalogue.palier_amelioration` et **pas comme DEF totale**.
Leurs `H0D_Armure_Bonus_Defense` et `H0D_Armure_Encombrement` valent `null`,
car il manque encore la DEF totale, l'encombrement, le malus, les valeurs des aptitudes
et les recettes/coûts. Pour éviter de créer de fausses armures jouables,
ces 15 références ont `catalogue.pret_pour_builder:false` :
elles sont consultables dans le Catalogue, mais **ne sont jamais importées
dans Equipment Builder**, même en mode `includeRestricted:true`.

### Forge ECHO, phase 2 : après les noyaux

L'ajout des **trois noyaux — Griffe, Œil, Soleil Brisé** ouvre l'accès
à quatre plans de modules énergétiques : bouclier, résistance élémentaire active,
plaques mouvantes et assistance IA. Les modules sont compatibles en principe
avec les armures ECHO appropriées, **mais leurs emplacements, coûts et paramètres
de jeu restent à déterminer**. Aucun module n'est encore importable dans le Builder,
et aucune règle ne déverrouille automatiquement la forge dans Foundry.

La réactivation de cette production avancée est liée à l'étape des trois noyaux
de l'Acte II et aux technologies HELIOS, sans renommer ni fusionner arbitrairement
la Forge ECHO et le laboratoire HELIOS du scénario.

### Armure blanche HelioSium : Acte V uniquement

Il s'agit bien d'une **armure d'HelioSium**, et **pas** d'une armure d'adepte ELYSIUM avant l'Acte V.

- **DEF +2, Enc. effectif 0, malus 0, ralentissement 0** par assistance IA.
- **Régénération : 1d4 PV par round, trois rounds, une activation par combat**.
  Aucun réveil automatique d'un porteur déjà à 0 PV ; ne compter que les PV réellement restaurés.
- **Instabilité : +1 point par tranche complète de 4 PV effectivement régénérés**, en cumulant
  entre les activations et les combats ; repos ordinaire insuffisant pour l'effacer.
- Instabilité 0–1 : rien de visible ; 2–3 : doute ; 4–5 :
  **Volonté DD 15** sur une attaque de cible jugée hostile ; 6+ :
  **Volonté DD 18** avec risque de confusion allié/ennemi.
  Un échec déforme l'identification des cibles, mais ne force **pas**
  automatiquement une attaque sur un allié.

**Ces effets ne sont pas automatisés par le Builder et nécessitent une gestion manuelle en jeu.**
L'armure est enregistrée comme fiche `item-armure` complète mais réservée au MJ
et absente des stocks aléatoires. Pour la rendre disponible au Builder, uniquement
lorsque le MJ le décide à l'Acte V :

```js
await game.h0dCatalogue.whenReady();
game.h0dCatalogue.syncSelectedToEquipmentBuilder(["armure-blanche-heliosium"]);
```

L'import est additif : une définition de même clé déjà présente n'est pas écrasée.
Ce nouvel import ciblé permet de garder les autres objets de scénario protégés.
La proposition de **phase 2 du boss HelioSium par fusion avec des Machines Blanches**
reste une piste narrative extérieure à ce catalogue, non développée ici.

### Sécurité de publication

- 199 références totales, **80 protégées** par défaut.
- **119** définitions standards exposées au Builder sans modifier les 97 précédentes.
- Les 19 plans à finaliser ne peuvent jamais être synchronisés vers Equipment Builder
  tant que `pret_pour_builder:false` reste en vigueur.
- 21 offres de Senn, 11 fabrications précédentes + 28 recettes d’armes et 1 stock de scénario inchangés.
- Prix et coûts manquants conservés à `null`, jamais à zéro.


## Objets bricolés des Caravanes Libres — v0.1.4

Sept objets `item-objet` validés par le MJ sont ajoutés dans
`data/catalogue-objets-caravanes.json` :
**bouclier-bâche renforcé**, **crochet de décrochage**,
**crochet de sauvetage caravanier**, **caisse-leurre**,
**attaches de largage rapide**, **amortisseur de harnais nomade**
et **coffret à double fond**.

Chaque définition conserve ses **26 champs Foundry** : charge, valeur de commerce
générale, quantité, état, origine, utilisations, recharge, compatibilité,
description et effet. Les caractéristiques ont été proposées puis approuvées
par le MJ ; elles ne sont pas prétendues issues telles quelles du PDF.

Les **sept recettes** à base de plaques de machine et de faisceaux de fibres
s'ajoutent aux quatre fabrications précédentes. La méthode `getRecipes()`
renvoie ainsi **11 fabrications validées**, sans automatiser leur réalisation.

Les effets enregistrés sont : bouclier-bâche (+2 DEF de couvert uniquement contre
tirs selon orientation, deux mains, demi-vitesse) ; crochet de décrochage
(Réparation DD 12/15 en urgence) ; caisse-leurre (Perception DD 15 en fouille
rapide, une utilisation par largage) ; attaches (largage préparé par action de
mouvement, réarmement 10 min) ; amortisseur (+2 à un jet de Conduite ou
Réparation pour préserver chariot/attelage d'une secousse) ; coffret
(Perception DD 15 rapide, DD 10 approfondie).

**Crochet de sauvetage caravanier :** lancer à 6 m maximum, corde de 9 m,
Dextérité DD 12 (chariot lent) / 15 (rapide) / 18 (pleine vitesse), puis
Athlétisme DD 12 ou 15 pour se hisser sur une action de mouvement suivante.
Réussir à s'accrocher n'est pas monter à bord ; traction et obstacles gardent
leurs conséquences.

Les effets restent **appliqués manuellement** par le MJ dans Foundry ; aucun
script ne simule automatiquement les DD, le couvert ou les déplacements.

Ces sept définitions sont disponibles dans **Equipment Builder** via la
synchronisation additive, sans écraser les définitions préexistantes.
Le stock précis de Senn au Prologue P-03 conserve **ses 21 offres** ;
aucune nouvelle offre n'a été ajoutée à ce stock.
Les 19 plans ECHO non chiffrés restent interdits d'import.


## Armes des cinq factions — v0.1.5

**28 armes** dans `data/catalogue-armes-factions.json` (11 Dent d'Ambre,
3 Caravanes Libres, 8 Pillards Rouges, 2 Renouveau, 4 Héritiers du Soleil),
avec leurs **28 propriétés item-arme**, coût et recette. L'**Arc simple**
du Compendium est la même arme que l'**Arc tribal** déjà présent dans
Equipment Builder : il n'est **pas dupliqué**. La correction effective de
l'Arc tribal dans Builder (portée 12 m, munition flèche, etc.) n'est pas
incluse dans cette version, puisque le pont est conservateur.

Arbitrages intégrés : FOR normale (jamais ×1,5 aux armes deux mains),
arbalète de poignet **1d4**, FOR dégâts sur javelots/frondes mais pas sur
arcs/arbalètes/lance-câble. Fouet électrique **6 m maximum** (3+3),
mode électrique **1d6 Choc**, mode physique sans charge **1d4 contondant**.
Arc à bobine et arc solaire sans énergie **1d6 perforant**, lance solaire
**1d8 perforant**, gantelet broyeur **1d6 contondant**.
Les armes entièrement énergétiques ne tirent pas sans énergie.

Les Pillards ne risquent **aucune panne en utilisation normale** ;
la surpuissance volontaire n'est **pas activée**, faute de règles
chiffrées approuvées. Traction, entrave légère et renversement utilisent
des DD indicatifs, révisables, et des effets appliqués **manuellement**.
Chaîne-crochet 9 m est une proposition distincte du fouet confirmé à 6 m.

### Protection et recettes

- 13 armes standards (Dent d'Ambre et Caravanes, hors Arc à bobine)
  accessibles à Equipment Builder par défaut.
- 15 armes réservées : 8 Pillards, 2 Culte, 4 Héritiers et Arc à bobine.
  Consultables par `getDefinitions({kind:"weapon",includeRestricted:true})`,
  importables uniquement sur décision du MJ, par exemple :

```js
await game.h0dCatalogue.whenReady();
game.h0dCatalogue.syncSelectedToEquipmentBuilder(["fouet-electrique-pillards"]);
```

  **Attention :** même l'import ciblé rend potentiellement l'arme
  disponible aux tirages aléatoires du Builder v0.1, qui ne filtre pas
  encore ce statut. Ne pas importer tout le matériel réservé d'un coup.
- 28 nouvelles recettes : **39 recettes au total**, y compris celles du matériel réservé, renvoyées par `getRecipes()` ; **20 recettes standards** seulement avec `getRecipes({includeRestricted:false})`.
- Un seul compteur de munitions natif par arme : les arcs utilisant
  flèche + cellule nécessitent un **deuxième suivi manuel**. Les
  modes physiques/énergétiques ne changent pas automatiquement les
  dégâts du formulaire.
- Plusieurs conditionnements de munitions du plan (flèches solaires,
  billes, carreaux courts, câble-harpon, batterie lourde) n'ont pas
  encore d'Items autonomes ; seuls leurs usages sont documentés.
- Les 21 offres fixes de Senn sont **inchangées**, comme les 19 plans
  non chiffrés de la Forge ECHO.


## Munitions — v0.1.6

**40 nouvelles fiches item-objet** (26 champs par fiche) + amélioration
de la définition historique **`fleches-renforcees`**.
**12 profils élémentaires × 3 supports physiques** (flèche,
carreau court, bille de fronde) = **36 Items**, chacun compatible avec
sa propre famille `Fleche`, `Carreau` ou `Projectile`.

| Famille | Lot | Prix du lot (ressources) | Propriété |
|---|---:|---:|---|
| Flèches de chasse classiques | 20 | 2 | Destruction à l'usage |
| Billes classiques | 20 | 1 | Destruction à l'usage |
| Carreaux courts classiques | 10 | 2 | Destruction à l'usage, conditionnement historique spécifique |
| Flèches renforcées accélérées | 10 | 8 | +1 attaque ; indestructibles mais perdables |
| Billes renforcées anti-blindage | 10 | 7 | Ignore 2 DEF de blindage et +1 détachement de pièce ; indestructibles mais perdables |

| Palier élémentaire | Dégâts au toucher | État secondaire | DD état | Lot | Prix du lot | DD fabrication |
|---|---|---|---:|---:|---:|---:|
| I | +1d6 | Aucun état | — | 5 | 10 | 12 |
| II | +2d6 | 2 rounds | 15 | 3 | 18 | 15 |
| III | +3d6 | 3 rounds | 18 | 2 | 24 | 18 |

Les **munitions élémentaires sont détruites après usage**. La
sauvegarde ne protège que contre l'état secondaire, **jamais contre
les dégâts élémentaires de la touche**. Feu : brûlure ; Gel :
ralentissement ; Choc : perturbation / module scanné ; Acide :
diminution de Défense et de blindage. Les mêmes états ne se cumulent pas.

**Points techniques** : les +Xd6 élémentaires, DD et états doivent
être appliqués manuellement, car le champ bonus dégâts munition est
numérique. Certaines valeurs unitaires fractionnaires ne peuvent pas
tenir dans `H0D_Objet_Valeur` entier : **0 signifie prix unitaire non
renseigné, pas gratuit** ; le prix exact du lot est
`catalogue.prix_ressources.base`. Le code natif `Projectile` est
commun aux billes et javelots : **ne pas tirer une bille avec le javelot**.

**Protection** : paliers II et III (24 Items) hors stock aléatoire
du Builder, imports ciblés MJ uniquement. Paliers I/classiques/renforcées
accessibles normalement. Le pont n'écrase pas les définitions déjà
présentes dans Builder.

**Senn** : 21 offres inchangées ; son offre `fleches-renforcees`
est **5 unités pour 2 jetons** (demi-lot de scénario) même si le
lot standard est passé à 10. Les capsules incendiaires historiques
+1d4 Feu restent distinctes des nouveaux +1d6 Feu du palier I.
Les chargeurs, cellules, filets, cordes et harpons sont hors périmètre.
