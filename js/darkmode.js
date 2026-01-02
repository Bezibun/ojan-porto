const toggle = document.getElementById("darkToggle");
const icon = document.getElementById("themeIcon");
const html = document.documentElement;

// Load theme
if (localStorage.theme === "dark") {
  html.classList.add("dark");
  icon.classList.replace("bx-moon", "bx-sun");
}

toggle.addEventListener("click", () => {
  html.classList.toggle("dark");

  if (html.classList.contains("dark")) {
    localStorage.theme = "dark";
    icon.classList.replace("bx-moon", "bx-sun");
  } else {
    localStorage.theme = "light";
    icon.classList.replace("bx-sun", "bx-moon");
  }
});
