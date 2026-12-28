# Kit de descriptions Tarokka

Ce kit contient les 54 identifiants stables du prototype.

## Fichiers

- tarokka-modele-descriptions.csv : à ouvrir dans Excel ou LibreOffice.
- tarokka-modele-descriptions.json : à importer directement ou à modifier dans un éditeur de texte.

## Colonnes et champs

- id : identifiant technique. Ne pas le modifier.
- name : nom affiché sur la carte.
- omen : présage court visible sur la carte.
- description : description complète, affichée dans un panneau dépliable après révélation.
- note : note MJ par défaut, jamais affichée en mode public.

Tu peux remplir seulement certaines cartes. Les champs laissés vides dans un import partiel peuvent écraser le contenu existant : pour une mise à jour partielle en JSON, retire les champs que tu ne veux pas remplacer.

## Import dans l’application

Ouvre Deck & textes, puis Importer. Sélectionne le CSV ou le JSON. L’import vérifie les identifiants, les doublons et les types de champs avant d’appliquer les modifications.

Les descriptions sont destinées à être affichées aux joueurs. Les notes MJ restent privées.

## Illustrations

Ce kit ne contient aucune illustration officielle. Les visuels SVG du prototype sont originaux. Ajoute uniquement des images pour lesquelles tu disposes des droits nécessaires.
