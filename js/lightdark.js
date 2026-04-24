const html = document.querySelector(":root");
const btn = document.querySelector("#theme-btn");

function toggleTheme() {
  html.classList.toggle("dark");

  if (btn.textContent == "Dark") {
    btn.textContent = "Light";
  } else {
    btn.textContent = "Dark";
  }
}

btn.addEventListener("click", toggleTheme);
