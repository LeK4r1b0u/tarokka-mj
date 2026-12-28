# Suivi de production Tarokka MJ

## Terminé

- Prototype React fonctionnel validé par l’utilisateur.
- Tirage de trois cartes communes et deux arcanes majeurs sans doublon.
- Mode MJ privé et mode public avec révélation progressive.
- Notes, lieux associés, historique et exports.
- CSV final validé et intégré : 40 cartes communes et 14 arcanes majeurs.
- 54 identifiants uniques, avec nom, omen et description renseignés pour chaque carte.
- Import JSON et CSV à virgules ou points-virgules, avec nettoyage des espaces externes.
- Import du vrai CSV final vérifié contre le nouveau `BASE_DECK`.
- Tests du moteur sur 1000 tirages et des cas limites d’import.
- Dépôt public `LeK4r1b0u/tarokka-mj` créé manuellement par l’utilisateur.
- Première version du projet poussée manuellement sur `main` avec un token GitHub.
- Générateur Node des trois icônes validé par empreintes SHA-256.

## En cours

- Première validation du build Vite sur la machine de l’utilisateur.
- Synchronisation de la version 0.3.0 et du deck final sur le Mac et sur GitHub.

## À faire

- Corriger les éventuelles erreurs de compilation Vite ou Tailwind.
- Remplacer les fichiers de la première version par ceux de la version 0.3.0, puis créer un commit et un push après demande explicite.
- Créer les tickets de suivi GitHub.
- Tester le manifeste et les icônes sur les navigateurs ciblés.
- Tester le précache sur un build réel et la mise à jour de `tarokka-shell-v1` vers `tarokka-shell-v2`.
- Tester l’installation et le hors ligne sur téléphone.
- Choisir l’hébergeur HTTPS et publier une version de test.

## Backlog

- Import d’une sauvegarde complète avec les lectures historiques.
- Illustrations définitives avec droits vérifiés.
- Mode partagé entre MJ et joueurs.
- Authentification et contrôle d’accès pour une version privée en ligne.
- Synchronisation multi-appareils.

## Décisions

- Publication publique confirmée explicitement ; ne pas ajouter de notes privées ni de contenu sans droits.
- Les identifiants `high-special-1` à `high-special-14` remplacent les anciennes figures et les deux jokers.
- Les anciennes lectures conservent leurs cartes. Une ancienne carte reste sélectionnable dans son tirage pour permettre son remplacement.
- Les personnalisations locales dont les identifiants sont toujours valides sont conservées.
- React et JSX conservés pour reprendre le prototype validé sans réécriture.
- Serveur de développement limité à `127.0.0.1`.
- Aucun backend pour la version locale.
- Aucun contenu officiel ou illustration officielle ajouté sans droits vérifiés.
- Icônes PNG restaurées depuis une source base64 pour contourner la limite texte du connecteur sans les corrompre.
