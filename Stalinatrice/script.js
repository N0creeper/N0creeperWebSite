const affichage = document.getElementById("affichage");
let nombreactuel = "";
// Calcul en attente : nombres et opérateurs déjà tapés, ex. ["2", "+", "3", "x"]
let expression = [];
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
  expression = [];
  résultatAffiché = false;
  affichage.innerText = "";
  afficherExpression();
}

// Efface le dernier caractère tapé (ou le dernier opérateur, s'il n'y a pas de nombre en cours)
function effacer() {
  if (résultatAffiché) {
    // Un résultat s'efface en entier
    nombreactuel = "";
    résultatAffiché = false;
  } else if (nombreactuel !== "") {
    // Nombre du type 1e+21 (ancien résultat) : en couper un bout n'aurait pas de sens
    nombreactuel = nombreactuel.includes("e") ? "" : nombreactuel.slice(0, -1);
  } else if (expression.length) {
    expression.pop();
    nombreactuel = expression.pop();
    afficherExpression();
  }
  affichage.innerText = nombreactuel;
}

// Ligne du haut : le calcul en attente (sans le dernier opérateur), et l'opérateur à côté
function afficherExpression() {
  nombrep.innerText = expression.slice(0, -1).join(" ");
  signe.innerText = expression.length ? expression[expression.length - 1] : "";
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
  if (op === "-" && nombreactuel === "" && !résultatAffiché) {
    nombreactuel = "-";
    affichage.innerText = nombreactuel;
    return;
  }
  // Opérateur tapé deux fois de suite : on remplace le précédent
  if (expression.length && !nombreValide() && !résultatAffiché) {
    nombreactuel = "";
    expression[expression.length - 1] = op;
    affichage.innerText = "";
    afficherExpression();
    return;
  }
  // On ajoute le nombre (ou le résultat affiché) et l'opérateur au calcul en attente.
  // Le calcul ne se fait qu'au « = », pour respecter les priorités (x et ÷ avant + et -).
  if (nombreValide()) {
    expression.push(nombreactuel, op);
    nombreactuel = "";
    résultatAffiché = false;
    affichage.innerText = "";
    afficherExpression();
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

// Priorité des opérateurs : ^ d'abord, puis x et ÷, puis + et -
const PRIORITES = { "+": 1, "-": 1, "x": 2, "÷": 2, "^": 3 };

function appliquer(a, op, b) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "x": return a * b;
    case "÷": return a / b; // division par 0 → Infinity → "Erreur"
    case "^": return a ** b;
  }
}

// Calcule ["2", "+", "3", "x", "4"] en respectant les priorités → 14
// (algorithme de la « gare de triage » : une pile de nombres, une pile d'opérateurs)
function calculerExpression(elements) {
  const nombres = [];
  const operateurs = [];
  const reduire = () => {
    const b = nombres.pop();
    const a = nombres.pop();
    nombres.push(appliquer(a, operateurs.pop(), b));
  };
  elements.forEach((element, i) => {
    if (i % 2 === 0) {
      nombres.push(parseFloat(element));
      return;
    }
    // On calcule d'abord ce qui est prioritaire (^ se calcule de droite à gauche : 2^3^2 = 2^9)
    while (operateurs.length) {
      const haut = operateurs[operateurs.length - 1];
      const avant = element === "^" ? PRIORITES[haut] > PRIORITES[element] : PRIORITES[haut] >= PRIORITES[element];
      if (!avant) break;
      reduire();
    }
    operateurs.push(element);
  });
  while (operateurs.length) reduire();
  return nombres[0];
}

function operation() {
  if (!expression.length || !nombreValide()) return;
  const résultat = formater(calculerExpression([...expression, nombreactuel]));
  if (résultat === null) return erreur();
  nombreactuel = résultat;
  expression = [];
  résultatAffiché = true;
  affichage.innerText = nombreactuel;
  afficherExpression();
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
document.getElementById("effacer").onclick = effacer;

// Clavier : chiffres, + - * / ^, virgule ou point, Entrée (=), Retour arrière, Échap (C)
const TOUCHES = {
  "+": plus,
  "-": moins,
  "*": fois,
  "x": fois,
  "/": diviser,
  "^": puissance,
  ",": v,
  ".": v,
  "=": operation,
  "Enter": operation,
  "Backspace": effacer,
  "Escape": c,
  "Delete": c,
};

document.addEventListener("keydown", (événement) => {
  if (événement.ctrlKey || événement.altKey || événement.metaKey) return;
  // Entrée sur le bouton HUB ou musique : on laisse le bouton faire son travail
  if (événement.key === "Enter" && événement.target.closest("a, #playButton")) return;

  let action = TOUCHES[événement.key];
  if (/^[0-9]$/.test(événement.key)) action = () => ajouterChiffre(événement.key);
  // Clavier français : ^ est une touche « morte » (elle attend une lettre pour faire ê, î…)
  if (événement.key === "Dead" && événement.code === "BracketLeft" && !événement.shiftKey) action = puissance;
  if (!action) return;
  événement.preventDefault();
  action();
});
