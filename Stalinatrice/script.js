const affichage = document.getElementById("affichage");
let nombreactuel = "";
let nombreprécédent = "";
let so = "";
let résultatAffiché = false;
const signe = document.getElementById("signe");
const nombrep = document.getElementById("nombrep");
function ajouterChiffre(chiffre) {
  if (résultatAffiché) {
    nombreactuel = "";
    résultatAffiché = false;
  }
  nombreactuel += chiffre;
  affichage.innerText = nombreactuel;
}

// Arrondit les erreurs de calcul des ordinateurs (0.1 + 0.2 = 0.3 et pas 0.30000000000000004)
// et renvoie null si le résultat n'est pas un nombre (division par 0, etc.)
function formater(nombre) {
  if (!Number.isFinite(nombre)) return null;
  return parseFloat(nombre.toPrecision(12)).toString();
}

// Affiche "Erreur" et remet la calculatrice à zéro
function erreur() {
  c();
  affichage.innerText = "Erreur";
}

// Vrai si le nombre en cours est utilisable dans un calcul
function nombreValide() {
  return nombreactuel !== "" && nombreactuel !== "-";
}
document.getElementById("playButton").addEventListener("click", function () {
  const sound = document.getElementById("clickSound");
  sound.play();
});

function un() {
  ajouterChiffre("1");
}
function deux() {
  ajouterChiffre("2");
}
function trois() {
  ajouterChiffre("3");
}
function quatre() {
  ajouterChiffre("4");
}
function cinq() {
  ajouterChiffre("5");
}
function six() {
  ajouterChiffre("6");
}
function sept() {
  ajouterChiffre("7");
}
function huit() {
  ajouterChiffre("8");
}
function neuf() {
  ajouterChiffre("9");
}
function zero() {
  ajouterChiffre("0");
}

function changerSigne() {
  if (nombreValide()) {
    nombreactuel = formater(parseFloat(nombreactuel) * -1);
    affichage.innerText = nombreactuel;
  }
}

function c() {
  nombreactuel = "";
  nombreprécédent = "";
  so = "";
  résultatAffiché = false;
  affichage.innerText = "";
  signe.innerText = so;
  nombrep.innerText = nombreprécédent;
}

function v() {
  // Une virgule juste après un résultat commence un nouveau nombre
  if (résultatAffiché) {
    nombreactuel = "";
    résultatAffiché = false;
  }
  if (nombreactuel.includes(".")) return;
  if (nombreactuel === "") nombreactuel = "0.";
  else if (nombreactuel === "-") nombreactuel = "-0.";
  else nombreactuel += ".";
  affichage.innerText = nombreactuel;
}

function choisirOpérateur(op) {
  // "-" avant de taper un nombre : on commence un nombre négatif
  if (op === "-" && nombreactuel === "" && !résultatAffiché && (so !== "" || nombreprécédent === "")) {
    nombreactuel = "-";
    affichage.innerText = nombreactuel;
    return;
  }
  // Opérateur tapé deux fois de suite : on remplace le précédent
  if (so && !nombreValide()) {
    nombreactuel = "";
    so = op;
    signe.innerText = so;
    affichage.innerText = "";
    return;
  }
  if (so && nombreprécédent && nombreValide()) {
    operation();
    if (affichage.innerText === "Erreur") return;
  }
  if ((nombreValide() && so == "") || (résultatAffiché && so == "")) {
    if (résultatAffiché) {
      résultatAffiché = false;
    }
    nombreprécédent = nombreactuel;
    so = op;
    nombrep.innerText = nombreprécédent;
    nombreactuel = "";
    affichage.innerText = nombreactuel;
    signe.innerText = so;
  }
}

function plus() {
  choisirOpérateur("+");
}
function moins() {
  choisirOpérateur("-");
}
function fois() {
  choisirOpérateur("x");
}
function diviser() {
  choisirOpérateur("÷");
}
function puissance() {
  choisirOpérateur("^");
}
// Fonctions trigonométriques (angle en radians)
function trigo(fonction) {
  if (!nombreValide()) return;
  const résultat = formater(fonction(parseFloat(nombreactuel)));
  if (résultat === null) return erreur();
  nombreactuel = résultat;
  résultatAffiché = true;
  affichage.innerText = nombreactuel;
}
function cos() {
  trigo(Math.cos);
}
function sin() {
  trigo(Math.sin);
}
function tan() {
  trigo(Math.tan);
}

function operation() {
  if (so && nombreprécédent && nombreValide()) {
    const a = parseFloat(nombreprécédent);
    const b = parseFloat(nombreactuel);
    let résultat;

    switch (so) {
      case "+":
        résultat = a + b;
        break;
      case "-":
        résultat = a - b;
        break;
      case "x":
        résultat = a * b;
        break;
      case "÷":
        résultat = a / b; // division par 0 → Infinity → "Erreur"
        break;
      case "^":
        résultat = a ** b;
        break;
    }

    résultat = formater(résultat);
    if (résultat === null) return erreur();
    nombreactuel = résultat;
    nombreprécédent = "";
    so = "";
    résultatAffiché = true;
    affichage.innerText = nombreactuel;
    signe.innerText = so;
    nombrep.innerText = nombreprécédent;
  }
}

document.getElementById("1").onclick = un;
document.getElementById("2").onclick = deux;
document.getElementById("3").onclick = trois;
document.getElementById("4").onclick = quatre;
document.getElementById("5").onclick = cinq;
document.getElementById("6").onclick = six;
document.getElementById("7").onclick = sept;
document.getElementById("8").onclick = huit;
document.getElementById("9").onclick = neuf;
document.getElementById("z").onclick = zero;
document.getElementById("c").onclick = c;
document.getElementById("v").onclick = v;
document.getElementById("p").onclick = plus;
document.getElementById("m").onclick = moins;
document.getElementById("f").onclick = fois;
document.getElementById("d").onclick = diviser;
document.getElementById("e").onclick = operation;
document.getElementById("ch").onclick = changerSigne;
document.getElementById("pu").onclick = puissance;
document.getElementById("cos").onclick = cos;
document.getElementById("sin").onclick = sin;
document.getElementById("tan").onclick = tan;
