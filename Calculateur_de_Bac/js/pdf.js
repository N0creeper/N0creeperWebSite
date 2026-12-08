"use strict";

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
