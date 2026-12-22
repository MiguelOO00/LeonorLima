// =========================================================
// PÁGINAS LEGAIS
// Só trata da língua: o site é em inglês, por isso estas páginas abrem em inglês;
// o botão PT fica porque a informação para os consumidores em Portugal tem de existir em português.
// =========================================================

let lingua = "en";

function mudarLingua(nova) {
  lingua = nova;
  document.documentElement.lang = lingua === "pt" ? "pt-PT" : "en-GB"; //o CSS esconde a outra língua;
  try { localStorage.setItem("lingua", lingua); } catch (e) { } //em modo privado alguns browsers não deixam guardar;
  document.querySelectorAll("[data-pt]").forEach((el) => el.setAttribute("aria-label", el.dataset[lingua]));
}

try {
  const guardada = localStorage.getItem("lingua");
  if (guardada === "pt" || guardada === "en") lingua = guardada;
} catch (e) { }

mudarLingua(lingua);
document.getElementById("lingua").addEventListener("click", () => mudarLingua(lingua === "pt" ? "en" : "pt"));
document.getElementById("ano").textContent = new Date().getFullYear();
