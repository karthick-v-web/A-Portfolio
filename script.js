const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const links = document.querySelectorAll(".main-nav a");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.innerHTML = open ? "&times;" : "&#9776;";
});

links.forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.innerHTML = "&#9776;";
}));

const sections = [...links].map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
function setActive() {
  const y = window.scrollY + 120;
  let current = sections[0];
  sections.forEach(s => { if (s.offsetTop <= y) current = s; });
  links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current.id));
  header.classList.toggle("scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", setActive, { passive: true });
setActive();

document.getElementById("year").textContent = new Date().getFullYear();

// Contact popup
const modal = document.getElementById("contact-modal");
function openContact(e){ e.preventDefault(); modal.hidden = false; document.body.style.overflow = "hidden"; modal.querySelector(".modal-close").focus(); }
function closeContact(){ modal.hidden = true; document.body.style.overflow = ""; }
document.querySelectorAll("[data-open-contact]").forEach(el => el.addEventListener("click", openContact));
modal.querySelector(".modal-close").addEventListener("click", closeContact);
modal.addEventListener("click", e => { if (e.target === modal) closeContact(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeContact(); });
