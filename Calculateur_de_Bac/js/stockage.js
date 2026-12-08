"use strict";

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
