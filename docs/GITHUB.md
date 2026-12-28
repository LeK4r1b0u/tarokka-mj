# Mise en place du suivi GitHub

## État actuel

Le dépôt public `LeK4r1b0u/tarokka-mj` a été créé manuellement par l’utilisateur. La publication publique a été confirmée explicitement.

La première version du projet a été poussée manuellement sur `main` depuis le Mac avec un token personnel. La branche locale suit `origin/main`.

Le connecteur GitHub App sait lire le dépôt, mais ses écritures ont précédemment été refusées avec `403 Resource not accessible by integration`. Aucun ticket n’a été créé par le connecteur.

La version 0.3.0 avec le CSV final, les 14 arcanes majeurs, le générateur d’icônes et les nouveaux tests est préparée dans le canvas et dans le projet de travail. Elle n’a pas encore été poussée.

## Prochaine synchronisation manuelle

Après avoir remplacé les fichiers du dossier local par ceux de la nouvelle archive, lancer depuis le dossier du projet :

```bash
git add .
git commit -m "Intégrer le deck final et préparer la PWA"
git push
```

Ne lancer ce commit qu’après avoir vérifié les changements avec `git status` et `git diff`.

## Permissions du connecteur

Pour permettre au connecteur de publier directement, accorder au GitHub App connecté à Vibe l’accès à `tarokka-mj` avec `Contents: Read and write`.

Pour créer ensuite les tickets, accorder également `Issues: Read and write`.

## Icônes et limite du connecteur

Le connecteur transporte du texte. Les trois PNG sont donc décrits en base64 dans `scripts/generate-icons.mjs` et restaurés à l’identique par Node.js, sans dépendance externe.

La restauration a été vérifiée par comparaison des empreintes SHA-256 avant suppression et après régénération. Les commandes `npm run dev` et `npm run build` restaurent automatiquement les icônes. Les PNG générés sont ignorés par Git.

## Organisation prévue des tickets

Le suivi utilisera une issue parente et des sous-issues.

Issue parente : `Suivi de production Tarokka MJ`.

Sous-issues prévues :

1. `Valider le build Vite en local`, statut Todo.
2. `Synchroniser la version 0.3.0 et le deck final`, statut Todo.
3. `Valider le manifeste, les icônes et le hors ligne`, statut Todo.
4. `Tester l’installation PWA sur téléphone`, statut Backlog.
5. `Choisir et configurer l’hébergement HTTPS`, statut Backlog.
6. `Préparer le mode partagé MJ et joueurs`, statut Backlog.
