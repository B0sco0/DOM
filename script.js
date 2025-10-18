// JS in file separato
document.getElementById("hoverBox").addEventListener("mouseover", () => {
  document.getElementById("hoverBox").style.backgroundColor = "#f0f0f0";
});

document.getElementById("hoverBox").addEventListener("mouseout", () => {
  document.getElementById("hoverBox").style.backgroundColor = "transparent";
});

document.getElementById("formContatto").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Modulo inviato!");
});

document.getElementById("nome").addEventListener("focus", () => {
  console.log("Input nome attivo");
});

document.getElementById("email").addEventListener("blur", () => {
  console.log("Hai lasciato il campo email");
});

document.getElementById("email").addEventListener("change", () => {
  console.log("Email modificata");
});

document.getElementById("cambiaTema").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
