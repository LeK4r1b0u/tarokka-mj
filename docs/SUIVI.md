# Suivi de production Tarokka MJ

## Terminé

- Prototype React fonctionnel validé par l’utilisateur.
- Tirage de trois cartes communes et deux cartes supérieures sans doublon.
- Mode MJ privé et mode public avec révélation progressive.
- Notes, lieux associés, historique et exports.
- Descriptions complètes et notes MJ par carte.
- Import et export JSON et CSV avec validation.
- Tests du moteur sur 1000 tirages et des cas limites d’import.
- Dépôt privé `LeK4r1b0u/tarokka-mj` créé manuellement par l’utilisateur.

## En cours

- Rédaction des 54 descriptions par l’utilisateur.
- Migration du prototype vers le projet Vite.
- Première validation du build sur la machine de l’utilisateur.

## À faire

- Corriger les éventuelles erreurs de compilation Vite ou Tailwind.
- Tester le manifeste et les icônes sur les navigateurs ciblés.
- Tester le précache sur un build réel.
- Tester l’installation et le hors ligne sur téléphone.
- Tester une mise à jour avec changement de `CACHE_NAME`.
- Choisir l’hébergeur HTTPS.
- Autoriser le GitHub App sur le dépôt existant ou pousser le projet manuellement ; le connecteur reçoit une erreur 404.
- Créer les tickets de suivi après le premier push.
- Publier une version de test.

## Backlog

- Import d’une sauvegarde complète avec les lectures historiques.
- Illustrations définitives avec droits vérifiés.
- Mode partagé entre MJ et joueurs.
- Authentification et contrôle d’accès pour une version privée en ligne.
- Synchronisation multi-appareils.

## Décisions

- Dépôt privé par défaut pour protéger les spoilers.
- React et JSX conservés pour reprendre le prototype validé sans réécriture.
- Serveur de développement limité à `127.0.0.1`.
- Aucun backend pour la version locale.
- Aucun contenu officiel ou illustration officielle ajouté sans droits vérifiés.
