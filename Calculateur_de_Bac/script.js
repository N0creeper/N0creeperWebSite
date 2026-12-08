"use strict";

/* =====================================================================
   1. DONNÉES OFFICIELLES
   ===================================================================== */

// Voie technologique : même contrôle continu et mêmes épreuves pour toutes les séries,
// seules les spécialités changent.
// Contrôle continu : total 40 (les maths remplacent l'enseignement scientifique)
const CC_TECHNO = [
    { id: "hg", nom: "Histoire-Géographie", coefPremiere: 3, coefTerminale: 3 },
    { id: "lva", nom: "Langue vivante A (avec ETLV)", coefPremiere: 3, coefTerminale: 3 },
    { id: "lvb", nom: "Langue vivante B", coefPremiere: 3, coefTerminale: 3 },
    { id: "speAbandonnee", nom: "Spécialité abandonnée", coefPremiere: 8, coefTerminale: 0 },
    { id: "mathsTC", nom: "Mathématiques", coefPremiere: 3, coefTerminale: 3 },
    { id: "emc", nom: "EMC", coefPremiere: 1, coefTerminale: 1 },
    { id: "eps", nom: "EPS", coefPremiere: 0, coefTerminale: 6 },
];

// Épreuves : total 60 (Grand Oral 12 depuis l'épreuve anticipée de maths)
const EPREUVES_TECHNO = [
    { id: "francaisEcrit", nom: "Français écrit", coef: 5, annee: "premiere" },
    { id: "francaisOral", nom: "Français oral", coef: 5, annee: "premiere" },
    { id: "maths", nom: "Mathématiques (épreuve anticipée)", coef: 2, annee: "premiere" },
    { id: "philo", nom: "Philosophie", coef: 4, annee: "terminale" },
    { id: "oral", nom: "Grand Oral", coef: 12, annee: "terminale" },
    { id: "spe1", nom: "Spécialité 1", coef: 16, annee: "terminale" },
    { id: "spe2", nom: "Spécialité 2", coef: 16, annee: "terminale" },
];

const OPTIONS_TECHNO = [
    { id: "artsOption", nom: "Arts", coefPremiere: 2, coefTerminale: 2 },
    { id: "epsOption", nom: "EPS", coefPremiere: 2, coefTerminale: 2 },
];

// En voie technologique, les spécialités sont imposées
function filiereTechno(nom, details) {
    return {
        nom: nom,
        disponible: true,
        controleContinu: CC_TECHNO,
        epreuves: EPREUVES_TECHNO,
        options: OPTIONS_TECHNO,
        enseignementsSpecifiques: [],
        ...details,
    };
}

const FILIERES = {
    generale: {
        nom: "Bac Général",
        disponible: true,

        // Contrôle continu : total 40
        // Chaque matière compte avec la moyenne annuelle de Première (coefPremiere)
        // et celle de Terminale (coefTerminale). 0 = pas comptée cette année-là.
        controleContinu: [
            { id: "hg", nom: "Histoire-Géographie", coefPremiere: 3, coefTerminale: 3 },
            { id: "lva", nom: "Langue vivante A", coefPremiere: 3, coefTerminale: 3 },
            { id: "lvb", nom: "Langue vivante B", coefPremiere: 3, coefTerminale: 3 },
            { id: "speAbandonnee", nom: "Spécialité abandonnée", coefPremiere: 8, coefTerminale: 0 },
            { id: "es", nom: "Enseignement scientifique", coefPremiere: 3, coefTerminale: 3 },
            { id: "emc", nom: "EMC", coefPremiere: 1, coefTerminale: 1 },
            { id: "eps", nom: "EPS", coefPremiere: 0, coefTerminale: 6 },
        ],

        // Épreuves : total 60
        epreuves: [
            { id: "francaisEcrit", nom: "Français écrit", coef: 5, annee: "premiere" },
            { id: "francaisOral", nom: "Français oral", coef: 5, annee: "premiere" },
            { id: "maths", nom: "Mathématiques (épreuve anticipée)", coef: 2, annee: "premiere" },
            { id: "philo", nom: "Philosophie", coef: 8, annee: "terminale" },
            { id: "oral", nom: "Grand Oral", coef: 8, annee: "terminale" },
            { id: "spe1", nom: "Spécialité 1", coef: 16, annee: "terminale" },
            { id: "spe2", nom: "Spécialité 2", coef: 16, annee: "terminale" },
        ],

        specialites: [
            { id: "maths", nom: "Mathématiques" },
            { id: "pc", nom: "Physique-Chimie" },
            { id: "nsi", nom: "NSI" },
            { id: "ses", nom: "SES" },
            { id: "si", nom: "SI" },
            { id: "svt", nom: "SVT" },
            { id: "hggsp", nom: "HGGSP" },
            { id: "llcer", nom: "LLCER" },
            { id: "hlp", nom: "Humanités, Littérature et Philosophie" },
            { id: "arts", nom: "Arts" },
            { id: "bioEco", nom: "Biologie-Écologie" },
            { id: "llca", nom: "Langues, Littératures et Cultures de l'Antiquité" },
            { id: "eppcs", nom: "Éducation physique, pratiques et culture sportives" },
        ],

        // Chaque option compte dans le contrôle continu avec un coefficient par année suivie
        // (0 = l'option n'existe pas cette année-là).
        options: [
            // Options de Terminale uniquement
            { id: "mathsExpertes", nom: "Maths expertes", coefPremiere: 0, coefTerminale: 2 },
            { id: "mathsComplementaires", nom: "Maths complémentaires", coefPremiere: 0, coefTerminale: 2 },
            { id: "dgemc", nom: "DGEMC", coefPremiere: 0, coefTerminale: 2 },
            // Options suivies en Première et en Terminale
            { id: "lvc", nom: "Langue vivante C", coefPremiere: 2, coefTerminale: 2 },
            { id: "latin", nom: "Langues et cultures de l'Antiquité (latin)", coefPremiere: 3, coefTerminale: 3 },
            { id: "grec", nom: "Langues et cultures de l'Antiquité (grec)", coefPremiere: 3, coefTerminale: 3 },
            { id: "artsOption", nom: "Arts", coefPremiere: 2, coefTerminale: 2 },
            { id: "epsOption", nom: "EPS", coefPremiere: 2, coefTerminale: 2 },
            { id: "lsf", nom: "Langue des signes française", coefPremiere: 2, coefTerminale: 2 },
        ],
    },

    stmg: filiereTechno("Bac STMG", {
        specialites: [
            { id: "sgn", nom: "Sciences de gestion et numérique" },
            { id: "msgn", nom: "Management, sciences de gestion et numérique", specifique: true },
            { id: "droitEco", nom: "Droit et économie" },
        ],
        speTerminaleImposees: ["msgn", "droitEco"],
        speAbandonneeImposee: "sgn",
        enseignementsSpecifiques: [
            { id: "gf", nom: "Gestion et finance" },
            { id: "mercatique", nom: "Mercatique (marketing)" },
            { id: "rhc", nom: "Ressources humaines et communication" },
            { id: "sig", nom: "Systèmes d'information de gestion" },
        ],
    }),

    sti2d: filiereTechno("Bac STI2D", {
        specialites: [
            { id: "it", nom: "Innovation technologique" },
            { id: "i2d", nom: "Ingénierie, innovation et développement durable (2I2D)", specifique: true },
            { id: "pcm", nom: "Physique-chimie et mathématiques" },
        ],
        speTerminaleImposees: ["i2d", "pcm"],
        speAbandonneeImposee: "it",
        enseignementsSpecifiques: [
            { id: "ac", nom: "Architecture et construction (AC)" },
            { id: "ee", nom: "Énergies et environnement (EE)" },
            { id: "itec", nom: "Innovation technologique et éco-conception (ITEC)" },
            { id: "sin", nom: "Systèmes d'information et numérique (SIN)" },
        ],
    }),

    stl: filiereTechno("Bac STL", {
        specialites: [
            { id: "biochimieBio", nom: "Biochimie-biologie" },
            { id: "pcm", nom: "Physique-chimie et mathématiques" },
            { id: "labo", nom: "Spécialité de laboratoire", specifique: true },
        ],
        speTerminaleImposees: ["pcm", "labo"],
        speAbandonneeImposee: "biochimieBio",
        // En STL, on choisit entre 2 spécialités de laboratoire (déjà en Première)
        libelleSpecifique: "Ta spécialité de laboratoire",
        enseignementsSpecifiques: [
            { id: "bbb", nom: "Biochimie, biologie et biotechnologie" },
            { id: "spcl", nom: "Sciences physiques et chimiques en laboratoire (SPCL)" },
        ],
    }),

    st2s: filiereTechno("Bac ST2S", {
        specialites: [
            { id: "pcSante", nom: "Physique-chimie pour la santé" },
            { id: "cbph", nom: "Chimie, biologie et physiopathologie humaines" },
            { id: "stss", nom: "Sciences et techniques sanitaires et sociales" },
        ],
        speTerminaleImposees: ["cbph", "stss"],
        speAbandonneeImposee: "pcSante",
    }),

    std2a: filiereTechno("Bac STD2A", {
        // En Première : physique-chimie, outils et langages numériques, design et métiers d'art.
        // Seule la physique-chimie est évaluée en contrôle continu (coef 8).
        specialites: [
            { id: "pc", nom: "Physique-chimie" },
            { id: "amd", nom: "Analyse et méthodes en design" },
            { id: "ccdma", nom: "Conception et création en design et métiers d'art" },
        ],
        speTerminaleImposees: ["amd", "ccdma"],
        speAbandonneeImposee: "pc",
    }),

    sthr: filiereTechno("Bac STHR", {
        specialites: [
            { id: "esae", nom: "Enseignement scientifique alimentation-environnement" },
            { id: "egh", nom: "Économie-gestion hôtelière" },
            { id: "stcs", nom: "Sciences et technologies culinaires et des services – ESAE" },
        ],
        speTerminaleImposees: ["egh", "stcs"],
        speAbandonneeImposee: "esae",
    }),

    // Bac du ministère de l'Agriculture : même découpage 40 / 60 que les autres bacs techno
    stav: filiereTechno("Bac STAV", {
        specialites: [
            { id: "ts", nom: "Territoires et sociétés" },
            { id: "gra", nom: "Gestion des ressources et de l'alimentation" },
            { id: "tt", nom: "Territoires et technologie" },
        ],
        speTerminaleImposees: ["gra", "tt"],
        speAbandonneeImposee: "ts",
        options: [], // options propres à l'enseignement agricole, pas encore gérées
    }),
};

const ANNEES = ["premiere", "terminale"];
const NOMS_ANNEES = { premiere: "Première", terminale: "Terminale" };

// Découpage de l'année : semestres ou trimestres
const RYTHMES = {
    semestres: {
        nom: "Semestres",
        periodes: [
            { cle: "s1", nom: "1er semestre", court: "S1" },
            { cle: "s2", nom: "2e semestre", court: "S2" },
        ],
    },
    trimestres: {
        nom: "Trimestres",
        periodes: [
            { cle: "t1", nom: "1er trimestre", court: "T1" },
            { cle: "t2", nom: "2e trimestre", court: "T2" },
            { cle: "t3", nom: "3e trimestre", court: "T3" },
        ],
    },
};
const CLES_PERIODES = ["s1", "s2", "t1", "t2", "t3"];

// Tous les bulletins du profil, dans l'ordre chronologique
function periodes(profil) {
    const liste = [];
    for (const annee of ANNEES) {
        for (const p of RYTHMES[profil.rythme].periodes) {
            liste.push({ annee: annee, cle: p.cle, court: p.court, nom: p.nom + " de " + NOMS_ANNEES[annee] });
        }
    }
    return liste;
}

// situation = nombre de bulletins déjà reçus (0 = aucun)
function situations(profil) {
    return ["Aucun bulletin disponible", ...periodes(profil).map((p) => p.nom)];
}

const NB_SPORTS_MAX = 3;

const MENTIONS = [
    { seuil: 18, nom: "Très Bien avec félicitations du jury" },
    { seuil: 16, nom: "Très Bien" },
    { seuil: 14, nom: "Bien" },
    { seuil: 12, nom: "Assez Bien" },
    { seuil: 10, nom: "Admis (sans mention)" },
    { seuil: 8, nom: "Second groupe (rattrapage)" },
    { seuil: 0, nom: "Refusé" },
];

const OBJECTIFS = [
    { valeur: 10, nom: "10/20 — obtenir le bac" },
    { valeur: 12, nom: "12/20 — mention Assez Bien" },
    { valeur: 14, nom: "14/20 — mention Bien" },
    { valeur: 16, nom: "16/20 — mention Très Bien" },
    { valeur: 18, nom: "18/20 — félicitations du jury" },
];

// Calendrier de la session 2027 (dates annoncées, à vérifier sur education.gouv.fr)
const CALENDRIER_BAC = [
    { nom: "Philosophie", debut: "2027-06-14" },
    { nom: "Français écrit (épreuve anticipée)", debut: "2027-06-15" },
    { nom: "Épreuves de spécialité", debut: "2027-06-16", fin: "2027-06-18" },
    { nom: "Mathématiques (épreuve anticipée)", debut: "2027-06-21" },
    { nom: "Grand Oral", debut: "2027-06-21", fin: "2027-07-02" },
    { nom: "Résultats du bac", debut: "2027-07-06" },
];

// Profil d'exemple (bouton « Essayer avec un exemple » sur l'accueil)
const PROFIL_TEST = {
    nom: "Exemple",
    prenom: "Élève",
    filiere: "generale",
    specialites: ["maths", "nsi"],
    speAbandonnee: "pc",
    options: ["mathsExpertes"],
    objectif: 14,
    rythme: "semestres",
    situation: 3,
    bulletins: {
        premiere: {
            s1: { hg: 13, lva: 15, lvb: 11, speAbandonnee: 12, es: 14, emc: 16 },
            s2: { hg: 14, lva: 14, lvb: 12, speAbandonnee: 13, es: 15, emc: 17 },
        },
        terminale: {
            s1: { hg: 12, lva: 16, lvb: 12, es: 13, emc: 15, mathsExpertes: 14 },
            s2: { hg: 13, lva: 15, lvb: 13, es: 14, emc: 16, mathsExpertes: 15 },
        },
    },
    // EPS : une note par sport pratiqué dans la période (Terminale)
    eps: { s1: [17], s2: [16, 16.5] },
    epreuves: { francaisEcrit: 11, francaisOral: 14, maths: 13, philo: 10, oral: 15, spe1: 14, spe2: 16 },
    epreuvesObtenues: { francaisEcrit: true, francaisOral: true, maths: true },
};

/* =====================================================================
   2. OUTILS
   ===================================================================== */

// Échappe un texte avant de l'insérer dans du HTML (noms saisis par l'utilisateur)
function esc(texte) {
    return String(texte ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// Formate un nombre à la française : 13.875 → "13,88"
function fmt(nombre, decimales = 2) {
    if (nombre === null || nombre === undefined || Number.isNaN(nombre)) return "—";
    return nombre.toLocaleString("fr-FR", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
}

// Lit une note saisie : "" → null, texte invalide ou hors [0;20] → undefined
function lireNote(valeur) {
    const texte = String(valeur).trim().replace(",", ".");
    if (texte === "") return null;
    const note = Number(texte);
    if (Number.isNaN(note) || note < 0 || note > 20) return undefined;
    return note;
}

function somme(liste, fonction) {
    let total = 0;
    for (const element of liste) total += fonction(element);
    return total;
}

function genererId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/* =====================================================================
   3. MOTEUR DE CALCUL
   ===================================================================== */

// Moyenne pondérée d'une liste de { note, coef } (les notes manquantes sont ignorées)
function moyennePonderee(lignes) {
    let compteur = 0;
    let coefs = 0;
    for (const ligne of lignes) {
        if (ligne.note === null || ligne.note === undefined) continue;
        compteur += ligne.note * ligne.coef;
        coefs += ligne.coef;
    }
    if (coefs === 0) {
        return null;
    }
    return compteur / coefs;
}

function nomSpecialite(filiere, id) {
    const spe = filiere.specialites.find((s) => s.id === id);
    return spe ? spe.nom : "?";
}

// Matières du contrôle continu (+ options choisies) comptées une année donnée
function matieresCC(profil, annee) {
    const filiere = FILIERES[profil.filiere];
    const nomDuCoef = annee === "premiere" ? "coefPremiere" : "coefTerminale";
    const matieres = [];

    for (const matiere of filiere.controleContinu) {
        const coef = matiere[nomDuCoef];
        if (coef === 0) continue;
        let nom = matiere.nom;
        if (matiere.id === "speAbandonnee" && profil.speAbandonnee) {
            nom += " (" + nomSpecialite(filiere, profil.speAbandonnee) + ")";
        }
        matieres.push({ id: matiere.id, nom: nom, coef: coef });
    }
    for (const option of filiere.options) {
        if (!profil.options.includes(option.id)) continue;
        const coef = option[nomDuCoef];
        if (coef === 0) continue;
        matieres.push({ id: option.id, nom: "Option " + option.nom, coef: coef });
    }
    return matieres;
}

// Nom complet d'une spécialité de Terminale (avec l'enseignement spécifique en techno)
function nomSpecialiteComplet(profil, id) {
    const filiere = FILIERES[profil.filiere];
    const spe = filiere.specialites.find((s) => s.id === id);
    if (!spe) return "?";
    const specifique = (filiere.enseignementsSpecifiques || []).find((e) => e.id === profil.enseignementSpecifique);
    return spe.specifique && specifique ? spe.nom + " — " + specifique.nom : spe.nom;
}

// Épreuves du profil, avec le vrai nom des spécialités
function epreuvesDuProfil(profil) {
    const filiere = FILIERES[profil.filiere];
    return filiere.epreuves.map((epreuve) => {
        let nom = epreuve.nom;
        if (epreuve.id === "spe1") nom = "Spécialité : " + nomSpecialiteComplet(profil, profil.specialites[0]);
        if (epreuve.id === "spe2") nom = "Spécialité : " + nomSpecialiteComplet(profil, profil.specialites[1]);
        return { ...epreuve, nom: nom };
    });
}

// Le bulletin de cette période est-il déjà reçu (note réelle) ?
function periodeReelle(profil, annee, cle) {
    const index = periodes(profil).findIndex((p) => p.annee === annee && p.cle === cle);
    return index < profil.situation;
}

function moyenneSimple(notes) {
    return notes.length ? somme(notes, (n) => n) / notes.length : null;
}

// Notes d'EPS d'une période (une par sport), sans les cases vides
function notesEps(profil, cle) {
    return (profil.eps[cle] || []).filter((n) => n !== null && n !== undefined);
}

// Une ligne par moyenne annuelle (matière × année)
// ajustements : notes testées avec les curseurs « et si… » ({ "cc:terminale:hg": 15, "ep:philo": 12 })
function lignesControleContinu(profil, ajustements = {}) {
    const lignes = [];
    for (const annee of ANNEES) {
        const periodesAnnee = periodes(profil).filter((p) => p.annee === annee);

        for (const matiere of matieresCC(profil, annee)) {
            const notes = [];
            let prevision = false;
            let nom = matiere.nom;

            if (matiere.id === "eps") {
                // EPS : moyenne de tous les sports de l'année (1 à 3), coef 6.
                // Dispense totale : l'EPS est neutralisée (elle ne compte pas).
                if (profil.dispenseEps) continue;
                for (const p of periodesAnnee) {
                    const notesPeriode = notesEps(profil, p.cle);
                    notes.push(...notesPeriode);
                    if (notesPeriode.length && !periodeReelle(profil, annee, p.cle)) prevision = true;
                }
                prevision = prevision || periodesAnnee.some((p) => !periodeReelle(profil, annee, p.cle));
                nom += ` (moyenne de ${notes.length} sport${notes.length > 1 ? "s" : ""})`;
            } else {
                for (const p of periodesAnnee) {
                    const note = profil.bulletins[annee][p.cle][matiere.id];
                    if (note === null || note === undefined) continue;
                    notes.push(note);
                    if (!periodeReelle(profil, annee, p.cle)) prevision = true;
                }
                prevision = prevision || notes.length < periodesAnnee.length;
            }

            const cle = "cc:" + annee + ":" + matiere.id;
            lignes.push({
                type: "cc",
                cle: cle,
                id: matiere.id,
                annee: annee,
                nom: nom,
                periode: NOMS_ANNEES[annee],
                note: cle in ajustements ? ajustements[cle] : moyenneSimple(notes),
                coef: matiere.coef,
                prevision: prevision,
            });
        }
    }
    return lignes;
}

function lignesEpreuves(profil, ajustements = {}) {
    return epreuvesDuProfil(profil).map((epreuve) => {
        const cle = "ep:" + epreuve.id;
        const note = cle in ajustements ? ajustements[cle] : profil.epreuves[epreuve.id];
        return {
            type: "epreuve",
            cle: cle,
            id: epreuve.id,
            nom: epreuve.nom,
            periode: "Épreuve (" + NOMS_ANNEES[epreuve.annee] + ")",
            note: note === undefined ? null : note,
            coef: epreuve.coef,
            prevision: !profil.epreuvesObtenues[epreuve.id],
        };
    });
}

function mention(note) {
    for (const m of MENTIONS) {
        if (note >= m.seuil) return m.nom;
    }
    return "Refusé";
}

// Note uniforme à avoir aux épreuves restantes pour atteindre « cible »
function noteMinimalePourCible(lignes, cible) {
    const estRestante = (l) => l.type === "epreuve" && l.prevision;
    const restantes = lignes.filter(estRestante);
    const fixes = lignes.filter((l) => !estRestante(l) && l.note !== null);
    const coefRestant = somme(restantes, (l) => l.coef);
    if (coefRestant === 0) return null;
    const coefTotal = coefRestant + somme(fixes, (l) => l.coef);
    const pointsFixes = somme(fixes, (l) => l.note * l.coef);
    return (cible * coefTotal - pointsFixes) / coefRestant;
}

function calculerResultat(profil, ajustements = {}) {
    const cc = lignesControleContinu(profil, ajustements);
    const ep = lignesEpreuves(profil, ajustements);
    const toutes = [...cc, ...ep];
    const avecNote = toutes.filter((l) => l.note !== null);

    const noteFinale = moyennePonderee(toutes);
    const coefTotal = somme(avecNote, (l) => l.coef);
    const points = somme(avecNote, (l) => l.note * l.coef);

    const resultat = {
        lignes: toutes,
        manquantes: toutes.filter((l) => l.note === null),
        noteFinale: noteFinale,
        mention: noteFinale === null ? "—" : mention(noteFinale),
        points: points,
        pointsMax: coefTotal * 20,
        pourcentage: coefTotal ? (points / (coefTotal * 20)) * 100 : null,
        coefTotal: coefTotal,
        moyenneCC: moyennePonderee(cc),
        moyenneEpreuves: moyennePonderee(ep),
        coefCC: somme(cc.filter((l) => l.note !== null), (l) => l.coef),
        coefEpreuves: somme(ep.filter((l) => l.note !== null), (l) => l.coef),
        ecartObjectif: noteFinale === null ? null : noteFinale - profil.objectif,
    };

    // Prochaine mention et points manquants
    if (noteFinale !== null) {
        const seuils = [10, 12, 14, 16, 18];
        const suivant = seuils.find((s) => s > noteFinale);
        if (suivant !== undefined) {
            resultat.mentionSuivante = {
                seuil: suivant,
                nom: mention(suivant),
                pointsManquants: suivant * coefTotal - points,
            };
        }
    }

    // Matières où progresser rapporte le plus (+2 points sur une note prévue)
    resultat.potentiel = avecNote
        .filter((l) => l.prevision && l.note < 20)
        .map((l) => ({ ...l, gain: (l.coef * Math.min(2, 20 - l.note)) / coefTotal }))
        .sort((a, b) => b.gain - a.gain)
        .slice(0, 5);

    // Notes minimales aux épreuves restantes pour chaque palier + l'objectif
    const cibles = [10, 12, 14, 16, 18];
    if (!cibles.includes(profil.objectif)) cibles.push(profil.objectif);
    cibles.sort((a, b) => a - b);
    resultat.notesMinimales = cibles.map((cible) => ({
        cible: cible,
        note: noteMinimalePourCible(toutes, cible),
    }));

    return resultat;
}

// Raccourcis (utiles dans la console F12)
function calculControleContinu(profil) {
    return moyennePonderee(lignesControleContinu(profil));
}
function calculNoteFinale(profil) {
    return calculerResultat(profil).noteFinale;
}

// Moyenne du contrôle continu de chaque bulletin, dans l'ordre (pour le graphique)
function moyennesParPeriode(profil) {
    return periodes(profil).map((p, i) => {
        const lignes = matieresCC(profil, p.annee).map((m) => {
            let note = profil.bulletins[p.annee][p.cle][m.id];
            if (m.id === "eps") note = profil.dispenseEps ? null : moyenneSimple(notesEps(profil, p.cle));
            return { note: note, coef: m.coef };
        });
        return {
            court: p.court + (p.annee === "premiere" ? " 1re" : " Tle"),
            nom: p.nom,
            note: moyennePonderee(lignes),
            reel: i < profil.situation,
        };
    });
}

/* ---------- Curseurs « et si… » ---------- */

// Ce qui compose une moyenne annuelle du contrôle continu :
// les notes déjà reçues (fixes) et les « emplacements » encore prévisionnels qu'un curseur peut remplir
function decomposerCC(profil, annee, id) {
    const periodesAnnee = periodes(profil).filter((p) => p.annee === annee);
    const reelles = [];
    const emplacements = []; // { cle, index } (index = numéro du sport pour l'EPS)

    for (const p of periodesAnnee) {
        const reelle = periodeReelle(profil, annee, p.cle);
        if (id === "eps") {
            const notes = profil.eps[p.cle] || [];
            if (reelle) reelles.push(...notesEps(profil, p.cle));
            else notes.forEach((_, index) => emplacements.push({ cle: p.cle, index: index }));
        } else {
            const note = profil.bulletins[annee][p.cle][id];
            if (reelle) {
                if (note !== null && note !== undefined) reelles.push(note);
            } else {
                emplacements.push({ cle: p.cle });
            }
        }
    }
    // EPS sans aucun sport prévu : on en ajoutera un dans la dernière période à venir
    if (id === "eps" && emplacements.length === 0) {
        const aVenir = periodesAnnee.filter((p) => !periodeReelle(profil, annee, p.cle));
        if (aVenir.length) emplacements.push({ cle: aVenir[aVenir.length - 1].cle, index: 0, nouveau: true });
    }
    return { somme: somme(reelles, (n) => n), nombre: reelles.length, emplacements: emplacements };
}

// Une ligne de résultat peut-elle être testée avec un curseur ? Si oui, entre quelles notes ?
function bornesCurseur(profil, ligne) {
    if (ligne.type === "epreuve") {
        return profil.epreuvesObtenues[ligne.id] ? null : { min: 0, max: 20 };
    }
    const d = decomposerCC(profil, ligne.annee, ligne.id);
    const k = d.emplacements.length;
    if (k === 0) return null; // tous les bulletins de l'année sont déjà reçus
    const n = d.nombre + k;
    // Arrondi au dixième (le pas du curseur) pour que les valeurs tombent juste : 17 et pas 16,97
    return { min: Math.ceil((d.somme / n) * 10) / 10, max: Math.floor(((d.somme + 20 * k) / n) * 10) / 10 };
}

// « Garder ces notes » : écrit les notes des curseurs dans le profil.
// Pour le contrôle continu, on remplit les bulletins à venir de façon à obtenir la moyenne choisie.
function appliquerAjustements(profil, ajustements) {
    const arrondir = (note) => Math.round(Math.min(20, Math.max(0, note)) * 100) / 100;
    for (const [cle, valeur] of Object.entries(ajustements)) {
        const morceaux = cle.split(":");
        if (morceaux[0] === "ep") {
            profil.epreuves[morceaux[1]] = valeur;
            continue;
        }
        const annee = morceaux[1];
        const id = morceaux[2];
        const d = decomposerCC(profil, annee, id);
        const k = d.emplacements.length;
        if (k === 0) continue;
        const note = arrondir((valeur * (d.nombre + k) - d.somme) / k);
        for (const e of d.emplacements) {
            if (id === "eps") {
                if (e.nouveau) profil.eps[e.cle] = [note];
                else profil.eps[e.cle][e.index] = note;
            } else {
                profil.bulletins[annee][e.cle][id] = note;
            }
        }
    }
}

/* =====================================================================
   4. STOCKAGE (localStorage) ET PROFILS
   ===================================================================== */

const CLE_PROFILS = "calcbac-profils";
const CLE_THEME = "calcbac-theme";

function nouveauProfil() {
    return {
        id: genererId(),
        nom: "",
        prenom: "",
        filiere: "generale",
        specialites: [],
        speAbandonnee: "",
        options: [],
        objectif: 10,
        rythme: "semestres",
        situation: 0,
        bulletins: {
            premiere: { s1: {}, s2: {}, t1: {}, t2: {}, t3: {} },
            terminale: { s1: {}, s2: {}, t1: {}, t2: {}, t3: {} },
        },
        // EPS (Terminale) : par période, une note par sport → { s1: [14, 16], s2: [15] }
        eps: {},
        dispenseEps: false,
        enseignementSpecifique: "",
        epreuves: {},
        epreuvesObtenues: {},
        noteEstimee: null,
        dateModif: new Date().toISOString(),
    };
}

// Change la filière en gardant uniquement les choix compatibles
// (en voie technologique, les spécialités sont imposées)
function appliquerFiliere(profil, idFiliere) {
    profil.filiere = idFiliere;
    const filiere = FILIERES[idFiliere];
    const idsSpe = filiere.specialites.map((s) => s.id);

    if (filiere.speTerminaleImposees) {
        profil.specialites = [...filiere.speTerminaleImposees];
        profil.speAbandonnee = filiere.speAbandonneeImposee;
    } else {
        profil.specialites = profil.specialites.filter((id) => idsSpe.includes(id)).slice(0, 2);
        if (!idsSpe.includes(profil.speAbandonnee) || profil.specialites.includes(profil.speAbandonnee)) {
            profil.speAbandonnee = "";
        }
    }
    profil.options = profil.options.filter((id) => filiere.options.some((o) => o.id === id));
    if (!(filiere.enseignementsSpecifiques || []).some((e) => e.id === profil.enseignementSpecifique)) {
        profil.enseignementSpecifique = "";
    }
}

// Complète un profil (importé ou ancien) avec les champs manquants
function normaliserProfil(source) {
    const profil = nouveauProfil();
    if (!source || typeof source !== "object") return profil;

    if (typeof source.nom === "string") profil.nom = source.nom;
    if (typeof source.prenom === "string") profil.prenom = source.prenom;
    if (Array.isArray(source.specialites)) profil.specialites = source.specialites.filter((id) => typeof id === "string");
    if (typeof source.speAbandonnee === "string") profil.speAbandonnee = source.speAbandonnee;
    if (Array.isArray(source.options)) profil.options = source.options.filter((id) => typeof id === "string");
    if (typeof source.enseignementSpecifique === "string") profil.enseignementSpecifique = source.enseignementSpecifique;
    appliquerFiliere(profil, FILIERES[source.filiere]?.disponible ? source.filiere : "generale");

    const objectif = lireNote(source.objectif ?? "");
    if (objectif !== null && objectif !== undefined) profil.objectif = objectif;
    if (RYTHMES[source.rythme]) profil.rythme = source.rythme;
    const nbPeriodes = periodes(profil).length;
    if (Number.isInteger(source.situation) && source.situation >= 0 && source.situation <= nbPeriodes) {
        profil.situation = source.situation;
    }

    for (const annee of ANNEES) {
        for (const cle of CLES_PERIODES) {
            const notes = source.bulletins?.[annee]?.[cle];
            if (!notes || typeof notes !== "object") continue;
            for (const [id, valeur] of Object.entries(notes)) {
                const note = lireNote(valeur ?? "");
                if (note === null || note === undefined) continue;
                if (id === "eps" && annee === "terminale") {
                    // Ancien format : une seule note d'EPS par période → 1 sport
                    if (!source.eps) profil.eps[cle] = [note];
                } else {
                    profil.bulletins[annee][cle][id] = note;
                }
            }
        }
    }
    if (source.eps && typeof source.eps === "object") {
        for (const cle of CLES_PERIODES) {
            if (!Array.isArray(source.eps[cle])) continue;
            profil.eps[cle] = source.eps[cle].slice(0, NB_SPORTS_MAX).map((valeur) => {
                const note = lireNote(valeur ?? "");
                return note === undefined ? null : note;
            });
        }
    }
    profil.dispenseEps = Boolean(source.dispenseEps);
    if (source.epreuves && typeof source.epreuves === "object") {
        for (const [id, valeur] of Object.entries(source.epreuves)) {
            const note = lireNote(valeur ?? "");
            if (note !== null && note !== undefined) profil.epreuves[id] = note;
        }
    }
    if (source.epreuvesObtenues && typeof source.epreuvesObtenues === "object") {
        for (const [id, valeur] of Object.entries(source.epreuvesObtenues)) {
            profil.epreuvesObtenues[id] = Boolean(valeur);
        }
    }
    if (typeof source.dateModif === "string") profil.dateModif = source.dateModif;
    if (typeof source.id === "string") profil.id = source.id;
    profil.noteEstimee = calculerResultat(profil).noteFinale;
    return profil;
}

function chargerProfils() {
    try {
        const donnees = JSON.parse(localStorage.getItem(CLE_PROFILS) || "[]");
        return Array.isArray(donnees) ? donnees.map(normaliserProfil) : [];
    } catch (erreur) {
        console.error("Profils illisibles dans le localStorage", erreur);
        return [];
    }
}

function sauvegarderProfils() {
    localStorage.setItem(CLE_PROFILS, JSON.stringify(profils));
}

// À appeler après chaque modification d'un profil (sauvegarde automatique)
function enregistrer(profil) {
    profil.dateModif = new Date().toISOString();
    profil.noteEstimee = calculerResultat(profil).noteFinale;
    sauvegarderProfils();
}

function nomAffiche(profil) {
    const nom = (profil.prenom + " " + profil.nom).trim();
    return nom || "Simulation sans nom";
}

function telechargerJSON(donnees, nomFichier) {
    const blob = new Blob([JSON.stringify(donnees, null, 2)], { type: "application/json" });
    const lien = document.createElement("a");
    lien.href = URL.createObjectURL(blob);
    lien.download = nomFichier;
    document.body.appendChild(lien);
    lien.click();
    lien.remove();
    setTimeout(() => URL.revokeObjectURL(lien.href), 1000);
}

function nomFichier(profil) {
    const base = nomAffiche(profil)
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-zA-Z0-9]+/g, "-")
        .toLowerCase();
    return "calcbac-" + base + ".json";
}

/* =====================================================================
   5. ÉTAT ET NAVIGATION
   ===================================================================== */

let profils = chargerProfils();
let profilCourant = null;
let etapeCourante = 0;
const selectionComparaison = new Set();

function afficherVue(id) {
    const vues = document.querySelectorAll(".vue");
    for (const vue of vues) {
        vue.classList.toggle("cachee", vue.id !== id);
    }
    window.scrollTo(0, 0);
}

function allerAccueil() {
    afficherAccueil();
    afficherVue("accueil");
}

function ouvrirAssistant(profil, etape = 0) {
    profilCourant = profil;
    etapeCourante = etape;
    afficherEtape();
    afficherVue("questions");
}

function ouvrirResultats(profil) {
    profilCourant = profil;
    afficherResultats(profil);
    afficherVue("resultats");
}

/* =====================================================================
   6. ACCUEIL : LISTE, IMPORT / EXPORT, COMPARAISON
   ===================================================================== */

function afficherAccueil() {
    afficherCompteARebours();
    const liste = document.getElementById("liste-profils");

    if (profils.length === 0) {
        liste.innerHTML = `
            <div class="vide">
                <p>Aucune simulation pour l'instant.</p>
                <button class="btn" id="btn-exemple">Essayer avec un exemple</button>
            </div>`;
        document.getElementById("btn-exemple").addEventListener("click", () => {
            const exemple = normaliserProfil({ ...PROFIL_TEST, id: genererId() });
            profils.push(exemple);
            enregistrer(exemple);
            ouvrirResultats(exemple);
        });
    } else {
        const tries = [...profils].sort((a, b) => b.dateModif.localeCompare(a.dateModif));
        liste.innerHTML = tries.map(carteProfil).join("");
    }

    // Nettoie la sélection si des profils ont été supprimés
    for (const id of [...selectionComparaison]) {
        if (!profils.some((p) => p.id === id)) selectionComparaison.delete(id);
    }
    document.getElementById("btn-comparer").disabled = selectionComparaison.size < 2;
    document.getElementById("btn-exporter-tout").disabled = profils.length === 0;
    document.getElementById("comparaison").innerHTML = "";
}

// Compte à rebours avant les épreuves (calculé à partir de la date du jour)
function afficherCompteARebours() {
    const conteneur = document.getElementById("compte-a-rebours");
    const UN_JOUR = 24 * 60 * 60 * 1000;
    const aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0);
    const date = (texte) => new Date(texte + "T00:00:00");
    const jourMois = (texte) => date(texte).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

    const evenements = CALENDRIER_BAC.map((e) => {
        const jours = Math.round((date(e.debut) - aujourdhui) / UN_JOUR);
        const finie = date(e.fin || e.debut) < aujourdhui;
        return { ...e, jours: jours, finie: finie, enCours: jours <= 0 && !finie };
    });
    const prochain = evenements.find((e) => !e.finie);
    if (!prochain) {
        conteneur.innerHTML = "";
        return;
    }

    const quand = (e) => {
        if (e.finie) return "terminé";
        if (e.enCours) return e.fin ? "en cours" : "aujourd'hui !";
        return "J-" + e.jours;
    };
    conteneur.innerHTML = `
        <div class="carte compte-a-rebours">
            <div class="prochaine">
                <span class="jours">${prochain.enCours ? "🔥" : prochain.jours}</span>
                <span>${prochain.enCours ? "C'est maintenant :" : `jour${prochain.jours > 1 ? "s" : ""} avant`}
                    <strong>${esc(prochain.nom)}</strong></span>
            </div>
            <ul>
                ${evenements.map((e) => `
                <li class="${e.finie ? "finie" : ""} ${e === prochain ? "suivante" : ""}">
                    <span>${esc(e.nom)}</span>
                    <span class="date">${e.fin ? "du " + jourMois(e.debut) + " au " + jourMois(e.fin) : jourMois(e.debut)}</span>
                    <span class="quand">${quand(e)}</span>
                </li>`).join("")}
            </ul>
            <p class="aide">Bac 2027 : dates annoncées, à vérifier sur education.gouv.fr.</p>
        </div>`;
}

function carteProfil(profil) {
    const filiere = FILIERES[profil.filiere];
    const spes = profil.specialites.map((id) => nomSpecialite(filiere, id)).join(" + ") || "spécialités à choisir";
    const note = profil.noteEstimee;
    const date = new Date(profil.dateModif).toLocaleDateString("fr-FR");
    const coche = selectionComparaison.has(profil.id) ? "checked" : "";

    return `
        <div class="carte carte-profil">
            <label class="selection"><input type="checkbox" data-action="selection" data-id="${profil.id}" ${coche}> comparer</label>
            <h3>${esc(nomAffiche(profil))}</h3>
            <p class="infos">${esc(filiere.nom)} · ${esc(spes)}</p>
            <p class="infos">Objectif : ${fmt(profil.objectif, 0)}/20 · modifié le ${date}</p>
            <p class="note">${note === null ? "—" : fmt(note) + "/20"}</p>
            <p class="infos">${note === null ? "Notes à compléter" : esc(mention(note))}</p>
            <div class="actions">
                <button class="btn petit principal" data-action="resultats" data-id="${profil.id}">Résultats</button>
                <button class="btn petit" data-action="modifier" data-id="${profil.id}">Modifier</button>
                <button class="btn petit" data-action="dupliquer" data-id="${profil.id}">Dupliquer</button>
                <button class="btn petit" data-action="exporter" data-id="${profil.id}">Exporter</button>
                <button class="btn petit danger" data-action="supprimer" data-id="${profil.id}">Supprimer</button>
            </div>
        </div>`;
}

function dupliquerProfil(profil) {
    const copie = normaliserProfil(JSON.parse(JSON.stringify(profil)));
    copie.id = genererId();
    copie.nom = (profil.nom + " (copie)").trim();
    profils.push(copie);
    enregistrer(copie);
    return copie;
}

// Un seul écouteur pour tous les boutons des cartes (délégation d'événements)
document.getElementById("liste-profils").addEventListener("click", (evenement) => {
    const cible = evenement.target.closest("[data-action]");
    if (!cible) return;
    const profil = profils.find((p) => p.id === cible.dataset.id);
    if (!profil) return;

    switch (cible.dataset.action) {
        case "selection":
            if (cible.checked) selectionComparaison.add(profil.id);
            else selectionComparaison.delete(profil.id);
            document.getElementById("btn-comparer").disabled = selectionComparaison.size < 2;
            break;
        case "resultats":
            ouvrirResultats(profil);
            break;
        case "modifier":
            ouvrirAssistant(profil, 0);
            break;
        case "dupliquer":
            dupliquerProfil(profil);
            afficherAccueil();
            break;
        case "exporter":
            telechargerJSON(profil, nomFichier(profil));
            break;
        case "supprimer":
            if (confirm(`Supprimer la simulation « ${nomAffiche(profil)} » ? Cette action est définitive.`)) {
                profils = profils.filter((p) => p.id !== profil.id);
                sauvegarderProfils();
                afficherAccueil();
            }
            break;
    }
});

document.getElementById("btn-nouvelle").addEventListener("click", () => {
    const profil = nouveauProfil();
    profils.push(profil);
    enregistrer(profil);
    ouvrirAssistant(profil, 0);
});

document.getElementById("btn-exporter-tout").addEventListener("click", () => {
    telechargerJSON(profils, "calcbac-tous-les-profils.json");
});

document.getElementById("btn-importer").addEventListener("click", () => {
    document.getElementById("input-import").click();
});

document.getElementById("input-import").addEventListener("change", async (evenement) => {
    const fichier = evenement.target.files[0];
    evenement.target.value = ""; // permet de réimporter le même fichier
    if (!fichier) return;
    try {
        const donnees = JSON.parse(await fichier.text());
        const liste = Array.isArray(donnees) ? donnees : [donnees];
        let nombre = 0;
        for (const source of liste) {
            if (!source || typeof source !== "object") continue;
            const profil = normaliserProfil(source);
            profil.id = genererId(); // évite les doublons d'identifiant
            profils.push(profil);
            nombre++;
        }
        sauvegarderProfils();
        afficherAccueil();
        alert(nombre + " profil(s) importé(s).");
    } catch (erreur) {
        alert("Impossible de lire ce fichier : ce n'est pas un JSON valide.");
    }
});

document.getElementById("btn-comparer").addEventListener("click", () => {
    const choisis = profils.filter((p) => selectionComparaison.has(p.id));
    const resultats = choisis.map(calculerResultat);
    const cellules = (fonction) => choisis.map((p, i) => `<td class="nombre">${fonction(p, resultats[i])}</td>`).join("");
    const filiere = (p) => FILIERES[p.filiere];

    document.getElementById("comparaison").innerHTML = `
        <div class="carte bloc" style="margin-top:20px">
            <h2>Comparaison</h2>
            <div class="tableau-conteneur">
                <table>
                    <tr><th></th>${choisis.map((p) => `<th class="nombre">${esc(nomAffiche(p))}</th>`).join("")}</tr>
                    <tr><td>Spécialités</td>${cellules((p) => esc(p.specialites.map((id) => nomSpecialite(filiere(p), id)).join(" + ")))}</tr>
                    <tr><td>Options</td>${cellules((p) => p.options.length)}</tr>
                    <tr><td>Objectif</td>${cellules((p) => fmt(p.objectif, 0))}</tr>
                    <tr><td>Contrôle continu</td>${cellules((p, r) => fmt(r.moyenneCC))}</tr>
                    <tr><td>Épreuves</td>${cellules((p, r) => fmt(r.moyenneEpreuves))}</tr>
                    <tr><td><strong>Note finale</strong></td>${cellules((p, r) => "<strong>" + fmt(r.noteFinale) + "</strong>")}</tr>
                    <tr><td>Mention</td>${cellules((p, r) => esc(r.mention))}</tr>
                    <tr><td>Écart avec l'objectif</td>${cellules((p, r) => texteEcart(r.ecartObjectif))}</tr>
                </table>
            </div>
        </div>`;
});

/* =====================================================================
   7. ASSISTANT EN 8 ÉTAPES (la 8e = la page de résultats)
   ===================================================================== */

const ETAPES = [
    { titre: "Ton objectif", afficher: etapeObjectif, valider: validerObjectif },
    { titre: "Ta filière", afficher: etapeFiliere, valider: () => "" },
    { titre: "Spécialités et options", afficher: etapeSpecialites, valider: validerSpecialites },
    { titre: "Ta situation scolaire", afficher: etapeSituation, valider: () => "" },
    { titre: "Tes notes de bulletin", afficher: etapeBulletinsReels, valider: validerNotesSaisies },
    { titre: "Prévision du contrôle continu", afficher: etapePrevisions, valider: validerNotesSaisies },
    { titre: "Les épreuves", afficher: etapeEpreuves, valider: validerNotesSaisies },
];
const NOMBRE_ETAPES = ETAPES.length + 1; // + résultats

function afficherEtape() {
    const etape = ETAPES[etapeCourante];
    const conteneur = document.getElementById("etape");

    document.getElementById("progression").innerHTML = Array.from(
        { length: NOMBRE_ETAPES },
        (_, i) => `<div class="pas ${i <= etapeCourante ? "fait" : ""}"></div>`
    ).join("");
    document.getElementById("erreur-etape").textContent = "";
    document.getElementById("btn-suivant").textContent =
        etapeCourante === ETAPES.length - 1 ? "Voir les résultats →" : "Suivant →";

    conteneur.innerHTML = `
        <p class="etape-numero">Étape ${etapeCourante + 1} sur ${NOMBRE_ETAPES}</p>
        <h2>${etape.titre}</h2>
        <div id="contenu-etape"></div>`;
    etape.afficher(document.getElementById("contenu-etape"), profilCourant);
}

document.getElementById("btn-suivant").addEventListener("click", () => {
    const erreur = ETAPES[etapeCourante].valider(profilCourant);
    if (erreur) {
        document.getElementById("erreur-etape").textContent = erreur;
        return;
    }
    if (etapeCourante < ETAPES.length - 1) {
        etapeCourante++;
        afficherEtape();
        window.scrollTo(0, 0);
    } else {
        ouvrirResultats(profilCourant);
    }
});

document.getElementById("btn-precedent").addEventListener("click", () => {
    if (etapeCourante === 0) {
        allerAccueil();
    } else {
        etapeCourante--;
        afficherEtape();
    }
});

// ---------- Étape 1 : objectif ----------
function etapeObjectif(conteneur, profil) {
    const objectifConnu = OBJECTIFS.some((o) => o.valeur === profil.objectif);
    conteneur.innerHTML = `
        <div class="champ">
            <label for="champ-prenom">Prénom</label>
            <input type="text" id="champ-prenom" value="${esc(profil.prenom)}" maxlength="40">
        </div>
        <div class="champ">
            <label for="champ-nom">Nom (ou nom du scénario)</label>
            <input type="text" id="champ-nom" value="${esc(profil.nom)}" maxlength="40">
        </div>
        <div class="champ">
            <label for="champ-objectif">Quelle note finale vises-tu ?</label>
            <select id="champ-objectif">
                ${OBJECTIFS.map((o) => `<option value="${o.valeur}" ${o.valeur === profil.objectif ? "selected" : ""}>${o.nom}</option>`).join("")}
                <option value="autre" ${objectifConnu ? "" : "selected"}>Autre note…</option>
            </select>
        </div>
        <div class="champ ${objectifConnu ? "cachee" : ""}" id="bloc-objectif-autre">
            <label for="champ-objectif-autre">Note visée (sur 20)</label>
            <input type="text" inputmode="decimal" class="champ-note" id="champ-objectif-autre" value="${profil.objectif}">
        </div>`;

    conteneur.querySelector("#champ-prenom").addEventListener("input", (e) => {
        profil.prenom = e.target.value;
        enregistrer(profil);
    });
    conteneur.querySelector("#champ-nom").addEventListener("input", (e) => {
        profil.nom = e.target.value;
        enregistrer(profil);
    });
    conteneur.querySelector("#champ-objectif").addEventListener("change", (e) => {
        const autre = e.target.value === "autre";
        conteneur.querySelector("#bloc-objectif-autre").classList.toggle("cachee", !autre);
        if (!autre) {
            profil.objectif = Number(e.target.value);
            enregistrer(profil);
        }
    });
    conteneur.querySelector("#champ-objectif-autre").addEventListener("input", (e) => {
        const note = lireNote(e.target.value);
        e.target.classList.toggle("invalide", note === undefined);
        if (note !== null && note !== undefined) {
            profil.objectif = note;
            enregistrer(profil);
        }
    });
}

function validerObjectif(profil) {
    if (!(profil.objectif >= 0 && profil.objectif <= 20)) return "L'objectif doit être une note entre 0 et 20.";
    return "";
}

// ---------- Étape 2 : filière ----------
function etapeFiliere(conteneur, profil) {
    conteneur.innerHTML = `
        <div class="grille-choix">
            ${Object.entries(FILIERES).map(([id, f]) => `
                <label class="choix ${f.disponible ? "" : "desactive"}">
                    <input type="radio" name="filiere" value="${id}" ${profil.filiere === id ? "checked" : ""} ${f.disponible ? "" : "disabled"}>
                    <span>${f.nom}${f.disponible ? "" : "<small>bientôt disponible</small>"}</span>
                </label>`).join("")}
        </div>
        <p class="aide">Les matières, coefficients et épreuves s'adaptent à la filière choisie.</p>`;

    for (const radio of conteneur.querySelectorAll("input[name=filiere]")) {
        radio.addEventListener("change", () => {
            appliquerFiliere(profil, radio.value);
            enregistrer(profil);
        });
    }
}

// ---------- Étape 3 : spécialités et options ----------
function etapeSpecialites(conteneur, profil) {
    const filiere = FILIERES[profil.filiere];
    if (filiere.speTerminaleImposees) {
        etapeSpecialitesImposees(conteneur, profil);
        return;
    }
    const pleines = profil.specialites.length >= 2;

    const choixAbandon = filiere.specialites.filter((s) => !profil.specialites.includes(s.id));
    if (profil.specialites.includes(profil.speAbandonnee)) profil.speAbandonnee = "";

    conteneur.innerHTML = `
        <h3>Les 2 spécialités gardées en Terminale</h3>
        <div class="grille-choix">
            ${filiere.specialites.map((s) => {
                const coche = profil.specialites.includes(s.id);
                const bloque = pleines && !coche;
                return `
                <label class="choix ${bloque ? "desactive" : ""}">
                    <input type="checkbox" data-spe="${s.id}" ${coche ? "checked" : ""} ${bloque ? "disabled" : ""}>
                    <span>${s.nom}</span>
                </label>`;
            }).join("")}
        </div>

        <div class="champ">
            <label for="champ-abandon">Spécialité abandonnée en fin de Première (coef 8)</label>
            <select id="champ-abandon">
                <option value="">— choisir —</option>
                ${choixAbandon.map((s) => `<option value="${s.id}" ${s.id === profil.speAbandonnee ? "selected" : ""}>${s.nom}</option>`).join("")}
            </select>
        </div>
        ${htmlOptions(profil)}`;

    for (const caseSpe of conteneur.querySelectorAll("[data-spe]")) {
        caseSpe.addEventListener("change", () => {
            const id = caseSpe.dataset.spe;
            if (caseSpe.checked) profil.specialites.push(id);
            else profil.specialites = profil.specialites.filter((s) => s !== id);
            enregistrer(profil);
            etapeSpecialites(conteneur, profil); // ré-affiche pour bloquer / débloquer les cases
        });
    }
    conteneur.querySelector("#champ-abandon").addEventListener("change", (e) => {
        profil.speAbandonnee = e.target.value;
        enregistrer(profil);
    });
    brancherOptions(conteneur, profil);
}

// Voie technologique : spécialités imposées, choix de l'enseignement spécifique
function etapeSpecialitesImposees(conteneur, profil) {
    const filiere = FILIERES[profil.filiere];
    const specifiques = filiere.enseignementsSpecifiques || [];

    conteneur.innerHTML = `
        <p class="aide">En ${esc(filiere.nom)}, les spécialités sont imposées :</p>
        <ul>
            <li>Suivie seulement en Première (coef 8) : <strong>${esc(nomSpecialite(filiere, filiere.speAbandonneeImposee))}</strong></li>
            ${filiere.speTerminaleImposees.map((id) => `<li>Terminale (épreuve coef 16) : <strong>${esc(nomSpecialite(filiere, id))}</strong></li>`).join("")}
        </ul>
        ${specifiques.length ? `
        <div class="champ">
            <label for="champ-specifique">${esc(filiere.libelleSpecifique || "Ton enseignement spécifique en Terminale")}</label>
            <select id="champ-specifique">
                <option value="">— choisir (facultatif) —</option>
                ${specifiques.map((e) => `<option value="${e.id}" ${e.id === profil.enseignementSpecifique ? "selected" : ""}>${e.nom}</option>`).join("")}
            </select>
        </div>` : ""}
        ${htmlOptions(profil)}`;

    const select = conteneur.querySelector("#champ-specifique");
    if (select) {
        select.addEventListener("change", () => {
            profil.enseignementSpecifique = select.value;
            enregistrer(profil);
        });
    }
    brancherOptions(conteneur, profil);
}

function htmlOptions(profil) {
    const filiere = FILIERES[profil.filiere];
    return `
        <h3>Options</h3>
        <p class="aide">Une option compte comme une matière du contrôle continu : elle peut faire monter <em>ou baisser</em> ta moyenne.</p>
        <div class="grille-choix">
            ${filiere.options.map((o) => {
                const detail = o.coefPremiere === 0
                    ? `Terminale uniquement · coef ${o.coefTerminale}`
                    : `Première + Terminale · coef ${o.coefPremiere} + ${o.coefTerminale}`;
                return `
                <label class="choix">
                    <input type="checkbox" data-option="${o.id}" ${profil.options.includes(o.id) ? "checked" : ""}>
                    <span>${o.nom}<small>${detail}</small></span>
                </label>`;
            }).join("")}
        </div>`;
}

function brancherOptions(conteneur, profil) {
    for (const caseOption of conteneur.querySelectorAll("[data-option]")) {
        caseOption.addEventListener("change", () => {
            const id = caseOption.dataset.option;
            if (caseOption.checked) profil.options.push(id);
            else profil.options = profil.options.filter((o) => o !== id);
            enregistrer(profil);
        });
    }
}

function validerSpecialites(profil) {
    if (profil.specialites.length !== 2) return "Choisis exactement 2 spécialités.";
    if (!profil.speAbandonnee) return "Indique la spécialité abandonnée en fin de Première.";
    return "";
}

// ---------- Étape 4 : situation ----------
function etapeSituation(conteneur, profil) {
    conteneur.innerHTML = `
        <div class="champ">
            <label>Ton lycée fonctionne en :</label>
            <div class="grille-choix">
                ${Object.entries(RYTHMES).map(([id, r]) => `
                    <label class="choix">
                        <input type="radio" name="rythme" value="${id}" ${profil.rythme === id ? "checked" : ""}>
                        <span>${r.nom}</span>
                    </label>`).join("")}
            </div>
        </div>
        <p class="aide">Quel est le <strong>dernier bulletin</strong> que tu as reçu ?</p>
        <div class="grille-choix">
            ${situations(profil).map((nom, i) => `
                <label class="choix">
                    <input type="radio" name="situation" value="${i}" ${profil.situation === i ? "checked" : ""}>
                    <span>${nom}</span>
                </label>`).join("")}
        </div>
        <p class="aide">Les bulletins déjà reçus seront saisis comme vraies notes, les suivants comme prévisions.</p>`;

    for (const radio of conteneur.querySelectorAll("input[name=rythme]")) {
        radio.addEventListener("change", () => {
            profil.rythme = radio.value;
            changerSituation(profil, 0);
            enregistrer(profil);
            etapeSituation(conteneur, profil); // la liste des bulletins change
        });
    }
    for (const radio of conteneur.querySelectorAll("input[name=situation]")) {
        radio.addEventListener("change", () => {
            changerSituation(profil, Number(radio.value));
            enregistrer(profil);
        });
    }
}

function changerSituation(profil, situation) {
    // Les épreuves anticipées sont passées dès qu'on a un bulletin de Terminale
    const seuilTerminale = RYTHMES[profil.rythme].periodes.length + 1;
    const avant = profil.situation >= seuilTerminale;
    const apres = situation >= seuilTerminale;
    profil.situation = situation;
    if (avant === apres) return;
    for (const epreuve of FILIERES[profil.filiere].epreuves) {
        if (epreuve.annee === "premiere") profil.epreuvesObtenues[epreuve.id] = apres;
    }
}

// ---------- Étapes 5 et 6 : grilles de notes de bulletin ----------
function valeurChamp(note) {
    return String(note ?? "").replace(".", ",");
}

function grilleBulletins(conteneur, profil, garderPeriode) {
    const toutes = periodes(profil);
    let html = "";
    for (const annee of ANNEES) {
        const periodesAnnee = toutes.filter((p, i) => p.annee === annee && garderPeriode(i));
        if (periodesAnnee.length === 0) continue;
        const matieres = matieresCC(profil, annee);
        const avecEps = matieres.some((m) => m.id === "eps");

        html += `
            <h3>${NOMS_ANNEES[annee]}</h3>
            <div class="tableau-conteneur">
            <table>
                <tr>
                    <th>Matière</th>
                    <th class="nombre">Coef</th>
                    ${periodesAnnee.map((p) => `<th>${p.court}</th>`).join("")}
                </tr>
                ${matieres.filter((m) => m.id !== "eps").map((m) => `
                <tr>
                    <td>${esc(m.nom)}</td>
                    <td class="nombre">${m.coef}</td>
                    ${periodesAnnee.map((p) => `
                        <td><input type="text" inputmode="decimal" class="champ-note"
                            data-annee="${annee}" data-periode="${p.cle}" data-matiere="${m.id}"
                            value="${valeurChamp(profil.bulletins[annee][p.cle][m.id])}" aria-label="${esc(m.nom)} ${p.nom}"></td>`).join("")}
                </tr>`).join("")}
            </table>
            </div>`;

        if (avecEps) html += htmlEps(profil, annee, periodesAnnee);
    }
    conteneur.insertAdjacentHTML("beforeend", html);

    for (const champ of conteneur.querySelectorAll("input[data-matiere]")) {
        champ.addEventListener("input", () => {
            const note = lireNote(champ.value);
            champ.classList.toggle("invalide", note === undefined);
            if (note === undefined) return;
            const notes = profil.bulletins[champ.dataset.annee][champ.dataset.periode];
            if (note === null) delete notes[champ.dataset.matiere];
            else notes[champ.dataset.matiere] = note;
            enregistrer(profil);
        });
    }
    brancherEps(conteneur, profil);
}

// ---------- EPS : une note par sport ----------
function htmlEps(profil, annee, periodesAnnee) {
    const total = somme(periodes(profil).filter((p) => p.annee === annee), (p) => (profil.eps[p.cle] || []).length);
    let html = `
        <div class="bloc-eps">
            <h4>EPS (coef 6) — une note par sport</h4>
            <p class="aide">La note d'EPS est la moyenne de tes sports de l'année : normalement 3,
                mais 2 ou 1 en cas d'inaptitude partielle.</p>
            <label class="ligne-case"><input type="checkbox" data-dispense-eps ${profil.dispenseEps ? "checked" : ""}>
                Dispensé(e) totalement d'EPS (l'EPS ne compte pas dans la note)</label>`;

    if (!profil.dispenseEps) {
        for (const p of periodesAnnee) {
            const notes = profil.eps[p.cle] || [];
            html += `
                <div class="ligne-eps">
                    <label>${p.court} : <select data-nb-sports="${p.cle}" aria-label="Nombre de sports, ${p.nom}">
                        ${Array.from({ length: NB_SPORTS_MAX + 1 }, (_, n) =>
                            `<option value="${n}" ${notes.length === n ? "selected" : ""}>${n} sport${n > 1 ? "s" : ""}</option>`).join("")}
                    </select></label>
                    ${notes.map((note, i) => `
                        <input type="text" inputmode="decimal" class="champ-note" placeholder="sport ${i + 1}"
                            data-eps-periode="${p.cle}" data-eps-index="${i}" value="${valeurChamp(note)}"
                            aria-label="EPS ${p.nom}, sport ${i + 1}">`).join("")}
                </div>`;
        }
        if (total > NB_SPORTS_MAX) {
            html += `<p class="erreur">Attention : ${total} sports sur l'année, le bac en compte normalement ${NB_SPORTS_MAX} au maximum.</p>`;
        }
    }
    return html + `</div>`;
}

function brancherEps(conteneur, profil) {
    const caseDispense = conteneur.querySelector("[data-dispense-eps]");
    if (caseDispense) {
        caseDispense.addEventListener("change", () => {
            profil.dispenseEps = caseDispense.checked;
            enregistrer(profil);
            afficherEtape();
        });
    }
    for (const select of conteneur.querySelectorAll("[data-nb-sports]")) {
        select.addEventListener("change", () => {
            const cle = select.dataset.nbSports;
            const anciennes = profil.eps[cle] || [];
            const nombre = Number(select.value);
            profil.eps[cle] = Array.from({ length: nombre }, (_, i) => anciennes[i] ?? null);
            enregistrer(profil);
            afficherEtape();
        });
    }
    for (const champ of conteneur.querySelectorAll("[data-eps-periode]")) {
        champ.addEventListener("input", () => {
            const note = lireNote(champ.value);
            champ.classList.toggle("invalide", note === undefined);
            if (note === undefined) return;
            profil.eps[champ.dataset.epsPeriode][Number(champ.dataset.epsIndex)] = note;
            enregistrer(profil);
        });
    }
}

function etapeBulletinsReels(conteneur, profil) {
    if (profil.situation === 0) {
        conteneur.innerHTML = `<p class="aide">Tu n'as encore reçu aucun bulletin : tout sera estimé à l'étape suivante. Clique sur « Suivant ».</p>`;
        return;
    }
    conteneur.innerHTML = `<p class="aide">Recopie les moyennes de tes bulletins (sur 20). Une case vide est ignorée.</p>`;
    grilleBulletins(conteneur, profil, (i) => i < profil.situation);
}

function etapePrevisions(conteneur, profil) {
    const toutes = periodes(profil);
    if (profil.situation === toutes.length) {
        conteneur.innerHTML = `<p class="aide">Tous tes bulletins sont déjà saisis : rien à prévoir ici. Clique sur « Suivant ».</p>`;
        return;
    }
    conteneur.innerHTML = `
        <p class="aide">Estime tes moyennes pour les bulletins pas encore reçus.</p>
        <div class="barre-actions">
            <label for="champ-remplir">Remplir les cases vides avec :</label>
            <input type="text" inputmode="decimal" class="champ-note" id="champ-remplir" value="12">
            <button class="btn petit" id="btn-remplir">Appliquer</button>
            <button class="btn petit" id="btn-remplir-moyenne" title="Utilise la moyenne de tes vrais bulletins dans chaque matière">
                Reprendre ma moyenne actuelle
            </button>
        </div>`;
    grilleBulletins(conteneur, profil, (i) => i >= profil.situation);

    const arrondir = (note) => Math.round(note * 100) / 100;
    const remplir = (calculNote) => {
        toutes.forEach((p, i) => {
            if (i < profil.situation) return;
            for (const m of matieresCC(profil, p.annee)) {
                const note = calculNote(m);
                if (note === null) continue;
                if (m.id === "eps") {
                    // Remplit les sports déjà ajoutés mais sans note
                    const notes = profil.eps[p.cle] || [];
                    profil.eps[p.cle] = notes.map((n) => n ?? arrondir(note));
                    continue;
                }
                const notes = profil.bulletins[p.annee][p.cle];
                if (notes[m.id] === undefined) notes[m.id] = arrondir(note);
            }
        });
        enregistrer(profil);
        afficherEtape();
    };

    conteneur.querySelector("#btn-remplir").addEventListener("click", () => {
        const note = lireNote(conteneur.querySelector("#champ-remplir").value);
        if (note === null || note === undefined) return;
        remplir(() => note);
    });
    conteneur.querySelector("#btn-remplir-moyenne").addEventListener("click", () => {
        // Notes réelles d'une matière (ou de toutes les matières si id = null)
        const notesReelles = (id) => {
            const notes = [];
            toutes.forEach((p, i) => {
                if (i >= profil.situation) return;
                for (const [idMatiere, note] of Object.entries(profil.bulletins[p.annee][p.cle])) {
                    if (id === null || idMatiere === id) notes.push(note);
                }
                if ((id === null || id === "eps") && p.annee === "terminale") notes.push(...notesEps(profil, p.cle));
            });
            return notes;
        };
        const moyenneGenerale = moyenneSimple(notesReelles(null));

        // Matière sans vraie note (ex : option de Terminale) → moyenne générale des bulletins
        remplir((matiere) => moyenneSimple(notesReelles(matiere.id)) ?? moyenneGenerale);
    });
}

// ---------- Étape 7 : épreuves ----------
function etapeEpreuves(conteneur, profil) {
    conteneur.innerHTML = `
        <p class="aide">Indique tes notes obtenues, ou une prévision pour les épreuves pas encore passées.</p>
        <div class="tableau-conteneur">
        <table>
            <tr><th>Épreuve</th><th class="nombre">Coef</th><th>Note</th><th>Déjà obtenue ?</th></tr>
            ${epreuvesDuProfil(profil).map((e) => `
            <tr>
                <td>${esc(e.nom)}</td>
                <td class="nombre">${e.coef}</td>
                <td><input type="text" inputmode="decimal" class="champ-note" data-epreuve="${e.id}"
                    value="${String(profil.epreuves[e.id] ?? "").replace(".", ",")}" aria-label="${esc(e.nom)}"></td>
                <td><label><input type="checkbox" data-obtenue="${e.id}" ${profil.epreuvesObtenues[e.id] ? "checked" : ""}> oui</label></td>
            </tr>`).join("")}
        </table>
        </div>`;

    for (const champ of conteneur.querySelectorAll("[data-epreuve]")) {
        champ.addEventListener("input", () => {
            const note = lireNote(champ.value);
            champ.classList.toggle("invalide", note === undefined);
            if (note === undefined) return;
            if (note === null) delete profil.epreuves[champ.dataset.epreuve];
            else profil.epreuves[champ.dataset.epreuve] = note;
            enregistrer(profil);
        });
    }
    for (const caseObtenue of conteneur.querySelectorAll("[data-obtenue]")) {
        caseObtenue.addEventListener("change", () => {
            profil.epreuvesObtenues[caseObtenue.dataset.obtenue] = caseObtenue.checked;
            enregistrer(profil);
        });
    }
}

// Bloque le passage à l'étape suivante si une case contient une note invalide
function validerNotesSaisies() {
    if (document.querySelector("#etape input.invalide")) {
        return "Certaines notes sont invalides (elles doivent être entre 0 et 20).";
    }
    return "";
}

/* =====================================================================
   8. RÉSULTATS
   ===================================================================== */

function texteEcart(ecart) {
    if (ecart === null) return "—";
    const signe = ecart >= 0 ? "+" : "";
    return `<span class="${ecart >= 0 ? "positif" : "negatif"}">${signe}${fmt(ecart)}</span>`;
}

function texteNoteMinimale(note) {
    if (note === null) return "—";
    if (note <= 0) return `<span class="positif">Déjà assuré ✓</span>`;
    if (note > 20) return `<span class="negatif">Impossible (${fmt(note)})</span>`;
    return `<strong>${fmt(note)}</strong>/20`;
}

// apercu = simulation ouverte depuis un lien partagé (pas encore dans la liste)
function afficherResultats(profil, apercu = false) {
    const r = calculerResultat(profil);
    const section = document.getElementById("resultats");
    const filiere = FILIERES[profil.filiere];
    const note = r.noteFinale;
    const partCC = r.coefTotal ? (r.coefCC / r.coefTotal) * 100 : 0;
    const restantes = r.lignes.filter((l) => l.type === "epreuve" && l.prevision);

    let html = apercu ? `
        <div class="bandeau-partage pas-imprimer">
            <p>👀 Simulation partagée avec toi. Elle n'est pas encore dans ta liste.</p>
            <div class="barre-actions">
                <button class="btn principal" id="btn-apercu-ajouter">Ajouter à mes simulations</button>
                <button class="btn" id="btn-apercu-accueil">Retour à l'accueil</button>
            </div>
        </div>` : `
        <div class="barre-actions pas-imprimer">
            <button class="btn" id="btn-res-modifier">✏️ Modifier</button>
            <button class="btn" id="btn-res-dupliquer">Dupliquer ce scénario</button>
            <button class="btn" id="btn-res-exporter">Exporter (JSON)</button>
            <button class="btn" id="btn-res-pdf">Télécharger le PDF</button>
            <button class="btn" id="btn-res-partager">Partager</button>
            <button class="btn" id="btn-res-imprimer">Imprimer</button>
            <button class="btn" id="btn-res-accueil">Retour à l'accueil</button>
        </div>`;
    html += `

        <h1>Résultats — ${esc(nomAffiche(profil))}</h1>
        <p class="sous-titre">
            ${esc(filiere.nom)} · ${esc(profil.specialites.map((id) => nomSpecialiteComplet(profil, id)).join(" + "))}
            ${profil.options.length ? " · options : " + esc(profil.options.map((id) => filiere.options.find((o) => o.id === id).nom).join(", ")) : ""}
            · dernier bulletin : ${esc(situations(profil)[profil.situation].toLowerCase())}
        </p>`;

    if (r.manquantes.length) {
        html += `<p class="erreur">⚠️ ${r.manquantes.length} note(s) manquante(s) : le calcul ne porte que sur les notes saisies
            (${esc(r.manquantes.map((l) => l.nom + (l.type === "cc" ? " — " + l.periode : "")).join(", "))}).</p>`;
    }

    if (note === null) {
        html += `<div class="carte"><p>Aucune note saisie pour l'instant. Clique sur « Modifier » pour compléter ta simulation.</p></div>`;
        section.innerHTML = html;
        brancherBoutonsResultats(profil, apercu);
        return;
    }

    // --- Résultat global ---
    html += `
        <div class="resultat-principal">
            <div class="tuile"><div class="valeur">${fmt(note)}</div><div class="libelle">note finale /20</div></div>
            <div class="tuile"><div class="valeur" style="font-size:20px">${esc(r.mention)}</div><div class="libelle">mention</div></div>
            <div class="tuile"><div class="valeur">${fmt(r.points, 1)}</div><div class="libelle">points sur ${fmt(r.pointsMax, 0)}</div></div>
            <div class="tuile"><div class="valeur">${fmt(r.pourcentage, 1)} %</div><div class="libelle">des points possibles</div></div>
            <div class="tuile"><div class="valeur">${texteEcart(r.ecartObjectif)}</div><div class="libelle">écart avec l'objectif (${fmt(profil.objectif, 0)})</div></div>
        </div>

        <div class="carte bloc">
            <h2>Position par rapport à ton objectif</h2>
            <div class="barre" title="Ta note">
                <div class="remplissage" style="width:${(note / 20) * 100}%"></div>
                <div class="repere" style="left:calc(${(profil.objectif / 20) * 100}% - 1px)" title="Objectif"></div>
            </div>
            <p class="aide">La barre représente ta note sur 20, le trait rouge ton objectif.</p>
        </div>`;

    html += htmlGraphique(profil);
    html += htmlEtSi(profil, r);

    // --- Répartition ---
    html += `
        <div class="carte bloc">
            <h2>Contrôle continu / épreuves</h2>
            <div class="repartition">
                <div style="width:${partCC}%; background:var(--bg2)">CC ${fmt(partCC, 0)} %</div>
                <div style="width:${100 - partCC}%; background:var(--accent); color:var(--carte)">Épreuves ${fmt(100 - partCC, 0)} %</div>
            </div>
            <div class="tableau-conteneur">
            <table>
                <tr><th></th><th class="nombre">Moyenne</th><th class="nombre">Coefficients</th><th class="nombre">Points</th></tr>
                <tr><td>Contrôle continu</td><td class="nombre">${fmt(r.moyenneCC)}</td><td class="nombre">${r.coefCC}</td><td class="nombre">${fmt(r.moyenneCC === null ? null : r.moyenneCC * r.coefCC, 1)}</td></tr>
                <tr><td>Épreuves</td><td class="nombre">${fmt(r.moyenneEpreuves)}</td><td class="nombre">${r.coefEpreuves}</td><td class="nombre">${fmt(r.moyenneEpreuves === null ? null : r.moyenneEpreuves * r.coefEpreuves, 1)}</td></tr>
                <tr><td><strong>Total</strong></td><td class="nombre"><strong>${fmt(note)}</strong></td><td class="nombre">${r.coefTotal}</td><td class="nombre">${fmt(r.points, 1)}</td></tr>
            </table>
            </div>
        </div>`;

    // --- Détail ---
    html += `
        <div class="carte bloc">
            <h2>Détail par matière</h2>
            <div class="tableau-conteneur">
            <table>
                <tr><th>Matière</th><th>Période</th><th class="nombre">Note</th><th class="nombre">Coef</th><th class="nombre">Points</th><th>Statut</th></tr>
                ${r.lignes.map((l) => `
                <tr>
                    <td>${esc(l.nom)}</td>
                    <td>${esc(l.periode)}</td>
                    <td class="nombre">${fmt(l.note)}</td>
                    <td class="nombre">${l.coef}</td>
                    <td class="nombre">${l.note === null ? "—" : fmt(l.note * l.coef, 1)}</td>
                    <td>${l.note === null ? "manquante" : l.prevision
                        ? '<span class="badge prevision">prévision</span>'
                        : '<span class="badge reel">obtenue</span>'}</td>
                </tr>`).join("")}
            </table>
            </div>
        </div>`;

    // --- Conseils ---
    html += `<div class="carte bloc"><h2>Conseils</h2><ul class="conseils">`;
    if (r.mentionSuivante) {
        const m = r.mentionSuivante;
        const pointsRestants = somme(r.lignes.filter((l) => l.prevision && l.note !== null), (l) => l.coef);
        html += `<li>Il te manque <strong>${fmt(m.pointsManquants, 1)} points</strong> pour atteindre ${m.seuil}/20 (${esc(m.nom)})`;
        if (pointsRestants > 0) {
            html += `, soit environ <strong>+${fmt(m.pointsManquants / pointsRestants)}</strong> en moyenne sur toutes les notes encore prévisionnelles`;
        }
        html += `.</li>`;
    } else {
        html += `<li>Tu es déjà au niveau des félicitations du jury. Bravo !</li>`;
    }
    if (r.ecartObjectif < 0) {
        html += `<li>Tu es à <strong>${fmt(-r.ecartObjectif)}</strong> point(s) de ton objectif de ${fmt(profil.objectif, 0)}/20.</li>`;
    } else {
        html += `<li>Ton objectif de ${fmt(profil.objectif, 0)}/20 est atteint avec ces notes. Garde ce rythme !</li>`;
    }
    const optionsFaibles = r.lignes.filter((l) => l.type === "cc" && profil.options.includes(l.id) && l.note !== null && l.note < note);
    for (const l of optionsFaibles) {
        html += `<li>Ton option <strong>${esc(l.nom.replace("Option ", ""))}</strong> (${fmt(l.note)} en ${esc(l.periode)}) est sous ta moyenne générale : elle fait légèrement baisser ta note.</li>`;
    }
    html += `</ul>`;

    if (r.potentiel.length) {
        html += `
            <h3>Où progresser en priorité</h3>
            <p class="aide">Gain sur la note finale si tu gagnes 2 points dans une note encore prévisionnelle :</p>
            <div class="tableau-conteneur"><table>
                <tr><th>Matière</th><th>Période</th><th class="nombre">Coef</th><th class="nombre">Gain</th></tr>
                ${r.potentiel.map((l) => `
                <tr><td>${esc(l.nom)}</td><td>${esc(l.periode)}</td><td class="nombre">${l.coef}</td>
                    <td class="nombre positif">+${fmt(l.gain)}</td></tr>`).join("")}
            </table></div>`;
    }

    if (restantes.length) {
        html += `
            <h3>Notes minimales aux épreuves restantes</h3>
            <p class="aide">Moyenne à obtenir sur ${esc(restantes.map((l) => l.nom).join(", "))}
                (avec tes autres notes actuelles) pour atteindre chaque palier :</p>
            <div class="tableau-conteneur"><table>
                <tr><th>Note finale visée</th><th>Moyenne nécessaire aux épreuves restantes</th></tr>
                ${r.notesMinimales.map((n) => `
                <tr><td>${fmt(n.cible, n.cible % 1 ? 1 : 0)}/20 — ${esc(mention(n.cible))}${n.cible === profil.objectif ? " <strong>(ton objectif)</strong>" : ""}</td>
                    <td>${texteNoteMinimale(n.note)}</td></tr>`).join("")}
            </table></div>`;
    } else {
        html += `<p class="aide">Toutes tes épreuves sont marquées comme obtenues : plus de note minimale à calculer.</p>`;
    }
    html += `</div>`;

    html += `<p class="avertissement">⚠️ Estimation basée sur les coefficients officiels du ${esc(filiere.nom)}.
        Les jurys, harmonisations et évolutions de la réglementation peuvent changer le résultat réel.</p>`;

    section.innerHTML = html;
    brancherBoutonsResultats(profil, apercu);
    brancherEtSi(profil, r, apercu);
}

/* ---------- Graphique d'évolution (SVG fait main) ---------- */

function htmlGraphique(profil) {
    const points = moyennesParPeriode(profil);
    const avecNote = points.filter((p) => p.note !== null);
    if (avecNote.length < 2) return "";

    const L = 640, H = 260;                       // taille du dessin
    const marge = { gauche: 38, droite: 16, haut: 16, bas: 34 };
    const notes = [...avecNote.map((p) => p.note), profil.objectif];
    const yMin = Math.max(0, Math.floor(Math.min(...notes)) - 2);
    const yMax = Math.min(20, Math.ceil(Math.max(...notes)) + 2);
    const x = (i) => marge.gauche + (i * (L - marge.gauche - marge.droite)) / (points.length - 1);
    const y = (note) => marge.haut + ((yMax - note) * (H - marge.haut - marge.bas)) / (yMax - yMin);

    let svg = "";
    // Lignes horizontales tous les 2 points
    for (let n = Math.ceil(yMin / 2) * 2; n <= yMax; n += 2) {
        svg += `<line class="grille" x1="${marge.gauche}" x2="${L - marge.droite}" y1="${y(n)}" y2="${y(n)}"/>
                <text class="axe" x="${marge.gauche - 8}" y="${y(n) + 4}" text-anchor="end">${n}</text>`;
    }
    // Objectif
    svg += `<line class="objectif" x1="${marge.gauche}" x2="${L - marge.droite}" y1="${y(profil.objectif)}" y2="${y(profil.objectif)}"/>
            <text class="objectif-texte" x="${L - marge.droite}" y="${y(profil.objectif) - 6}" text-anchor="end">objectif ${fmt(profil.objectif, 0)}</text>`;
    // Segments entre deux bulletins notés (pointillés si on arrive sur une prévision)
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i];
        if (a.note === null || b.note === null) continue;
        svg += `<line class="courbe ${b.reel ? "" : "prevue"}" x1="${x(i - 1)}" y1="${y(a.note)}" x2="${x(i)}" y2="${y(b.note)}"/>`;
    }
    // Points et légendes
    points.forEach((p, i) => {
        svg += `<text class="axe" x="${x(i)}" y="${H - 10}" text-anchor="middle">${p.court}</text>`;
        if (p.note === null) return;
        svg += `<circle class="point ${p.reel ? "" : "prevu"}" cx="${x(i)}" cy="${y(p.note)}" r="5">
                    <title>${p.nom} : ${fmt(p.note)}${p.reel ? "" : " (prévision)"}</title></circle>`;
    });

    return `
        <div class="carte bloc">
            <h2>Évolution de ta moyenne</h2>
            <svg class="graphique" viewBox="0 0 ${L} ${H}" role="img"
                aria-label="Moyenne du contrôle continu par bulletin">${svg}</svg>
            <p class="aide">Moyenne du contrôle continu à chaque bulletin (avec les coefficients).
                Points pleins : bulletins reçus · points vides : prévisions · trait rouge : ton objectif.</p>
        </div>`;
}

/* ---------- Curseurs « et si… » ---------- */

let ajustements = {};

function htmlEtSi(profil, r) {
    ajustements = {};
    const lignes = r.lignes.map((l) => ({ ligne: l, bornes: bornesCurseur(profil, l) })).filter((x) => x.bornes);
    if (lignes.length === 0) return "";

    const ligneCurseur = ({ ligne, bornes }) => {
        const depart = ligne.note === null ? 10 : ligne.note;
        const valeur = Math.min(bornes.max, Math.max(bornes.min, depart));
        return `
            <div class="ligne-curseur">
                <label for="curseur-${ligne.cle}">${esc(ligne.nom)} <small>coef ${ligne.coef}</small></label>
                <input type="range" id="curseur-${ligne.cle}" data-curseur="${ligne.cle}"
                    min="${bornes.min}" max="${bornes.max}" step="0.1" value="${valeur}">
                <output data-valeur="${ligne.cle}">${ligne.note === null ? "—" : fmt(ligne.note)}</output>
            </div>`;
    };
    const groupe = (titre, filtre) => {
        const choisies = lignes.filter((x) => filtre(x.ligne));
        return choisies.length ? `<h3>${titre}</h3>${choisies.map(ligneCurseur).join("")}` : "";
    };

    return `
        <details class="carte bloc et-si">
            <summary><h2>Et si… ?</h2><span>Teste d'autres notes avec des curseurs</span></summary>
            <p class="aide">Bouge les curseurs pour voir ta note finale changer en direct. Ta simulation n'est
                modifiée que si tu cliques sur « Garder ces notes ». Les notes déjà obtenues ne sont pas modifiables.</p>
            <div class="resume-essai" id="resume-essai"></div>
            ${groupe("Épreuves", (l) => l.type === "epreuve")}
            ${groupe("Contrôle continu — Première", (l) => l.type === "cc" && l.annee === "premiere")}
            ${groupe("Contrôle continu — Terminale", (l) => l.type === "cc" && l.annee === "terminale")}
            <p class="aide">Pour le contrôle continu, le curseur règle la moyenne de l'année : en gardant, les bulletins
                pas encore reçus sont remplis pour obtenir cette moyenne.</p>
            <div class="barre-actions">
                <button class="btn" id="btn-essai-reset" disabled>Remettre mes notes</button>
                <button class="btn principal" id="btn-essai-garder" disabled>Garder ces notes</button>
            </div>
        </details>`;
}

function brancherEtSi(profil, r, apercu) {
    const resume = document.getElementById("resume-essai");
    if (!resume) return;
    // Aperçu d'un lien partagé : rien à garder, la simulation n'est pas encore à toi
    if (apercu) document.getElementById("btn-essai-garder").classList.add("cachee");
    const boutonReset = document.getElementById("btn-essai-reset");
    const boutonGarder = document.getElementById("btn-essai-garder");

    const mettreAJour = () => {
        const essai = calculerResultat(profil, ajustements);
        const modifie = Object.keys(ajustements).length > 0;
        const ecart = essai.noteFinale - r.noteFinale;
        resume.innerHTML = `
            <div><span class="libelle">Note finale</span>
                <strong>${fmt(essai.noteFinale)}</strong>
                ${modifie ? `<small>(${ecart >= 0 ? "+" : ""}${fmt(ecart)} par rapport à ta simulation)</small>` : ""}</div>
            <div><span class="libelle">Mention</span> <strong>${esc(essai.mention)}</strong></div>
            <div><span class="libelle">Écart avec l'objectif</span> ${texteEcart(essai.ecartObjectif)}</div>`;
        boutonReset.disabled = !modifie;
        boutonGarder.disabled = !modifie;
    };

    for (const curseur of document.querySelectorAll("[data-curseur]")) {
        curseur.addEventListener("input", () => {
            const valeur = Number(curseur.value);
            ajustements[curseur.dataset.curseur] = valeur;
            document.querySelector(`[data-valeur="${curseur.dataset.curseur}"]`).textContent = fmt(valeur, 1);
            mettreAJour();
        });
    }
    boutonReset.addEventListener("click", () => {
        afficherResultats(profil, apercu);
        document.querySelector(".et-si").open = true;
    });
    boutonGarder.addEventListener("click", () => {
        appliquerAjustements(profil, ajustements);
        enregistrer(profil);
        afficherResultats(profil);
        document.querySelector(".et-si").open = true;
    });
    mettreAJour();
}

function brancherBoutonsResultats(profil, apercu) {
    if (apercu) {
        document.getElementById("btn-apercu-ajouter").addEventListener("click", () => {
            quitterApercu();
            profils.push(profil);
            enregistrer(profil);
            ouvrirResultats(profil);
        });
        document.getElementById("btn-apercu-accueil").addEventListener("click", () => {
            quitterApercu();
            allerAccueil();
        });
        return;
    }
    document.getElementById("btn-res-modifier").addEventListener("click", () => ouvrirAssistant(profil, 0));
    document.getElementById("btn-res-dupliquer").addEventListener("click", () => {
        const copie = dupliquerProfil(profil);
        ouvrirAssistant(copie, 0);
    });
    document.getElementById("btn-res-exporter").addEventListener("click", () => telechargerJSON(profil, nomFichier(profil)));
    document.getElementById("btn-res-imprimer").addEventListener("click", () => window.print());
    document.getElementById("btn-res-pdf").addEventListener("click", async (evenement) => {
        const bouton = evenement.currentTarget;
        bouton.disabled = true;
        bouton.textContent = "Création du PDF…";
        try {
            await telechargerPDF(profil);
        } catch (erreur) {
            console.error(erreur);
            alert("Impossible de créer le PDF.");
        }
        bouton.disabled = false;
        bouton.textContent = "Télécharger le PDF";
    });
    document.getElementById("btn-res-partager").addEventListener("click", () => partager(profil));
    document.getElementById("btn-res-accueil").addEventListener("click", allerAccueil);
}

/* ---------- Lien de partage ---------- */
// Toute la simulation est rangée dans l'adresse (après le #) : rien n'est envoyé à un serveur.

const PREFIXE_PARTAGE = "#partage=";

function versBase64Url(octets) {
    let binaire = "";
    for (const octet of octets) binaire += String.fromCharCode(octet);
    return btoa(binaire).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function depuisBase64Url(texte) {
    const binaire = atob(texte.replace(/-/g, "+").replace(/_/g, "/"));
    return Uint8Array.from(binaire, (c) => c.charCodeAt(0));
}

// Compresse si le navigateur sait le faire (lien plus court). Préfixe : z = compressé, j = brut
async function encoderProfil(profil) {
    const { id, dateModif, noteEstimee, ...donnees } = profil;
    const octets = new TextEncoder().encode(JSON.stringify(donnees));
    if (window.CompressionStream) {
        const flux = new Blob([octets]).stream().pipeThrough(new CompressionStream("deflate-raw"));
        return "z" + versBase64Url(new Uint8Array(await new Response(flux).arrayBuffer()));
    }
    return "j" + versBase64Url(octets);
}

async function decoderProfil(code) {
    let octets = depuisBase64Url(code.slice(1));
    if (code[0] === "z") {
        const flux = new Blob([octets]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
        octets = new Uint8Array(await new Response(flux).arrayBuffer());
    }
    const profil = normaliserProfil(JSON.parse(new TextDecoder().decode(octets)));
    profil.id = genererId();
    return profil;
}

async function partager(profil) {
    const bouton = document.getElementById("btn-res-partager");
    const lien = location.origin + location.pathname + PREFIXE_PARTAGE + (await encoderProfil(profil));
    try {
        await navigator.clipboard.writeText(lien);
        bouton.textContent = "Lien copié ✓";
        setTimeout(() => (bouton.textContent = "Partager"), 2000);
    } catch {
        prompt("Copie ce lien pour partager ta simulation :", lien);
    }
}

// Ouverture d'un lien partagé : aperçu des résultats + bouton pour l'ajouter
async function ouvrirLienPartage() {
    if (!location.hash.startsWith(PREFIXE_PARTAGE)) return false;
    try {
        const profil = await decoderProfil(location.hash.slice(PREFIXE_PARTAGE.length));
        profilCourant = profil;
        afficherResultats(profil, true);
        afficherVue("resultats");
        return true;
    } catch (erreur) {
        console.error(erreur);
        alert("Ce lien de partage est abîmé ou incomplet.");
        history.replaceState(null, "", location.pathname);
        return false;
    }
}

function quitterApercu() {
    history.replaceState(null, "", location.pathname);
}

/* ---------- Export PDF (librairie jsPDF, chargée seulement au premier clic) ---------- */

function chargerJsPDF() {
    if (window.jspdf) return Promise.resolve(window.jspdf);
    return new Promise((resoudre, rejeter) => {
        const script = document.createElement("script");
        script.src = "lib/jspdf.umd.min.js";
        script.onload = () => resoudre(window.jspdf);
        script.onerror = () => rejeter(new Error("jsPDF introuvable"));
        document.head.appendChild(script);
    });
}

// Les polices de base du PDF ne connaissent pas certains caractères (tirets longs, émojis…)
function textePDF(texte) {
    return String(texte)
        .replace(/[—–]/g, "-")
        .replace(/[’‘]/g, "'")
        .replace(/…/g, "...")
        .replace(/\u202f|\u00a0/g, " ")
        .replace(/[^\x00-\xff]/g, "");
}

async function telechargerPDF(profil) {
    const { jsPDF } = await chargerJsPDF();
    const r = calculerResultat(profil);
    const filiere = FILIERES[profil.filiere];
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const LARGEUR = 210, MARGE = 15, BAS = 280;
    const ACCENT = [11, 122, 133], DOUX = [90, 110, 110];
    let y = 18;

    const texte = (contenu, x, options = {}) => doc.text(textePDF(contenu), x, y, options);
    const nouvellePageSiBesoin = (hauteur) => {
        if (y + hauteur > BAS) {
            doc.addPage();
            y = 18;
        }
    };
    const titre = (contenu) => {
        nouvellePageSiBesoin(16);
        y += 4;
        doc.setFont("helvetica", "bold").setFontSize(13).setTextColor(...ACCENT);
        texte(contenu, MARGE);
        doc.setDrawColor(...ACCENT).line(MARGE, y + 1.5, LARGEUR - MARGE, y + 1.5);
        y += 8;
        doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(0);
    };
    // Tableau simple : colonnes = [{ titre, largeur, droite }]
    const tableau = (colonnes, lignes) => {
        const entete = () => {
            doc.setFont("helvetica", "bold").setFontSize(9).setTextColor(...DOUX);
            let x = MARGE;
            for (const c of colonnes) {
                texte(c.titre, c.droite ? x + c.largeur - 1 : x + 1, { align: c.droite ? "right" : "left" });
                x += c.largeur;
            }
            y += 2;
            doc.setDrawColor(200).line(MARGE, y, LARGEUR - MARGE, y);
            y += 4.5;
            doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(0);
        };
        entete();
        for (const ligne of lignes) {
            // Le texte de la 1re colonne peut tenir sur plusieurs lignes
            const morceaux = doc.splitTextToSize(textePDF(ligne[0]), colonnes[0].largeur - 2);
            const hauteur = morceaux.length * 4 + 1.5;
            if (y + hauteur > BAS) {
                doc.addPage();
                y = 18;
                entete();
            }
            let x = MARGE;
            colonnes.forEach((c, i) => {
                const valeur = i === 0 ? morceaux : textePDF(ligne[i]);
                doc.text(valeur, c.droite ? x + c.largeur - 1 : x + 1, y, { align: c.droite ? "right" : "left" });
                x += c.largeur;
            });
            y += hauteur;
        }
        y += 2;
    };

    // --- En-tête ---
    doc.setFont("helvetica", "bold").setFontSize(18).setTextColor(...ACCENT);
    texte("Calculateur de Bac", MARGE);
    doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(...DOUX);
    texte("Simulation du " + new Date().toLocaleDateString("fr-FR"), LARGEUR - MARGE, { align: "right" });
    y += 8;
    doc.setFont("helvetica", "bold").setFontSize(14).setTextColor(0);
    texte(nomAffiche(profil), MARGE);
    y += 6;
    doc.setFont("helvetica", "normal").setFontSize(10).setTextColor(...DOUX);
    const description = [
        filiere.nom,
        profil.specialites.map((id) => nomSpecialiteComplet(profil, id)).join(" + "),
        profil.options.length ? "options : " + profil.options.map((id) => filiere.options.find((o) => o.id === id).nom).join(", ") : "",
        "dernier bulletin : " + situations(profil)[profil.situation].toLowerCase(),
    ].filter(Boolean).join(" · ");
    const lignesDescription = doc.splitTextToSize(textePDF(description), LARGEUR - 2 * MARGE);
    doc.text(lignesDescription, MARGE, y);
    y += lignesDescription.length * 4.5 + 4;

    // --- Résultat principal (4 cases) ---
    if (r.noteFinale !== null) {
        const cases = [
            [fmt(r.noteFinale) + "/20", "note finale"],
            [r.mention, "mention"],
            [fmt(r.points, 1) + " / " + fmt(r.pointsMax, 0), "points"],
            [(r.ecartObjectif >= 0 ? "+" : "") + fmt(r.ecartObjectif), "écart avec l'objectif (" + fmt(profil.objectif, 0) + ")"],
        ];
        const largeurCase = (LARGEUR - 2 * MARGE - 9) / 4;
        cases.forEach(([valeur, libelle], i) => {
            const x = MARGE + i * (largeurCase + 3);
            doc.setDrawColor(...ACCENT).setLineWidth(0.5).roundedRect(x, y, largeurCase, 22, 2, 2);
            doc.setFont("helvetica", "bold").setFontSize(i === 1 ? 9 : 14).setTextColor(...ACCENT);
            const lignesValeur = doc.splitTextToSize(textePDF(valeur), largeurCase - 4);
            doc.text(lignesValeur, x + largeurCase / 2, y + (lignesValeur.length > 1 ? 7.5 : 10), { align: "center" });
            doc.setFont("helvetica", "normal").setFontSize(7.5).setTextColor(...DOUX);
            doc.text(doc.splitTextToSize(textePDF(libelle), largeurCase - 4), x + largeurCase / 2, y + 17, { align: "center" });
        });
        doc.setLineWidth(0.2);
        y += 28;
    } else {
        doc.setTextColor(0);
        texte("Aucune note saisie pour l'instant.", MARGE);
        y += 8;
    }
    if (r.manquantes.length) {
        doc.setFontSize(9).setTextColor(192, 57, 43);
        texte(r.manquantes.length + " note(s) manquante(s) : le calcul ne porte que sur les notes saisies.", MARGE);
        y += 6;
    }

    // --- Contrôle continu / épreuves ---
    titre("Contrôle continu / épreuves");
    const colonnesRepartition = [
        { titre: "", largeur: 75 },
        { titre: "Moyenne", largeur: 35, droite: true },
        { titre: "Coefficients", largeur: 35, droite: true },
        { titre: "Points", largeur: 35, droite: true },
    ];
    tableau(colonnesRepartition, [
        ["Contrôle continu", fmt(r.moyenneCC), String(r.coefCC), fmt(r.moyenneCC === null ? null : r.moyenneCC * r.coefCC, 1)],
        ["Épreuves", fmt(r.moyenneEpreuves), String(r.coefEpreuves), fmt(r.moyenneEpreuves === null ? null : r.moyenneEpreuves * r.coefEpreuves, 1)],
        ["Total", fmt(r.noteFinale), String(r.coefTotal), fmt(r.points, 1)],
    ]);

    // --- Détail ---
    titre("Détail par matière");
    tableau([
        { titre: "Matière", largeur: 72 },
        { titre: "Période", largeur: 36 },
        { titre: "Note", largeur: 16, droite: true },
        { titre: "Coef", largeur: 14, droite: true },
        { titre: "Points", largeur: 18, droite: true },
        { titre: "Statut", largeur: 24 },
    ], r.lignes.map((l) => [
        l.nom,
        l.periode,
        fmt(l.note),
        String(l.coef),
        l.note === null ? "-" : fmt(l.note * l.coef, 1),
        l.note === null ? "manquante" : l.prevision ? "prévision" : "obtenue",
    ]));

    // --- Notes minimales ---
    const restantes = r.lignes.filter((l) => l.type === "epreuve" && l.prevision);
    if (restantes.length && r.noteFinale !== null) {
        titre("Notes minimales aux épreuves restantes");
        tableau([
            { titre: "Note finale visée", largeur: 100 },
            { titre: "Moyenne nécessaire aux épreuves restantes", largeur: 80, droite: true },
        ], r.notesMinimales.map((n) => [
            fmt(n.cible, n.cible % 1 ? 1 : 0) + "/20 - " + mention(n.cible) + (n.cible === profil.objectif ? " (ton objectif)" : ""),
            n.note === null ? "-" : n.note <= 0 ? "Déjà assuré" : n.note > 20 ? "Impossible (" + fmt(n.note) + ")" : fmt(n.note) + "/20",
        ]));
    }

    // --- Pied de page sur chaque page ---
    const nbPages = doc.getNumberOfPages();
    for (let i = 1; i <= nbPages; i++) {
        doc.setPage(i);
        doc.setFontSize(7.5).setTextColor(...DOUX);
        doc.text(textePDF("Estimation basée sur les coefficients officiels du " + filiere.nom
            + ". Les jurys et harmonisations peuvent changer le résultat réel."), MARGE, 290);
        doc.text(i + " / " + nbPages, LARGEUR - MARGE, 290, { align: "right" });
    }

    doc.save(nomFichier(profil).replace(/\.json$/, ".pdf"));
}

/* =====================================================================
   9. THÈME ET DÉMARRAGE
   ===================================================================== */

function appliquerTheme(sombre) {
    document.body.classList.toggle("sombre", sombre);
    document.getElementById("btn-theme").textContent = sombre ? "☀️" : "🌙";
}

document.getElementById("btn-theme").addEventListener("click", () => {
    const sombre = !document.body.classList.contains("sombre");
    appliquerTheme(sombre);
    localStorage.setItem(CLE_THEME, sombre ? "sombre" : "clair");
});

document.getElementById("btn-accueil").addEventListener("click", () => {
    quitterApercu();
    allerAccueil();
});

const themeEnregistre = localStorage.getItem(CLE_THEME);
appliquerTheme(
    themeEnregistre ? themeEnregistre === "sombre" : window.matchMedia("(prefers-color-scheme: dark)").matches
);
allerAccueil();
ouvrirLienPartage();
window.addEventListener("hashchange", ouvrirLienPartage);
