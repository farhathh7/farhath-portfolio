const root = document.documentElement;
const button = document.getElementById("themeToggle");
const saved = localStorage.getItem("theme");

if (saved) root.dataset.theme = saved;
button.textContent = root.dataset.theme === "light" ? "☀" : "☾";

button.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
  button.textContent = next === "light" ? "☀" : "☾";
});
