// Image carrée avec le top 3 du quizz, à envoyer à ses amis (dessinée dans un canvas, rien n'est envoyé)
// top = [{ nom, pourcent }]
function creerImageResultat(top) {
    const TAILLE = 1080, MARGE = 90;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = TAILLE;
    const ctx = canvas.getContext("2d");
    const POLICE = "'Segoe UI', Roboto, Arial, sans-serif";

    const rectangle = (x, y, largeur, hauteur, rayon, couleur) => {
        ctx.fillStyle = couleur;
        ctx.beginPath();
        ctx.roundRect(x, y, largeur, hauteur, rayon);
        ctx.fill();
    };
    // Écrit un texte, en plus petit s'il ne tient pas dans la largeur
    const ecrire = (texte, x, y, taille, { couleur = "#1f451f", align = "left", gras = true, largeur = TAILLE - 2 * MARGE } = {}) => {
        const police = (t) => `${gras ? "bold " : ""}${t}px ${POLICE}`;
        ctx.font = police(taille);
        const reduction = Math.min(1, largeur / ctx.measureText(texte).width);
        ctx.font = police(Math.floor(taille * reduction));
        ctx.fillStyle = couleur;
        ctx.textAlign = align;
        ctx.fillText(texte, x, y);
    };

    const fond = ctx.createLinearGradient(0, 0, 0, TAILLE);
    fond.addColorStop(0, "#c6f1c6");
    fond.addColorStop(1, "#8fd9a0");
    ctx.fillStyle = fond;
    ctx.fillRect(0, 0, TAILLE, TAILLE);

    ecrire("Mes spécialités idéales", TAILLE / 2, 145, 76, { align: "center" });

    top.forEach(({ nom, pourcent }, i) => {
        const y = 215 + i * 245;
        const x = MARGE, largeur = TAILLE - 2 * MARGE;
        rectangle(x, y, largeur, 215, 34, "#ffffff");
        rectangle(x + 36, y + 40, 84, 84, 42, "#1e8449");
        ecrire(String(i + 1), x + 78, y + 100, 52, { couleur: "#ffffff", align: "center" });
        // Sans la précision entre parenthèses, pour que le nom reste gros
        ecrire(nom.replace(/ \(.*\)$/, ""), x + 150, y + 101, 60, { largeur: largeur - 150 - 210 });
        ecrire(Math.round(pourcent) + " %", x + largeur - 40, y + 101, 60, { couleur: "#1e8449", align: "right" });
        rectangle(x + 40, y + 152, largeur - 80, 26, 13, "#e3efe3");
        if (pourcent > 0) rectangle(x + 40, y + 152, (largeur - 80) * (pourcent / 100), 26, 13, "#27ae60");
    });

    ecrire("Et toi ? Fais le quizz :", TAILLE / 2, 990, 36, { align: "center", gras: false });
    ecrire("n0creeper.github.io/N0creeperWebSite/Spe", TAILLE / 2, 1036, 36, { align: "center" });

    return new Promise((resoudre, rejeter) => {
        canvas.toBlob((blob) => (blob ? resoudre(blob) : rejeter(new Error("Image impossible à créer"))), "image/png");
    });
}
