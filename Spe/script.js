// Spécialités : nom affiché, détail (pour choisir celles du lycée) et identifiant dans le Calculateur de Bac (Calculateur_de_Bac/js/donnees.js)
const SPECIALITES = {
    Maths: { nom: "Maths", calcbac: "maths" },
    Physique: { nom: "Physique", detail: "Physique-chimie", calcbac: "pc" },
    SVT: { nom: "SVT", detail: "Sciences de la vie et de la Terre", calcbac: "svt" },
    SI: { nom: "SI", detail: "Sciences de l'ingénieur", calcbac: "si" },
    NSI: { nom: "NSI", detail: "Numérique et informatique", calcbac: "nsi" },
    SES: { nom: "SES", detail: "Économie et sociologie", calcbac: "ses" },
    HGGSP: { nom: "HGGSP", detail: "Histoire-géo, géopolitique, politique", calcbac: "hggsp" },
    HLP: { nom: "HLP", detail: "Littérature et philosophie", calcbac: "hlp" },
    LLCE: { nom: "LLCE", detail: "Langues et cultures étrangères", calcbac: "llcer" },
    LLCA: { nom: "LLCA", detail: "Latin ou grec", calcbac: "llca" },
    Arts: { nom: "Arts", detail: "Théâtre, musique, cinéma, arts plastiques…", calcbac: "arts" },
    BioEco: { nom: "Biologie-Écologie (lycée agricole)", calcbac: "bioEco" },
    EPPCS: { nom: "EPPCS (sport)", calcbac: "eppcs" },
};

// Explications du top 3 : ce qu'on fait en cours, et des exemples d'études après (liste pas complète)
const EXPLICATIONS = {
    Maths: {
        cours: "Fonctions, suites, géométrie, probabilités, et un peu de programmation en Python.",
        apres: "prépa scientifique ou économique, licence de maths ou d'informatique, école d'ingénieurs",
    },
    Physique: {
        cours: "Mouvements, énergie, ondes et transformations de la matière, avec beaucoup d'expériences.",
        apres: "prépa scientifique, licence de physique ou de chimie, études de santé, BUT scientifique",
    },
    SVT: {
        cours: "Génétique, géologie, écosystèmes, corps humain et santé, avec des travaux pratiques.",
        apres: "études de santé, licence de biologie, prépa BCPST, BUT génie biologique",
    },
    SI: {
        cours: "Analyser, modéliser et fabriquer des systèmes (robots, objets connectés…), avec un projet en équipe.",
        apres: "école d'ingénieurs, prépa scientifique, BUT ou BTS industriel",
    },
    NSI: {
        cours: "Programmation en Python, algorithmes, bases de données, web et réseaux, avec des projets.",
        apres: "BUT ou licence d'informatique, prépa MP2I, école d'ingénieurs",
    },
    SES: {
        cours: "Économie, sociologie et science politique : marchés, chômage, inégalités, vote…",
        apres: "licence d'économie, de sociologie ou de droit, Sciences Po, prépa ECG, BUT GEA",
    },
    HGGSP: {
        cours: "De grands sujets mondiaux (guerres, frontières, puissances, médias…) vus par l'histoire et la géopolitique.",
        apres: "Sciences Po, licence d'histoire, de géographie ou de droit, journalisme",
    },
    HLP: {
        cours: "Des textes littéraires et philosophiques autour de grands thèmes : la parole, la recherche de soi, l'humanité…",
        apres: "licence de lettres ou de philosophie, prépa littéraire, droit, communication",
    },
    LLCE: {
        cours: "Littérature, cinéma et culture d'un pays, presque tout dans la langue étrangère.",
        apres: "licence de langues (LLCER ou LEA), prépa littéraire, tourisme, commerce international",
    },
    LLCA: {
        cours: "Textes et civilisation grecs ou romains, traduction, et liens avec le monde d'aujourd'hui.",
        apres: "licence de lettres classiques ou d'histoire, archéologie, prépa littéraire",
    },
    Arts: {
        cours: "Pratiquer un art (théâtre, musique, cinéma, arts plastiques, danse…) et étudier son histoire.",
        apres: "licence d'arts, DN MADE, école d'art, de cinéma ou d'architecture",
    },
    BioEco: {
        cours: "Le vivant, les écosystèmes et l'agriculture, sur le terrain et en laboratoire.",
        apres: "BTSA, licence de biologie, prépa BCPST, école d'agronomie ou vétérinaire",
    },
    EPPCS: {
        cours: "Pratiquer plusieurs sports, et comprendre l'entraînement, la santé et la place du sport dans la société.",
        apres: "licence STAPS, métiers du coaching et de l'animation, études de kiné",
    },
};

// Les questions : une idée différente à chaque fois.
// points = spécialités concernées : 1 = principale (parfois deux), 0.5 = lien net, 0.25 = petit lien
// courte: true → la question est aussi dans la version courte du quizz
const questions = [
    // Versions courte et complète (tour 1 : une question par spécialité)
    { courte: true, points: { Maths: 1, NSI: 0.5, Physique: 0.25 }, texte: "Quand tu trouves enfin la solution d'un problème après dix minutes de recherche, tu ressens une vraie satisfaction." },
    { courte: true, points: { HGGSP: 1, SES: 0.5, LLCE: 0.25 }, texte: "Tu suis l'actualité internationale sans qu'on te le demande." },
    { courte: true, points: { Arts: 1 }, texte: "Tu dessines, joues, filmes, danses ou composes pendant ton temps libre." },
    { courte: true, points: { SVT: 1, Physique: 0.25, BioEco: 0.25 }, texte: "Savoir comment un vaccin protège le corps t'intéresse." },
    { courte: true, points: { NSI: 1, Maths: 0.25, SI: 0.25 }, texte: "Quand une tâche répétitive t'agace sur ordinateur, tu as envie d'écrire un programme qui la fait à ta place." },
    { courte: true, points: { LLCE: 1, Arts: 0.25 }, texte: "Tu regardes des films ou des séries en version originale par choix." },
    { courte: true, points: { EPPCS: 1 }, texte: "Une semaine sans sport, et ça te manque vraiment." },
    { courte: true, points: { SES: 1, HGGSP: 0.25, Maths: 0.25 }, texte: "Quand les prix augmentent, tu veux savoir pourquoi et qui y gagne." },
    { courte: true, points: { Physique: 1, SI: 0.5, Maths: 0.25 }, texte: "Tu t'es déjà demandé comment un avion de 300 tonnes tient en l'air." },
    { courte: true, points: { HLP: 1, LLCA: 0.25 }, texte: "Une question sans bonne réponse (« est-on vraiment libre ? ») peut t'occuper toute une soirée." },
    { courte: true, points: { BioEco: 1, EPPCS: 0.25, SVT: 0.25 }, texte: "Tu te verrais passer tes journées de travail dehors plutôt que dans un bureau." },
    { courte: true, points: { SI: 1, Physique: 0.5, NSI: 0.25 }, texte: "Quand un appareil tombe en panne, tu as envie de l'ouvrir pour voir comment il est fait." },
    { courte: true, points: { LLCA: 1, HLP: 0.25, Arts: 0.25 }, texte: "Les dieux grecs et les héros de la mythologie, tu pourrais en parler longtemps." },
    // Versions courte et complète (tour 2 : une question par spécialité)
    { courte: true, points: { Physique: 1, SVT: 0.5, SI: 0.25 }, texte: "En TP, mesurer précisément ce qui se passe quand on mélange deux produits te plaît." },
    { courte: true, points: { SES: 1, HLP: 0.5, HGGSP: 0.25 }, texte: "Tu te demandes pourquoi deux personnes du même âge n'ont pas les mêmes chances de réussir." },
    { courte: true, points: { LLCA: 1, LLCE: 0.5, HLP: 0.25 }, texte: "Tu aimes découvrir qu'un mot français vient du latin ou du grec." },
    { courte: true, points: { BioEco: 1, SVT: 0.5, SES: 0.25 }, texte: "Savoir comment est produit ce que tu manges t'intéresse." },
    { courte: true, points: { Maths: 1, Physique: 0.5 }, texte: "Tu veux comprendre d'où vient une formule, pas seulement l'appliquer." },
    { courte: true, points: { Arts: 1, EPPCS: 0.25 }, texte: "Monter sur scène ou montrer tes créations t'attire, même avec le trac." },
    { courte: true, points: { SI: 1, Arts: 0.5, NSI: 0.25 }, texte: "Dessiner une pièce en 3D puis la fabriquer te plairait." },
    { courte: true, points: { HLP: 1, SES: 0.25, HGGSP: 0.25 }, texte: "Dans un débat, tu aimes défendre un avis qui n'est pas le tien, juste pour voir s'il tient debout." },
    { courte: true, points: { SVT: 1, BioEco: 0.5, Physique: 0.25 }, texte: "Observer une cellule au microscope ou disséquer un organe t'attire plus que ça ne te dégoûte." },
    { courte: true, points: { HGGSP: 1, SES: 0.25, HLP: 0.25 }, texte: "Quand un conflit éclate quelque part, tu vas chercher son histoire pour le comprendre." },
    { courte: true, points: { NSI: 1, Maths: 0.25, SI: 0.25 }, texte: "Chercher pendant une heure pourquoi un code ne marche pas ne te décourage pas." },
    { courte: true, points: { EPPCS: 1 }, texte: "Tu aimerais entraîner une équipe ou préparer une séance pour les autres." },
    { courte: true, points: { LLCE: 1, HGGSP: 0.25 }, texte: "Vivre un an dans un pays dont tu parles à peine la langue te tente." },
    // Version complète seulement (tour 3 : une question par spécialité + 3 à cheval sur deux)
    { points: { SI: 1, NSI: 0.25, Physique: 0.25 }, texte: "Tu préfères améliorer un prototype essai après essai plutôt que faire un exercice sur feuille." },
    { points: { LLCE: 1, HLP: 0.5, LLCA: 0.25 }, texte: "Lire un roman dans une autre langue, même lentement, te plairait." },
    { points: { SVT: 1, Physique: 0.25, BioEco: 0.25 }, texte: "Les volcans, les séismes et l'histoire de la Terre te passionnent." },
    { points: { NSI: 1, SI: 1, Maths: 0.25 }, texte: "Programmer un robot pour qu'il évite les obstacles tout seul te plairait." },
    { points: { HGGSP: 1, SES: 0.25 }, texte: "Une carte du monde te donne envie de comprendre les frontières et les alliances." },
    { points: { EPPCS: 1, SVT: 0.5 }, texte: "Tu cherches à savoir comment mieux t'échauffer, récupérer ou progresser." },
    { points: { Maths: 1, NSI: 0.25, SES: 0.25 }, texte: "Dans un jeu de hasard, tu essaies d'estimer tes chances avant de jouer." },
    { points: { LLCA: 1, LLCE: 0.25, NSI: 0.25 }, texte: "Déchiffrer un texte vieux de 2 000 ans, un peu comme un code secret, t'amuserait." },
    { points: { EPPCS: 1, SVT: 1 }, texte: "Tu aimerais savoir ce qui se passe dans le cœur et les muscles pendant un effort." },
    { points: { Physique: 1, Maths: 0.25, SVT: 0.25 }, texte: "Une vidéo sur les trous noirs ou les atomes, tu la regardes jusqu'au bout." },
    { points: { Arts: 1, HLP: 0.25 }, texte: "En sortant d'un film, tu parles autant de la musique, des plans ou des décors que de l'histoire." },
    { points: { SES: 1, HGGSP: 0.25 }, texte: "Tu aimerais savoir comment fonctionne vraiment une entreprise, une banque ou un impôt." },
    { points: { BioEco: 1, SVT: 0.25 }, texte: "T'occuper d'animaux ou d'un potager tous les jours, même sous la pluie, ne te dérangerait pas." },
    { points: { Maths: 1, SES: 1, HGGSP: 0.25 }, texte: "Quand tu vois un pourcentage aux infos, tu te demandes s'il n'est pas trompeur." },
    { points: { HLP: 1, LLCE: 0.5, Arts: 0.25 }, texte: "Il t'arrive de relire une phrase d'un livre parce qu'elle dit exactement ce que tu ressens." },
    { points: { NSI: 1, Maths: 0.25, SES: 0.25 }, texte: "Tu te demandes comment une appli choisit les vidéos qu'elle te propose." },
    // Version complète seulement (tour 4 : une question par spécialité + 3 à cheval sur deux)
    { points: { HLP: 1, HGGSP: 0.5, LLCE: 0.25 }, texte: "Écrire plusieurs pages pour défendre une idée te vient assez facilement." },
    { points: { BioEco: 1, SVT: 0.5, Maths: 0.25 }, texte: "Compter les espèces d'une mare ou d'une forêt pour suivre leur évolution te plairait." },
    { points: { Arts: 1, LLCE: 1 }, texte: "Jouer une pièce de théâtre ou écrire une chanson dans une autre langue te tente." },
    { points: { NSI: 1, Arts: 0.25 }, texte: "Tu aimerais créer ton propre jeu vidéo ou ton propre site, en codant tout toi-même." },
    { points: { LLCA: 1, HGGSP: 0.5, Arts: 0.25 }, texte: "En visitant des ruines romaines, tu imagines la vie des gens qui y habitaient." },
    { points: { SES: 1, Maths: 0.5, HGGSP: 0.25 }, texte: "Un graphique sur le chômage ou les salaires, tu prends le temps de le lire." },
    { points: { Physique: 1, Maths: 0.5, EPPCS: 0.25 }, texte: "Prévoir par le calcul où va retomber un ballon te paraît plus intéressant qu'ennuyeux." },
    { points: { HLP: 1, LLCA: 1 }, texte: "Tu aimerais savoir ce que les penseurs de l'Antiquité disaient du bonheur ou de la justice." },
    { points: { EPPCS: 1, SES: 0.5, HGGSP: 0.25 }, texte: "Les coulisses du sport (dopage, argent, politique) t'intéressent autant que les matchs." },
    { points: { Arts: 1, HLP: 0.25 }, texte: "On te donne une feuille blanche et aucune consigne : ça t'inspire plus que ça ne te bloque." },
    { points: { SVT: 1, Physique: 0.5, EPPCS: 0.25 }, texte: "Tu t'imagines travailler dans la santé (médecine, soins, pharmacie…)." },
    { points: { LLCE: 1, LLCA: 0.5, HLP: 0.25 }, texte: "Tu remarques les expressions impossibles à traduire d'une langue à l'autre." },
    { points: { BioEco: 1, HGGSP: 1, SVT: 0.5, SES: 0.25 }, texte: "Une sécheresse touche une région : tu veux comprendre ses effets sur la nature et sur les habitants." },
    { points: { Maths: 1, Physique: 0.25, NSI: 0.25 }, texte: "Jongler avec des lettres et des inconnues (x, y, n…) ne te fait pas peur." },
    { points: { HGGSP: 1, HLP: 0.5, SES: 0.25 }, texte: "Comparer plusieurs sources qui se contredisent pour trouver laquelle croire te plaît." },
    { points: { SI: 1, Physique: 0.5, Arts: 0.25 }, texte: "Devant un pont ou un robot, tu te demandes comment il tient ou comment il bouge." },
];

// Ce que vaut chaque réponse, de « Totalement d'accord » à « Pas d'accord »
const VALEURS = { A: 1, B: 0.5, C: 0, D: -0.5, E: -1 };

/* ---------- Partie en cours ---------- */

const CLE_SAUVEGARDE = "spe-quizz";
const LETTRES = Object.keys(VALEURS);

const VERSIONS = ["courte", "longue"];
let version = "longue";
let spes = []; // spécialités de la partie (celles du lycée)
let liste = []; // questions de la partie
let reponses = []; // une lettre par question déjà répondue

// On garde une question si une de ses spécialités principales existe dans le lycée
function choisirQuestions(versionVoulue, spesVoulues) {
    return questions.filter((q) =>
        (versionVoulue === "longue" || q.courte) && spesVoulues.some((spe) => q.points[spe] === 1));
}

const element = (id) => document.getElementById(id);
const ecrans = ["Start", "Question", "Fin"];

function afficherEcran(id) {
    for (const ecran of ecrans) element(ecran).hidden = ecran !== id;
    window.scrollTo(0, 0);
}

// La partie est gardée dans le navigateur : on peut fermer la page et reprendre plus tard.
// (try : certains navigateurs bloquent le stockage, le quizz doit marcher quand même)
function sauvegarder() {
    try {
        localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify({ version, spes, reponses, total: liste.length }));
    } catch { /* pas de sauvegarde possible */ }
}

function lireSauvegarde() {
    try {
        const partie = JSON.parse(localStorage.getItem(CLE_SAUVEGARDE));
        const valide = partie
            && VERSIONS.includes(partie.version)
            && listeDeSpesValide(partie.spes)
            && partie.total === choisirQuestions(partie.version, partie.spes).length // les questions n'ont pas changé
            && Array.isArray(partie.reponses)
            && partie.reponses.length > 0
            && partie.reponses.length <= partie.total
            && partie.reponses.every((r) => LETTRES.includes(r));
        return valide ? partie : null;
    } catch {
        return null;
    }
}

/* ---------- Spécialités du lycée ---------- */

const CLE_LYCEE = "spe-lycee"; // gardées à part, pour ne pas les recocher à chaque partie
const MINIMUM_SPES = 3; // on en choisit 3 en Première

function listeDeSpesValide(choix) {
    return Array.isArray(choix)
        && new Set(choix).size === choix.length
        && choix.length >= MINIMUM_SPES
        && choix.every((spe) => Object.hasOwn(SPECIALITES, spe));
}

// Par défaut, toutes les spécialités
function lireSpesDuLycee() {
    try {
        const choix = JSON.parse(localStorage.getItem(CLE_LYCEE));
        if (listeDeSpesValide(choix)) return choix;
    } catch { /* choix illisible */ }
    return Object.keys(SPECIALITES);
}

const casesLycee = () => [...document.querySelectorAll("#lycee input")];
const spesCochees = () => casesLycee().filter((c) => c.checked).map((c) => c.value);

function creerCasesLycee() {
    const choix = lireSpesDuLycee();
    element("lycee").innerHTML = Object.entries(SPECIALITES).map(([id, spe]) => `
        <label>
            <input type="checkbox" value="${id}" ${choix.includes(id) ? "checked" : ""}>
            <span>${spe.nom}${spe.detail ? `<small>${spe.detail}</small>` : ""}</span>
        </label>`).join("");
    element("lycee").onchange = changerSpesDuLycee;
    element("toutCocher").onclick = () => {
        const cocher = spesCochees().length < casesLycee().length;
        for (const c of casesLycee()) c.checked = cocher;
        changerSpesDuLycee();
    };
}

function changerSpesDuLycee() {
    const choix = spesCochees();
    if (listeDeSpesValide(choix)) {
        try {
            localStorage.setItem(CLE_LYCEE, JSON.stringify(choix));
        } catch { /* pas de sauvegarde possible */ }
    }
    afficherNombreDeQuestions();
}

function afficherNombreDeQuestions() {
    const choix = spesCochees();
    const assez = choix.length >= MINIMUM_SPES;
    const noms = { courte: "Version courte", longue: "Version complète" };
    for (const v of VERSIONS) {
        element(v).disabled = !assez;
        element(v).textContent = assez ? `${noms[v]} (${choisirQuestions(v, choix).length} questions)` : noms[v];
    }
    element("erreurLycee").hidden = assez;
    element("toutCocher").textContent = choix.length === casesLycee().length ? "Tout décocher" : "Tout cocher";
}

/* ---------- Écrans ---------- */

function afficherAccueil() {
    const partie = lireSauvegarde();
    const bouton = element("reprendre");
    bouton.hidden = !partie;
    if (partie) {
        bouton.textContent = partie.reponses.length === partie.total
            ? "Revoir mes résultats"
            : `Reprendre (question ${partie.reponses.length + 1}/${partie.total})`;
    }
    afficherNombreDeQuestions();
    afficherEcran("Start");
}

function commencer(choix) {
    version = choix;
    spes = spesCochees();
    liste = choisirQuestions(version, spes);
    reponses = [];
    afficherSuite();
}

function afficherSuite() {
    if (reponses.length === liste.length) {
        afficherResultats();
        return;
    }
    element("Titre").textContent = liste[reponses.length].texte;
    element("NumeroQuestion").textContent = `Question ${reponses.length + 1}/${liste.length}`;
    element("progression").max = liste.length;
    element("progression").value = reponses.length;
    element("precedent").disabled = reponses.length === 0;
    afficherEcran("Question");
}

function repondre(lettre) {
    reponses.push(lettre);
    sauvegarder();
    afficherSuite();
}

function revenir() {
    reponses.pop();
    sauvegarder();
    afficherSuite();
}

/* ---------- Résultats ---------- */

// Pourcentage de chaque spécialité, de la meilleure à la moins bonne :
// 100 % = totalement d'accord partout, 50 % = neutre, 0 % = pas d'accord partout
// (en ne comptant que les questions qui concernent cette spécialité)
function calculerResultats(questionsPosees, lettres, spesVoulues) {
    return spesVoulues.map((spe) => {
        let score = 0, total = 0;
        questionsPosees.forEach((question, i) => {
            const poids = question.points[spe] ?? 0;
            score += poids * VALEURS[lettres[i]];
            total += poids;
        });
        return { spe, pourcent: (score / total + 1) * 50 };
    }).sort((a, b) => b.pourcent - a.pourcent);
}

// Les réponses qui ont le plus fait monter une spécialité (3 au maximum, sans les petits liens)
function meilleuresRaisons(spe) {
    return liste
        .map((question, i) => ({ texte: question.texte, poids: question.points[spe] ?? 0, valeur: VALEURS[reponses[i]] }))
        .filter((r) => r.poids >= 0.5 && r.valeur > 0)
        .sort((a, b) => b.poids * b.valeur - a.poids * a.valeur)
        .slice(0, 3);
}

function htmlExplication(spe, ouverte) {
    const raisons = meilleuresRaisons(spe);
    return `
        <details ${ouverte ? "open" : ""}>
            <summary>${SPECIALITES[spe].nom}</summary>
            ${raisons.length ? `
            <h4>Ce qui l'a fait monter</h4>
            <ul>${raisons.map((r) => `<li>${r.texte}</li>`).join("")}</ul>` : `
            <p>Aucune réponse ne la fait vraiment monter : elle est là parce que les autres te plaisent encore moins.</p>`}
            <h4>Ce qu'on y fait</h4>
            <p>${EXPLICATIONS[spe].cours}</p>
            <h4>Des études possibles après</h4>
            <p>${EXPLICATIONS[spe].apres[0].toUpperCase() + EXPLICATIONS[spe].apres.slice(1)}.</p>
        </details>`;
}

function afficherResultats() {
    const resultats = calculerResultats(liste, reponses, spes);
    const top = resultats.slice(0, 3);

    element("Resultats").innerHTML = resultats.map(({ spe, pourcent }, i) => `
        <div class="resultat ${i < 3 ? "prn" : ""}">
            <span>${SPECIALITES[spe].nom}</span>
            <span>${pourcent.toFixed(1).replace(".", ",")} %</span>
            <div class="barre"><div style="width:${pourcent}%"></div></div>
        </div>`).join("");

    element("Explications").innerHTML = top.map((r, i) => htmlExplication(r.spe, i === 0)).join("");

    // Les 2 premières sont gardées en Terminale, la 3e est abandonnée en fin de Première
    const [premiere, deuxieme, troisieme] = top.map((r) => SPECIALITES[r.spe]);
    element("versCalcbac").href = "../Calculateur_de_Bac/index.html#spes="
        + [premiere, deuxieme, troisieme].map((s) => s.calcbac).join(",");
    element("versCalcbac").textContent = `Simuler mon bac avec ${premiere.nom} + ${deuxieme.nom}`;
    element("detailCalcbac").textContent = `${troisieme.nom} sera mise comme spécialité abandonnée en fin de Première. Tu pourras tout changer.`;

    cacherImage();
    element("creerImage").onclick = () => montrerImage(top.map((r) => ({ nom: SPECIALITES[r.spe].nom, pourcent: r.pourcent })));
    element("conseilCourte").hidden = version !== "courte";
    afficherEcran("Fin");
}

/* ---------- Image à partager ---------- */

let adresseImage = null;

function cacherImage() {
    element("blocImage").hidden = true;
    element("creerImage").hidden = false;
    element("erreurImage").hidden = true;
    if (adresseImage) URL.revokeObjectURL(adresseImage);
    adresseImage = null;
}

async function montrerImage(top) {
    try {
        const blob = await creerImageResultat(top);
        cacherImage();
        adresseImage = URL.createObjectURL(blob);
        element("apercuImage").src = adresseImage;
        element("apercuImage").alt = "Mon top 3 : " + top.map((t) => `${t.nom} ${Math.round(t.pourcent)} %`).join(", ");
        element("telechargerImage").href = adresseImage;

        // Le bouton « Partager » n'existe que si l'appareil sait partager un fichier (surtout les téléphones)
        const fichier = new File([blob], "mes-spes.png", { type: "image/png" });
        element("partagerImage").hidden = !navigator.canShare?.({ files: [fichier] });
        element("partagerImage").onclick = () => navigator.share({ files: [fichier] }).catch(() => { /* partage annulé */ });

        element("creerImage").hidden = true;
        element("blocImage").hidden = false;
    } catch (erreur) {
        console.error(erreur);
        element("erreurImage").hidden = false;
    }
}

/* ---------- Boutons ---------- */

for (const lettre of LETTRES) {
    element("Réponse" + lettre).onclick = () => repondre(lettre);
}
element("courte").onclick = () => commencer("courte");
element("longue").onclick = () => commencer("longue");
element("reprendre").onclick = () => {
    ({ version, spes, reponses } = lireSauvegarde());
    liste = choisirQuestions(version, spes);
    afficherSuite();
};
element("precedent").onclick = revenir;
element("corriger").onclick = revenir;
element("recommencer").onclick = afficherAccueil;

creerCasesLycee();
afficherAccueil();
