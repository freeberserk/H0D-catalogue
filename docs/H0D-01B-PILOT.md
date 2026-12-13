# H0D-01B — Pilote Shared, sans H0D-02

Base Catalogue : `88f4abc27ff2b3047845a9fbc66a35e6ea6fd5fd` (0.1.37).
Source Shared : `freeberserk/H0D-Shared`, commit `70d96d083dc9cff47df9000d70f6b55f0de62531`, 1.0.0-rc.1. Bibliothèque issue du bundle original, non modifiée. Outil vendor : SHA-256 `e3b8614b9e5e3ecb6260adc481b320e6839d6d24de5ccf3b6a30526011c2dbbf`.

Ce pilote ajoute seulement un diagnostic de consultation : `game.h0dCatalogueSharedPilot.getStatus()`. Il utilise `describeProvider`, `issue` et les constantes de Shared ; il lit le statut historique et les méthodes effectivement présentes. Le sous-objet `candidateStatus` est une projection expérimentale, **pas** un contrat fournisseur certifié. `contractCertified` reste false. Aucun changement de `game.h0dCatalogue`, `game.modules.get('h0d-catalogue').api`, `whenReady`, `getStatus` historique, données, templates ou règles. L'ordre des hooks ready n'est pas présumé : le diagnostic relit l'API sur demande. Aucun accès aux Documents ni écriture de flags. L'ancien code Catalogue est inchangé.

Le module Foundry ne dépend pas d'un nouveau module. Le manifeste ajoute uniquement l'ESM pilote. Les chemins `vendor/h0d-shared/**` et `tools/h0d-shared-vendor.mjs` déclenchent les vérifications de release ; la CI PR vérifie le lock, les tests pilote, le ZIP test et l'import ESM depuis son extraction. Le workflow release est restreint à la branche main, y compris workflow_dispatch. Le futur ZIP inclut vendor/h0d-shared, pas l'outil de développement. Les versions 0.1.37 et index ne changent pas ici ; toute fusion sur main déclencherait le workflow de release, donc interdite jusqu'à autorisation explicite. Pas de release dans ce chantier.

## Vérification de provenance (après import GitHub)

Depuis un clone du dépôt Shared : vérifier le SHA original, puis reproduire le vendor dans un dossier temporaire (`node tools/vendor.mjs sync . 70d96d083dc9cff47df9000d70f6b55f0de62531 /chemin/temp/vendor/h0d-shared`) et comparer récursivement avec `vendor/h0d-shared` du Catalogue. Comparer aussi l'outil vendor avec le blob original. Le lock assure l'intégrité hors ligne, pas l'authenticité d'un remplacement simultané du code et du lock.

## Test BAC

Sur BAC-à-SABLES seulement : charger l'ensemble du module pilote (manifeste, code et vendor au même niveau), vérifier la console et les deux API historiques, attendre `game.h0dCatalogue.whenReady()`, puis appeler `game.h0dCatalogueSharedPilot.getStatus()`. Comparer les compteurs, références, filtres, stocks et pont Equipment Builder à la version originale installée (y compris les 285 références attendues par les tests de la base). `contractCertified:false` doit rester présent ; tester module Equipment Builder désactivé sur le BAC, et un chargement de données échoué sur une copie jetable. Vérifier absence de création ou modification d'Actor/Item par le pilote. Conserver les captures et résultats. Ne jamais modifier les flags ou données de campagne pour effectuer ce test.
