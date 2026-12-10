"use strict";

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
// Le prénom et le nom ne partent dans le lien que si on le demande (avecNom)
async function encoderProfil(profil, avecNom = false) {
    const { id, dateModif, noteEstimee, ...donnees } = profil;
    if (!avecNom) {
        delete donnees.nom;
        delete donnees.prenom;
    }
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

function ouvrirFenetrePartage(profil) {
    const aUnNom = Boolean((profil.prenom + profil.nom).trim());
    const fenetre = ouvrirFenetre("Partager ma simulation", `
        <p class="aide">Toute personne qui a le lien peut voir tes notes, ta filière et ton objectif.</p>
        ${aUnNom ? `
        <label class="ligne-case"><input type="checkbox" id="partage-nom">
            Inclure mon nom (${esc(nomAffiche(profil))})</label>` : ""}
        <div class="actions-fenetre">
            <button class="btn" data-fermer>Fermer</button>
            <button class="btn principal" id="partage-copier">Copier le lien</button>
        </div>`);
    const bouton = fenetre.querySelector("#partage-copier");
    const caseNom = fenetre.querySelector("#partage-nom");

    bouton.addEventListener("click", async () => {
        const code = await encoderProfil(profil, Boolean(caseNom?.checked));
        const lien = location.origin + location.pathname + PREFIXE_PARTAGE + code;
        try {
            await navigator.clipboard.writeText(lien);
            bouton.textContent = "Lien copié ✓";
        } catch {
            prompt("Copie ce lien pour partager ta simulation :", lien);
        }
    });
    // Le lien déjà copié ne correspond plus au choix : il faut le recopier
    caseNom?.addEventListener("change", () => (bouton.textContent = "Copier le lien"));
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
