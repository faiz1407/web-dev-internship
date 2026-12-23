/* =========================================================
   Faizan Parihar - Portfolio interactions
   Week 3 of the Web Development Internship

   Three features:
   1. Dark / light mode toggle (remembered with localStorage)
   2. Contact form validation for the name, email and message
   3. "Back to top" button that appears after scrolling
   ========================================================= */

/* ---------- 1. Dark / light mode ---------- */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-toggle__icon");
const rootElement = document.documentElement;

/**
 * Applies a theme to the page and updates the button state.
 * @param {"light" | "dark"} theme
 */
function applyTheme(theme) {
  rootElement.dataset.theme = theme;
  const isDark = theme === "dark";
  themeIcon.textContent = isDark ? "\u2600" : "\u263E"; // sun in dark mode, moon in light mode
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// Restore the saved theme, falling back to the system preference.
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

/* ---------- 2. Contact form validation ---------- */
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("formStatus");

// Simple pattern for a valid-looking email: text@text.text
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Marks a field as invalid or clears the error state.
 * @param {HTMLElement} input
 * @param {boolean} invalid
 */
function setFieldState(input, invalid) {
  input.closest(".field").classList.toggle("field--invalid", invalid);
  input.setAttribute("aria-invalid", String(invalid));
}

/**
 * Shows a status message under the form.
 * @param {string} text
 * @param {"error" | "ok"} type
 */
function showStatus(text, type) {
  formStatus.textContent = text;
  formStatus.classList.toggle("form-status--error", type === "error");
  formStatus.classList.toggle("form-status--ok", type === "ok");
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Validate every field and collect the problems found.
  const errors = [];

  setFieldState(nameInput, name === "");
  if (name === "") errors.push("your name");

  const emailEmpty = email === "";
  const emailWrong = !emailEmpty && !EMAIL_PATTERN.test(email);
  setFieldState(emailInput, emailEmpty || emailWrong);
  if (emailEmpty) errors.push("your email");
  else if (emailWrong) errors.push("a valid email");

  setFieldState(messageInput, message === "");
  if (message === "") errors.push("a message");

  if (errors.length > 0) {
    showStatus(`Please fill in: ${errors.join(", ")}.`, "error");
    // Move focus to the first invalid field for keyboard users.
    const firstInvalid = contactForm.querySelector(".field--invalid input, .field--invalid textarea");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  // All good - no backend is connected, so confirm and reset the form.
  showStatus("Thanks, " + name + "! Your message is ready to send.", "ok");
  contactForm.reset();
});

// Clear a field's error as soon as the visitor fixes it.
[emailInput, nameInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true" && input.value.trim() !== "") {
      setFieldState(input, false);
    }
  });
});

/* ---------- 3. Back to top ---------- */
const backToTop = document.getElementById("backToTop");

// Show the button once the visitor has scrolled past the hero.
window.addEventListener(
  "scroll",
  () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 480);
  },
  { passive: true }
);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
