# Mise en place du suivi GitHub

## État actuel

Le dépôt privé `LeK4r1b0u/tarokka-mj` a été créé manuellement par l’utilisateur.

La création automatique avait précédemment été refusée avec l’erreur `403 Resource not accessible by integration`. Après la création manuelle, une tentative de `push_files` sur `main` a échoué avec `404 Not Found` lors de la résolution de la branche par défaut.

Le connecteur ne voit donc pas le nouveau dépôt. Aucun fichier n’a été poussé et aucun ticket n’a été créé. La piste probable est un GitHub App qui n’a pas encore été autorisé sur ce dépôt.

## Débloquer le connecteur

Dans les réglages du GitHub App connecté à Vibe, autoriser l’accès au dépôt `tarokka-mj`, puis réessayer une seule fois le push sur `main`.

Si l’erreur 404 persiste, utiliser le push manuel ci-dessous sans multiplier les tentatives du connecteur.

## Push manuel de secours

Décompresser l’archive, puis depuis le dossier `tarokka-pwa` :

```bash
git init
git add .
git commit -m "Initialiser Tarokka MJ"
git branch -M main
git remote add origin https://github.com/LeK4r1b0u/tarokka-mj.git
git push -u origin main
```

Ces commandes supposent que Git et l’authentification GitHub sont déjà configurés sur la machine. Elles incluent les PNG binaires, que le connecteur texte ne doit pas transporter sous forme de chaîne sous peine de les corrompre.

## Organisation prévue des tickets

Le connecteur ne propose pas de création de GitHub Projects board. Le suivi utilisera une issue parente et des sous-issues après le premier push.

Issue parente : `Suivi de production Tarokka MJ`.

Sous-issues prévues :

1. `Valider le build Vite en local`, statut Todo.
2. `Finaliser les descriptions des 54 cartes`, statut In progress.
3. `Valider le manifeste, les icônes et le hors ligne`, statut Todo.
4. `Tester l’installation PWA sur téléphone`, statut Backlog.
5. `Choisir et configurer l’hébergement HTTPS`, statut Backlog.
6. `Préparer le mode partagé MJ et joueurs`, statut Backlog.
