const html = document.querySelector("html");

const btn = document.querySelector("#toggle");

if (localStorage.getItem("darkmode")) {
  btn.textContent = "Lys";
  html.classList.toggle("dark");
}

function toggleTheme() {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    btn.textContent = "Lys";
    localStorage.setItem("darkmode", true);
  } else {
    btn.textContent = "Mørk";
    localStorage.setItem("darkmode", false);
  }
}

btn.addEventListener("click", toggleTheme);
