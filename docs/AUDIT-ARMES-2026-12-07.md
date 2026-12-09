# Audit de reprise des armes — 7 décembre 2026

> **Avancement v0.1.37 :** les quatre armes à distance du second lot sont désormais indexées et générables manuellement : Arbalète légère (19–20/×3), Arc tribal (19–20/×3), Fronde (20/×2), Arc court (19–20/×3). Les munitions, recharges, prises en main et encombrements ont été normalisés. Les bonus historiques +1 restent tracés comme incertitudes ; la liste et les statuts historiques ci-dessous décrivent **l'état avant incorporation**, et ne doivent pas être relus comme l'état actuel du Catalogue.


> **Avancement v0.1.35 :** le lot « Lance courte, Hache de ferraille, Dague rituelle » est désormais indexé dans `data/catalogue-armes-historiques-v1.json`. Les trois entrées sont générables manuellement, sans commerce ni stock. Les anciens bonus +1 demeurent tracés comme valeurs historiques, en attente d'un rapprochement éventuel avec les profils PNJ. Prochain lot : quatre armes à distance. Le reste de ce document conserve le raisonnement établi avant l'intégration.

## Périmètre et preuves

- Source de référence : `freeberserk/H0D-catalogue` v0.1.33 sur `main`, plus la PR #24 (v0.1.34 candidate, six lames réservées à la génération manuelle MJ).
- Archive structurée : `data/audits/candidats-equipement-externes-2026-11-16.json`, issue de H0D Equipment Builder v0.2.6. Elle dénombre 33 articles historiques, dont **13 armes**.
- H0D Equipment Builder v0.2.7 **n'a plus de catalogue actif interne** : sa liste historique a été retirée. Il lit H0D Catalogue.
- H0D Faction Builder actuel v0.6.17 : Conseil des neuf Maîtres migré vers les clés du Catalogue pour ses équipements ; les **17 armes historiques du Conseil** (dans l'audit des 82 candidats) ne constituent pas 17 nouvelles armes à créer.
- Les **392 mentions de 69 profils** des six factions (audit figé `data/audits/mentions-equipement-factions-2026-11-16.json`) sont des libellés, généralement **sans props CSB**. Ce ne sont pas 392 Items validés et ne doivent pas être importés comme tels.
- Les six armes `lame-courte`, `lame-courte-de-fosse`, `lame-silencieuse`, `lame-inquisition`, `lame-solaire`, `lame-solaire-lourde` sont **déjà indexées**. Leur déblocage manuel est traité séparément par la PR #24.
- **Aucune des 13 clés historiques ci-dessous n'est actuellement une référence canonique de même clé du Catalogue**. Un nom proche ou une arme d'une même famille n'est pas une équivalence.

## Lot suivant recommandé : 3 armes de mêlée ordinaires

| Clé historique | Origine | Propriétés documentées dans l'archive | Rapprochement nécessaire |
|---|---|---|---|
| `lance-courte` | Dent d'Ambre | Mêlée, 1d6 Perforant, 1 main, 20/×2 | **Distincte de** `lance-de-chasse-courte` (1d8). Encombrement historique 0 à confronter à la lance standard (1 charge). Ne pas fusionner à cause du nom |
| `hache-ferraille` | Pillards Rouges | Mêlée, 1d6+1 Tranchant, 1 main, 20/×2 | **Distincte de** `hache-de-chasse` (1d6). Encombrement historique 0 à confronter aux haches une main du Catalogue (1 charge). Conserver le +1 source sans le confondre avec un bonus personnel de PNJ |
| `dague-rituelle` | Culte du Renouveau | Mêlée, 1d4+1 Perforant, 1 main, 20/×2, encombrement historique 0 | **Distincte de** `lame-rituelle-renouveau` (1d6 Tranchant). Ne pas appliquer automatiquement la règle des « lames » à une dague dont le type Perforant est explicitement écrit |

**Livrable du prochain lot** : trois définitions canoniques avec clés stables, propriétés de combat sourcées, `pret_pour_builder:true` pour la génération **manuelle MJ**, prix inconnu `null`, champ technique de coût vide, **aucun stock marchand ou aléatoire**, et tests. Ne pas inventer recettes ni valeur marchande. Les deux encombrements 0 des armes longues de mêlée sont à calibrer sur les références déjà validées avant de figer ces nouveaux Items.

## Lot suivant : 4 armes à distance (après les trois ci-dessus)

| Clé | Origine | Données historiques connues | Problème à résoudre avant génération |
|---|---|---|---|
| `arbalete-legere` | Caravanes Libres | 1d6 Perforant, **20 m validés MJ**, une main | Profil Messager de caravane v0.6.17 : « Arbalète légère pliable » avec action à **18 m**. La correspondance n'est pas acquise ; mode de munition historique `Aucune` malgré consommation 1. |
| `arc-tribal` | Dent d'Ambre | 1d6 Perforant, **12 m** validés ; une main historique | Ne pas confondre avec les arcs de chasse 1d8 et d'autres portées. Main, charge, mode munitions historiques à rapprocher du template récent. |
| `fronde` | Culte du Renouveau | 1d4+1 Contondant, 9 m sourcés de `fronde-de-chasse` (portée uniquement) | Différente de `fronde-de-chasse` (1d6+FOR). L'ancienne source indique par défaut `Fleche` et mode `Aucune` : à corriger selon la famille de projectiles validée, sans modifier la règle FOR pour objets propulsés. |
| `arc-court` | Pillards Rouges | 1d6+1 Perforant, **15 m validés** pour l'arc d'Helix | Les autres archers du Faction Builder ont aussi des « arcs courts » de **18 m** ou des dommages différents. Distinguer les profils avant rapprochement ; propriétés de munitions historiques à harmoniser. |

## Lot technologique / spécial : 6 références à traiter séparément

| Clé | Origine | Source historique | Décision/correction nécessaire |
|---|---|---|---|
| `lame-blanche` | ELYSIUM-10 | 1d6, type historique `Autre` | Type physique **Tranchant** selon règle MJ générale ; règle commune ELYSIUM +1d6 électrique connue. Conserver la distinction protocole et vérifier la nature des 1d6 historiques avant automatisation. |
| `lame-blanche-legere` | ELYSIUM-9 | 1d6, type historique `Autre` | Même règle générale, **pas d'équivalence automatique** avec `lame-blanche` ni fusion des deux protocoles. |
| `lame-courte-solaire` | Héritiers du Soleil | 1d6, type historique `Autre` | Le type physique des lames est Tranchant. **Distincte de** `lame-solaire` (1d8 +1d6 Feu) : le bonus Feu n'est pas écrit pour cette version historique. |
| `bras-outil-integre` | HELIOS | 1d4+1, type historique `Autre` | Définir la nature des dégâts et l'usage comme outil/arme avant génération, sans déduire Tranchant d'un « bras-outil ». |
| `gantelet-entrave` | HelioSium | 1d6, catégorie `speciale`, type `Autre` | Les modalités d'entrave et le type des dégâts ne sont pas suffisamment structurés dans la fiche historique. |
| `pistolet-ancien-faible` | ELYSIUM-10 | 1d6, portée historique 0 **non définie** | **Mis de côté explicitement par le MJ**. Reste non générable ; ne pas assimiler 0 m à une portée réelle. |

## Procédure de rapprochement à conserver

1. Reprendre les valeurs explicites du fichier `candidats-equipement-externes-2026-11-16.json` et contrôler le profil actuel de la faction correspondante.
2. Comparer les clés, noms, alias et caractéristiques aux 50 armes actuellement indexées ; **ne jamais fusionner par ressemblance de nom**.
3. Corriger les *paramètres techniques neutres* issus d'anciens templates en citant le template actuel ; distinguer toute proposition de calibrage d'une valeur déjà validée.
4. Mettre les armes finalisées à `pret_pour_builder:true` mais **hors stocks** tant que commerce, prix et recettes ne sont pas décidés.
5. Tests de non-régression : comptes de références ; import manuel ciblé ; absence des stocks éligibles ; aucun écrasement des Actors, des Items du monde ni des actions PNJ.
6. L'audit daté du 16 novembre reste **historique/immuable** ; ce document constitue le nouvel état de pilotage.

## Blocage technique de la PR #24

Lors de la reprise du 7 décembre 2026, son premier workflow GitHub Actions `Validate H0D Catalogue pull requests` (run 47899530051) se termine avec `startup_failure`, sans jobs exécutés. **Ce n'est pas une preuve d'échec des tests de code.** Le commit de cet audit déclenche un contrôle neuf ; la fusion doit tenir compte de son résultat.
