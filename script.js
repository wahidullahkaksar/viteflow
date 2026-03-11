const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav_links");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  nav.classList.toggle("active");
});
