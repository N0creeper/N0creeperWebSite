# N0creeper WebSite

Mon site perso : un hub qui regroupe mes petits sites, jeux et projets (je ne dit absolument pas qu'il n'y a pas eu d'IA par contre).

Tout est en HTML / CSS / JavaScript, sans framework ni installation.

## Lancer le site

Ouvrir `index.html` dans un navigateur.

Ou, pour éviter les soucis de chemins, lancer un petit serveur local depuis le dossier :

```
python -m http.server
```

puis aller sur `http://localhost:8000`.

## Les projets

| Dossier | Projet | Description |
|---|---|---|
| `/` | **Hub** | Page d'accueil avec tous les projets, filtres, thème clair/sombre et changelog |
| `Calculateur_de_Bac/` | **Calculateur de Bac** | Estime ta note finale au bac (général, STMG, STI2D, STL, ST2S, STD2A, STHR, STAV) : contrôle continu, épreuves, options, EPS par sport, curseurs « et si… », note minimale par épreuve, graphiques, comparaison, export PDF (couleur et contenu au choix), lien de partage (sans le nom par défaut), compte à rebours |
| `Spe/` | **Quizz Spécialités** | Un questionnaire (adapté aux spécialités de ton lycée, version courte ou complète, partie sauvegardée) pour savoir quelles spécialités te correspondent, puis simuler ton bac avec |
| `Buttun/` | **Le Jeu du Bouton** | Trouve la bonne porte parmi les boutons, niveau après niveau, et bats ton record d'essais |
| `Stalinatrice/` | **Stalinatrice** | Une calculatrice soviétique (avec musique d'ambiance), qui respecte les priorités de calcul et marche au clavier |
| `Flag/` | **Trouvez le Drapeau** | Un quiz de drapeaux… sans aucun piège |
| `Jeu/` | **Jeu** | Un jeu de gestion / clicker (abandonné) |


Les liens vers mes autres comptes (GitHub, Scratch, NumWorks) sont aussi sur le hub.

## Structure

```
N0creeperWebSite/
├── index.html, styles.css, script.js   ← le hub
├── 404.html                            ← page « introuvable » (utilisée par GitHub Pages)
├── manifest.webmanifest, pwa.js, sw.js ← appli installable + hors ligne
├── Images/                             ← images des cartes, favicon, icônes d'appli, aperçus
├── Calculateur_de_Bac/
│   ├── js/                             ← donnees, calcul, stockage, partage, pdf, affichage
│   ├── lib/                            ← jsPDF
│   └── tests.html                      ← tests du calcul (tout doit être ✅)
└── <Projet>/                           ← un dossier par site (index.html, styles.css, script.js)
```

## Appli installable et hors ligne

`sw.js` garde tout le site en mémoire pour qu'il marche sans internet.
À chaque nouvelle version : **changer `VERSION` dans `sw.js`** et ajouter les nouveaux fichiers dans `FICHIERS`.
Une nouvelle page doit aussi inclure le bloc « Application installable (PWA) » dans son `<head>` (voir les autres pages).

## Tests du Calculateur de Bac

Ouvrir `Calculateur_de_Bac/tests.html` (avec le petit serveur local) après chaque modification des coefficients
ou du calcul : la page vérifie les totaux de coefficients, des cas connus, l'EPS, les curseurs, le partage…

## Ajouter un projet au hub

Ajouter un objet dans le tableau `projects` au début de `script.js` :

```js
{
    id: "monprojet",
    title: "Mon Projet",
    desc: "Une petite description.",
    img: "Images/MonProjet.png",
    link: "MonProjet/index.html",
    color: "#ff8800",
    tags: ["Site", "Jeu"],
    status: "En ligne"   // ou "Abandonné", "Projet scolaire"
}
```

Avec le tag `"Lien"`, le projet s'affiche en petit lien sous le titre au lieu d'une carte.

Penser aussi à ajouter une entrée dans `changelog` (juste en dessous) quand une nouvelle version sort.

## Remarque

Le Calculateur de Bac utilise [jsPDF](https://github.com/parallax/jsPDF) (licence MIT, copie locale dans `Calculateur_de_Bac/lib/`) pour l'export PDF.

Il donne une **estimation** : les jurys et les harmonisations peuvent changer la note réelle.
