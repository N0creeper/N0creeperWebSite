"use strict";

// Installe le service worker (sw.js, à la racine du site) pour que le site marche hors ligne
// et puisse s'installer comme une appli. Ce fichier est inclus dans toutes les pages.
(function () {
    if (!("serviceWorker" in navigator)) return;
    // sw.js est à côté de pwa.js : on part de l'adresse de ce script, quelle que soit la page
    const adresse = new URL("sw.js", document.currentScript.src);
    window.addEventListener("load", () => {
        navigator.serviceWorker.register(adresse).catch((erreur) => {
            console.warn("Service worker non installé :", erreur);
        });
    });
})();
