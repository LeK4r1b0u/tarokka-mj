# Tarokka MJ

Assistant MJ mobile pour préparer et révéler des lectures Tarokka de La Malédiction de Strahd.

Ce dépôt part du prototype React validé dans le canvas. Il ajoute une structure Vite, les modèles de contenu, les tests du moteur, un manifeste PWA, des icônes originales et un service worker hors ligne.

## État du projet

- Prototype fonctionnel : tirage, mode MJ privé, lecture publique, notes, historique et export.
- Contenu : deck final de 54 cartes, avec 40 communes et 14 arcanes majeurs, noms, présages et descriptions intégrés.
- Import et export : JSON et CSV à virgules ou points-virgules.
- Tests : moteur de tirage et imports exécutables avec Node.js seul.
- PWA : première implémentation du manifeste, des icônes et du cache hors ligne.
- Validation restante : build Vite, tests sur navigateurs et téléphones, publication HTTPS.

Le build Vite n’a pas encore été exécuté dans l’environnement de préparation, car l’installation de paquets y est bloquée. La première compilation doit donc être validée sur ta machine.

## Prérequis

- Node.js et npm compatibles avec la version de Vite du projet.
- Un navigateur récent.
- Un téléphone pour les tests finaux d’installation et de hors ligne.

Aucune base de données, aucun backend et aucun compte développeur mobile ne sont nécessaires pour cette version.

## Installation locale

```bash
npm install
npm run icons
npm test
npm run dev
```

Le serveur de développement écoute uniquement sur `127.0.0.1:5173`.

Les tests utilisent uniquement les modules natifs de Node.js. Tu peux aussi les lancer directement avant `npm install` :

```bash
node tests/engine.test.cjs
```

## Icônes PNG

Les trois PNG sont restaurés à l’identique par `npm run icons`, sans dépendance externe. Ils le sont aussi automatiquement avant `npm run dev` et `npm run build`.

Leur source base64 se trouve dans `scripts/generate-icons.mjs`. Cela permet au connecteur GitHub texte de publier le projet sans corrompre les octets binaires. Les PNG générés sont ignorés par Git.

## Tester la version de production en local

```bash
npm run build
npm run preview
```

Ouvre `http://localhost:4173`. Le service worker est enregistré uniquement en production. Attends quelques secondes après le premier chargement, puis passe hors ligne et recharge la page.

Vérifie ensuite :

- un tirage complet ;
- la révélation des cinq cartes ;
- l’import CSV et JSON ;
- la conservation des notes après fermeture ;
- le fonctionnement en mode avion ;
- l’installation depuis le navigateur.

## Structure

```text
src/App.jsx                 Prototype React et moteur de tirage
src/main.jsx                Point d’entrée et enregistrement du service worker
src/index.css               Styles Tailwind et styles globaux
public/manifest.webmanifest Métadonnées d’installation
public/sw.js                Précache, cache hors ligne et nettoyage des versions
public/icons/               Icônes originales et PNG générés
public/_headers             Consignes de cache pour les hébergeurs compatibles
scripts/generate-icons.mjs  Restauration des PNG sans dépendance
content/                    Modèles JSON et CSV des 54 cartes
tests/engine.test.cjs       Tests sans dépendances externes
docs/SUIVI.md               État et prochaines étapes
```

## Descriptions des cartes

Le deck final est déjà intégré dans `src/App.jsx` et dans les modèles de `content/`. Dans l’application, ouvre Deck & textes puis Importer pour charger un fichier JSON ou un CSV à virgules ou à points-virgules.

Champs acceptés :

- `id` : identifiant stable, à ne pas modifier ;
- `name` : nom affiché ;
- `omen` : présage court ;
- `description` : description complète ;
- `note` : note MJ privée.

Un import JSON peut ne contenir que les champs à modifier. Dans un CSV, les colonnes vides sont importées comme des valeurs vides.

## Publication

Publie le dossier `dist` sur un hébergement statique HTTPS. Si l’hébergeur compile le projet, utilise :

```text
Commande : npm run build
Dossier : dist
```

Le fichier `public/_headers` demande de ne pas mettre `sw.js` en cache longue durée et de conserver les assets hachés en cache immutable. Vérifie que ton hébergeur prend en charge ce fichier, sinon configure ces en-têtes manuellement.

`robots.txt` demande de ne pas indexer le site. Ce n’est pas un contrôle d’accès. Ne publie pas de spoilers, de notes privées ou de contenu officiel sans les droits nécessaires.

## Mises à jour du cache

À chaque version publiée :

1. Incrémente `CACHE_NAME` dans `public/sw.js`, par exemple de `tarokka-shell-v2` à `tarokka-shell-v3`.
2. Incrémente la version du projet si nécessaire.
3. Compile et publie.
4. Vérifie qu’une ancienne version est remplacée sans perdre les données locales.

Le service worker détecte les assets JavaScript et CSS référencés par le `index.html` du build pour les précacher. Les navigations utilisent le réseau en priorité avec repli sur le cache. Les autres ressources utilisent le cache en priorité.

## Données locales

Les données sont liées à l’origine du site. Celles du canvas ne sont pas transférées automatiquement vers une version publiée. Les decks peuvent être exportés puis réimportés. Les lectures historiques devront être recréées ou couvertes par un futur import de sauvegarde complète.

Pense à exporter régulièrement les données. Le stockage du navigateur n’est pas une sauvegarde.

## Droits et confidentialité

Les icônes SVG initiales du prototype sont originales. Les textes du deck final sont fournis par l’utilisateur. Aucune illustration officielle n’est incluse. Ce dépôt n’accorde aucune licence sur le contenu ajouté ultérieurement. La publication publique a été confirmée explicitement, mais ne publie pas de notes privées ou de contenu officiel sans les droits nécessaires.
