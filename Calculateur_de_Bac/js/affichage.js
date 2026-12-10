"use strict";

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

// Petite fenêtre par-dessus la page (options du PDF, partage). Échap ou « Annuler » la ferme.
function ouvrirFenetre(titre, contenu) {
    const fenetre = document.createElement("dialog");
    fenetre.className = "fenetre";
    fenetre.setAttribute("aria-label", titre);
    fenetre.innerHTML = `<h2>${esc(titre)}</h2>${contenu}`;
    fenetre.addEventListener("close", () => fenetre.remove());
    for (const bouton of fenetre.querySelectorAll("[data-fermer]")) {
        bouton.addEventListener("click", () => fenetre.close());
    }
    document.body.appendChild(fenetre);
    fenetre.showModal();
    return fenetre;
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
                    <strong>${esc(prochain.nom)}</strong> (${NOMS_ANNEES[prochain.classe]})</span>
            </div>
            <ul>
                ${evenements.map((e) => `
                <li class="${e.finie ? "finie" : ""} ${e === prochain ? "suivante" : ""}">
                    <span>${esc(e.nom)} <span class="classe ${e.classe}">${NOMS_ANNEES[e.classe]}</span></span>
                    <span class="date">${e.fin ? "du " + jourMois(e.debut) + " au " + jourMois(e.fin) : jourMois(e.debut)}</span>
                    <span class="quand">${quand(e)}</span>
                </li>`).join("")}
            </ul>
            <button class="btn petit btn-calendrier" type="button" aria-expanded="false">Voir tout le calendrier</button>
            <p class="aide">Juin 2027, métropole : calendrier officiel (Bulletin officiel du 25 août 2026).
                Les épreuves de Première sont les épreuves anticipées : elles comptent pour le bac 2028.</p>
        </div>`;

    // Sur mobile, la liste est repliée : le bouton l'ouvre / la ferme
    const carte = conteneur.querySelector(".compte-a-rebours");
    const bouton = carte.querySelector(".btn-calendrier");
    bouton.addEventListener("click", () => {
        const ouvert = carte.classList.toggle("ouvert");
        bouton.setAttribute("aria-expanded", String(ouvert));
        bouton.textContent = ouvert ? "Masquer le calendrier" : "Voir tout le calendrier";
    });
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
    const resultats = choisis.map((p) => calculerResultat(p));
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
            ${htmlGraphiqueComparaison(choisis)}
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
        ${filiere.aVerifier ? `<p class="a-verifier">À vérifier : ${esc(filiere.aVerifier)}</p>` : ""}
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
                    <td class="nombre">${fmtCoef(m.coef)}</td>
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

    if (filiere.aVerifier) html += `<p class="a-verifier">À vérifier : ${esc(filiere.aVerifier)}</p>`;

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
                <tr><td>Contrôle continu</td><td class="nombre">${fmt(r.moyenneCC)}</td><td class="nombre">${fmtCoef(r.coefCC)}</td><td class="nombre">${fmt(r.moyenneCC === null ? null : r.moyenneCC * r.coefCC, 1)}</td></tr>
                <tr><td>Épreuves</td><td class="nombre">${fmt(r.moyenneEpreuves)}</td><td class="nombre">${fmtCoef(r.coefEpreuves)}</td><td class="nombre">${fmt(r.moyenneEpreuves === null ? null : r.moyenneEpreuves * r.coefEpreuves, 1)}</td></tr>
                <tr><td><strong>Total</strong></td><td class="nombre"><strong>${fmt(note)}</strong></td><td class="nombre">${fmtCoef(r.coefTotal)}</td><td class="nombre">${fmt(r.points, 1)}</td></tr>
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
                    <td class="nombre">${fmtCoef(l.coef)}</td>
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
                <tr><td>${esc(l.nom)}</td><td>${esc(l.periode)}</td><td class="nombre">${fmtCoef(l.coef)}</td>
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
        html += htmlMinimumParEpreuve(profil, r);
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

// Couleurs des courbes quand on compare plusieurs simulations
const COULEURS_COURBES = ["var(--accent)", "#e67e22", "#8e44ad", "#d6336c", "#2f9e44", "#5c7cfa"];

// Dessine un graphique SVG. series = [{ nom, couleur, points: [{ position, note, reel, titre }] }]
// position va de 0 (début de Première) à 2 (fin de Terminale)
function svgGraphique({ series, etiquettes, objectif = null, description }) {
    const notes = series.flatMap((s) => s.points.filter((p) => p.note !== null).map((p) => p.note));
    if (objectif !== null) notes.push(objectif);

    const L = 640, H = 260;
    const marge = { gauche: 38, droite: 16, haut: 16, bas: 34 };
    const yMin = Math.max(0, Math.floor(Math.min(...notes)) - 2);
    const yMax = Math.min(20, Math.ceil(Math.max(...notes)) + 2);
    const x = (position) => marge.gauche + (position / 2) * (L - marge.gauche - marge.droite);
    const y = (note) => marge.haut + ((yMax - note) * (H - marge.haut - marge.bas)) / (yMax - yMin);

    let svg = "";
    // Lignes horizontales tous les 2 points
    for (let n = Math.ceil(yMin / 2) * 2; n <= yMax; n += 2) {
        svg += `<line class="grille" x1="${marge.gauche}" x2="${L - marge.droite}" y1="${y(n)}" y2="${y(n)}"/>
                <text class="axe" x="${marge.gauche - 8}" y="${y(n) + 4}" text-anchor="end">${n}</text>`;
    }
    for (const e of etiquettes) {
        svg += `<text class="axe" x="${x(e.position)}" y="${H - 10}" text-anchor="middle">${esc(e.texte)}</text>`;
    }
    if (objectif !== null) {
        svg += `<line class="objectif" x1="${marge.gauche}" x2="${L - marge.droite}" y1="${y(objectif)}" y2="${y(objectif)}"/>
                <text class="objectif-texte" x="${L - marge.droite}" y="${y(objectif) - 6}" text-anchor="end">objectif ${fmt(objectif, 0)}</text>`;
    }
    for (const serie of series) {
        let traits = "";
        const pts = serie.points;
        // Segments entre deux bulletins notés (pointillés si on arrive sur une prévision)
        for (let i = 1; i < pts.length; i++) {
            const a = pts[i - 1], b = pts[i];
            if (a.note === null || b.note === null) continue;
            traits += `<line class="courbe ${b.reel ? "" : "prevue"}" x1="${x(a.position)}" y1="${y(a.note)}" x2="${x(b.position)}" y2="${y(b.note)}"/>`;
        }
        for (const p of pts) {
            if (p.note === null) continue;
            traits += `<circle class="point ${p.reel ? "" : "prevu"}" cx="${x(p.position)}" cy="${y(p.note)}" r="5">
                <title>${esc(p.titre)} : ${fmt(p.note)}${p.reel ? "" : " (prévision)"}</title></circle>`;
        }
        svg += `<g style="--couleur:${serie.couleur}">${traits}</g>`;
    }
    return `<svg class="graphique" viewBox="0 0 ${L} ${H}" role="img" aria-label="${esc(description)}">${svg}</svg>`;
}

function htmlGraphique(profil) {
    const points = moyennesParPeriode(profil);
    if (points.filter((p) => p.note !== null).length < 2) return "";

    const svg = svgGraphique({
        series: [{ couleur: COULEURS_COURBES[0], points: points.map((p) => ({ ...p, titre: p.nom })) }],
        etiquettes: points.map((p) => ({ position: p.position, texte: p.court })),
        objectif: profil.objectif,
        description: "Moyenne du contrôle continu par bulletin",
    });
    return `
        <div class="carte bloc">
            <h2>Évolution de ta moyenne</h2>
            ${svg}
            <p class="aide">Moyenne du contrôle continu à chaque bulletin (avec les coefficients).
                Points pleins : bulletins reçus · points vides : prévisions · trait rouge : ton objectif.</p>
        </div>`;
}

function htmlMinimumParEpreuve(profil, r) {
    const lignes = minimumParEpreuve(profil, r);
    return `
        <h3>Note minimale par épreuve pour ton objectif (${fmt(profil.objectif, profil.objectif % 1 ? 1 : 0)}/20)</h3>
        <p class="aide">Si toutes tes autres notes restent comme prévu, voici la note qu'il te faut dans chaque épreuve :</p>
        <div class="tableau-conteneur"><table>
            <tr><th>Épreuve</th><th class="nombre">Coef</th><th class="nombre">Ta prévision</th><th>Note minimale</th></tr>
            ${lignes.map(({ ligne, minimum }) => `
            <tr><td>${esc(ligne.nom)}</td><td class="nombre">${ligne.coef}</td><td class="nombre">${fmt(ligne.note)}</td>
                <td>${texteNoteMinimale(minimum)}</td></tr>`).join("")}
        </table></div>`;
}

// Graphique de la comparaison : une courbe par simulation
function htmlGraphiqueComparaison(choisis) {
    const series = choisis.map((profil, i) => ({
        nom: nomAffiche(profil),
        couleur: COULEURS_COURBES[i % COULEURS_COURBES.length],
        points: moyennesParPeriode(profil).map((p) => ({ ...p, titre: nomAffiche(profil) + " — " + p.nom })),
    })).filter((s) => s.points.filter((p) => p.note !== null).length >= 2);
    if (series.length === 0) return "";

    const svg = svgGraphique({
        series: series,
        etiquettes: [{ position: 0.5, texte: "Première" }, { position: 1.5, texte: "Terminale" }],
        description: "Moyenne du contrôle continu de chaque simulation",
    });
    return `
        <h3>Évolution de la moyenne</h3>
        <ul class="legende">${series.map((s) => `<li style="--couleur:${s.couleur}">${esc(s.nom)}</li>`).join("")}</ul>
        ${svg}
        <p class="aide">Moyenne du contrôle continu à chaque bulletin · pointillés : prévisions.</p>`;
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
                <label for="curseur-${ligne.cle}">${esc(ligne.nom)} <small>coef ${fmtCoef(ligne.coef)}</small></label>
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
    document.getElementById("btn-res-pdf").addEventListener("click", () => ouvrirFenetrePDF(profil));
    document.getElementById("btn-res-partager").addEventListener("click", () => ouvrirFenetrePartage(profil));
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

document.getElementById("btn-accueil").addEventListener("click", () => {
    quitterApercu();
    allerAccueil();
});

// Arrivée depuis le Quizz Spécialités (…#spes=maths,nsi,pc) : nouvelle simulation déjà remplie.
// Les 2 premières sont gardées en Terminale, la 3e (facultative) est abandonnée en fin de Première
function ouvrirLienQuizz() {
    const PREFIXE = "#spes=";
    if (!location.hash.startsWith(PREFIXE)) return;
    const connues = FILIERES.generale.specialites.map((s) => s.id);
    const demandees = new Set(location.hash.slice(PREFIXE.length).split(","));
    const choisies = [...demandees].filter((id) => connues.includes(id));
    // On enlève le # pour ne pas recréer une simulation en rechargeant la page
    history.replaceState(null, "", location.pathname);
    if (choisies.length === 0) return;

    const profil = nouveauProfil();
    profil.specialites = choisies.slice(0, 2);
    profil.speAbandonnee = choisies[2] || "";
    profils.push(profil);
    enregistrer(profil);
    ouvrirAssistant(profil, 0);
}

const themeEnregistre = localStorage.getItem(CLE_THEME);
appliquerTheme(
    themeEnregistre ? themeEnregistre === "sombre" : window.matchMedia("(prefers-color-scheme: dark)").matches
);
allerAccueil();
ouvrirLienQuizz();
ouvrirLienPartage();
window.addEventListener("hashchange", ouvrirLienPartage);
