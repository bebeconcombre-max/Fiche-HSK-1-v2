# Fiche HSK 1 — application de révision

Application de révision du vocabulaire HSK 1 (150 mots) : fiches par catégorie,
recherche, suivi de progression, histoire de synthèse cliquable et inspection
calligraphique des caractères (HanziWriter).

## Lancer l'application

Les modules ES ne fonctionnent pas en ouvrant `index.html` en `file://` :
servez le dossier via n'importe quel serveur HTTP, par exemple :

```bash
npx serve .
# ou
python3 -m http.server 8000
```

puis ouvrez l'URL indiquée (ex. http://localhost:8000).

## Structure

```
hsk-app/
├─ index.html                  Structure sémantique + ARIA
├─ css/
│  ├─ tokens.css               Couleurs, tons, dégradé de marque, tailles
│  ├─ base.css                 Reset, :focus-visible, flou révélé au clic, animations
│  ├─ layout.css               En-tête, conteneur, barre de progression
│  ├─ components/*.css         toolbar · schemas · vocabulary · story · tones · popover · char-modal
│  └─ print.css
├─ data/hsk1/
│  ├─ words.js                 Source unique : 150 mots (pinyin en syllabes, exemples structurés)
│  ├─ lexicon-extra.js         Mots hors HSK 1 utilisés par l'histoire (HSK 2, composés, noms propres)
│  └─ characters.js            Base d'étymologie des caractères (objets nommés)
├─ js/
│  ├─ main.js                  Initialisation et câblage uniquement
│  ├─ core/
│  │  ├─ store.js              Progression localStorage protégée (try/catch), clé hsk1_learned
│  │  └─ dom.js                Helpers DOM
│  ├─ domain/                  Logique pure, aucun accès DOM
│  │  ├─ pinyin.js             Tons, normalisation d'accents, hanzi → syllabe
│  │  ├─ filter.js             Filtre pur (recherche insensible aux accents/espaces)
│  │  └─ tokenizer.js          Segmentation de texte chinois
│  └─ ui/
│     ├─ vocabulary.js         Rendu et filtrage des cartes
│     ├─ story.js              Histoire cliquable + couverture calculée depuis les données
│     ├─ charModal.js          Modale HanziWriter (chargement paresseux, SRI, anti-course)
│     ├─ popover.js            Popover pinyin/traduction
│     └─ toolbar.js            Recherche, filtres, flous, réinitialisation
└─ tests/
   └─ characters.test.mjs      Vérifie données, corrections de contenu et filtres
```

## Tests

```bash
node --test tests/
```

Le test vérifie notamment que chaque hanzi du vocabulaire est couvert par la
base de caractères : un clic dans la fiche ne peut donc pas être sans effet.

## Notes techniques

- HanziWriter est chargé à la demande depuis `cdn.jsdelivr.net`
  (`hanzi-writer@3.5.0`, avec empreinte SRI `sha384-p2WzfM2NW1JYnm3bFTXjUZyzgPx3NMnP4qIJN5M+PqItIAWRvwKyM7f/ZdFLFUad`),
  puis bascule sur un rendu KaiTi si le CDN est injoignable.
- La progression est stockée dans `localStorage` sous la clé `hsk1_learned` ;
  en cas de valeur corrompue ou de mode privé, l'application continue de
  fonctionner (progression en mémoire pour la session).
- Le compteur de mots de l'histoire et les options du menu déroulant sont
  calculés depuis les données, pas écrits en dur.
