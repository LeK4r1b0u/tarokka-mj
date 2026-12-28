
import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STORAGE = {
  readings: "tarokka.readings.v1",
  active: "tarokka.active.v1",
  overrides: "tarokka.overrides.v1",
  settings: "tarokka.settings.v1",
};

const POSITIONS = [
  {
    id: "tome",
    numeral: "I",
    title: "Le Tome de Strahd",
    short: "Tome",
    pack: "common",
    description: "La première carte commune indique où chercher le Tome de Strahd.",
    prompt: "Une connaissance ancienne attend dans un lieu que les vivants ont oublié.",
  },
  {
    id: "symbol",
    numeral: "II",
    title: "Le Symbole sacré de Ravenkind",
    short: "Symbole sacré",
    pack: "common",
    description: "La deuxième carte commune indique où chercher le Symbole sacré de Ravenkind.",
    prompt: "Une lueur de protection survit quelque part dans les ténèbres.",
  },
  {
    id: "sunsword",
    numeral: "III",
    title: "L’Épée solaire",
    short: "Épée solaire",
    pack: "common",
    description: "La troisième carte commune indique où chercher l’Épée solaire.",
    prompt: "Une lame capable de blesser la nuit sommeille encore.",
  },
  {
    id: "ally",
    numeral: "IV",
    title: "L’allié puissant",
    short: "Allié",
    pack: "high",
    description: "Le premier arcane majeur désigne un allié capable d’aider les personnages.",
    prompt: "Quelqu’un connaît ton nom et pourrait choisir de t’aider.",
  },
  {
    id: "strahd",
    numeral: "V",
    title: "La position de Strahd",
    short: "Strahd",
    pack: "high",
    description: "Le deuxième arcane majeur indique où Strahd attendra dans Castle Ravenloft.",
    prompt: "Le comte a déjà choisi la pièce où se jouera la dernière scène.",
  },
];

const BASE_DECK = [
  {
    "id": "common-swords-A",
    "name": "La Vengeresse",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "A",
    "value": 1,
    "color": "#d7d2e2",
    "omen": "Un seuil s’ouvre là où tu voyais un mur. Une décision tranchante approche.",
    "description": "Justice et réparation des injustices par vengeance ; individus investis dans une quête pour débarrasser le mon d’un grand mal",
    "note": ""
  },
  {
    "id": "common-swords-2",
    "name": "Le Paladin",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "2",
    "value": 2,
    "color": "#d7d2e2",
    "omen": "Deux routes se ressemblent. Une seule garde ta trace. Une décision tranchante approche.",
    "description": "Combattants altruistes et justes ; individus intègres qui vivent en suivant un code d’honneur",
    "note": ""
  },
  {
    "id": "common-swords-3",
    "name": "Le Soldat",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "3",
    "value": 3,
    "color": "#d7d2e2",
    "omen": "Trois voix parlent. Une seule dit la vérité. Une décision tranchante approche.",
    "description": "Guerre et sacrifice ; l’endurance pour résister à une grande adversité",
    "note": ""
  },
  {
    "id": "common-swords-4",
    "name": "Le Mercenaire",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "4",
    "value": 4,
    "color": "#d7d2e2",
    "omen": "Une porte apparemment close cache un passage. Une décision tranchante approche.",
    "description": "Force intérieure et courage ; individus qui combattent pour le pouvoir et les richesses",
    "note": ""
  },
  {
    "id": "common-swords-5",
    "name": "Le Myrmidon",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "5",
    "value": 5,
    "color": "#d7d2e2",
    "omen": "Une main secourable porte peut-être un couteau. Une décision tranchante approche.",
    "description": "Grands héros ; un soudain revers du destin ; la victoire du probable perdant contre un puissant ennemi",
    "note": ""
  },
  {
    "id": "common-swords-6",
    "name": "Le Berserker",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "6",
    "value": 6,
    "color": "#d7d2e2",
    "omen": "Un ancien serment revient collecter ce qu’on lui doit. Une décision tranchante approche.",
    "description": "L’aspect brutal et barbare de la guerre ; soif de sang ; individus dont la nature est bestiale",
    "note": ""
  },
  {
    "id": "common-swords-7",
    "name": "L’Encapuchonné",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "7",
    "value": 7,
    "color": "#d7d2e2",
    "omen": "Le silence d’un témoin en dit plus qu’un discours. Une décision tranchante approche.",
    "description": "Bigoterie, intolérance et xénophobie ; une présence mystérieuse ou un nouveau venu",
    "note": ""
  },
  {
    "id": "common-swords-8",
    "name": "Le Dictateur",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "8",
    "value": 8,
    "color": "#d7d2e2",
    "omen": "Ce qui était enterré commence à se souvenir. Une décision tranchante approche.",
    "description": "Tous les défauts des gouvernements et du commandement ; individus qui règnent par la peur et la violence",
    "note": ""
  },
  {
    "id": "common-swords-9",
    "name": "Le Tortionnaire",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "9",
    "value": 9,
    "color": "#d7d2e2",
    "omen": "Une victoire proche cache son prix en petits caractères. Une décision tranchante approche.",
    "description": "L’imminence d’une souffrance ou d’une impitoyable cruauté ; individu irrémédiablement malfaisant ou sadique",
    "note": ""
  },
  {
    "id": "common-swords-10",
    "name": "Le Combattant",
    "pack": "common",
    "suit": "swords",
    "suitName": "Épées",
    "rank": "10",
    "value": 10,
    "color": "#d7d2e2",
    "omen": "Le cercle se referme, mais une issue reste possible. Une décision tranchante approche.",
    "description": "Force et puissance personnifiées ; violence ; ceux qui utilisent la force pour atteindre leurs objectifs",
    "note": ""
  },
  {
    "id": "common-glyphs-A",
    "name": "Le Moine",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "A",
    "value": 1,
    "color": "#e7a5b5",
    "omen": "Un seuil s’ouvre là où tu voyais un mur. Un signe ancien attend d’être lu.",
    "description": "Sérénité ; force intérieure et indépendance ; assurance suprême sans arrogance",
    "note": ""
  },
  {
    "id": "common-glyphs-2",
    "name": "Le Missionnaire",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "2",
    "value": 2,
    "color": "#e7a5b5",
    "omen": "Deux routes se ressemblent. Une seule garde ta trace. Un signe ancien attend d’être lu.",
    "description": "Individus qui transmettent sagesse et foi ; avertissement quant à la propagation de la peur et de l’ignorance",
    "note": ""
  },
  {
    "id": "common-glyphs-3",
    "name": "La Guérisseuse",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "3",
    "value": 3,
    "color": "#e7a5b5",
    "omen": "Trois voix parlent. Une seule dit la vérité. Un signe ancien attend d’être lu.",
    "description": "Guérison ; maladie mentale, maladie physique, ou malédiction contagieuse ; individus versés dans l’application des soins",
    "note": ""
  },
  {
    "id": "common-glyphs-4",
    "name": "La Bergère",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "4",
    "value": 4,
    "color": "#e7a5b5",
    "omen": "Une porte apparemment close cache un passage. Un signe ancien attend d’être lu.",
    "description": "Individus qui protègent autrui ; quelqu’un qui porte un fardeau bien trop lourd pour lui tout seul",
    "note": ""
  },
  {
    "id": "common-glyphs-5",
    "name": "Le Druide",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "5",
    "value": 5,
    "color": "#e7a5b5",
    "omen": "Une main secourable porte peut-être un couteau. Un signe ancien attend d’être lu.",
    "description": "Ambivalence et cruauté de la nature et de ceux attirés par elle : trouble intérieur",
    "note": ""
  },
  {
    "id": "common-glyphs-6",
    "name": "L’Anarchiste",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "6",
    "value": 6,
    "color": "#e7a5b5",
    "omen": "Un ancien serment revient collecter ce qu’on lui doit. Un signe ancien attend d’être lu.",
    "description": "Changement fondamental d’un individu dont les convictions sont mises à l’épreuve",
    "note": ""
  },
  {
    "id": "common-glyphs-7",
    "name": "Le Charlatan",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "7",
    "value": 7,
    "color": "#e7a5b5",
    "omen": "Le silence d’un témoin en dit plus qu’un discours. Un signe ancien attend d’être lu.",
    "description": "Menteurs ; individus qui prétendent croire à quelque chose mais qui croient, en réalité, à autre chose",
    "note": ""
  },
  {
    "id": "common-glyphs-8",
    "name": "L’Evêque",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "8",
    "value": 8,
    "color": "#e7a5b5",
    "omen": "Ce qui était enterré commence à se souvenir. Un signe ancien attend d’être lu.",
    "description": "Stricte adhésion à un code ou une croyance ; individus qui complotent et planifient",
    "note": ""
  },
  {
    "id": "common-glyphs-9",
    "name": "Le Traître",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "9",
    "value": 9,
    "color": "#e7a5b5",
    "omen": "Une victoire proche cache son prix en petits caractères. Un signe ancien attend d’être lu.",
    "description": "Trahison de quelqu’un de proche et de fiable ; un amoindrissement ou une perte de foi",
    "note": ""
  },
  {
    "id": "common-glyphs-10",
    "name": "Le Prêtre",
    "pack": "common",
    "suit": "glyphs",
    "suitName": "Glyphes",
    "rank": "10",
    "value": 10,
    "color": "#e7a5b5",
    "omen": "Le cercle se referme, mais une issue reste possible. Un signe ancien attend d’être lu.",
    "description": "Eveil spirituel ; individus qui suivent une divinité, un système de valeur ou un but supérieur",
    "note": ""
  },
  {
    "id": "common-coins-A",
    "name": "La Bretteuse",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "A",
    "value": 1,
    "color": "#dfbd72",
    "omen": "Un seuil s’ouvre là où tu voyais un mur. Une dette ou un trésor change de main.",
    "description": "Individus qui aiment l’argent mais le distribuent pourtant sans compter ; vauriens ou canailles sympathiques",
    "note": ""
  },
  {
    "id": "common-coins-2",
    "name": "La Philanthrope",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "2",
    "value": 2,
    "color": "#dfbd72",
    "omen": "Deux routes se ressemblent. Une seule garde ta trace. Une dette ou un trésor change de main.",
    "description": "Oeuvre de bienfaisance et don à grande échelle ; individus qui utilisent leurs richesses pour combattre le mal et les maladies",
    "note": ""
  },
  {
    "id": "common-coins-3",
    "name": "Le Négociant",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "3",
    "value": 3,
    "color": "#dfbd72",
    "omen": "Trois voix parlent. Une seule dit la vérité. Une dette ou un trésor change de main.",
    "description": "Commerce ; contrebande et marché noir ; troc équitable et juste",
    "note": ""
  },
  {
    "id": "common-coins-4",
    "name": "La Marchande",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "4",
    "value": 4,
    "color": "#dfbd72",
    "omen": "Une porte apparemment close cache un passage. Une dette ou un trésor change de main.",
    "description": "Une marchandise rare ou une opportunité d’affaires ; opérations commerciales dangereuses ou malhonnêtes",
    "note": ""
  },
  {
    "id": "common-coins-5",
    "name": "Le Membre de guilde",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "5",
    "value": 5,
    "color": "#dfbd72",
    "omen": "Une main secourable porte peut-être un couteau. Une dette ou un trésor change de main.",
    "description": "Individus au même état d’esprit rassemblés autour d’un objectif commun ; fierté du travail bien fait",
    "note": ""
  },
  {
    "id": "common-coins-6",
    "name": "Le Mendiant",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "6",
    "value": 6,
    "color": "#dfbd72",
    "omen": "Un ancien serment revient collecter ce qu’on lui doit. Une dette ou un trésor change de main.",
    "description": "Changement soudain de statut ou revers économique",
    "note": ""
  },
  {
    "id": "common-coins-7",
    "name": "La Voleuse",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "7",
    "value": 7,
    "color": "#dfbd72",
    "omen": "Le silence d’un témoin en dit plus qu’un discours. Une dette ou un trésor change de main.",
    "description": "Individus qui volent ou cambriolent ; perte d’un bien, de la beauté, de l’innocence, d’une amitié ou de réputation",
    "note": ""
  },
  {
    "id": "common-coins-8",
    "name": "Le Percepteur",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "8",
    "value": 8,
    "color": "#dfbd72",
    "omen": "Ce qui était enterré commence à se souvenir. Une dette ou un trésor change de main.",
    "description": "Corruption ; honnêteté au sein d’un gouvernement ou d’une organisation corrompus",
    "note": ""
  },
  {
    "id": "common-coins-9",
    "name": "L’Avare",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "9",
    "value": 9,
    "color": "#dfbd72",
    "omen": "Une victoire proche cache son prix en petits caractères. Une dette ou un trésor change de main.",
    "description": "Richesses amassées ; individus irrémédiablement mécontents ou qui estiment que l’argent est insignifiant",
    "note": ""
  },
  {
    "id": "common-coins-10",
    "name": "Le Roublard",
    "pack": "common",
    "suit": "coins",
    "suitName": "Pièces",
    "rank": "10",
    "value": 10,
    "color": "#dfbd72",
    "omen": "Le cercle se referme, mais une issue reste possible. Une dette ou un trésor change de main.",
    "description": "Tous ceux pour qui l’argent est important ; individus qui pensent que l’argent est la clé de leur succès",
    "note": ""
  },
  {
    "id": "common-stars-A",
    "name": "La Transmutatrice",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "A",
    "value": 1,
    "color": "#a8c9c2",
    "omen": "Un seuil s’ouvre là où tu voyais un mur. Une constellation indique un chemin incertain.",
    "description": "Une nouvelle découverte ; l’avènement de choses inattendues ; chaos et conséquences imprévues",
    "note": ""
  },
  {
    "id": "common-stars-2",
    "name": "La Devineresse",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "2",
    "value": 2,
    "color": "#a8c9c2",
    "omen": "Deux routes se ressemblent. Une seule garde ta trace. Une constellation indique un chemin incertain.",
    "description": "La recherche de connaissances tempérée par la sagesse ; vérité et honnêteté ; sages et prophétie",
    "note": ""
  },
  {
    "id": "common-stars-3",
    "name": "L’Enchanteresse",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "3",
    "value": 3,
    "color": "#a8c9c2",
    "omen": "Trois voix parlent. Une seule dit la vérité. Une constellation indique un chemin incertain.",
    "description": "Trouble intime provoqué par la confusion, peur de l’échec ou fausse information",
    "note": ""
  },
  {
    "id": "common-stars-4",
    "name": "L’Abjuratrice",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "4",
    "value": 4,
    "color": "#a8c9c2",
    "omen": "Une porte apparemment close cache un passage. Une constellation indique un chemin incertain.",
    "description": "Individus guidés par la logique, le raisonnement ; information ou indice négligés mais pourtant importants",
    "note": ""
  },
  {
    "id": "common-stars-5",
    "name": "L’Elémentaliste",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "5",
    "value": 5,
    "color": "#a8c9c2",
    "omen": "Une main secourable porte peut-être un couteau. Une constellation indique un chemin incertain.",
    "description": "Triomphe de la nature sur la civilisation ; désastres naturels et récoltes abondantes",
    "note": ""
  },
  {
    "id": "common-stars-6",
    "name": "L’Evocatrice",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "6",
    "value": 6,
    "color": "#a8c9c2",
    "omen": "Un ancien serment revient collecter ce qu’on lui doit. Une constellation indique un chemin incertain.",
    "description": "Puissance magique ou surnaturelle incontrôlable ; magie à des fins destructices",
    "note": ""
  },
  {
    "id": "common-stars-7",
    "name": "L’Illusionniste",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "7",
    "value": 7,
    "color": "#a8c9c2",
    "omen": "Le silence d’un témoin en dit plus qu’un discours. Une constellation indique un chemin incertain.",
    "description": "Mensonges et tromperie ; grandes conspirations ; sociétés secrètes ; présence d’un arnaqueur ou d’un saboteur",
    "note": ""
  },
  {
    "id": "common-stars-8",
    "name": "Le Nécromancien",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "8",
    "value": 8,
    "color": "#a8c9c2",
    "omen": "Ce qui était enterré commence à se souvenir. Une constellation indique un chemin incertain.",
    "description": "Événement anormaux et obsessions maladives ; individus engagés sur la voie de la destruction",
    "note": ""
  },
  {
    "id": "common-stars-9",
    "name": "L’Invocatrice",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "9",
    "value": 9,
    "color": "#a8c9c2",
    "omen": "Une victoire proche cache son prix en petits caractères. Une constellation indique un chemin incertain.",
    "description": "L'imminence d'une menace surnaturelle imprévue ; individus qui se voient comme les égaux des dieux",
    "note": ""
  },
  {
    "id": "common-stars-10",
    "name": "Le Magicien",
    "pack": "common",
    "suit": "stars",
    "suitName": "Étoiles",
    "rank": "10",
    "value": 10,
    "color": "#a8c9c2",
    "omen": "Le cercle se referme, mais une issue reste possible. Une constellation indique un chemin incertain.",
    "description": "Mystères et énigmes ; l’inconnu ; individus qui briguent par le pouvoir magique et de grandes connaissance",
    "note": ""
  },
  {
    "id": "high-special-1",
    "name": "L’Artefact",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "I",
    "value": 11,
    "color": "#dfbd72",
    "omen": "Une relique capable de changer la partie sommeille quelque part. La protéger, la voler ou la détruire aura un prix.",
    "description": "L’importance d’un objet matériellement que l’on doit obtenir, protéger ou détruire à tout prix",
    "note": ""
  },
  {
    "id": "high-special-2",
    "name": "L’Homme brisé",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "II",
    "value": 12,
    "color": "#8f9bb3",
    "omen": "Une défaite ancienne laisse encore une place vide à table. Quelqu’un pourrait en faire une force, ou un piège.",
    "description": "Défaite, échec et désespoir ; la perte de quelque chose ou de quelqu’un d’important, qui provoque un sentiment d’incomplétude",
    "note": ""
  },
  {
    "id": "high-special-3",
    "name": "L’innocente",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "III",
    "value": 13,
    "color": "#e7a5b5",
    "omen": "Une vie précieuse ignore le danger qui la chasse. La protéger pourrait te mettre dans le viseur de Strahd.",
    "description": "Un être d’une grande importance dont la vie est en danger (et qui peut être sans défense ou simplement inconscient du péril)",
    "note": ""
  },
  {
    "id": "high-special-4",
    "name": "La Bête",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "IV",
    "value": 14,
    "color": "#b86f6f",
    "omen": "Une rage ancienne se cache derrière un visage familier. Ne confonds pas la cage avec la bête.",
    "description": "Une rage ou une passion importante ; quelque chose de bestial ou de nocif, sous-jacent ou qui se cache au vu et su de tous",
    "note": ""
  },
  {
    "id": "high-special-5",
    "name": "La Marionnette",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "V",
    "value": 15,
    "color": "#b8a9d9",
    "omen": "Quelqu’un tire les ficelles depuis l’ombre. La main qui te tend une aide pourrait ne pas être libre.",
    "description": "La présence d’un espoir ou d’un séide au service d’une puissance supérieure ; une rencontre avec une personne manipulée ou un sous-fifre",
    "note": ""
  },
  {
    "id": "high-special-6",
    "name": "La Tentatrice",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "VI",
    "value": 16,
    "color": "#e7a5b5",
    "omen": "Une offre trop belle cache un piège bien habillé. La tentation connaît déjà ton nom.",
    "description": "Personne induite en erreur ou mise en danger par la tentation ou l’irresponsabilité ; quelqu’un qui tente autrui à des fins malveillantes",
    "note": ""
  },
  {
    "id": "high-special-7",
    "name": "Le Bourreau",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "VII",
    "value": 17,
    "color": "#a87c84",
    "omen": "Une accusation circule plus vite que la vérité. La sentence pourrait tomber avant le procès.",
    "description": "La mort imminente de quelqu’un injustement ou justement condamné ; fausses accusations ou poursuites judiciaires injustifiés",
    "note": ""
  },
  {
    "id": "high-special-8",
    "name": "Le Cavalier",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "VIII",
    "value": 18,
    "color": "#9aa7b8",
    "omen": "Un cavalier sans visage annonce une perte irréparable. Les portes closes ne l’arrêteront pas.",
    "description": "La mort ; désastre sous la forme d’une perte de richesse ou de propriété, horrible défaire ou extinction d’une lignée",
    "note": ""
  },
  {
    "id": "high-special-9",
    "name": "Le Corbeau",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "IX",
    "value": 19,
    "color": "#a8c9c2",
    "omen": "Un corbeau connaît un secret qui peut te sauver. Il ne parle qu’à ceux qui savent écouter.",
    "description": "Une source d’information cachée ; une tournure avantageuse des évènements ; un secret potentiellement bénéfique",
    "note": ""
  },
  {
    "id": "high-special-10",
    "name": "Le Donjon",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "X",
    "value": 20,
    "color": "#8f7c99",
    "omen": "Les murs les plus solides sont parfois ceux que tu portes dans ta tête. Une porte intérieure attend d’être ouverte.",
    "description": "Isolement et emprisonnement ; avoir un état d’esprit si conservateur qu’on devient prisonnier de ses propres certitudes",
    "note": ""
  },
  {
    "id": "high-special-11",
    "name": "Le Fantôme",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "XI",
    "value": 21,
    "color": "#b8a9d9",
    "omen": "Une vieille connaissance refait surface avec un sourire que tu reconnais. Ce que tu as enterré vient réclamer son dû.",
    "description": "Le passé qui ressurgit ; le retour d’un vieil ennemi ou la découverte d’un secret enfoui depuis longtemps",
    "note": ""
  },
  {
    "id": "high-special-12",
    "name": "Le Sombre seigneur",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "XII",
    "value": 22,
    "color": "#c5a45f",
    "omen": "Un pouvoir malveillant déplace les pièces sans quitter son trône. Ses plans te concernent déjà.",
    "description": "Un unique individu puissant à la nature malveillante dont les objectifs peuvent avoir des conséquences énormes",
    "note": ""
  },
  {
    "id": "high-special-13",
    "name": "Le Voyant",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "XIII",
    "value": 23,
    "color": "#a8c9c2",
    "omen": "Une vision te montre le danger avant qu’il ne prenne forme. Tes choix peuvent encore changer la fin, si tu acceptes de voir clair.",
    "description": "Inspiration et intellect affûté ; un évènement à venir dont les conséquences peuvent varier en fonction des décisions d’un esprit éclairé",
    "note": ""
  },
  {
    "id": "high-special-14",
    "name": "Les Brumes",
    "pack": "high",
    "suit": "special",
    "suitName": "Arcane majeur",
    "rank": "XIV",
    "value": 24,
    "color": "#8f9bb3",
    "omen": "La brume efface les repères et referme le chemin derrière toi. Le voyage sera inévitable, mais pas nécessairement solitaire.",
    "description": "Quelque chose d’inattendu ou de mystérieux qui ne peut être évité ; une quête ou un voyage important qui mettra à l’épreuve l’esprit de celui qui l’entreprend",
    "note": ""
  }
];

function loadLocal(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function storeLocal(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

function randomValue() {
  if (globalThis.crypto && globalThis.crypto.getRandomValues) {
    const values = new Uint32Array(1);
    globalThis.crypto.getRandomValues(values);
    return values[0] / 4294967296;
  }
  return Math.random();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(randomValue() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function makeId() {
  if (globalThis.crypto && globalThis.crypto.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
  return `lecture-${Date.now()}-${Math.floor(randomValue() * 100000)}`;
}

function createReading(deck) {
  const common = shuffle(deck.filter((card) => card.pack === "common"));
  const high = shuffle(deck.filter((card) => card.pack === "high"));
  const selected = [...common.slice(0, 3), ...high.slice(0, 2)];
  const now = new Date().toISOString();
  return {
    id: makeId(),
    createdAt: now,
    updatedAt: now,
    status: "active",
    currentIndex: 0,
    entries: POSITIONS.map((position, index) => ({
      positionId: position.id,
      card: selected[index],
      revealed: false,
      note: "",
      location: "",
      modified: false,
    })),
  };
}

function formatDate(value) {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function downloadJson(filename, data) {
  downloadFile(filename, JSON.stringify(data, null, 2), "application/json");
}

function csvCell(value) {
  return `"${String(value == null ? "" : value).replace(/"/g, '""')}"`;
}

function deckCsvPayload(cards) {
  const fields = ["id", "name", "omen", "description", "note"];
  const rows = cards.map((card) => fields.map((field) => csvCell(card[field])).join(","));
  return [fields.map(csvCell).join(","), ...rows].join("\r\n");
}

function downloadDeckCsv(cards, filename = "tarokka-deck.csv") {
  downloadFile(filename, `\uFEFF${deckCsvPayload(cards)}`, "text/csv;charset=utf-8");
}

function deckPayload(cards) {
  return {
    format: "tarokka-deck",
    version: 1,
    exportedAt: new Date().toISOString(),
    cards: cards.map((card) => ({
      id: card.id,
      name: card.name,
      omen: card.omen,
      description: card.description || "",
      note: card.note || "",
    })),
  };
}

function parseCsv(text) {
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
  const firstLine = text.split(/\r?\n/, 1)[0];
  const delimiter = firstLine.includes(";") ? ";" : ",";
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (inQuotes) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"' && field.length === 0) {
      inQuotes = true;
    } else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (inQuotes) throw new Error("Le CSV contient un guillemet non fermé.");
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  const nonEmptyRows = rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
  if (nonEmptyRows.length < 2) throw new Error("Le CSV doit contenir un en-tête et au moins une carte.");
  const headers = nonEmptyRows[0].map((header) => header.trim());
  if (headers[0] !== "id") throw new Error("La première colonne du CSV doit être « id ».");
  return nonEmptyRows.slice(1).map((cells) => {
    const card = {};
    headers.forEach((header, index) => {
      if (header) card[header] = cells[index] || "";
    });
    return card;
  });
}

function parseDeckImport(text) {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("Le contenu à importer est vide.");
  let cards;
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      throw new Error("Le contenu n’est pas un JSON valide.");
    }
    cards = Array.isArray(parsed) ? parsed : parsed.cards;
  } else {
    cards = parseCsv(text);
  }
  if (!Array.isArray(cards)) {
    throw new Error("Le fichier doit contenir une liste de cartes.");
  }
  const validIds = new Set(BASE_DECK.map((card) => card.id));
  const allowedFields = ["name", "omen", "description", "note"];
  const seen = new Set();
  const updates = {};
  cards.forEach((card, index) => {
    if (!card || typeof card !== "object" || typeof card.id !== "string") {
      throw new Error(`Carte ${index + 1} : identifiant « id » manquant.`);
    }
    if (!validIds.has(card.id)) {
      throw new Error(`Carte ${index + 1} : identifiant inconnu « ${card.id} ».`);
    }
    if (seen.has(card.id)) {
      throw new Error(`Carte ${index + 1} : identifiant dupliqué « ${card.id} ».`);
    }
    seen.add(card.id);
    const update = {};
    allowedFields.forEach((field) => {
      if (card[field] !== undefined) {
        if (typeof card[field] !== "string") {
          throw new Error(`Carte ${card.id} : le champ « ${field} » doit être du texte.`);
        }
        update[field] = card[field].trim();
      }
    });
    if (!Object.keys(update).length) {
      throw new Error(`Carte ${card.id} : aucun contenu à importer.`);
    }
    if (update.name !== undefined && !update.name.trim()) {
      throw new Error(`Carte ${card.id} : le nom ne peut pas être vide.`);
    }
    if (update.omen !== undefined && !update.omen.trim()) {
      throw new Error(`Carte ${card.id} : le présage ne peut pas être vide.`);
    }
    updates[card.id] = update;
  });
  if (!Object.keys(updates).length) {
    throw new Error("Aucune carte à importer.");
  }
  return updates;
}

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (name === "home") return <svg {...common}><path d="M3 11.5 12 4l9 7.5" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></svg>;
  if (name === "cards") return <svg {...common}><rect x="6" y="3" width="12" height="17" rx="2" /><path d="m6 7-2 .5a2 2 0 0 0-1.4 2.4l2.2 8.1M18 7l2 .5a2 2 0 0 1 1.4 2.4l-2.2 8.1M9 8h6M9 12h6" /></svg>;
  if (name === "deck") return <svg {...common}><rect x="4" y="4" width="13" height="17" rx="2" /><path d="m8 2 11 2a2 2 0 0 1 1.6 2.3l-2 13M8 9h5M8 13h5" /></svg>;
  if (name === "history") return <svg {...common}><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" /></svg>;
  if (name === "settings") return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" /></svg>;
  if (name === "lock") return <svg {...common}><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></svg>;
  if (name === "eye") return <svg {...common}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></svg>;
  if (name === "download") return <svg {...common}><path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4" /></svg>;
  if (name === "trash") return <svg {...common}><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6" /></svg>;
  if (name === "arrow") return <svg {...common}><path d="M5 12h14m-5-5 5 5-5 5" /></svg>;
  if (name === "back") return <svg {...common}><path d="M19 12H5m5-5-5 5 5 5" /></svg>;
  if (name === "shuffle") return <svg {...common}><path d="M3 7h3c5 0 7 10 12 10h3M18 14l3 3-3 3M3 17h3c2 0 3-1.5 4-3M14 7c1-1 2-1 4-1h3M18 3l3 3-3 3" /></svg>;
  if (name === "plus") return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
  if (name === "check") return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
  if (name === "close") return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  return null;
}

function SuitIcon({ suit, size = 64, color = "currentColor" }) {
  const props = { width: size, height: size, viewBox: "0 0 64 64", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (suit === "swords") {
    return <svg {...props}><path d="m14 50 32-36M18 14l32 36M12 42l10 10M42 42l10 10M10 52l8-8M46 44l8-8" /><path d="m40 10 6 4-4 6M24 10l-6 4 4 6" /></svg>;
  }
  if (suit === "glyphs") {
    return <svg {...props}><path d="M5 32s10-17 27-17 27 17 27 17-10 17-27 17S5 32 5 32Z" /><circle cx="32" cy="32" r="8" /><path d="M32 24v16M24 32h16" /></svg>;
  }
  if (suit === "coins") {
    return <svg {...props}><circle cx="24" cy="25" r="14" /><circle cx="40" cy="39" r="14" /><path d="M24 17v16M18 21h12M18 29h12M40 31v16M34 35h12M34 43h12" /></svg>;
  }
  if (suit === "stars") {
    return <svg {...props}><path d="m32 5 5 17 17-5-12 13 12 13-17-5-5 17-5-17-17 5 12-13L10 17l17 5Z" /><circle cx="32" cy="30" r="5" /></svg>;
  }
  return <svg {...props}><path d="M45 8a25 25 0 1 0 11 39A22 22 0 0 1 45 8Z" /><path d="m18 18 3 6 6 3-6 3-3 6-3-6-6-3 6-3ZM46 38l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" /></svg>;
}

function CardBack({ compact = false }) {
  return (
    <div className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.25rem] border border-[#8f769f]/50 bg-[#171220] ${compact ? "p-3" : "p-6"}`} style={{ boxShadow: "inset 0 0 35px rgba(0,0,0,.65), 0 18px 45px rgba(0,0,0,.35)" }}>
      <div className="absolute inset-2 rounded-[1rem] border border-[#b99bc7]/20" />
      <div className="absolute inset-4 rounded-[.8rem] border border-[#b99bc7]/10" />
      <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 200 320" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 200 120M0 100 200 180M0 160 200 240M0 220 200 300M200 40 0 120M200 100 0 180M200 160 0 240M200 220 0 300" stroke="#b99bc7" strokeWidth=".6" />
        <circle cx="100" cy="160" r="72" stroke="#b99bc7" strokeWidth=".8" />
        <circle cx="100" cy="160" r="52" stroke="#b99bc7" strokeWidth=".8" />
      </svg>
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#b99bc7]/30 bg-[#0e0b14]/80">
        <SuitIcon suit="special" size={compact ? 42 : 58} color="#c7a9d4" />
      </div>
      <div className="relative mt-4 text-center font-serif text-xs uppercase tracking-[.35em] text-[#c7b4cf]">Tarokka</div>
      {!compact && <div className="relative mt-2 text-center text-[10px] uppercase tracking-[.2em] text-[#776b80]">Le destin attend</div>}
    </div>
  );
}

function CardFront({ card, compact = false }) {
  const high = card.pack === "high";
  return (
    <div className={`relative flex h-full w-full flex-col overflow-hidden rounded-[1.25rem] border bg-[#17131c] ${high ? "border-[#c5a45f]/70" : "border-[#8f769f]/60"} ${compact ? "p-4" : "p-6"}`} style={{ boxShadow: "inset 0 0 45px rgba(0,0,0,.55), 0 18px 45px rgba(0,0,0,.35)" }}>
      <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(circle at 50% 35%, ${card.color}22, transparent 58%)` }} />
      <div className="absolute inset-2 rounded-[1rem] border border-white/10" />
      <div className="relative flex items-start justify-between">
        <div className="font-serif text-2xl text-[#f0e8f4]">{card.rank}</div>
        <div className="rounded-full border border-white/10 px-2 py-1 text-[9px] uppercase tracking-[.16em] text-[#a99bb0]">{high ? "Supérieur" : "Commun"}</div>
      </div>
      <div className="relative flex flex-1 flex-col items-center justify-center py-4">
        <div className="flex items-center justify-center rounded-full border border-white/10 bg-black/20" style={{ width: compact ? 82 : 132, height: compact ? 82 : 132, boxShadow: `0 0 45px ${card.color}18` }}>
          <SuitIcon suit={card.suit} size={compact ? 50 : 82} color={card.color} />
        </div>
        <div className="mt-4 text-center font-serif text-[10px] uppercase tracking-[.28em]" style={{ color: card.color }}>{card.suitName}</div>
      </div>
      <div className="relative text-center">
        <div className={`font-serif text-[#f3edf6] ${compact ? "text-lg" : "text-2xl"}`}>{card.name}</div>
        {!compact && <div className="mx-auto mt-3 max-w-[16rem] text-center text-sm leading-6 text-[#c4b9ca]">{card.omen}</div>}
      </div>
    </div>
  );
}

function Button({ children, onClick, variant = "primary", disabled = false, className = "", type = "button" }) {
  const variants = {
    primary: "border-[#b795c7]/50 bg-[#8f6ca3] text-white hover:bg-[#9d7bb0]",
    secondary: "border-white/10 bg-white/[.05] text-[#e8e0eb] hover:bg-white/[.09]",
    ghost: "border-transparent bg-transparent text-[#b9aec0] hover:bg-white/[.05] hover:text-white",
    danger: "border-[#b75f68]/30 bg-[#6f2f38]/20 text-[#edaab0] hover:bg-[#6f2f38]/35",
  };
  return (
    <motion.button whileTap={disabled ? undefined : { scale: 0.98 }} type={type} onClick={onClick} disabled={disabled} className={`min-h-12 rounded-xl border px-4 py-3 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant]} ${className}`}>
      {children}
    </motion.button>
  );
}

function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "border-white/10 bg-white/[.04] text-[#a99fb0]",
    private: "border-[#d2a85f]/30 bg-[#d2a85f]/10 text-[#e2c27f]",
    success: "border-[#6fa58d]/30 bg-[#6fa58d]/10 text-[#9ac7b3]",
  };
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] uppercase tracking-[.14em] ${tones[tone]}`}>{children}</span>;
}

function Modal({ title, onClose, children }) {
  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.div role="dialog" aria-modal="true" aria-label={title} className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#17131e] p-5 shadow-2xl" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl text-[#f1e9f4]">{title}</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-[#a99fb0] hover:bg-white/5 hover:text-white" aria-label="Fermer"><Icon name="close" /></button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/[.07] bg-white/[.025] p-4 text-left">
      <span><span className="block text-sm text-[#e9e1ec]">{label}</span><span className="mt-1 block text-xs leading-5 text-[#8f8497]">{description}</span></span>
      <span className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${checked ? "border-[#a984b8] bg-[#80608f]" : "border-white/10 bg-white/10"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${checked ? "translate-x-6" : "translate-x-1"}`} /></span>
    </button>
  );
}

function BottomNav({ screen, setScreen, hasActive }) {
  const items = [
    { id: "home", label: "Accueil", icon: "home" },
    { id: "mj", label: "Lecture", icon: "cards", disabled: !hasActive },
    { id: "deck", label: "Deck", icon: "deck" },
    { id: "history", label: "Historique", icon: "history" },
  ];
  return (
    <nav className="sticky bottom-0 z-30 grid grid-cols-4 border-t border-white/[.07] bg-[#100d16]/95 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl">
      {items.map((item) => {
        const selected = screen === item.id || (item.id === "mj" && ["public", "summary"].includes(screen));
        return <button key={item.id} type="button" disabled={item.disabled} onClick={() => setScreen(item.id)} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[10px] uppercase tracking-[.08em] disabled:opacity-25 ${selected ? "bg-white/[.06] text-[#d7b9e2]" : "text-[#7f7488] hover:text-[#c8bdcf]"}`}><Icon name={item.icon} size={21} /><span>{item.label}</span></button>;
      })}
    </nav>
  );
}

function Header({ title, eyebrow, onBack, action }) {
  return (
    <header className="mb-6 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        {onBack && <button type="button" onClick={onBack} className="rounded-lg p-2 text-[#a99fb0] hover:bg-white/5 hover:text-white" aria-label="Retour"><Icon name="back" /></button>}
        <div className="min-w-0"><div className="text-[10px] uppercase tracking-[.22em] text-[#8f7c99]">{eyebrow}</div><h1 className="mt-1 truncate font-serif text-2xl text-[#f2eaf5]">{title}</h1></div>
      </div>
      {action}
    </header>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [readings, setReadings] = useState(() => loadLocal(STORAGE.readings, []));
  const [activeId, setActiveId] = useState(() => loadLocal(STORAGE.active, null));
  const [overrides, setOverrides] = useState(() => loadLocal(STORAGE.overrides, {}));
  const [settings, setSettings] = useState(() => ({ animations: true, haptics: true, ...loadLocal(STORAGE.settings, {}) }));
  const [shuffling, setShuffling] = useState(false);
  const [modal, setModal] = useState(null);
  const [editingCard, setEditingCard] = useState(null);
  const [toast, setToast] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState("");

  const deck = useMemo(() => BASE_DECK.map((card) => ({ ...card, ...(overrides[card.id] || {}) })), [overrides]);
  const activeReading = readings.find((reading) => reading.id === activeId) || readings.find((reading) => reading.status === "active") || null;
  const currentEntry = activeReading ? activeReading.entries[activeReading.currentIndex] : null;
  const currentPosition = currentEntry ? POSITIONS.find((position) => position.id === currentEntry.positionId) : null;

  useEffect(() => storeLocal(STORAGE.readings, readings), [readings]);
  useEffect(() => storeLocal(STORAGE.active, activeId), [activeId]);
  useEffect(() => storeLocal(STORAGE.overrides, overrides), [overrides]);
  useEffect(() => storeLocal(STORAGE.settings, settings), [settings]);
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function updateReading(id, updater) {
    setReadings((previous) => previous.map((reading) => {
      if (reading.id !== id) return reading;
      const updated = typeof updater === "function" ? updater(reading) : updater;
      return { ...updated, updatedAt: new Date().toISOString() };
    }));
  }

  function startReading() {
    setShuffling(true);
    window.setTimeout(() => {
      const reading = createReading(deck);
      setReadings((previous) => [reading, ...previous]);
      setActiveId(reading.id);
      setShuffling(false);
      setScreen("mj");
      setToast("Les cinq cartes ont été tirées.");
    }, settings.animations ? 1100 : 150);
  }

  function requestNewReading() {
    if (activeReading && activeReading.status === "active") setModal({ type: "new" });
    else setScreen("new");
  }

  function revealCurrent() {
    if (!activeReading || !currentEntry || currentEntry.revealed) return;
    updateReading(activeReading.id, (reading) => ({
      ...reading,
      entries: reading.entries.map((entry, index) => index === reading.currentIndex ? { ...entry, revealed: true } : entry),
    }));
    if (settings.haptics && navigator.vibrate) navigator.vibrate(25);
  }

  function nextCard() {
    if (!activeReading) return;
    if (activeReading.currentIndex < activeReading.entries.length - 1) {
      const nextIndex = activeReading.currentIndex + 1;
      updateReading(activeReading.id, (reading) => ({ ...reading, currentIndex: nextIndex }));
    } else {
      updateReading(activeReading.id, (reading) => ({ ...reading, status: "completed" }));
      setScreen("summary");
    }
  }

  function openPublicReading() {
    if (!activeReading) return;
    const firstHidden = activeReading.entries.findIndex((entry) => !entry.revealed);
    const index = firstHidden === -1 ? activeReading.entries.length - 1 : firstHidden;
    updateReading(activeReading.id, (reading) => ({ ...reading, currentIndex: index, status: "active" }));
    setScreen("public");
  }

  function updateEntry(index, field, value) {
    if (!activeReading) return;
    updateReading(activeReading.id, (reading) => ({
      ...reading,
      entries: reading.entries.map((entry, entryIndex) => entryIndex === index ? { ...entry, [field]: value } : entry),
    }));
  }

  function replaceCard(index, cardId) {
    if (!activeReading) return;
    const replacement = deck.find((card) => card.id === cardId);
    if (!replacement) return;
    updateReading(activeReading.id, (reading) => ({
      ...reading,
      entries: reading.entries.map((entry, entryIndex) => entryIndex === index ? { ...entry, card: replacement, modified: true, revealed: false } : entry),
    }));
    setToast("Carte remplacée. Le tirage est marqué comme modifié.");
  }

  function deleteReading(id) {
    setReadings((previous) => previous.filter((reading) => reading.id !== id));
    if (activeId === id) setActiveId(null);
    setModal(null);
    if (["mj", "public", "summary"].includes(screen)) setScreen("home");
    setToast("Lecture supprimée.");
  }

  function saveCard() {
    if (!editingCard) return;
    setOverrides((previous) => ({
      ...previous,
      [editingCard.id]: {
        name: editingCard.name,
        omen: editingCard.omen,
        description: editingCard.description || "",
        note: editingCard.note || "",
      },
    }));
    setEditingCard(null);
    setToast("Carte personnalisée pour les prochains tirages.");
  }

  function exportDeck() {
    downloadJson("tarokka-deck.json", deckPayload(deck));
  }

  function openImport() {
    setImportText("");
    setImportError("");
    setModal({ type: "import-deck" });
  }

  async function handleImportFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      setImportText(text);
      setImportError("");
    } catch {
      setImportError("Impossible de lire ce fichier.");
    }
    event.target.value = "";
  }

  function importDeck() {
    try {
      const updates = parseDeckImport(importText);
      setOverrides((previous) => {
        const next = { ...previous };
        Object.entries(updates).forEach(([id, update]) => {
          next[id] = { ...(next[id] || {}), ...update };
        });
        return next;
      });
      const count = Object.keys(updates).length;
      setModal(null);
      setImportText("");
      setImportError("");
      setToast(`${count} carte${count > 1 ? "s" : ""} importée${count > 1 ? "s" : ""}.`);
    } catch (error) {
      setImportError(error.message);
    }
  }

  function resetDeck() {
    setOverrides({});
    setModal(null);
    setToast("Le deck initial a été restauré.");
  }

  function resetAll() {
    Object.values(STORAGE).forEach((key) => window.localStorage.removeItem(key));
    setReadings([]);
    setActiveId(null);
    setOverrides({});
    setSettings({ animations: true, haptics: true });
    setModal(null);
    setScreen("home");
    setToast("Les données locales ont été effacées.");
  }

  function renderHome() {
    const progress = activeReading ? activeReading.entries.filter((entry) => entry.revealed).length : 0;
    return (
      <div>
        <div className="mb-8 flex items-center justify-between">
          <div><div className="text-[10px] uppercase tracking-[.28em] text-[#9a83a6]">Barovia · Assistant MJ</div><div className="mt-2 font-serif text-3xl tracking-[.08em] text-[#f0e6f3]">TAROKKA</div></div>
          <button type="button" onClick={() => setScreen("settings")} className="rounded-xl border border-white/[.07] p-3 text-[#a99fb0] hover:bg-white/5 hover:text-white" aria-label="Réglages"><Icon name="settings" /></button>
        </div>
        <div className="relative mx-auto mb-8 h-52 max-w-[19rem]">
          <div className="absolute left-1/2 top-3 h-44 w-32 -translate-x-[85%] -rotate-12 opacity-50"><CardBack compact /></div>
          <div className="absolute left-1/2 top-3 h-44 w-32 -translate-x-[15%] rotate-12 opacity-50"><CardBack compact /></div>
          <motion.div className="absolute left-1/2 top-0 h-48 w-36 -translate-x-1/2" animate={settings.animations ? { y: [0, -7, 0] } : undefined} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><CardBack compact /></motion.div>
        </div>
        <div className="mb-7 text-center"><h2 className="font-serif text-2xl leading-9 text-[#f0e7f3]">Le destin a déjà tiré.<br />Toi, tu fais semblant de découvrir.</h2><p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#968a9e]">Prépare la lecture en secret, puis révèle les présages un par un à ta table.</p></div>
        {activeReading && <button type="button" onClick={() => setScreen("mj")} className="mb-3 w-full rounded-2xl border border-[#a984b8]/25 bg-[#a984b8]/[.08] p-4 text-left hover:bg-[#a984b8]/[.13]"><div className="flex items-center justify-between gap-3"><div><div className="text-[10px] uppercase tracking-[.16em] text-[#bda3c7]">{activeReading.status === "completed" ? "Dernière lecture" : "Lecture en cours"}</div><div className="mt-1 text-sm text-[#eee5f1]">{formatDate(activeReading.createdAt)}</div></div><Badge tone={activeReading.status === "completed" ? "success" : "private"}>{progress} / 5 révélées</Badge></div><div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[.07]"><div className="h-full rounded-full bg-[#b28cc2]" style={{ width: `${progress * 20}%` }} /></div></button>}
        <Button onClick={requestNewReading} className="flex w-full items-center justify-center gap-2"><Icon name="plus" />Nouvelle lecture</Button>
        <div className="mt-3 grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setScreen("deck")}><Icon name="deck" className="mr-2" />Deck</Button><Button variant="secondary" onClick={() => setScreen("history")}><Icon name="history" className="mr-2" />Historique</Button></div>
        <div className="mt-8 rounded-xl border border-white/[.06] bg-white/[.02] p-4 text-center text-[11px] leading-5 text-[#756b7d]">54 cartes · 40 communes · 14 arcanes majeurs<br />Contenu final intégré, sauvegarde locale et modifications possibles.</div>
      </div>
    );
  }

  function renderNew() {
    return (
      <div>
        <Header title="Nouvelle lecture" eyebrow="Préparation secrète" onBack={() => setScreen("home")} />
        <div className="mb-5 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="font-serif text-3xl text-[#d9c9df]">40</div><div className="mt-1 text-xs uppercase tracking-[.12em] text-[#8f8497]">Cartes communes</div></div><div className="rounded-2xl border border-[#c5a45f]/20 bg-[#c5a45f]/[.04] p-4"><div className="font-serif text-3xl text-[#dfbd72]">14</div><div className="mt-1 text-xs uppercase tracking-[.12em] text-[#9b8760]">Arcanes majeurs</div></div></div>
        <div className="mb-5 rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><div className="mb-4 text-xs uppercase tracking-[.16em] text-[#a99fb0]">Les cinq positions</div><div className="space-y-4">{POSITIONS.map((position) => <div key={position.id} className="flex gap-3"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#9d7bab]/30 font-serif text-xs text-[#c4a5ce]">{position.numeral}</div><div><div className="text-sm text-[#e7dfea]">{position.title}</div><div className="mt-1 text-xs leading-5 text-[#857a8d]">{position.description}</div></div></div>)}</div></div>
        <div className="mb-5 rounded-xl border border-[#d2a85f]/20 bg-[#d2a85f]/[.05] p-4 text-xs leading-5 text-[#c7b28a]">Le tirage reste visible uniquement en mode MJ. Le mode public commence avec tous les dos retournés.</div>
        <Button onClick={startReading} disabled={shuffling} className="flex w-full items-center justify-center gap-2"><Icon name="shuffle" />Mélanger et tirer</Button>
      </div>
    );
  }

  function renderMJ() {
    if (!activeReading) return <div><Header title="Lecture" eyebrow="Mode MJ" onBack={() => setScreen("home")} /><div className="rounded-2xl border border-white/[.07] p-8 text-center text-sm leading-6 text-[#918598]">Aucune lecture active.<br />Lance un nouveau tirage pour commencer.</div><Button onClick={() => setScreen("new")} className="mt-4 w-full">Nouvelle lecture</Button></div>;
    const progress = activeReading.entries.filter((entry) => entry.revealed).length;
    return (
      <div>
        <Header title="Écran MJ" eyebrow={formatDate(activeReading.createdAt)} onBack={() => setScreen("home")} action={<Badge tone="private"><Icon name="lock" size={12} /> Privé</Badge>} />
        <div className="mb-5 rounded-xl border border-[#d2a85f]/20 bg-[#d2a85f]/[.05] p-3 text-xs leading-5 text-[#c7b28a]">Ne montre pas cet écran aux joueurs. Les notes et les cinq résultats y sont visibles.</div>
        <div className="mb-4 flex items-center justify-between text-xs text-[#8f8497]"><span>{progress} carte{progress > 1 ? "s" : ""} révélée{progress > 1 ? "s" : ""}</span><span>{activeReading.status === "completed" ? "Lecture terminée" : "Lecture active"}</span></div>
        <div className="space-y-3">{activeReading.entries.map((entry, index) => {
          const position = POSITIONS.find((item) => item.id === entry.positionId);
          const usedIds = activeReading.entries.filter((_, otherIndex) => otherIndex !== index).map((item) => item.card.id);
          const legacyCard = deck.some((card) => card.id === entry.card.id) ? [] : [entry.card];
          const choices = [...legacyCard, ...deck.filter((card) => card.pack === entry.card.pack && !usedIds.includes(card.id))];
          return <details key={position.id} className="group overflow-hidden rounded-2xl border border-white/[.07] bg-white/[.025] open:bg-white/[.04]"><summary className="flex cursor-pointer list-none items-center gap-3 p-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[.07] bg-black/20"><SuitIcon suit={entry.card.suit} size={28} color={entry.card.color} /></div><div className="min-w-0 flex-1"><div className="text-[10px] uppercase tracking-[.14em] text-[#8f7c99]">{position.numeral} · {position.short}</div><div className="mt-1 truncate text-sm text-[#e9e0ec]">{entry.card.name}</div></div><div className="flex flex-col items-end gap-1">{entry.modified && <Badge>Modifiée</Badge>}{entry.revealed ? <Badge tone="success">Révélée</Badge> : <Badge>Secrète</Badge>}</div></summary><div className="border-t border-white/[.06] p-4"><label className="mb-2 block text-xs text-[#a99fb0]">Carte attribuée</label><select value={entry.card.id} onChange={(event) => replaceCard(index, event.target.value)} className="mb-4 min-h-11 w-full rounded-xl border border-white/10 bg-[#100d16] px-3 text-sm text-[#e9e0ec]">{choices.map((card) => <option key={card.id} value={card.id}>{card.name}</option>)}</select><label className="mb-2 block text-xs text-[#a99fb0]">Lieu ou événement associé</label><input value={entry.location} onChange={(event) => updateEntry(index, "location", event.target.value)} placeholder="Ex. bibliothèque du château" className="mb-4 min-h-11 w-full rounded-xl border border-white/10 bg-[#100d16] px-3 text-sm text-[#e9e0ec] outline-none placeholder:text-[#5f5667] focus:border-[#a984b8]" /><label className="mb-2 block text-xs text-[#a99fb0]">Note secrète du MJ</label><textarea value={entry.note} onChange={(event) => updateEntry(index, "note", event.target.value)} placeholder="Intention, PNJ, indice à donner…" rows={3} className="w-full resize-none rounded-xl border border-white/10 bg-[#100d16] p-3 text-sm leading-6 text-[#e9e0ec] outline-none placeholder:text-[#5f5667] focus:border-[#a984b8]" /><div className="mt-3 rounded-lg bg-black/20 p-3 text-xs leading-5 text-[#9b8fa3]">{entry.card.omen}</div>{entry.card.description && <div className="mt-2 rounded-lg bg-black/20 p-3 text-xs leading-5 text-[#b7aabc]">{entry.card.description}</div>}</div></details>;
        })}</div>
        <Button onClick={openPublicReading} className="mt-5 flex w-full items-center justify-center gap-2"><Icon name="eye" />Ouvrir la lecture publique</Button>
        <div className="mt-3 grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => downloadJson(`tarokka-${activeReading.id}.json`, activeReading)}><Icon name="download" className="mr-2" />Exporter</Button><Button variant="secondary" onClick={requestNewReading}><Icon name="shuffle" className="mr-2" />Retirer</Button></div>
      </div>
    );
  }

  function renderPublic() {
    if (!activeReading || !currentEntry || !currentPosition) return null;
    const index = activeReading.currentIndex;
    return (
      <div className="flex min-h-[calc(100vh-9rem)] flex-col">
        <div className="mb-5 flex items-center justify-between gap-3"><button type="button" onClick={() => setModal({ type: "exit-public" })} className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs text-[#9b8fa3] hover:bg-white/5 hover:text-white"><Icon name="lock" size={16} />Mode MJ</button><div className="text-[10px] uppercase tracking-[.16em] text-[#8f7c99]">Carte {index + 1} sur 5</div></div>
        <div className="mb-6 flex gap-2">{activeReading.entries.map((entry, entryIndex) => <div key={entry.positionId} className={`h-1 flex-1 rounded-full ${entry.revealed ? "bg-[#b28cc2]" : entryIndex === index ? "bg-[#6f5c78]" : "bg-white/[.07]"}`} />)}</div>
        <div className="mb-5 text-center"><div className="text-[10px] uppercase tracking-[.24em] text-[#9a83a6]">Position {currentPosition.numeral} · Paquet {currentPosition.pack === "high" ? "supérieur" : "commun"}</div><h2 className="mt-2 font-serif text-2xl text-[#f0e7f3]">{currentPosition.title}</h2></div>
        <div className="mx-auto h-[25rem] w-full max-w-[17rem]" style={{ perspective: "1000px" }}><AnimatePresence mode="wait"><motion.div key={`${currentEntry.card.id}-${currentEntry.revealed}`} initial={settings.animations ? { rotateY: -75, opacity: 0 } : false} animate={{ rotateY: 0, opacity: 1 }} exit={settings.animations ? { rotateY: 65, opacity: 0 } : undefined} transition={{ duration: 0.38 }} style={{ transformStyle: "preserve-3d" }} className="h-full w-full">{currentEntry.revealed ? <CardFront card={currentEntry.card} /> : <CardBack />}</motion.div></AnimatePresence></div>
        <div className="mt-6 flex-1">
          <AnimatePresence mode="wait">{!currentEntry.revealed ? <motion.div key="hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center"><p className="mx-auto max-w-xs text-sm leading-6 text-[#968a9e]">Le dos de la carte ne trahit rien. À toi de laisser madame Eva parler.</p><Button onClick={revealCurrent} className="mt-5 w-full">Révéler la carte</Button></motion.div> : <motion.div key="shown" initial={settings.animations ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} className="text-center"><p className="mx-auto max-w-sm font-serif text-lg leading-7 text-[#ddd0e2]">{currentPosition.prompt}</p><p className="mx-auto mt-3 max-w-sm text-xs leading-5 text-[#837789]">{currentPosition.description}</p>{currentEntry.card.description && <details className="mx-auto mt-4 max-w-sm rounded-xl border border-white/[.07] bg-white/[.025] p-3 text-left"><summary className="cursor-pointer text-xs uppercase tracking-[.12em] text-[#b7a2c0]">Description complète</summary><p className="mt-3 whitespace-pre-line text-sm leading-6 text-[#b9adbf]">{currentEntry.card.description}</p></details>}<Button onClick={nextCard} className="mt-5 flex w-full items-center justify-center gap-2">{index === 4 ? "Terminer la lecture" : "Carte suivante"}<Icon name="arrow" /></Button></motion.div>}</AnimatePresence>
        </div>
      </div>
    );
  }

  function renderSummary() {
    if (!activeReading) return null;
    return (
      <div>
        <Header title="Lecture scellée" eyebrow="Récapitulatif public" onBack={() => setScreen("home")} action={<Badge tone="success">Terminée</Badge>} />
        <p className="mb-5 text-sm leading-6 text-[#968a9e]">Les cinq présages ont été révélés. Le mode MJ conserve tes notes et les lieux associés.</p>
        <div className="space-y-3">{activeReading.entries.map((entry) => { const position = POSITIONS.find((item) => item.id === entry.positionId); return <div key={position.id} className="flex items-center gap-3 rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><SuitIcon suit={entry.card.suit} size={34} color={entry.card.color} /><div className="min-w-0"><div className="text-[10px] uppercase tracking-[.14em] text-[#8f7c99]">{position.short}</div><div className="mt-1 truncate text-sm text-[#e9e0ec]">{entry.card.name}</div></div></div>; })}</div>
        <Button onClick={() => setScreen("mj")} className="mt-5 flex w-full items-center justify-center gap-2"><Icon name="lock" />Retrouver les notes MJ</Button>
        <div className="mt-3 grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => downloadJson(`tarokka-${activeReading.id}.json`, activeReading)}>Exporter</Button><Button variant="secondary" onClick={() => setScreen("home")}>Accueil</Button></div>
      </div>
    );
  }

  function renderHistory() {
    return (
      <div>
        <Header title="Historique" eyebrow="Sauvegarde locale" onBack={() => setScreen("home")} />
        {readings.length === 0 ? <div className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm leading-6 text-[#918598]">Aucune lecture sauvegardée.<br />Les prochains tirages apparaîtront ici.</div> : <div className="space-y-3">{readings.map((reading) => { const progress = reading.entries.filter((entry) => entry.revealed).length; return <div key={reading.id} className="rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><button type="button" onClick={() => { setActiveId(reading.id); setScreen("mj"); }} className="w-full text-left"><div className="flex items-start justify-between gap-3"><div><div className="text-sm text-[#e9e0ec]">{formatDate(reading.createdAt)}</div><div className="mt-1 text-xs text-[#817688]">{progress} / 5 cartes révélées</div></div><Badge tone={reading.status === "completed" ? "success" : "private"}>{reading.status === "completed" ? "Terminée" : "Active"}</Badge></div><div className="mt-3 flex flex-wrap gap-1">{reading.entries.map((entry) => <span key={entry.positionId} className="rounded-md bg-black/20 px-2 py-1 text-[10px] text-[#9b8fa3]">{entry.card.name}</span>)}</div></button><div className="mt-3 flex justify-end gap-2 border-t border-white/[.06] pt-3"><button type="button" onClick={() => downloadJson(`tarokka-${reading.id}.json`, reading)} className="rounded-lg p-2 text-[#9b8fa3] hover:bg-white/5 hover:text-white" aria-label="Exporter"><Icon name="download" size={18} /></button><button type="button" onClick={() => setModal({ type: "delete", reading })} className="rounded-lg p-2 text-[#c77c84] hover:bg-[#6f2f38]/20" aria-label="Supprimer"><Icon name="trash" size={18} /></button></div></div>; })}</div>}
      </div>
    );
  }

  function renderDeck() {
    const filtered = deck.filter((card) => {
      const matchesFilter = filter === "all" || card.pack === filter;
      const text = `${card.name} ${card.suitName} ${card.rank}`.toLowerCase();
      return matchesFilter && text.includes(query.toLowerCase());
    });
    return (
      <div>
        <Header title="Deck & textes" eyebrow="54 cartes personnalisables" onBack={() => setScreen("home")} action={<button type="button" onClick={() => setModal({ type: "reset-deck" })} className="rounded-lg p-2 text-[#9b8fa3] hover:bg-white/5 hover:text-white" aria-label="Restaurer le deck"><Icon name="history" /></button>} />
        <div className="mb-4 rounded-xl border border-[#d2a85f]/20 bg-[#d2a85f]/[.05] p-4 text-xs leading-5 text-[#c7b28a]">La base contient les 40 cartes communes et les 14 arcanes majeurs de ton CSV final. Tu peux encore modifier chaque carte localement.</div>
        <div className="mb-3 grid grid-cols-2 gap-2"><Button variant="secondary" onClick={openImport} className="px-2 text-xs">Importer</Button><Button variant="secondary" onClick={exportDeck} className="px-2 text-xs">Exporter JSON</Button><Button variant="secondary" onClick={() => downloadJson("tarokka-modele-descriptions.json", deckPayload(BASE_DECK))} className="px-2 text-xs">Modèle JSON</Button><Button variant="secondary" onClick={() => downloadDeckCsv(BASE_DECK, "tarokka-modele-descriptions.csv")} className="px-2 text-xs">Modèle CSV</Button></div>
        <div className="mb-4 text-xs text-[#8f7c99]">{deck.filter((card) => card.description && card.description.trim()).length} / 54 descriptions complètes</div>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher une carte" className="mb-3 min-h-12 w-full rounded-xl border border-white/10 bg-white/[.04] px-4 text-sm text-[#e9e0ec] outline-none placeholder:text-[#655b6d] focus:border-[#a984b8]" />
        <div className="mb-4 grid grid-cols-3 gap-2">{[{ id: "all", label: "Toutes" }, { id: "common", label: "Communes" }, { id: "high", label: "Arcanes" }].map((item) => <button key={item.id} type="button" onClick={() => setFilter(item.id)} className={`min-h-10 rounded-lg border text-xs ${filter === item.id ? "border-[#a984b8]/40 bg-[#a984b8]/15 text-[#d9c2e1]" : "border-white/[.07] text-[#857a8d]"}`}>{item.label}</button>)}</div>
        <div className="mb-3 text-xs text-[#756b7d]">{filtered.length} carte{filtered.length > 1 ? "s" : ""} affichée{filtered.length > 1 ? "s" : ""}</div>
        <div className="space-y-2">{filtered.map((card) => <button key={card.id} type="button" onClick={() => setEditingCard({ ...card })} className="flex w-full items-center gap-3 rounded-xl border border-white/[.06] bg-white/[.025] p-3 text-left hover:bg-white/[.05]"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/[.06] bg-black/20"><SuitIcon suit={card.suit} size={27} color={card.color} /></div><div className="min-w-0 flex-1"><div className="truncate text-sm text-[#e5dce8]">{card.name}</div><div className="mt-1 text-[10px] uppercase tracking-[.12em] text-[#7f7487]">{card.pack === "high" ? "Supérieur" : "Commun"} · {card.suitName}</div></div><Icon name="arrow" size={17} /></button>)}</div>
      </div>
    );
  }

  function renderSettings() {
    return (
      <div>
        <Header title="Réglages" eyebrow="Confort et données" onBack={() => setScreen("home")} />
        <div className="space-y-3"><Toggle label="Animations" description="Mélange, transitions et retournement des cartes." checked={settings.animations} onChange={(value) => setSettings((previous) => ({ ...previous, animations: value }))} /><Toggle label="Vibreur" description="Une petite impulsion lors de la révélation, si l’appareil le permet." checked={settings.haptics} onChange={(value) => setSettings((previous) => ({ ...previous, haptics: value }))} /></div>
        <div className="mt-6"><div className="mb-3 text-xs uppercase tracking-[.16em] text-[#8f7c99]">Données</div><Button variant="secondary" onClick={() => downloadJson("tarokka-sauvegarde.json", { readings, overrides, settings, exportedAt: new Date().toISOString() })} className="flex w-full items-center justify-center gap-2"><Icon name="download" />Exporter toutes les données</Button><Button variant="danger" onClick={() => setModal({ type: "reset-all" })} className="mt-3 w-full">Effacer toutes les données locales</Button></div>
        <div className="mt-8 rounded-xl border border-white/[.06] p-4 text-xs leading-5 text-[#756b7d]">Prototype local. Les lectures et personnalisations sont conservées dans le stockage de ce navigateur. L’export JSON permet d’en garder une copie.</div>
      </div>
    );
  }

  function renderModal() {
    if (!modal && !editingCard) return null;
    if (editingCard) {
      return <Modal title="Personnaliser la carte" onClose={() => setEditingCard(null)}><div className="mb-4 flex items-center gap-3 rounded-xl bg-black/20 p-3"><SuitIcon suit={editingCard.suit} size={38} color={editingCard.color} /><div><div className="text-sm text-[#e9e0ec]">{editingCard.suitName}</div><div className="text-xs text-[#817688]">{editingCard.pack === "high" ? "Paquet supérieur" : "Paquet commun"}</div></div></div><label className="mb-2 block text-xs text-[#a99fb0]">Nom affiché</label><input value={editingCard.name} onChange={(event) => setEditingCard((previous) => ({ ...previous, name: event.target.value }))} className="mb-4 min-h-11 w-full rounded-xl border border-white/10 bg-[#100d16] px-3 text-sm text-[#e9e0ec] outline-none focus:border-[#a984b8]" /><label className="mb-2 block text-xs text-[#a99fb0]">Présage public</label><textarea value={editingCard.omen} onChange={(event) => setEditingCard((previous) => ({ ...previous, omen: event.target.value }))} rows={4} className="mb-4 w-full resize-none rounded-xl border border-white/10 bg-[#100d16] p-3 text-sm leading-6 text-[#e9e0ec] outline-none focus:border-[#a984b8]" /><label className="mb-2 block text-xs text-[#a99fb0]">Description complète</label><textarea value={editingCard.description || ""} onChange={(event) => setEditingCard((previous) => ({ ...previous, description: event.target.value }))} rows={6} className="mb-4 w-full resize-none rounded-xl border border-white/10 bg-[#100d16] p-3 text-sm leading-6 text-[#e9e0ec] outline-none focus:border-[#a984b8]" /><label className="mb-2 block text-xs text-[#a99fb0]">Note MJ par défaut</label><textarea value={editingCard.note || ""} onChange={(event) => setEditingCard((previous) => ({ ...previous, note: event.target.value }))} rows={3} className="mb-5 w-full resize-none rounded-xl border border-white/10 bg-[#100d16] p-3 text-sm leading-6 text-[#e9e0ec] outline-none focus:border-[#a984b8]" /><Button onClick={saveCard} disabled={!editingCard.name.trim() || !editingCard.omen.trim()} className="w-full">Enregistrer la carte</Button><p className="mt-3 text-center text-[11px] leading-5 text-[#756b7d]">La modification s’applique aux prochains tirages, pas aux lectures déjà créées.</p></Modal>;
    }
    if (modal.type === "import-deck") return <Modal title="Importer des descriptions" onClose={() => setModal(null)}><p className="mb-4 text-sm leading-6 text-[#a99fb0]">Choisis un fichier JSON ou CSV, ou colle son contenu. Tu peux importer les 54 cartes ou seulement celles déjà rédigées.</p><input type="file" accept=".json,.csv,application/json,text/csv" onChange={handleImportFile} className="mb-4 block w-full rounded-xl border border-white/10 bg-[#100d16] p-3 text-xs text-[#b9adbf] file:mr-3 file:rounded-lg file:border-0 file:bg-[#8f6ca3] file:px-3 file:py-2 file:text-white" /><textarea value={importText} onChange={(event) => { setImportText(event.target.value); setImportError(""); }} rows={10} placeholder="Colle ici le contenu du fichier JSON ou CSV" className="mb-3 w-full resize-none rounded-xl border border-white/10 bg-[#100d16] p-3 font-mono text-xs leading-5 text-[#e9e0ec] outline-none placeholder:text-[#5f5667] focus:border-[#a984b8]" />{importError && <div role="alert" className="mb-3 rounded-xl border border-[#b75f68]/30 bg-[#6f2f38]/20 p-3 text-xs leading-5 text-[#edaab0]">{importError}</div>}<div className="grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setModal(null)}>Annuler</Button><Button onClick={importDeck} disabled={!importText.trim()}>Valider l’import</Button></div><p className="mt-4 text-[11px] leading-5 text-[#756b7d]">Champs acceptés : id, name, omen, description et note. Les champs absents conservent leur valeur actuelle. Les identifiants inconnus ou dupliqués bloquent l’import.</p></Modal>;
    if (modal.type === "new") return <Modal title="Lancer un nouveau tirage ?" onClose={() => setModal(null)}><p className="mb-5 text-sm leading-6 text-[#a99fb0]">La lecture active reste dans l’historique. Son tirage ne sera pas effacé.</p><div className="grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setModal(null)}>Annuler</Button><Button onClick={() => { setModal(null); setScreen("new"); }}>Continuer</Button></div></Modal>;
    if (modal.type === "exit-public") return <Modal title="Quitter le mode public ?" onClose={() => setModal(null)}><p className="mb-5 text-sm leading-6 text-[#a99fb0]">L’écran MJ révèle les cinq cartes et tes notes secrètes. Vérifie que les joueurs ne regardent plus l’appareil.</p><div className="grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setModal(null)}>Rester ici</Button><Button onClick={() => { setModal(null); setScreen("mj"); }}>Ouvrir le mode MJ</Button></div></Modal>;
    if (modal.type === "delete") return <Modal title="Supprimer cette lecture ?" onClose={() => setModal(null)}><p className="mb-5 text-sm leading-6 text-[#a99fb0]">Ses cartes, ses notes et sa progression seront définitivement retirées de ce navigateur.</p><div className="grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setModal(null)}>Annuler</Button><Button variant="danger" onClick={() => deleteReading(modal.reading.id)}>Supprimer</Button></div></Modal>;
    if (modal.type === "reset-deck") return <Modal title="Restaurer le deck initial ?" onClose={() => setModal(null)}><p className="mb-5 text-sm leading-6 text-[#a99fb0]">Tes modifications locales seront remplacées par le contenu du CSV final intégré.</p><div className="grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setModal(null)}>Annuler</Button><Button variant="danger" onClick={resetDeck}>Restaurer</Button></div></Modal>;
    if (modal.type === "reset-all") return <Modal title="Tout effacer ?" onClose={() => setModal(null)}><p className="mb-5 text-sm leading-6 text-[#a99fb0]">Les lectures, l’historique, les réglages et les cartes personnalisées seront supprimés. Pense à exporter une sauvegarde avant.</p><div className="grid grid-cols-2 gap-3"><Button variant="secondary" onClick={() => setModal(null)}>Annuler</Button><Button variant="danger" onClick={resetAll}>Tout effacer</Button></div></Modal>;
    return null;
  }

  return (
    <div className="min-h-screen bg-[#08070b] text-[#f2edf5]" style={{ fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", backgroundImage: "radial-gradient(circle at 50% -10%, rgba(116,75,133,.2), transparent 45%)" }}>
      <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col border-x border-white/[.05] bg-[#0e0c14] shadow-2xl">
        <main className="flex-1 px-5 pb-8 pt-5">{screen === "home" && renderHome()}{screen === "new" && renderNew()}{screen === "mj" && renderMJ()}{screen === "public" && renderPublic()}{screen === "summary" && renderSummary()}{screen === "history" && renderHistory()}{screen === "deck" && renderDeck()}{screen === "settings" && renderSettings()}</main>
        {screen !== "public" && <BottomNav screen={screen} setScreen={setScreen} hasActive={Boolean(activeReading)} />}
      </div>
      <AnimatePresence>{shuffling && <motion.div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#08070b]/95 p-8 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="relative mb-8 h-44 w-36"><motion.div className="absolute inset-0" animate={settings.animations ? { rotate: [-8, 8, -8], x: [-12, 12, -12] } : undefined} transition={{ duration: 0.7, repeat: Infinity }}><CardBack compact /></motion.div></div><div className="text-center font-serif text-2xl text-[#e9dcea]">Les Vistanis brouillent les pistes…</div><div className="mt-3 text-center text-xs uppercase tracking-[.18em] text-[#7f7487]">Mélange des deux paquets</div></motion.div>}</AnimatePresence>
      <AnimatePresence>{renderModal()}</AnimatePresence>
      <AnimatePresence>{toast && <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="fixed bottom-24 left-1/2 z-[70] w-max max-w-[90vw] -translate-x-1/2 rounded-xl border border-white/10 bg-[#241c2c] px-4 py-3 text-center text-xs text-[#e8dfea] shadow-2xl">{toast}</motion.div>}</AnimatePresence>
    </div>
  );
}
