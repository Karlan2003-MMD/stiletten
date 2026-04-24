/************************* Handy-woman ******************/

document.querySelector("#circle1").addEventListener("mouseover", mouseoverCircle1);
function mouseoverCircle1() {
  console.log("mouseoverCircle1");
  document.querySelector("#circle1").style.fill = "white";
}

document.querySelector("#circle1").addEventListener("mouseout", mouseoutCircle1);
function mouseoutCircle1() {
  console.log("mouseoutCircle1");
  document.querySelector("#circle1").style.fill = "#761414";
}

document.querySelector("#circle1").addEventListener("click", clickCircle1);
function clickCircle1() {
  console.log("clickCircle1");
  document.querySelector("#circle1").style.fill = "#761414";
  document.querySelector(".info-text h2").textContent = "HANDY-WOMAN <333";
  document.querySelector("#efficiency").textContent = "Forsøger du at redde situationen? Du bøjer dig ned, prøver at samle hælen op, måske kan den sættes på igen – bare midlertidigt. Det er ikke perfekt, men det kunne måske virke.";
}

/************************ Skaf hjælp*********************/

document.querySelector("#circle2").addEventListener("mouseover", mouseoverCircle2);
function mouseoverCircle2() {
  console.log("mouseoverCircle2");
  document.querySelector("#circle2").style.fill = "white";
}

document.querySelector("#circle2").addEventListener("mouseout", mouseoutCircle2);
function mouseoutCircle2() {
  console.log("mouseoutCircle2");
  document.querySelector("#circle2").style.fill = "#761414";
}

document.querySelector("#circle2").addEventListener("click", clickCircle2);
function clickCircle2() {
  console.log("clickCircle2");
  document.querySelector("#circle2").style.fill = "#761414";
  document.querySelector(".info-text h2").textContent = "SKAF HJÆLP!";
  document.querySelector("#efficiency").textContent = "Måske du tager mobilen frem? Ringer til en ven, bestiller en taxa, finder en løsning udefra. Du vælger ikke at stå alene med problemet.";
}

/*************************** Classy ************************/

document.querySelector("#circle3").addEventListener("mouseover", mouseoverCircle3);
function mouseoverCircle3() {
  console.log("mouseoverCircle3");
  document.querySelector("#circle3").style.fill = "white";
}

document.querySelector("#circle3").addEventListener("mouseout", mouseoutCircle3);
function mouseoutCircle3() {
  console.log("mouseoutCircle3");
  document.querySelector("#circle3").style.fill = "#761414";
}

document.querySelector("#circle3").addEventListener("click", clickCircle3);
function clickCircle3() {
  console.log("clickCircle3");
  document.querySelector("#circle3").style.fill = "#761414";
  document.querySelector(".info-text h2").textContent = "CLASSYYYYY";
  document.querySelector("#efficiency").textContent = "Eller stopper du op… tager skoen af… og går videre uden? Accepterer situationen, selvom det ikke ligeee var planen, og finder en ny måde at komme frem på. Traf en af de 3 muligheder, og se hvad der sker";
}

/************************* Opsummering *********************/

function updateSummary() {
  console.log("Kører!");
  const emergency = document.getElementById("emergency").value;
  console.log(situation);
  const fornavn = document.getElementById("fornavn").value;
  console.log(fornavn);
  const efternavn = document.getElementById("efternavn").value;
  console.log(efternavn);
  const alder = document.getElementById("alder").value;
  console.log(alder);
  const nødsituation = document.getElementById("nødsituation").value;
  console.log(nødsituation);
  const hjælp = document.getElementById("hjælp").value;
  console.log(hjælp);
  const betingelser = document.getElementById("betingelser").checked;
  console.log(betingelser);

  document.getElementById("emergency").textContent = emergency;
  document.getElementById("for_output").textContent = fornavn;
  document.getElementById("efter_output").textContent = efternavn;
  document.getElementById("alder_output").textContent = alder;
  document.getElementById("nødsituation_output").textContent = nødsituation;
  document.getElementById("hjælp_output").textContent = hjælp;
  document.getElementById("betingelser").textContent = betingelser ? "Ja" : "Nej";
}
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("input, textarea").forEach((el) => {
    el.addEventListener("input", updateSummary);
  });
});
