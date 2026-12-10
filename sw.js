"use strict";

/* =====================================================================
   SERVICE WORKER — rend le site utilisable hors ligne et installable.

   - En ligne : on prend toujours la version la plus récente (réseau d'abord)
     et on la garde en mémoire.
   - Hors ligne : on sert la copie gardée en mémoire.
   - Images externes (drapeaux…) : gardées en mémoire après le premier affichage.

   À chaque nouvelle version du site : changer VERSION (ça vide l'ancien cache)
   et ajouter les nouveaux fichiers dans FICHIERS.
   ===================================================================== */

const VERSION = "v1.5.0";
const CACHE = "n0creeper-" + VERSION;
const CACHE_EXTERNE = "n0creeper-externe";

// Fichiers mis en mémoire dès l'installation (tout le site sauf LeLemaitreWorld)
const FICHIERS = [
    "./",
    "404.html",
    "Buttun/index.html",
    "Buttun/script.js",
    "Buttun/styles.css",
    "Calculateur_de_Bac/index.html",
    "Calculateur_de_Bac/js/affichage.js",
    "Calculateur_de_Bac/js/calcul.js",
    "Calculateur_de_Bac/js/donnees.js",
    "Calculateur_de_Bac/js/partage.js",
    "Calculateur_de_Bac/js/pdf.js",
    "Calculateur_de_Bac/js/stockage.js",
    "Calculateur_de_Bac/lib/jspdf.umd.min.js",
    "Calculateur_de_Bac/styles.css",
    "Flag/index.html",
    "Flag/script.js",
    "Flag/styles.css",
    "Images/Bouton.svg",
    "Images/CalcBac.svg",
    "Images/Flag.svg",
    "Images/GitHub.png",
    "Images/Jeu.png",
    "Images/Numworks.png",
    "Images/Scratch.png",
    "Images/Spe.png",
    "Images/Stalinatrice-carte.webp",
    "Images/Stalinatrice.png",
    "Images/UltraPoker.png",
    "Images/favicon.ico",
    "Images/icones/apple-touch-icon.png",
    "Images/icones/icone-192.png",
    "Images/icones/icone-512.png",
    "Images/icones/icone-maskable-512.png",
    "Jeu/Textures/blé.png",
    "Jeu/Textures/bois.png",
    "Jeu/Textures/charbon.png",
    "Jeu/Textures/fiolexp.png",
    "Jeu/Textures/grainesblé.png",
    "Jeu/Textures/lingotfer.png",
    "Jeu/Textures/marchand.png",
    "Jeu/Textures/mineraifer.png",
    "Jeu/Textures/pain.png",
    "Jeu/Textures/pierre.png",
    "Jeu/Textures/pierrelisse.png",
    "Jeu/Textures/planche.png",
    "Jeu/index.html",
    "Jeu/script.js",
    "Jeu/style.css",
    "Spe/image.js",
    "Spe/index.html",
    "Spe/script.js",
    "Spe/styles.css",
    "Stalinatrice/index.html",
    "Stalinatrice/script.js",
    "Stalinatrice/styles.css",
    "index.html",
    "manifest.webmanifest",
    "pwa.js",
    "script.js",
    "styles.css"
];

self.addEventListener("install", (evenement) => {
    evenement.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        // Un par un : un fichier manquant ne bloque pas toute l'installation
        await Promise.all(FICHIERS.map((f) => cache.add(f).catch(() => console.warn("Pas mis en cache :", f))));
        await self.skipWaiting(); // la nouvelle version remplace l'ancienne tout de suite
    })());
});

self.addEventListener("activate", (evenement) => {
    evenement.waitUntil((async () => {
        for (const nom of await caches.keys()) {
            if (nom !== CACHE && nom !== CACHE_EXTERNE) await caches.delete(nom);
        }
        await self.clients.claim();
    })());
});

self.addEventListener("fetch", (evenement) => {
    const requete = evenement.request;
    if (requete.method !== "GET") return;
    // La musique (lecture par morceaux) passe directement par le réseau
    if (requete.headers.has("range") || requete.destination === "audio") return;

    const url = new URL(requete.url);
    if (url.origin === location.origin) {
        evenement.respondWith(reseauDabord(requete));
    } else if (requete.destination === "image") {
        evenement.respondWith(cacheDabord(requete));
    }
});

// Fichiers du site : réseau d'abord, copie en mémoire si pas de connexion
async function reseauDabord(requete) {
    const cache = await caches.open(CACHE);
    try {
        const reponse = await fetch(requete);
        if (reponse.ok) cache.put(requete, reponse.clone());
        return reponse;
    } catch (erreur) {
        const copie = await cache.match(requete, { ignoreSearch: true });
        if (copie) return copie;
        if (requete.mode === "navigate") return (await cache.match("404.html")) || Response.error();
        throw erreur;
    }
}

// Images d'autres sites : mémoire d'abord (elles ne changent pas)
async function cacheDabord(requete) {
    const cache = await caches.open(CACHE_EXTERNE);
    const copie = await cache.match(requete);
    if (copie) return copie;
    const reponse = await fetch(requete);
    if (reponse.ok || reponse.type === "opaque") cache.put(requete, reponse.clone());
    return reponse;
}
