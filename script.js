const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

// Use the saved theme, or fall back to the visitor's system setting
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (systemDark ? "dark" : "light");

function updateLabel() {
  toggle.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
}

toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  updateLabel();
});
updateLabel();

// Highlight the nav link for the section currently on screen
const navLinks = document.querySelectorAll(".site-header nav a");
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === "#" + entry.target.id;
      link.setAttribute("aria-current", active ? "true" : "false");
    });
  });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));

// Keep the footer year current
document.getElementById("year").textContent = new Date().getFullYear();