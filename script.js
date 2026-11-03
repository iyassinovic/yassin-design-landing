const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
const menuToggleIcon = document.querySelector(".menu-toggle img");

function toggleMenu() {
    if (nav.classList.contains("is-open")) {
        closeMenu()
    } else {
        openMenu()
    }
}

menuToggle.addEventListener("click", toggleMenu);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

function closeMenu() {
    nav.classList.remove("is-open");
    menuToggleIcon.setAttribute("src", "images/menu.svg");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
}

function openMenu() {
    nav.classList.add("is-open");
    menuToggleIcon.setAttribute("src", "images/close.svg");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
}

const navLinks = document.querySelectorAll("nav a");

for (const navLink of navLinks) {
    navLink.addEventListener("click", closeMenu);
}