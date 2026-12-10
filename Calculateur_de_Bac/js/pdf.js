"use strict";

/* =====================================================================
   EXPORT PDF (librairie jsPDF, chargée seulement au premier PDF)
   ===================================================================== */

const CLE_PDF = "calcbac-pdf"; // derniers choix de la fenêtre d'options

// fort = titres et bandeau, clair = fonds, alerte = notes prévues, repere = trait de l'objectif
const COULEURS_PDF = {
    turquoise: { nom: "Turquoise", fort: [11, 122, 133], clair: [230, 246, 248], alerte: [179, 100, 0], repere: [192, 57, 43] },
    bleu: { nom: "Bleu", fort: [37, 72, 160], clair: [233, 239, 252], alerte: [179, 100, 0], repere: [192, 57, 43] },
    violet: { nom: "Violet", fort: [108, 52, 150], clair: [243, 235, 250], alerte: [179, 100, 0], repere: [192, 57, 43] },
    vert: { nom: "Vert", fort: [29, 112, 66], clair: [231, 245, 236], alerte: [179, 100, 0], repere: [192, 57, 43] },
    gris: { nom: "Noir et blanc", fort: [45, 45, 45], clair: [240, 240, 240], alerte: [105, 105, 105], repere: [0, 0, 0] },
};

const SECTIONS_PDF = {
    graphique: "Graphique d'évolution",
    detail: "Détail de toutes les notes",
    minimales: "Notes minimales aux épreuves",
    progres: "Où progresser en priorité",
};

const OPTIONS_PDF_DEFAUT = { couleur: "turquoise", nom: true, graphique: true, detail: true, minimales: true, progres: true };

function chargerOptionsPDF() {
    const options = { ...OPTIONS_PDF_DEFAUT };
    try {
        const gardees = JSON.parse(localStorage.getItem(CLE_PDF)) || {};
        for (const cle of Object.keys(options)) {
            if (typeof gardees[cle] === typeof options[cle]) options[cle] = gardees[cle];
        }
    } catch { /* choix illisibles : on garde ceux par défaut */ }
    if (!Object.hasOwn(COULEURS_PDF, options.couleur)) options.couleur = OPTIONS_PDF_DEFAUT.couleur;
    return options;
}

function ouvrirFenetrePDF(profil) {
    const options = chargerOptionsPDF();
    const caseOption = (cle, texte) => `
        <label class="ligne-case"><input type="checkbox" name="${cle}" ${options[cle] ? "checked" : ""}> ${esc(texte)}</label>`;

    const fenetre = ouvrirFenetre("Options du PDF", `
        <form>
            <fieldset>
                <legend>Couleur</legend>
                <div class="pastilles">
                    ${Object.entries(COULEURS_PDF).map(([id, c]) => `
                    <label class="pastille" style="--pastille:rgb(${c.fort.join(",")})">
                        <input type="radio" name="couleur" value="${id}" ${id === options.couleur ? "checked" : ""}> ${esc(c.nom)}
                    </label>`).join("")}
                </div>
            </fieldset>
            <fieldset>
                <legend>Contenu</legend>
                <p class="aide">La note finale, la mention et l'objectif sont toujours affichés.</p>
                ${Object.entries(SECTIONS_PDF).map(([cle, texte]) => caseOption(cle, texte)).join("")}
            </fieldset>
            <fieldset>
                <legend>Confidentialité</legend>
                ${caseOption("nom", "Afficher mon nom")}
            </fieldset>
            <p class="erreur" role="alert"></p>
            <div class="actions-fenetre">
                <button class="btn" type="button" data-fermer>Annuler</button>
                <button class="btn principal" type="submit">Télécharger</button>
            </div>
        </form>`);

    const formulaire = fenetre.querySelector("form");
    const bouton = fenetre.querySelector("[type=submit]");
    formulaire.addEventListener("submit", async (evenement) => {
        evenement.preventDefault();
        const choix = { couleur: formulaire.elements.couleur.value, nom: formulaire.elements.nom.checked };
        for (const cle of Object.keys(SECTIONS_PDF)) choix[cle] = formulaire.elements[cle].checked;
        localStorage.setItem(CLE_PDF, JSON.stringify(choix));

        bouton.disabled = true;
        bouton.textContent = "Création du PDF…";
        try {
            await telechargerPDF(profil, choix);
            fenetre.close();
        } catch (erreur) {
            console.error(erreur);
            fenetre.querySelector(".erreur").textContent = "Impossible de créer le PDF.";
            bouton.disabled = false;
            bouton.textContent = "Réessayer";
        }
    });
}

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
        .replace(/œ/g, "oe")
        .replace(/\u202f|\u00a0/g, " ")
        .replace(/[^\x00-\xff]/g, "");
}

async function telechargerPDF(profil, options) {
    const { jsPDF } = await chargerJsPDF();
    const nom = options.nom ? nomFichier(profil).replace(/\.json$/, ".pdf") : "calcbac-simulation.pdf";
    creerPDF(jsPDF, profil, options).save(nom);
}

function creerPDF(jsPDF, profil, options) {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const r = calculerResultat(profil);
    const filiere = FILIERES[profil.filiere];
    const couleurs = COULEURS_PDF[options.couleur];

    const LARGEUR = 210, MARGE = 15, HAUT = 18, BAS = 279;
    const UTILE = LARGEUR - 2 * MARGE;
    const DROITE = LARGEUR - MARGE;
    const NOIR = [32, 40, 42], DOUX = [105, 118, 120], TRAIT = [222, 228, 229], BLANC = [255, 255, 255];
    let y = 0;

    /* ---------- Petits outils de dessin ---------- */

    // Écrit un texte. options : taille, gras, italique, couleur, align, largeur (retour à la ligne)
    // Renvoie le nombre de lignes écrites
    const ecrire = (contenu, x, yTexte, { taille = 9, gras = false, italique = false, couleur = NOIR, align = "left", largeur = 0 } = {}) => {
        doc.setFont("helvetica", gras ? "bold" : italique ? "italic" : "normal").setFontSize(taille).setTextColor(...couleur);
        const lignes = largeur ? doc.splitTextToSize(textePDF(contenu), largeur) : [textePDF(contenu)];
        doc.text(lignes, x, yTexte, { align: align });
        return lignes.length;
    };
    const rectangle = (x, yRect, largeur, hauteur, couleur, rayon = 0) => {
        if (largeur <= 0) return;
        const arrondi = Math.min(rayon, largeur / 2, hauteur / 2);
        doc.setFillColor(...couleur).roundedRect(x, yRect, largeur, hauteur, arrondi, arrondi, "F");
    };
    const trait = (x1, y1, x2, y2, couleur = TRAIT, epaisseur = 0.2) => {
        doc.setDrawColor(...couleur).setLineWidth(epaisseur).line(x1, y1, x2, y2);
    };
    const placePour = (hauteur) => {
        if (y + hauteur <= BAS) return false;
        doc.addPage();
        y = HAUT;
        return true;
    };
    // hauteurSuite : place à garder sous le titre, pour qu'il ne reste pas seul en bas de page
    const titre = (contenu, aide = "", hauteurSuite = 30) => {
        placePour(14 + hauteurSuite);
        y += 5;
        rectangle(MARGE, y - 4, 1.6, 5.4, couleurs.fort, 0.8);
        ecrire(contenu, MARGE + 4.5, y, { taille: 13, gras: true, couleur: couleurs.fort });
        y += aide ? 5 : 3;
        if (aide) y += ecrire(aide, MARGE + 4.5, y, { taille: 8, couleur: DOUX, largeur: UTILE - 5 }) * 3.6 - 1.5;
        y += 1;
    };
    const valeurCible = (n) => fmt(n, n % 1 ? 1 : 0);
    const noteMinimale = (n) => {
        if (n === null) return "-";
        if (n <= 0) return "Déjà assuré";
        return n > 20 ? "Impossible" : fmt(n) + " / 20";
    };

    // Tableau. colonnes = [{ titre, largeur, align }], cellule = texte ou { texte, gras, italique, couleur, barre }
    const tableau = (colonnes, lignes) => {
        const entete = () => {
            rectangle(MARGE, y, UTILE, 6.5, couleurs.fort, 1.2);
            let x = MARGE;
            for (const c of colonnes) {
                ecrire(c.titre, c.align === "right" ? x + c.largeur - 3 : x + 3, y + 4.4,
                    { taille: 8, gras: true, couleur: BLANC, align: c.align });
                x += c.largeur;
            }
            y += 6.5;
        };
        entete();
        lignes.forEach((ligne, numero) => {
            doc.setFont("helvetica", "normal").setFontSize(9);
            const premiere = doc.splitTextToSize(textePDF(ligne[0]), colonnes[0].largeur - 6);
            const hauteur = 6.2 + (premiere.length - 1) * 3.8;
            if (placePour(hauteur)) entete();
            if (numero % 2) rectangle(MARGE, y, UTILE, hauteur, couleurs.clair);

            let x = MARGE;
            const milieu = y + hauteur / 2 + 1.1;
            colonnes.forEach((c, i) => {
                const cellule = typeof ligne[i] === "object" ? ligne[i] : { texte: ligne[i] };
                if (i === 0) {
                    ecrire(ligne[0], x + 3, y + 4.2, { largeur: c.largeur - 6 });
                } else if (cellule.barre !== undefined) {
                    // Barre horizontale : part entre 0 et 1
                    const longueur = c.largeur - 6;
                    rectangle(x + 3, y + hauteur / 2 - 1, longueur, 2, TRAIT, 1);
                    rectangle(x + 3, y + hauteur / 2 - 1, longueur * Math.min(1, cellule.barre), 2, cellule.couleur || couleurs.fort, 1);
                } else {
                    ecrire(cellule.texte, c.align === "right" ? x + c.largeur - 3 : x + 3, milieu, { ...cellule, align: c.align });
                }
                x += c.largeur;
            });
            y += hauteur;
        });
        trait(MARGE, y, DROITE, y);
        y += 4;
    };

    // Une note : en italique et en couleur si c'est une prévision
    const celluleNote = (ligne) => {
        if (!ligne) return { texte: "" };
        if (ligne.note === null) return { texte: "manquante", italique: true, couleur: DOUX };
        return { texte: fmt(ligne.note), gras: !ligne.prevision, italique: ligne.prevision, couleur: ligne.prevision ? couleurs.alerte : NOIR };
    };

    /* ---------- Bandeau du haut ---------- */

    const description = [
        filiere.nom,
        profil.specialites.map((id) => nomSpecialiteComplet(profil, id)).join(" + "),
        profil.options.length ? "Options : " + profil.options.map((id) => filiere.options.find((o) => o.id === id).nom).join(", ") : "",
        "Dernier bulletin : " + situations(profil)[profil.situation].toLowerCase(),
    ].filter(Boolean);
    doc.setFont("helvetica", "normal").setFontSize(9);
    const lignesDescription = description.flatMap((d) => doc.splitTextToSize(textePDF(d), UTILE));
    const hauteurBandeau = 27 + lignesDescription.length * 4.2;

    rectangle(0, 0, LARGEUR, hauteurBandeau, couleurs.fort);
    ecrire("CALCULATEUR DE BAC", MARGE, 11, { taille: 8, gras: true, couleur: BLANC });
    ecrire(new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }), DROITE, 11,
        { taille: 8, couleur: BLANC, align: "right" });
    doc.setFont("helvetica", "bold").setFontSize(20);
    const grandTitre = options.nom ? nomAffiche(profil) : "Ma simulation du bac";
    const largeurTitre = doc.getTextWidth(textePDF(grandTitre));
    ecrire(grandTitre, MARGE, 20.5, { taille: Math.max(9, Math.min(20, (20 * UTILE) / largeurTitre)), gras: true, couleur: BLANC });
    ecrire(lignesDescription.join("\n"), MARGE, 27, { taille: 9, couleur: BLANC, largeur: UTILE });
    y = hauteurBandeau + 8;

    /* ---------- Résultat ---------- */

    if (r.noteFinale === null) {
        ecrire("Aucune note saisie pour l'instant.", MARGE, y + 3, { taille: 11 });
        y += 12;
    } else {
        rectangle(MARGE, y, UTILE, 47, couleurs.clair, 3);

        // Grande note à gauche
        ecrire("NOTE FINALE ESTIMÉE", MARGE + 7, y + 9, { taille: 7.5, gras: true, couleur: DOUX });
        ecrire(fmt(r.noteFinale), MARGE + 7, y + 24, { taille: 38, gras: true, couleur: couleurs.fort });
        doc.setFont("helvetica", "bold").setFontSize(38);
        ecrire("/ 20", MARGE + 10 + doc.getTextWidth(textePDF(fmt(r.noteFinale))), y + 24, { taille: 13, couleur: DOUX });

        // Trois infos à droite
        const infos = [
            ["Mention", r.mention],
            ["Points", fmt(r.points, 1) + " sur " + fmt(r.pointsMax, 0)],
            ["Objectif", valeurCible(profil.objectif) + " / 20 (" + (r.ecartObjectif >= 0 ? "+" : "") + fmt(r.ecartObjectif) + ")"],
        ];
        infos.forEach(([libelle, valeur], i) => {
            const yInfo = y + 9 + i * 7;
            ecrire(libelle, 108, yInfo, { taille: 9, couleur: DOUX });
            ecrire(valeur, DROITE - 7, yInfo, { taille: 10, gras: true, align: "right" });
            if (i < 2) trait(108, yInfo + 2.4, DROITE - 7, yInfo + 2.4);
        });

        // Jauge de 0 à 20 avec les mentions
        const xJauge = MARGE + 7, longueur = UTILE - 14, yJauge = y + 33;
        const position = (note) => xJauge + (note / 20) * longueur;
        rectangle(xJauge, yJauge, longueur, 4, BLANC, 2);
        rectangle(xJauge, yJauge, (r.noteFinale / 20) * longueur, 4, couleurs.fort, 2);
        for (const [seuil, texte] of [[10, "Admis"], [12, "Assez bien"], [14, "Bien"], [16, "Très bien"], [18, "Félicitations"]]) {
            trait(position(seuil), yJauge + 4.6, position(seuil), yJauge + 6, DOUX, 0.3);
            ecrire(String(seuil), position(seuil), yJauge + 8.6, { taille: 7, gras: true, couleur: DOUX, align: "center" });
            ecrire(texte, position(seuil), yJauge + 11.4, { taille: 6, couleur: DOUX, align: "center" });
        }
        const xObjectif = position(profil.objectif);
        trait(xObjectif, yJauge - 1.5, xObjectif, yJauge + 5, couleurs.repere, 0.8);
        // Le texte passe à gauche du trait s'il risque de sortir du cadre
        ecrire("objectif", xObjectif, yJauge - 2.4, {
            taille: 6.5, gras: true, couleur: couleurs.repere,
            align: profil.objectif > 19 ? "right" : profil.objectif < 1 ? "left" : "center",
        });
        y += 52;

        // Contrôle continu / épreuves côte à côte
        const moitie = (UTILE - 5) / 2;
        [["Contrôle continu", r.moyenneCC, r.coefCC], ["Épreuves", r.moyenneEpreuves, r.coefEpreuves]].forEach(([libelle, moyenne, coef], i) => {
            const x = MARGE + i * (moitie + 5);
            doc.setDrawColor(...TRAIT).setLineWidth(0.3).roundedRect(x, y, moitie, 19, 2.5, 2.5, "S");
            ecrire(libelle, x + 5, y + 7, { taille: 10, gras: true });
            ecrire(fmtCoef(coef) + " coefficients sur " + fmtCoef(r.coefTotal), x + 5, y + 11.5, { taille: 7.5, couleur: DOUX });
            ecrire(fmt(moyenne), x + moitie - 5, y + 9.8, { taille: 16, gras: true, couleur: couleurs.fort, align: "right" });
            rectangle(x + 5, y + 14.2, moitie - 10, 2, TRAIT, 1);
            rectangle(x + 5, y + 14.2, ((moyenne || 0) / 20) * (moitie - 10), 2, couleurs.fort, 1);
        });
        y += 23;
    }

    const alertes = [];
    if (r.manquantes.length) alertes.push(r.manquantes.length + " note(s) manquante(s) : le calcul ne porte que sur les notes saisies.");
    if (filiere.aVerifier) alertes.push("À vérifier : " + filiere.aVerifier);
    for (const alerte of alertes) y += ecrire(alerte, MARGE, y + 2, { taille: 8.5, couleur: couleurs.alerte, largeur: UTILE }) * 4 + 1;

    /* ---------- Graphique d'évolution ---------- */

    const points = moyennesParPeriode(profil);
    const notes = points.filter((p) => p.note !== null).map((p) => p.note);
    if (options.graphique && notes.length >= 2) {
        const hauteur = 46;
        titre("Évolution de la moyenne", "Moyenne du contrôle continu à chaque bulletin. Points vides et pointillés : prévisions.", hauteur + 8);
        y += 2;
        const min = Math.max(0, Math.floor(Math.min(...notes, profil.objectif)) - 1);
        const max = Math.min(20, Math.ceil(Math.max(...notes, profil.objectif)) + 1);
        const gauche = MARGE + 9, haut = y;
        const px = (position) => gauche + (position / 2) * (DROITE - gauche);
        const py = (note) => haut + ((max - note) / (max - min)) * hauteur;

        for (let n = Math.ceil(min / 2) * 2; n <= max; n += 2) {
            trait(gauche, py(n), DROITE, py(n));
            ecrire(String(n), gauche - 2.5, py(n) + 1, { taille: 7.5, couleur: DOUX, align: "right" });
        }
        doc.setLineDashPattern([2, 1.5], 0);
        trait(gauche, py(profil.objectif), DROITE, py(profil.objectif), couleurs.repere, 0.4);
        doc.setLineDashPattern([], 0);
        ecrire("objectif " + valeurCible(profil.objectif), DROITE, py(profil.objectif) - 1.3,
            { taille: 7, gras: true, couleur: couleurs.repere, align: "right" });

        for (let i = 1; i < points.length; i++) {
            const a = points[i - 1], b = points[i];
            if (a.note === null || b.note === null) continue;
            if (!b.reel) doc.setLineDashPattern([1.6, 1.6], 0);
            trait(px(a.position), py(a.note), px(b.position), py(b.note), couleurs.fort, 0.8);
            doc.setLineDashPattern([], 0);
        }
        for (const p of points) {
            ecrire(p.court, px(p.position), haut + hauteur + 5, { taille: 7.5, couleur: DOUX, align: "center" });
            if (p.note === null) continue;
            doc.setDrawColor(...couleurs.fort).setLineWidth(0.6).setFillColor(...(p.reel ? couleurs.fort : BLANC));
            doc.circle(px(p.position), py(p.note), 1.5, "FD");
            // Au-dessus du point, ou en dessous si le texte tomberait sur la ligne de l'objectif
            const dessous = p.note <= profil.objectif && py(p.note) - py(profil.objectif) < 6;
            ecrire(fmt(p.note), px(p.position), py(p.note) + (dessous ? 5 : -3), { taille: 8, gras: true, align: "center" });
        }
        y = haut + hauteur + 8;
    }

    /* ---------- Détail des notes ---------- */

    if (options.detail) {
        titre("Contrôle continu", "En italique : note prévue ou encore incomplète.");
        // Une ligne par matière : Première et Terminale côte à côte
        const matieres = new Map();
        for (const l of r.lignes.filter((x) => x.type === "cc")) {
            if (!matieres.has(l.id)) matieres.set(l.id, { nom: l.nom });
            matieres.get(l.id)[l.annee] = l;
        }
        const coef = (l) => ({ texte: l ? fmtCoef(l.coef) : "", couleur: DOUX });
        tableau([
            { titre: "Matière", largeur: 92 },
            { titre: "Première", largeur: 28, align: "right" },
            { titre: "Coef", largeur: 16, align: "right" },
            { titre: "Terminale", largeur: 28, align: "right" },
            { titre: "Coef", largeur: 16, align: "right" },
        ], [...matieres.values()].map((m) => [m.nom, celluleNote(m.premiere), coef(m.premiere), celluleNote(m.terminale), coef(m.terminale)]));

        titre("Épreuves");
        tableau([
            { titre: "Épreuve", largeur: 88 },
            { titre: "Coef", largeur: 14, align: "right" },
            { titre: "Note", largeur: 24, align: "right" },
            { titre: "", largeur: 32 },
            { titre: "Statut", largeur: 22 },
        ], r.lignes.filter((l) => l.type === "epreuve").map((l) => [
            l.nom,
            coef(l),
            celluleNote(l),
            { barre: (l.note || 0) / 20, couleur: l.prevision ? couleurs.alerte : couleurs.fort },
            l.note === null ? "" : l.prevision ? { texte: "prévue", italique: true, couleur: couleurs.alerte } : "obtenue",
        ]));
    }

    /* ---------- Notes minimales ---------- */

    const restantes = minimumParEpreuve(profil, r);
    if (options.minimales && restantes.length && r.noteFinale !== null) {
        titre("Notes minimales aux épreuves restantes", "Moyenne à avoir sur l'ensemble des épreuves restantes, avec tes autres notes actuelles.");
        tableau([
            { titre: "Note finale visée", largeur: 120 },
            { titre: "Moyenne nécessaire", largeur: 60, align: "right" },
        ], r.notesMinimales.map((n) => [
            valeurCible(n.cible) + " / 20 - " + mention(n.cible) + (n.cible === profil.objectif ? " (ton objectif)" : ""),
            { texte: noteMinimale(n.note), gras: n.cible === profil.objectif },
        ]));

        titre("Minimum par épreuve pour atteindre " + valeurCible(profil.objectif) + " / 20", "Si toutes tes autres notes restent comme prévu.");
        tableau([
            { titre: "Épreuve", largeur: 92 },
            { titre: "Coef", largeur: 18, align: "right" },
            { titre: "Ta prévision", largeur: 32, align: "right" },
            { titre: "Minimum", largeur: 38, align: "right" },
        ], restantes.map(({ ligne, minimum }) => [
            ligne.nom,
            { texte: fmtCoef(ligne.coef), couleur: DOUX },
            fmt(ligne.note),
            { texte: noteMinimale(minimum), gras: true },
        ]));
    }

    /* ---------- Où progresser ---------- */

    if (options.progres && r.potentiel.length) {
        titre("Où progresser en priorité", "Gain sur la note finale si tu gagnes 2 points dans une note pas encore définitive.");
        const meilleur = r.potentiel[0].gain;
        tableau([
            { titre: "Matière", largeur: 88 },
            { titre: "Période", largeur: 38 },
            { titre: "", largeur: 34 },
            { titre: "Gain", largeur: 20, align: "right" },
        ], r.potentiel.map((l) => [
            l.nom,
            { texte: l.periode, couleur: DOUX },
            { barre: l.gain / meilleur },
            { texte: "+" + fmt(l.gain), gras: true, couleur: couleurs.fort },
        ]));
    }

    /* ---------- Pied de page ---------- */

    const nbPages = doc.getNumberOfPages();
    for (let i = 1; i <= nbPages; i++) {
        doc.setPage(i);
        trait(MARGE, 285, DROITE, 285);
        ecrire("Estimation : les jurys et les harmonisations peuvent changer le résultat réel.", MARGE, 289.5, { taille: 7.5, couleur: DOUX });
        ecrire(i + " / " + nbPages, DROITE, 289.5, { taille: 7.5, couleur: DOUX, align: "right" });
    }
    return doc;
}
