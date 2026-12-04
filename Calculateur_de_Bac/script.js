"use strict";

/* =====================================================================
   1. DONNÉES OFFICIELLES
   ===================================================================== */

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

    stmg: {
        nom: "Bac STMG",
        disponible: true,

        // Contrôle continu : total 40 (les maths remplacent l'enseignement scientifique)
        controleContinu: [
            { id: "hg", nom: "Histoire-Géographie", coefPremiere: 3, coefTerminale: 3 },
            { id: "lva", nom: "Langue vivante A (avec ETLV)", coefPremiere: 3, coefTerminale: 3 },
            { id: "lvb", nom: "Langue vivante B", coefPremiere: 3, coefTerminale: 3 },
            { id: "speAbandonnee", nom: "Spécialité abandonnée", coefPremiere: 8, coefTerminale: 0 },
            { id: "mathsTC", nom: "Mathématiques", coefPremiere: 3, coefTerminale: 3 },
            { id: "emc", nom: "EMC", coefPremiere: 1, coefTerminale: 1 },
            { id: "eps", nom: "EPS", coefPremiere: 0, coefTerminale: 6 },
        ],

        // Épreuves : total 60 (Grand Oral 12 depuis l'épreuve anticipée de maths)
        epreuves: [
            { id: "francaisEcrit", nom: "Français écrit", coef: 5, annee: "premiere" },
            { id: "francaisOral", nom: "Français oral", coef: 5, annee: "premiere" },
            { id: "maths", nom: "Mathématiques (épreuve anticipée)", coef: 2, annee: "premiere" },
            { id: "philo", nom: "Philosophie", coef: 4, annee: "terminale" },
            { id: "oral", nom: "Grand Oral", coef: 12, annee: "terminale" },
            { id: "spe1", nom: "Spécialité 1", coef: 16, annee: "terminale" },
            { id: "spe2", nom: "Spécialité 2", coef: 16, annee: "terminale" },
        ],

        // En voie technologique, les spécialités sont imposées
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

        options: [
            { id: "artsOption", nom: "Arts", coefPremiere: 2, coefTerminale: 2 },
            { id: "epsOption", nom: "EPS", coefPremiere: 2, coefTerminale: 2 },
        ],
    },

    sti2d: {
        nom: "Bac STI2D",
        disponible: true,

        controleContinu: [
            { id: "hg", nom: "Histoire-Géographie", coefPremiere: 3, coefTerminale: 3 },
            { id: "lva", nom: "Langue vivante A (avec ETLV)", coefPremiere: 3, coefTerminale: 3 },
            { id: "lvb", nom: "Langue vivante B", coefPremiere: 3, coefTerminale: 3 },
            { id: "speAbandonnee", nom: "Spécialité abandonnée", coefPremiere: 8, coefTerminale: 0 },
            { id: "mathsTC", nom: "Mathématiques", coefPremiere: 3, coefTerminale: 3 },
            { id: "emc", nom: "EMC", coefPremiere: 1, coefTerminale: 1 },
            { id: "eps", nom: "EPS", coefPremiere: 0, coefTerminale: 6 },
        ],

        epreuves: [
            { id: "francaisEcrit", nom: "Français écrit", coef: 5, annee: "premiere" },
            { id: "francaisOral", nom: "Français oral", coef: 5, annee: "premiere" },
            { id: "maths", nom: "Mathématiques (épreuve anticipée)", coef: 2, annee: "premiere" },
            { id: "philo", nom: "Philosophie", coef: 4, annee: "terminale" },
            { id: "oral", nom: "Grand Oral", coef: 12, annee: "terminale" },
            { id: "spe1", nom: "Spécialité 1", coef: 16, annee: "terminale" },
            { id: "spe2", nom: "Spécialité 2", coef: 16, annee: "terminale" },
        ],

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

        options: [
            { id: "artsOption", nom: "Arts", coefPremiere: 2, coefTerminale: 2 },
            { id: "epsOption", nom: "EPS", coefPremiere: 2, coefTerminale: 2 },
        ],
    },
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
function lignesControleContinu(profil) {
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

            lignes.push({
                type: "cc",
                id: matiere.id,
                nom: nom,
                periode: NOMS_ANNEES[annee],
                note: moyenneSimple(notes),
                coef: matiere.coef,
                prevision: prevision,
            });
        }
    }
    return lignes;
}

function lignesEpreuves(profil) {
    return epreuvesDuProfil(profil).map((epreuve) => {
        const note = profil.epreuves[epreuve.id];
        return {
            type: "epreuve",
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

function calculerResultat(profil) {
    const cc = lignesControleContinu(profil);
    const ep = lignesEpreuves(profil);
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
            <label for="champ-specifique">Ton enseignement spécifique en Terminale</label>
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

function afficherResultats(profil) {
    const r = calculerResultat(profil);
    const section = document.getElementById("resultats");
    const filiere = FILIERES[profil.filiere];
    const note = r.noteFinale;
    const partCC = r.coefTotal ? (r.coefCC / r.coefTotal) * 100 : 0;
    const restantes = r.lignes.filter((l) => l.type === "epreuve" && l.prevision);

    let html = `
        <div class="barre-actions pas-imprimer">
            <button class="btn" id="btn-res-modifier">✏️ Modifier</button>
            <button class="btn" id="btn-res-dupliquer">Dupliquer ce scénario</button>
            <button class="btn" id="btn-res-exporter">Exporter (JSON)</button>
            <button class="btn" id="btn-res-imprimer">Imprimer / PDF</button>
            <button class="btn" id="btn-res-accueil">Retour à l'accueil</button>
        </div>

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
        brancherBoutonsResultats(profil);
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
    brancherBoutonsResultats(profil);
}

function brancherBoutonsResultats(profil) {
    document.getElementById("btn-res-modifier").addEventListener("click", () => ouvrirAssistant(profil, 0));
    document.getElementById("btn-res-dupliquer").addEventListener("click", () => {
        const copie = dupliquerProfil(profil);
        ouvrirAssistant(copie, 0);
    });
    document.getElementById("btn-res-exporter").addEventListener("click", () => telechargerJSON(profil, nomFichier(profil)));
    document.getElementById("btn-res-imprimer").addEventListener("click", () => window.print());
    document.getElementById("btn-res-accueil").addEventListener("click", allerAccueil);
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

document.getElementById("btn-accueil").addEventListener("click", allerAccueil);

const themeEnregistre = localStorage.getItem(CLE_THEME);
appliquerTheme(
    themeEnregistre ? themeEnregistre === "sombre" : window.matchMedia("(prefers-color-scheme: dark)").matches
);
allerAccueil();
