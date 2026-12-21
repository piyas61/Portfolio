const site = document.querySelector(".site");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

document.addEventListener("click", (event) => {
  if (prefersReducedMotion.matches || !(event.target instanceof Element))
    return;
  const control = event.target.closest(
    ".button, .nav-cta, .copy-email, .theme-toggle, .menu-toggle, .format-button, .image-dialog button",
  );
  if (!control) return;
  control.classList.remove("click-pulse");
  void control.offsetWidth;
  control.classList.add("click-pulse");
  const clearPulse = (animationEvent) => {
    if (animationEvent.animationName !== "button-click-pulse") return;
    control.classList.remove("click-pulse");
    control.removeEventListener("animationend", clearPulse);
  };
  control.addEventListener("animationend", clearPulse);
});

function applyTheme(isDark) {
  site.classList.toggle("dark", isDark);
  site.classList.toggle("light", !isDark);
  themeToggle.textContent = isDark ? "☼" : "☾";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode",
  );
}

try {
  applyTheme(localStorage.getItem("portfolio-theme") !== "light");
} catch {
  applyTheme(true);
}

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.textContent = "☰";
}

themeToggle.addEventListener("click", () => {
  const isDark = !site.classList.contains("dark");
  applyTheme(isDark);
  try {
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  } catch {
    // The switch still works when browser storage is unavailable.
  }
});

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (navLinks.classList.contains("open") && !event.target.closest(".navbar")) {
    closeMenu();
  }
});

if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(
    ".hero-copy > *, .hero-visual, .section-heading, .about-grid, .skill-item, .learning-note, .project-card, .journey-item, .contact-section > *, .case-header > *, .case-study > *, .project-next",
  );
  revealItems.forEach((item) => {
    item.classList.add("reveal");
    if (
      item.classList.contains("project-card") ||
      item.classList.contains("skill-item")
    ) {
      const index = Array.from(item.parentElement.children).indexOf(item);
      item.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 40}ms`);
    }
  });
  site.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 8% 0px" },
  );
  revealItems.forEach((item) => observer.observe(item));
}

const heroVisual = document.querySelector(".hero-visual");
if (
  heroVisual &&
  !prefersReducedMotion.matches &&
  window.matchMedia("(pointer: fine)").matches
) {
  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    heroVisual.style.setProperty("--tilt-x", `${(-y * 3).toFixed(1)}deg`);
    heroVisual.style.setProperty("--tilt-y", `${(x * 4).toFixed(1)}deg`);
    heroVisual.style.setProperty("--float-x", `${(x * 5).toFixed(1)}px`);
    heroVisual.style.setProperty("--float-y", `${(y * 5).toFixed(1)}px`);
  });
  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.setProperty("--tilt-x", "0deg");
    heroVisual.style.setProperty("--tilt-y", "0deg");
    heroVisual.style.setProperty("--float-x", "0px");
    heroVisual.style.setProperty("--float-y", "0px");
  });
}

const copyEmailButton = document.querySelector(".copy-email");
if (copyEmailButton) {
  const emailLink = document.querySelector('a[href^="mailto:"]');
  const feedback = document.querySelector(".copy-feedback");
  let resetTimer;
  copyEmailButton.addEventListener("click", async () => {
    const address = emailLink.href.slice("mailto:".length);
    let copied = false;
    try {
      await navigator.clipboard.writeText(address);
      copied = true;
    } catch {
      try {
        const input = document.createElement("textarea");
        input.value = address;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.append(input);
        input.select();
        copied = document.execCommand("copy");
        input.remove();
      } catch {
        copied = false;
      }
    }
    clearTimeout(resetTimer);
    copyEmailButton.textContent = copied ? "Copied!" : "Copy failed";
    feedback.textContent = copied
      ? "Email address copied."
      : "Please select and copy the email address above.";
    resetTimer = setTimeout(() => {
      copyEmailButton.textContent = "Copy email";
      feedback.textContent = "";
    }, 2400);
  });
}
