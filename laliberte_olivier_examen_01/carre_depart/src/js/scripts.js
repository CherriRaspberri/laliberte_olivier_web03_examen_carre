let c1Toggle = false

document.addEventListener("DOMContentLoaded", () => {
  //Carte 01
  document.getElementById("carte-01").addEventListener("click", function () {
    document.getElementById("carte-01-dos").classList.toggle("d-none");
    document.getElementById("carte-01-front").classList.toggle("d-none");
  });

  //Carte 02
  document.getElementById("carte-02").addEventListener("click", function () {
    document.getElementById("carte-02-dos").classList.toggle("d-none");
    document.getElementById("carte-02-front").classList.toggle("d-none");
  });

  //Carte 01
  document.getElementById("carte-03").addEventListener("click", function () {
    document.getElementById("carte-03-dos").classList.toggle("d-none");
    document.getElementById("carte-03-front").classList.toggle("d-none");
  });

  //Carte 01
  document.getElementById("carte-04").addEventListener("click", function () {
    document.getElementById("carte-04-dos").classList.toggle("d-none");
    document.getElementById("carte-04-front").classList.toggle("d-none");
  });

  //Carte 01
  document.getElementById("carte-05").addEventListener("click", function () {
    document.getElementById("carte-05-dos").classList.toggle("d-none");
    document.getElementById("carte-05-front").classList.toggle("d-none");
  });
});
