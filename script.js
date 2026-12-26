const site = document.querySelector(".site");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

const typeWord = document.querySelector(".type-word");
if (typeWord && !prefersReducedMotion.matches) {
  const words = [
    "Aspiring developer",
    "C++ / Java programmer",
    "Cybersecurity enthusiast",
  ];
  let wordIndex = 0;
  let length = 0;
  let deleting = false;
  typeWord.textContent = "";

  function typeNext() {
    const word = words[wordIndex];
    if (!deleting && length < word.length) {
      length++;
      typeWord.textContent = word.slice(0, length);
      setTimeout(typeNext, 76);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typeNext, 1450);
    } else if (length > 0) {
      length--;
      typeWord.textContent = word.slice(0, length);
      setTimeout(typeNext, 40);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeNext, 220);
    }
  }

  typeNext();
}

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
  if (document.documentElement.classList.contains("theme-transitioning")) return;
  const isDark = !site.classList.contains("dark");
  let themeApplied = false;
  const updateTheme = () => {
    if (themeApplied) return;
    themeApplied = true;
    applyTheme(isDark);
    try {
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    } catch {
      // The switch still works when browser storage is unavailable.
    }
  };

  if (prefersReducedMotion.matches || !document.startViewTransition) {
    updateTheme();
    return;
  }

  const bounds = themeToggle.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const root = document.documentElement;
  root.style.setProperty("--theme-x", `${x}px`);
  root.style.setProperty("--theme-y", `${y}px`);
  root.style.setProperty("--theme-radius", `${radius}px`);
  root.classList.add("theme-transitioning");
  try {
    const transition = document.startViewTransition(updateTheme);
    let fallbackTimer;
    const finish = () => {
      if (!themeApplied) updateTheme();
      clearTimeout(fallbackTimer);
      root.classList.remove("theme-transitioning");
    };
    fallbackTimer = setTimeout(() => {
      updateTheme();
      try {
        transition.skipTransition();
      } catch {
        // The transition may already have finished.
      }
      finish();
    }, 1200);
    transition.finished.then(finish, finish);
  } catch {
    root.classList.remove("theme-transitioning");
    updateTheme();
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
           ".section-heading, .about-grid, .skill-item, .learning-note, .project-card, .journey-item, .contact-section > *",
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

const homeSections = [...navLinks.querySelectorAll('a[href^="#"]')]
  .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
  .filter(({ section }) => section);
if (homeSections.length) {
  let scheduled = false;
  function updateScrollspy() {
    scheduled = false;
    const marker = window.innerHeight * 0.38;
    const active = homeSections.find(({ section }) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= marker && bounds.bottom > marker;
    });
    homeSections.forEach(({ link }) => {
      if (link === active?.link) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function queueScrollspy() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateScrollspy);
  }
  window.addEventListener("scroll", queueScrollspy, { passive: true });
  window.addEventListener("resize", queueScrollspy);
  window.addEventListener("load", queueScrollspy);
  queueScrollspy();
}

const readingProgress = document.querySelector(".reading-progress span");
if (readingProgress) {
  let scheduled = false;
  function updateReadingProgress() {
    scheduled = false;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 1;
    readingProgress.style.transform = `scaleX(${fraction})`;
  }
  function queueReadingProgress() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateReadingProgress);
  }
  window.addEventListener("scroll", queueReadingProgress, { passive: true });
  window.addEventListener("resize", queueReadingProgress);
  window.addEventListener("load", queueReadingProgress);
  queueReadingProgress();
}

if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (prefersReducedMotion.matches) return;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
    });
  });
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
const transitionCards = document.querySelectorAll(".project-card");
if (transitionCards.length) {
  const clearTransitionTitles = () => {
    transitionCards.forEach((card) => {
      card.querySelector("h3").style.viewTransitionName = "";
    });
  };

  window.addEventListener("pageswap", (event) => {
    clearTransitionTitles();
    if (!event.viewTransition || prefersReducedMotion.matches) return;
    const destination = event.activation?.entry?.url;
    if (!destination) return;
    const target = new URL(destination);
    if (target.origin !== location.origin || !target.pathname.endsWith("/project.html")) return;
    const card = [...transitionCards].find((item) =>
      !item.hidden && item.querySelector(".project-detail-link").href === target.href,
    );
    if (card) card.querySelector("h3").style.viewTransitionName = "project-title";
  });

  window.addEventListener("pagereveal", clearTransitionTitles);
}
