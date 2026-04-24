const nombresecret = Math.floor(Math.random()*10) + 1;
let tentative = 0;
let trouve = false;
let proposition;
while (!trouve){
    proposition = parseInt(prompt("Devine le nombre entre 1 et 10:"));
    tentative++;
if (proposition === nombresecret) {
    trouve = true;
    alert("bravo ! tu as trouve le nombre " + nombresecret);
    console.log("score : " + tentative +"tentative(s) necessaire(s)");
}else if (proposition < nombresecret){
    alert("c'est plus grand ! essaie encore.");
}else if (proposition > nombresecret) {
 alert("c'est plus petit ! essaie encore.");
}else {
    alert("entrer un nombre valide stp.");
    tentative--;
}