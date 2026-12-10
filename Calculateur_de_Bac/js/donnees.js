"use strict";

/* =====================================================================
   1. DONNÉES OFFICIELLES
   ===================================================================== */

// Voie technologique : même contrôle continu et mêmes épreuves pour toutes les séries,
// seules les spécialités changent (sauf le STAV, qui a son propre contrôle continu).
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

// STAV : contrôle continu propre au ministère de l'Agriculture, total 40.
// Source : instruction DGER/SDPFE/2026-513 du 26 août 2026 (session 2027).
// Le texte donne un coefficient pour les deux ans (moyenne de la Première et de la Terminale) :
// on le coupe en deux. L'EPS y est notée une fois en Première et une fois en Terminale.
const CC_STAV = [
    { id: "speAbandonnee", nom: "Spécialité de Première", coefPremiere: 8, coefTerminale: 0 },
    { id: "hg", nom: "Histoire-Géographie", coefPremiere: 2, coefTerminale: 2 },
    { id: "lva", nom: "Langue vivante A", coefPremiere: 2, coefTerminale: 2 },
    { id: "lvb", nom: "Langue vivante B", coefPremiere: 2, coefTerminale: 2 },
    { id: "mathsTC", nom: "Mathématiques", coefPremiere: 2, coefTerminale: 2 },
    { id: "physiqueChimie", nom: "Physique-chimie", coefPremiere: 2, coefTerminale: 2 },
    { id: "epsStav", nom: "EPS (note de l'année)", coefPremiere: 2, coefTerminale: 2 },
    { id: "esc", nom: "Éducation socioculturelle", coefPremiere: 1.5, coefTerminale: 1.5 },
    { id: "emc", nom: "EMC", coefPremiere: 1, coefTerminale: 1 },
    { id: "tim", nom: "Technologies de l'informatique et du multimédia", coefPremiere: 1, coefTerminale: 1 },
    { id: "ste", nom: "Sciences et techniques des équipements", coefPremiere: 0.5, coefTerminale: 0.5 },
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
        // Donné par plusieurs sources (dont des lycées hôteliers), mais pas lu dans un texte officiel
        aVerifier: "La spécialité comptée coef 8 en Première (ESAE) n'a pas pu être confirmée par un texte officiel : vérifie avec ton lycée.",
    }),

    // Bac du ministère de l'Agriculture : mêmes épreuves, mais un contrôle continu différent
    stav: filiereTechno("Bac STAV", {
        controleContinu: CC_STAV,
        specialites: [
            { id: "ts", nom: "Territoires et sociétés" },
            { id: "gra", nom: "Gestion des ressources et de l'alimentation" },
            { id: "tt", nom: "Territoires et technologie" },
        ],
        speTerminaleImposees: ["gra", "tt"],
        speAbandonneeImposee: "ts",
        // Coef 4 par option sur les deux ans (même instruction) : 2 + 2
        options: [
            { id: "pps", nom: "Pratiques physiques et sportives", coefPremiere: 2, coefTerminale: 2 },
            { id: "hippologie", nom: "Hippologie et équitation", coefPremiere: 2, coefTerminale: 2 },
            { id: "lvc", nom: "Langue vivante C", coefPremiere: 2, coefTerminale: 2 },
            { id: "autreOption", nom: "Autre option du lycée agricole", coefPremiere: 2, coefTerminale: 2 },
            { id: "engagement", nom: "Engagement citoyen", coefPremiere: 2, coefTerminale: 2 },
        ],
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

// Calendrier officiel de la session 2027 (métropole) : note de service du 24/08/2026, BO spécial n° 2 du 25/08/2026
// classe : qui passe l'épreuve. Les Premières de juin 2027 passent leurs épreuves anticipées pour le bac 2028
// (les Terminales du bac 2027 les ont passées en juin 2026).
const CALENDRIER_BAC = [
    { nom: "Philosophie", classe: "terminale", debut: "2027-06-14" },
    { nom: "Français écrit", classe: "premiere", debut: "2027-06-15" },
    { nom: "Épreuves de spécialité", classe: "terminale", debut: "2027-06-16", fin: "2027-06-18" },
    { nom: "Mathématiques", classe: "premiere", debut: "2027-06-21" },
    { nom: "Grand Oral", classe: "terminale", debut: "2027-06-21", fin: "2027-07-02" },
    { nom: "Résultats du bac", classe: "terminale", debut: "2027-07-06" },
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
