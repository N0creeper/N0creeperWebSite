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
