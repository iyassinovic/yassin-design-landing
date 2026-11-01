const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
const menuToggleIcon = document.querySelector(".menu-toggle img");

function toggleMenu() {
    nav.classList.toggle("is-open");
    if (nav.classList.contains("is-open")) {
        menuToggleIcon.setAttribute("src", "images/close.svg");
    } else {
        menuToggleIcon.setAttribute("src", "images/menu.svg");
    }
}

menuToggle.addEventListener("click", toggleMenu);

function removeMenu() {
    nav.classList.remove("is-open");
    menuToggleIcon.setAttribute("src", "images/menu.svg");
}

const navLinks = document.querySelectorAll("nav a");

for (const navLink of navLinks) {
    navLink.addEventListener("click", removeMenu);
}