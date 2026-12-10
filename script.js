"use strict";

/* =====================================================================
   PROJETS
   Pour ajouter un projet : ajouter un objet dans cette liste.
   - tags contenant "Lien" → affiché en petit lien sous le titre (comptes externes)
   - sinon → carte dans la grille
   ===================================================================== */

const projects = [
    {
        id: "spe",
        title: "Quizz Spécialités",
        desc: "Le meilleur moyen de choisir vos spécialités.",
        img: "Images/Spe.png",
        link: "Spe/index.html",
        color: "#c6f1c6",
        tags: ["Site"],
        status: "En ligne"
    },
    {
        id: "button",
        title: "Le Jeu du Bouton",
        desc: "Un jeu très simple et pas du tout rageant.",
        img: "Images/Bouton.svg",
        link: "Buttun/index.html",
        color: "#bbffff",
        tags: ["Site", "Jeu"],
        status: "En ligne"
    },
    {
        id: "stalinatrice",
        title: "Stalinatrice",
        desc: "Une calculatrice soviétique.",
        img: "Images/Stalinatrice-carte.webp",
        link: "Stalinatrice/index.html",
        color: "#cc0000",
        tags: ["Site"],
        status: "En ligne"
    },
    {
        id: "flag",
        title: "Trouvez le Drapeau",
        desc: "Un jeu sans aucun piège.",
        img: "Images/Flag.svg",
        link: "Flag/index.html",
        color: "#44ff44",
        tags: ["Site", "Jeu"],
        status: "En ligne"
    },
    {
        id: "calcbac",
        title: "Calculateur de Bac",
        desc: "Estime ta note finale au bac (général et toutes les filières techno).",
        img: "Images/CalcBac.svg",
        link: "Calculateur_de_Bac/index.html",
        color: "#6ce9f7",
        tags: ["Site"],
        status: "En ligne"
    },
    {
        id: "ultrapoker",
        title: "UltraPoker",
        desc: "Projet NSI 2026.",
        img: "Images/UltraPoker.png",
        link: "https://github.com/N0creeper/UltraPoker",
        color: "#035f1d",
        tags: ["Python", "Github"],
        status: "Projet scolaire"
    },
    {
        id: "jeu",
        title: "Jeu",
        desc: "Un jour possiblement.",
        img: "Images/Jeu.png",
        link: "Jeu/index.html",
        color: "#3838a0",
        tags: ["Jeu", "Site"],
        status: "Abandonné"
    },
    {
        id: "github",
        title: "GitHub",
        img: "Images/GitHub.png",
        link: "https://github.com/N0creeper",
        color: "#8888ff",
        tags: ["Lien"]
    },
    {
        id: "scratch",
        title: "Scratch",
        img: "Images/Scratch.png",
        link: "https://scratch.mit.edu/users/N0creeper/",
        color: "#f7a637",
        tags: ["Lien"]
    },
    {
        id: "numworks",
        title: "NumWorks",
        img: "Images/Numworks.png",
        link: "https://my.numworks.com/python/n0creeper",
        color: "#ffb734",
        tags: ["Lien"]
    }
];

const changelog = [
    {
        version: "v1.5.0",
        date: "10/12/2026",
        text: "Calculateur de Bac : nouveau PDF avec options, nom retiré des liens de partage, coefficients du STAV corrigés. Quizz Spécialités : toutes les questions refaites, choix des spécialités de ton lycée, version courte, retour en arrière, explications du top 3, image à partager et simulation du bac en un clic. Records dans le Jeu du Bouton, clavier dans la Stalinatrice, nouvelles images sur le hub."
    },
    {
        version: "v1.4.0",
        date: "08/12/2026",
        text: "Le site s'installe comme une appli et marche hors ligne + aperçus Discord/WhatsApp + page 404. Calculateur de Bac : nouveau design, note minimale par épreuve, graphique dans la comparaison, tests. Stalinatrice respecte les priorités de calcul."
    },
    {
        version: "v1.3.0",
        date: "08/12/2026",
        text: "Calculateur de Bac : 5 nouvelles filières (STL, ST2S, STD2A, STHR, STAV), curseurs « et si… », graphique d'évolution, export PDF, lien de partage et compte à rebours avant le bac."
    },
    {
        version: "v1.2.0",
        date: "04/12/2026",
        text: "Ajout du Calculateur de Bac + nouvelle page d'accueil (retour au style néon)."
    },
    {
        version: "v1.1.0",
        date: "16/10/2026",
        text: "Ajout d'UltraPoker. + Grosse nouvelle identité graphique (je vais pas mentir y'a eu de l'ia dedans)"
    },
    {
        version: "v1.0.3",
        date: "14/04/2026",
        text: "Ajout de l'icône du site."
    },
    {
        version: "v1.0.2",
        date: "14/04/2026",
        text: "Ajout du changelog."
    },
    {
        version: "v1.0.1",
        date: "14/04/2026",
        text: "Améliorations graphiques des différents sites."
    },
    {
        version: "v1.0.0",
        date: "07/04/2026",
        text: "Refonte totale du hub et regroupement de tous mes projets."
    }
];

/* =====================================================================
   OUTILS
   ===================================================================== */

const $ = selector => document.querySelector(selector);
const THEME_KEY = "n0creeper-hub-theme";

const estLien = project => project.tags.includes("Lien");
const estExterne = url => /^https?:\/\//i.test(url);

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

// Ouvre les liens externes dans un nouvel onglet
function lier(element, url) {
    element.href = url;
    if (estExterne(url)) {
        element.target = "_blank";
        element.rel = "noopener noreferrer";
    }
}

/* =====================================================================
   THÈME
   ===================================================================== */

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    $("#theme-toggle").textContent = theme === "dark" ? "☀" : "☾";
    $("#theme-toggle").setAttribute("aria-label",
        theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre");
    document.querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", theme === "dark" ? "#050505" : "#eef2f5");
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch {
        // Le thème marche quand même sans stockage
    }
}

function loadTheme() {
    try {
        return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
    } catch {
        return "dark";
    }
}

/* =====================================================================
   AFFICHAGE
   ===================================================================== */

function renderLiens() {
    const nav = $("#liens");
    for (const project of projects.filter(estLien)) {
        const lien = createElement("a", "lien");
        lier(lien, project.link);
        lien.style.setProperty("--color", project.color);

        const image = createElement("img");
        image.src = project.img;
        image.alt = "";
        lien.append(image, project.title);
        nav.appendChild(lien);
    }
}

function classeStatut(status) {
    if (status === "Abandonné") return "abandonne";
    if (status === "Projet scolaire") return "scolaire";
    return "";
}

function createCard(project) {
    const card = createElement("a", "card");
    lier(card, project.link);
    card.dataset.tags = project.tags.join("|");
    card.style.setProperty("--color", project.color);
    const statut = classeStatut(project.status);
    if (statut) card.classList.add(statut);

    const image = createElement("img");
    image.src = project.img;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => image.classList.add("image-error"), { once: true });

    const bas = createElement("div", "card-bas");
    const tags = createElement("div", "tag-list");
    for (const tag of project.tags) tags.appendChild(createElement("span", "tag", tag));
    const status = createElement("span", "statut", project.status.toLowerCase());
    if (statut) status.classList.add(statut);
    bas.append(tags, status);

    card.append(
        image,
        createElement("h2", "", project.title + (estExterne(project.link) ? " ↗" : "")),
        createElement("p", "", project.desc),
        bas
    );
    return card;
}

function renderCards() {
    const container = $("#cards-container");
    for (const project of projects.filter(p => !estLien(p))) {
        container.appendChild(createCard(project));
    }
}

function renderFilters() {
    const container = $("#filters");
    const tags = new Set(projects.filter(p => !estLien(p)).flatMap(p => p.tags));

    for (const tag of ["Tout", ...tags]) {
        const button = createElement("button", "filter-btn", tag);
        button.type = "button";
        button.dataset.filter = tag === "Tout" ? "all" : tag;
        container.appendChild(button);
    }

    container.addEventListener("click", event => {
        const button = event.target.closest("[data-filter]");
        if (button) applyFilter(button.dataset.filter);
    });
}

function applyFilter(filter) {
    for (const card of document.querySelectorAll(".card")) {
        card.hidden = filter !== "all" && !card.dataset.tags.split("|").includes(filter);
    }
    for (const button of document.querySelectorAll("[data-filter]")) {
        const actif = button.dataset.filter === filter;
        button.classList.toggle("active", actif);
        button.setAttribute("aria-pressed", String(actif));
    }
}

/* =====================================================================
   CHANGELOG
   ===================================================================== */

function renderChangelog() {
    $("#version").textContent = changelog[0].version;

    const list = $("#changelog-list");
    for (const entry of changelog) {
        const article = createElement("article", "log-entry");
        const header = createElement("header", "", entry.version);
        const date = createElement("time", "", entry.date);
        const [jour, mois, annee] = entry.date.split("/");
        date.dateTime = `${annee}-${mois}-${jour}`;
        header.appendChild(date);
        article.append(header, createElement("p", "", entry.text));
        list.appendChild(article);
    }
}

function openChangelog() {
    const modal = $("#changelog-modal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("#close-changelog").focus();
}

function closeChangelog() {
    const modal = $("#changelog-modal");
    if (!modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    $("#changelog-btn").focus();
}

/* =====================================================================
   DÉMARRAGE
   ===================================================================== */

function init() {
    setTheme(loadTheme());
    renderLiens();
    renderFilters();
    renderCards();
    applyFilter("all");
    renderChangelog();

    $("#theme-toggle").addEventListener("click", () => {
        setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });

    $("#changelog-btn").addEventListener("click", openChangelog);
    $("#close-changelog").addEventListener("click", closeChangelog);
    $("#changelog-modal").addEventListener("click", event => {
        if (event.target.id === "changelog-modal") closeChangelog();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeChangelog();
    });
}

init();
