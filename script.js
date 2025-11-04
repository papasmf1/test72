const themeToggleButton = document.querySelector(".theme-toggle");
const themeToggleIcon = document.querySelector(".theme-toggle__icon");
const navbarToggle = document.querySelector(".navbar__toggle");
const navbarLinks = document.querySelector(".navbar__links");
const yearPlaceholder = document.getElementById("current-year");

const DARK = "🌙";
const LIGHT = "☀️";
const DARK_MODE_CLASS = "is-dark";

const getSystemPrefersDark = () =>
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

const getStoredTheme = () => sessionStorage.getItem("preferred-theme");

const setStoredTheme = (mode) => sessionStorage.setItem("preferred-theme", mode);

const applyTheme = (mode) => {
  if (mode === "dark") {
    document.body.classList.add(DARK_MODE_CLASS);
    themeToggleIcon.textContent = LIGHT;
  } else {
    document.body.classList.remove(DARK_MODE_CLASS);
    themeToggleIcon.textContent = DARK;
  }
};

const initializeTheme = () => {
  const stored = getStoredTheme();
  if (stored) {
    applyTheme(stored);
    return;
  }

  applyTheme(getSystemPrefersDark() ? "dark" : "light");
};

const toggleTheme = () => {
  const isDark = document.body.classList.toggle(DARK_MODE_CLASS);
  const mode = isDark ? "dark" : "light";
  themeToggleIcon.textContent = isDark ? LIGHT : DARK;
  setStoredTheme(mode);
};

const toggleNavigation = () => {
  navbarLinks.classList.toggle("is-open");
};

const handleOutsideClick = (event) => {
  if (
    navbarLinks.classList.contains("is-open") &&
    !navbarLinks.contains(event.target) &&
    !navbarToggle.contains(event.target)
  ) {
    navbarLinks.classList.remove("is-open");
  }
};

const smoothScrollHandler = (event) => {
  if (event.target.matches("a[href^='#']")) {
    event.preventDefault();
    const targetId = event.target.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 60,
        behavior: "smooth",
      });
    }

    navbarLinks.classList.remove("is-open");
  }
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  const emailInput = event.target.querySelector("input[type='email']");
  if (!emailInput?.value) {
    return;
  }

  alert(`구독이 완료되었습니다! 입력한 이메일: ${emailInput.value}`);
  emailInput.value = "";
};

const init = () => {
  initializeTheme();

  themeToggleButton?.addEventListener("click", toggleTheme);
  navbarToggle?.addEventListener("click", toggleNavigation);
  document.addEventListener("click", handleOutsideClick);
  document.addEventListener("click", smoothScrollHandler);

  const newsletterForm = document.querySelector(".contact__form");
  newsletterForm?.addEventListener("submit", handleFormSubmit);

  if (yearPlaceholder) {
    yearPlaceholder.textContent = new Date().getFullYear();
  }
};

document.addEventListener("DOMContentLoaded", init);

