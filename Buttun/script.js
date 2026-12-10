board = [

];
let maxlevel = 10;
let level = 1;
function createboard() {
    for (let i = 0; i < maxlevel; i++) {
        board.push(Math.floor(Math.random() * buttons.length));
    }
}
let goodubutton;

// Un essai = une tentative depuis le niveau 1. Record : le moins d'essais, pour chaque nombre de portes
const CLE_RECORDS = "bouton-records"; // { "8": 23, "20": 71 }
let essais = 1;

// (try : le jeu doit marcher même si le navigateur bloque le stockage)
function lireRecords() {
    try {
        return JSON.parse(localStorage.getItem(CLE_RECORDS)) || {};
    } catch {
        return {};
    }
}

function texteEssais(nombre) {
    return nombre + (nombre > 1 ? " essais" : " essai");
}

function afficherRecord() {
    const record = lireRecords()[maxlevel - 1];
    document.getElementById("record").innerText = record ? "Ton record : " + texteEssais(record) : "Pas encore de record";
}

function afficherEssai() {
    const record = lireRecords()[maxlevel - 1];
    document.getElementById("essai").innerText = "Essai n°" + essais + (record ? " (record : " + record + ")" : "");
}

// Garde le score s'il bat le record, et renvoie la phrase à afficher
function finirPartie() {
    const records = lireRecords();
    const ancien = records[maxlevel - 1];
    if (ancien && ancien <= essais) return "Réussi en " + texteEssais(essais) + ". Ton record : " + ancien;
    records[maxlevel - 1] = essais;
    try {
        localStorage.setItem(CLE_RECORDS, JSON.stringify(records));
    } catch { /* record pas gardé */ }
    return "Réussi en " + texteEssais(essais) + (ancien ? " : nouveau record ! (avant : " + ancien + ")" : " : premier record !");
}

buttons = [
    document.getElementById("a"),
    document.getElementById("b"),
    document.getElementById("c"),
    document.getElementById("d"),
    document.getElementById("e"),
    document.getElementById("f"),
    document.getElementById("g"),
    document.getElementById("h"),
    document.getElementById("i"),
]

function assignButton() {
    buttons.forEach(btn => btn.onclick = bad);
    buttons[board[level]].onclick = good;
}

function clicked() {
    document.getElementById("title").style.display = "none";
    document.getElementById("game").style.display = "block";
    document.getElementById("level").innerText = "Niveau " + level + "/" + (maxlevel-1);
    createboard(); 
    assignButton();
    afficherEssai();
}


function good() {
    document.getElementById("midtrue").style.display = "block";
    document.getElementById("game").style.display = "none";
}

function bad() {
    document.getElementById("midfalse").style.display = "block";
    document.getElementById("game").style.display = "none";
}

function end() {
    document.getElementById("end").style.display = "block";
    document.getElementById("game").style.display = "none";
    document.getElementById("titleend").innerText = "BIEN JOUÉ, VOUS ÊTES SORTI DU LABYRINTHE DE " + (maxlevel-1) + (maxlevel === 2 ? " PORTE !!!" : " PORTES !!!");
    document.getElementById("bilan").innerText = finirPartie();
}
function next() {
    document.getElementById("midtrue").style.display = "none";
    document.getElementById("game").style.display = "block";
    level++;
    document.getElementById("level").innerText = "Niveau " + level + "/" + (maxlevel-1);
    if (level === maxlevel) {
        end()
    }
    else {
        assignButton()
    }
}

function restart() {
    document.getElementById("midfalse").style.display = "none";
    document.getElementById("game").style.display = "block";
    level = 1;
    essais++;
    afficherEssai();
    assignButton();
    document.getElementById("level").innerText = "Niveau " + level + "/" + (maxlevel-1);
}

function back() {
    location.reload();
}

document.getElementById("start").onclick = clicked;
document.getElementById("continue").onclick = next;
document.getElementById("restart").onclick = restart;
document.getElementById("back").onclick = back;
document.getElementById("replay").onclick = back;

const slider = document.getElementById('slider');
const sliderValue = document.getElementById('output');

slider.addEventListener('input', function () {
    sliderValue.textContent = "Nombre de portes: " +(this.value-1);
    maxlevel = parseInt(this.value);
    afficherRecord();
});

// Après un rechargement, certains navigateurs gardent la position du curseur : on relit sa valeur
slider.dispatchEvent(new Event("input"));

