const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
const menuToggleIcon = document.querySelector(".menu-toggle img");

function toggleMenu() {
  if (nav.classList.contains("is-open")) {
    closeMenu();
  } else {
    openMenu();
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

const submitForm = document.querySelector("form");
const formButton = document.querySelector("form .button");

async function formAction(event) {
  try {
    event.preventDefault();
    formButton.textContent = "Sending ...";
    formButton.disabled = true;
    formButton.classList.add("button-sending");
    const response = await fetch("https://formspree.io/f/xwlljrkb", {
      method: "POST",
      body: new FormData(submitForm),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    formButton.classList.remove("button-sending");
    formButton.textContent = "Done!";
    submitForm.reset();
  } catch (error) {
    formButton.classList.remove("button-sending");
    formButton.classList.add("button-error");
    console.error(error);
    formButton.textContent = "Couldn’t Send";
  } finally {
    setTimeout(() => {
      formButton.classList.remove("button-error");
      formButton.disabled = false;
      formButton.textContent = "Send Message";
    }, 3000);
  }
}

submitForm.addEventListener("submit", formAction);
