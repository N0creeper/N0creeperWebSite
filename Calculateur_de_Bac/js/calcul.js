"use strict";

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

// Coefficient à la française : 3 → "3", 1.5 → "1,5"
function fmtCoef(coef) {
    return String(Math.round(coef * 100) / 100).replace(".", ",");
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

// Pour chaque épreuve restante : la note à y avoir pour atteindre l'objectif,
// si toutes les autres notes restent comme prévu
function minimumParEpreuve(profil, r) {
    return r.lignes.filter((l) => l.type === "epreuve" && l.prevision).map((l) => {
        const pointsSansElle = r.points - (l.note === null ? 0 : l.note * l.coef);
        const coefAvecElle = r.coefTotal + (l.note === null ? l.coef : 0);
        return { ligne: l, minimum: (profil.objectif * coefAvecElle - pointsSansElle) / l.coef };
    });
}

function calculerResultat(profil, ajustements = {}) {
    // Sécurité : liste.map(calculerResultat) passe l'index en 2e argument
    if (typeof ajustements !== "object" || ajustements === null) ajustements = {};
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

// Moyenne du contrôle continu de chaque bulletin, dans l'ordre (pour les graphiques).
// position : moment de l'année entre 0 (début de Première) et 2 (fin de Terminale),
// pour pouvoir comparer des lycées en semestres et en trimestres sur le même graphique.
function moyennesParPeriode(profil) {
    const parAn = RYTHMES[profil.rythme].periodes.length;
    return periodes(profil).map((p, i) => {
        const lignes = matieresCC(profil, p.annee).map((m) => {
            let note = profil.bulletins[p.annee][p.cle][m.id];
            if (m.id === "eps") note = profil.dispenseEps ? null : moyenneSimple(notesEps(profil, p.cle));
            return { note: note, coef: m.coef };
        });
        return {
            court: p.court + (p.annee === "premiere" ? " 1re" : " Tle"),
            position: (p.annee === "premiere" ? 0 : 1) + ((i % parAn) + 0.5) / parAn,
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
