
"use strict";

const FEATURED_PROJECT = "ultrapoker";

const projects = [
    {
        id: "spe",
        title: "Quizz Spécialités",
        desc: "Le meilleur moyen de choisir vos spécialités.",
        img: "Images/Spe.png",
        link: "Spe/index.html",
        color: "#c6f1c6",
        tags: ["Site"],
        status: "En ligne",
        type: "Site web",
        featuredText: "Un outil pour découvrir quelles spécialités sont faites pour vous.",
        details: "Un quiz destiné à aider les élèves à réfléchir aux spécialités qui leur correspondent. Consulte le projet pour découvrir son fonctionnement.",
        technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "button",
        title: "Le Jeu du Bouton",
        desc: "Un jeu très simple et pas du tout rageant.",
        img: "Images/Button.png",
        link: "Buttun/index.html",
        color: "#bbffff",
        tags: ["Site", "Jeu"],
        status: "En ligne",
        type: "Jeu web",
        featuredText: "Un jeu simple en apparence...",
        details: "Un petit jeu web construit autour de 8 bouton. Essaie-le pour découvrir ce qui t'attend.",
        technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "stalinatrice",
        title: "Stalinatrice",
        desc: "Une calculatrice soviétique.",
        img: "Images/Stalinatrice.png",
        link: "Stalinatrice/index.html",
        color: "#cc0000",
        tags: ["Site"],
        status: "En ligne",
        type: "Site web",
        featuredText: "Une calculatrice avec une identité bien à elle.",
        details: "Un projet de calculatrice avec une présentation inspirée de l'univers soviétique.",
        technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "flag",
        title: "Trouvez le Drapeau",
        desc: "Un jeu sans aucun piège.",
        img: "Images/Flag.webp",
        link: "Flag/index.html",
        color: "#44ff44",
        tags: ["Site", "Jeu"],
        status: "En ligne",
        type: "Jeu web",
        featuredText: "Un défi autour des drapeaux.",
        details: "Un jeu web consacré aux drapeaux. Teste tes connaissances et découvre le projet.",
        technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "jeu",
        title: "Jeu",
        desc: "Un jour possiblement.",
        img: "Images/Jeu.png",
        link: "Jeu/index.html",
        color: "#3838a0",
        tags: [, "Jeu", "Site"],
        status: "Abandonné",
        type: "Jeu web",
        featuredText: "Un projet conservé dans les archives.",
        details: "Un projet mis de côté. Il reste répertorié ici pour garder une trace de son existence.",
        technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
        id: "ultrapoker",
        title: "UltraPoker",
        desc: "Projet NSI 2026.",
        img: "Images/UltraPoker.png",
        link: "https://github.com/N0creeper/UltraPoker",
        color: "#035f1d",
        tags: ["Python", "Github"],
        status: "Projet scolaire",
        type: "Projet Python",
        featuredText: "Un projet de poker développé dans le cadre de la NSI.",
        details: "UltraPoker est un projet de poker développé dans le cadre du projet NSI 2026. Le dépôt GitHub permet d'accéder au code et aux informations du projet.",
        technologies: ["Python", "Pygame"]
    },
    {
        id: "scratch",
        title: "Mon compte Scratch",
        desc: "Mes projets Scratch.",
        img: "Images/Scratch.png",
        link: "https://scratch.mit.edu/users/N0creeper/",
        color: "#f7a637",
        tags: ["Lien"],
        status: "Profil externe",
        type: "Profil",
        featuredText: "Retrouve mes projets sur Scratch.",
        details: "Un lien vers mon compte Scratch et les projets que j'y publie.",
        technologies: []
    },
    {
        id: "numworks",
        title: "Mon compte NumWorks",
        desc: "Mes programmes Python.",
        img: "Images/Numworks.png",
        link: "https://my.numworks.com/python/n0creeper",
        color: "#ffb734",
        tags: ["Lien"],
        status: "Profil externe",
        type: "Profil",
        featuredText: "Mes programmes Python pour NumWorks.",
        details: "Un accès à mes programmes publiés sur NumWorks.",
        technologies: []
    },
    {
        id: "github",
        title: "Mon GitHub",
        desc: "Mes autres projets, dont mes programmes Python.",
        img: "Images/GitHub.png",
        link: "https://github.com/N0creeper",
        color: "#8888ff",
        tags: ["Lien", "Github"],
        status: "Profil externe",
        type: "Profil",
        featuredText: "Retrouve mes autres projets et dépôts.",
        details: "Mon profil GitHub, qui regroupe mes dépôts et mes autres projets de programmation.",
        technologies: []
    }
];

const changelog = [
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

const $ = selector => document.querySelector(selector);

const filtersContainer = $("#filters");
const cardsContainer = $("#cards-container");
const featuredContainer = $("#featured-project");
const projectCount = $("#project-count");
const emptyMessage = $("#empty-message");
const detailsModal = $("#details-modal");
const detailsBody = $("#details-body");
const changelogModal = $("#changelog-modal");
const changelogList = $("#changelog-list");
const themeToggle = $("#theme-toggle");
const themeIcon = $("#theme-icon");
const favoritesFilter = $("#favorites-filter");
const toast = $("#toast");

const FAVORITES_KEY = "n0creeper-hub-favorites";
const THEME_KEY = "n0creeper-hub-theme";

let favorites = loadFavorites();
let activeFilter = "all";
let favoritesOnly = false;
let toastTimer;
let lastFocusedElement = null;
let activeModal = null;

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
        return new Set(
            Array.isArray(saved)
                ? saved.filter(id => projects.some(project => project.id === id))
                : []
        );
    } catch {
        return new Set();
    }
}

function saveFavorites() {
    try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
    } catch {
        showToast("Impossible de sauvegarder les favoris.");
    }
}

function loadTheme() {
    try {
        const saved = localStorage.getItem(THEME_KEY);
        return saved === "light" || saved === "dark" ? saved : "dark";
    } catch {
        return "dark";
    }
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", theme === "dark" ? "#080b12" : "#f3f7fb");

    themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"
    );

    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch {
        // Le thème reste utilisable même si le stockage est indisponible.
    }
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 2400);
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

function createTagList(tags) {
    const list = createElement("div", "tag-list");

    tags.forEach(tag => {
        list.appendChild(createElement("span", "tag", tag));
    });

    return list;
}

function createFavoriteButton(project, compact = false) {
    const button = createElement(
        "button",
        `favorite-btn${compact ? " favorite-btn-compact" : ""}`
    );

    button.type = "button";
    button.dataset.favorite = project.id;

    const isFavorite = favorites.has(project.id);

    button.classList.toggle("is-favorite", isFavorite);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.setAttribute(
        "aria-label",
        isFavorite
            ? `Retirer ${project.title} des favoris`
            : `Ajouter ${project.title} aux favoris`
    );
    button.title = isFavorite ? "Retirer des favoris" : "Ajouter aux favoris";
    button.textContent = isFavorite ? "♥" : "♡";

    return button;
}

function createProjectCard(project) {
    const card = createElement("article", "card");
    card.style.setProperty("--color", project.color);
    card.dataset.id = project.id;
    card.dataset.tags = project.tags.join(" ");

    const imageButton = createElement("button", "card-image-button");
    imageButton.type = "button";
    imageButton.dataset.details = project.id;
    imageButton.setAttribute("aria-label", `Voir les détails de ${project.title}`);

    const image = createElement("img");
    image.src = project.img;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
        image.classList.add("image-error");
        image.alt = "Image indisponible";
    }, { once: true });

    imageButton.appendChild(image);

    const body = createElement("div", "card-body");
    const status = createElement("span", "status-label", project.status);
    status.classList.add("status-" + project.status.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-"));

    const title = createElement("h3", "", project.title);
    const description = createElement("p", "card-description", project.desc);

    const detailsButton = createElement("button", "text-link", "Découvrir le projet");
    detailsButton.type = "button";
    detailsButton.dataset.details = project.id;
    detailsButton.insertAdjacentText("beforeend", " ↗");

    body.append(status, title, description, detailsButton);

    const footer = createElement("div", "card-footer");
    footer.append(createTagList(project.tags), createFavoriteButton(project, true));

    card.append(imageButton, body, footer);
    cardsContainer.appendChild(card);
}

function renderFeatured() {
    const project = projects.find(item => item.id === FEATURED_PROJECT) || projects[0];
    const card = createElement("article", "featured-card");
    card.style.setProperty("--color", project.color);

    const visual = createElement("div", "featured-visual");
    const image = createElement("img");
    image.src = project.img;
    image.alt = "";
    image.loading = "eager";
    image.decoding = "async";

    image.addEventListener("error", () => {
        image.classList.add("image-error");
    }, { once: true });

    visual.appendChild(image);

    const content = createElement("div", "featured-content");
    content.appendChild(createElement("p", "eyebrow", "PROJET SÉLECTIONNÉ"));
    content.appendChild(createElement("h3", "featured-title", project.title));
    content.appendChild(createElement("p", "featured-description", project.featuredText));

    const meta = createElement("div", "featured-meta");
    meta.appendChild(createElement("span", "status-label", project.status));
    meta.appendChild(createTagList(project.tags));

    const actions = createElement("div", "featured-actions");
    const detailsButton = createElement("button", "primary-btn", "En savoir plus ↗");
    detailsButton.type = "button";
    detailsButton.dataset.details = project.id;

    actions.append(detailsButton, createFavoriteButton(project));

    content.append(meta, actions);
    card.append(visual, content);
    featuredContainer.replaceChildren(card);
}

function renderStats() {
    $("#stat-projects").textContent = projects.length;
    $("#stat-games").textContent =
        projects.filter(project => project.tags.includes("Jeu")).length;
    $("#stat-favorites").textContent = favorites.size;
}

function renderFilters() {
    const fragment = document.createDocumentFragment();
    const tags = new Set(projects.flatMap(project => project.tags));

    [...tags].forEach(tag => {
        const button = createElement("button", "filter-btn", tag);
        button.type = "button";
        button.dataset.filter = tag;
        button.setAttribute("aria-pressed", "false");
        fragment.appendChild(button);
    });

    filtersContainer.appendChild(fragment);
}

function applyFilters() {
    let visibleCount = 0;

    cardsContainer.querySelectorAll(".card").forEach(card => {
        const project = projects.find(item => item.id === card.dataset.id);
        if (!project) return;

        const matchesTag =
            activeFilter === "all" || project.tags.includes(activeFilter);
        const matchesFavorite = !favoritesOnly || favorites.has(project.id);
        const visible = matchesTag && matchesFavorite;

        card.hidden = !visible;

        if (visible) visibleCount++;
    });

    filtersContainer.querySelectorAll("[data-filter]").forEach(button => {
        const active = button.dataset.filter === activeFilter;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    favoritesFilter.classList.toggle("active", favoritesOnly);
    favoritesFilter.setAttribute("aria-pressed", String(favoritesOnly));

    projectCount.textContent =
        `${visibleCount} projet${visibleCount > 1 ? "s" : ""}`;

    emptyMessage.hidden = visibleCount > 0;
}

function toggleFavorite(id) {
    const project = projects.find(item => item.id === id);
    if (!project) return;

    if (favorites.has(id)) {
        favorites.delete(id);
        showToast(`${project.title} retiré des favoris.`);
    } else {
        favorites.add(id);
        showToast(`${project.title} ajouté aux favoris.`);
    }

    saveFavorites();
    renderStats();
    refreshFavoriteButtons();
    applyFilters();
}

function refreshFavoriteButtons() {
    document.querySelectorAll("[data-favorite]").forEach(button => {
        const project = projects.find(item => item.id === button.dataset.favorite);
        if (!project) return;

        const isFavorite = favorites.has(project.id);
        button.classList.toggle("is-favorite", isFavorite);
        button.setAttribute("aria-pressed", String(isFavorite));
        button.setAttribute(
            "aria-label",
            isFavorite
                ? `Retirer ${project.title} des favoris`
                : `Ajouter ${project.title} aux favoris`
        );
        button.title = isFavorite ? "Retirer des favoris" : "Ajouter aux favoris";
        button.textContent = isFavorite ? "♥" : "♡";
    });
}

function renderDetails(project) {
    detailsBody.replaceChildren();

    const header = createElement("div", "details-hero");
    header.style.setProperty("--color", project.color);

    const image = createElement("img");
    image.src = project.img;
    image.alt = "";
    image.addEventListener("error", () => {
        image.classList.add("image-error");
    }, { once: true });

    header.appendChild(image);

    const body = createElement("div", "details-body");
    body.appendChild(createElement("p", "eyebrow", project.type));
    body.appendChild(createElement("h2", "details-title", project.title));
    body.appendChild(createElement("p", "details-description", project.details));

    const statusRow = createElement("div", "details-status");
    statusRow.appendChild(createElement("span", "status-label", project.status));
    statusRow.appendChild(createTagList(project.tags));

    const techSection = createElement("div", "details-section");
    techSection.appendChild(createElement("h3", "", "Technologies et outils"));
    const techList = createElement("div", "technology-list");

    project.technologies.forEach(technology => {
        techList.appendChild(createElement("span", "technology", technology));
    });

    techSection.appendChild(techList);

    const actions = createElement("div", "details-actions");
    const link = createElement("a", "primary-btn", "Ouvrir le projet ↗");
    link.href = project.link;

    if (/^https?:\/\//i.test(project.link)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    }

    const favoriteButton = createFavoriteButton(project);
    favoriteButton.classList.add("details-favorite");

    actions.append(link, favoriteButton);
    body.append(statusRow, techSection, actions);
    detailsBody.append(header, body);
}

function openModal(modal) {
    if (activeModal) closeModal(activeModal, false);

    lastFocusedElement = document.activeElement;
    activeModal = modal;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const focusTarget = modal.querySelector(
        ".close-btn, button, a[href], [tabindex]:not([tabindex='-1'])"
    );

    (focusTarget || modal).focus();
}

function closeModal(modal, restoreFocus = true) {
    if (!modal || !modal.classList.contains("is-open")) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");

    if (activeModal === modal) activeModal = null;

    document.body.classList.toggle("modal-open", Boolean(activeModal));

    if (restoreFocus && lastFocusedElement instanceof HTMLElement) {
        lastFocusedElement.focus();
    }
}

function openDetails(id) {
    const project = projects.find(item => item.id === id);
    if (!project) return;

    renderDetails(project);
    openModal(detailsModal);
}

function renderChangelog() {
    const fragment = document.createDocumentFragment();

    changelog.forEach(entry => {
        const item = createElement("article", "log-entry");
        const header = createElement("div", "log-header");

        header.appendChild(createElement("span", "log-version", entry.version));

        const date = createElement("time", "log-date", entry.date);
        const [day, month, year] = entry.date.split("/");
        date.dateTime = `${year}-${month}-${day}`;

        header.appendChild(date);
        item.append(header, createElement("p", "log-text", entry.text));
        fragment.appendChild(item);
    });

    changelogList.replaceChildren(fragment);
}

function handleModalKeydown(event) {
    if (!activeModal) return;

    if (event.key === "Escape") {
        event.preventDefault();
        closeModal(activeModal);
        return;
    }

    if (event.key !== "Tab") return;

    const focusable = [...activeModal.querySelectorAll(
        'button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])'
    )].filter(element => element.getClientRects().length > 0);

    if (!focusable.length) {
        event.preventDefault();
        activeModal.focus();
        return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
}

function init() {
    setTheme(loadTheme());

    renderFeatured();
    renderFilters();
    projects.forEach(createProjectCard);
    renderChangelog();
    renderStats();
    applyFilters();

    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.dataset.theme;
        setTheme(current === "dark" ? "light" : "dark");
    });

    filtersContainer.addEventListener("click", event => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;

        activeFilter = button.dataset.filter;
        applyFilters();
    });

    favoritesFilter.addEventListener("click", () => {
        favoritesOnly = !favoritesOnly;
        applyFilters();
    });

    cardsContainer.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite]");
        if (favoriteButton) {
            toggleFavorite(favoriteButton.dataset.favorite);
            return;
        }

        const detailsButton = event.target.closest("[data-details]");
        if (detailsButton) openDetails(detailsButton.dataset.details);
    });

    featuredContainer.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite]");
        if (favoriteButton) {
            toggleFavorite(favoriteButton.dataset.favorite);
            return;
        }

        const detailsButton = event.target.closest("[data-details]");
        if (detailsButton) openDetails(detailsButton.dataset.details);
    });

    detailsBody.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite]");
        if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
    });

    $("#reset-filters").addEventListener("click", () => {
        activeFilter = "all";
        favoritesOnly = false;
        applyFilters();
    });

    $("#changelog-btn").addEventListener("click", () => openModal(changelogModal));
    $("#footer-changelog").addEventListener("click", () => openModal(changelogModal));

    document.querySelectorAll("[data-close]").forEach(button => {
        button.addEventListener("click", () => {
            const modal = button.dataset.close === "details"
                ? detailsModal
                : changelogModal;

            closeModal(modal);
        });
    });

    [detailsModal, changelogModal].forEach(modal => {
        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal(modal);
        });
    });

    document.addEventListener("keydown", handleModalKeydown);
}

init();
