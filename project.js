const projectId = new URLSearchParams(window.location.search).get("id");
const projectIndex = projects.findIndex((item) => item.id === projectId);
const projectContent = document.querySelector("#project-content");
const notFound = document.querySelector("#project-not-found");
const imageDialog = document.querySelector("#image-dialog");
const screenshots = [];
let screenshotIndex = 0;
let screenshotTrigger = null;

function fillList(selector, items, tagName) {
  const parent = document.querySelector(selector);
  items.forEach((value) => {
    const element = document.createElement(tagName);
    element.textContent = value;
    parent.append(element);
  });
}

function setProjectLink(selector, project, prefix) {
  const link = document.querySelector(selector);
  if (!project) {
    link.hidden = true;
    return;
  }
  link.href = `project.html?id=${encodeURIComponent(project.id)}`;
  link.textContent = `${prefix} ${project.title}${selector === "#next-project" ? " →" : ""}`;
}

function showScreenshot(index, trigger) {
  if (!imageDialog || typeof imageDialog.showModal !== "function") return false;
  screenshotIndex = index;
  screenshotTrigger = trigger;
  renderScreenshot();
  const sourceImage = trigger?.querySelector("img");
  const image = document.querySelector("#image-dialog-image");
  const shouldZoom =
    sourceImage && image.animate &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (shouldZoom) image.style.opacity = "0";
  imageDialog.showModal();
  if (shouldZoom) {
    const from = sourceImage.getBoundingClientRect();
    const startZoom = async () => {
      if (!image.complete) {
        await Promise.race([
          image.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 500)),
        ]);
      }
      if (!imageDialog.open || screenshotIndex !== index) {
        image.style.opacity = "";
        return;
      }
      const to = image.getBoundingClientRect();
      if (!from.width || !from.height || !to.width || !to.height) {
        image.style.opacity = "";
        return;
      }
      const scale = Math.min(from.width / to.width, from.height / to.height);
      const x = from.left - to.left + (from.width - to.width * scale) / 2;
      const y = from.top - to.top + (from.height - to.height * scale) / 2;
      const animation = image.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(${scale})`, opacity: 0.55 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" },
      );
      image.style.opacity = "";
      const finish = () => {
        clearTimeout(fallbackTimer);
        animation.cancel();
      };
      const fallbackTimer = setTimeout(finish, 700);
      animation.finished.then(finish, finish);
    };
    startZoom();
  }
  return true;
}

function renderScreenshot() {
  const shot = screenshots[screenshotIndex];
  document.querySelector("#image-dialog-image").src = shot.src;
  document.querySelector("#image-dialog-image").alt = shot.alt;
  document.querySelector("#image-dialog-caption").textContent = shot.caption;
  document.querySelector("#image-dialog-count").textContent =
    `${screenshotIndex + 1} / ${screenshots.length}`;
}

function changeScreenshot(direction) {
  screenshotIndex =
    (screenshotIndex + direction + screenshots.length) % screenshots.length;
  const image = document.querySelector("#image-dialog-image");
  image.getAnimations().forEach((animation) => animation.cancel());
  image.style.opacity = "";
  renderScreenshot();
}

document
  .querySelector("#image-dialog-close")
  .addEventListener("click", () => imageDialog.close());
document
  .querySelector("#image-dialog-previous")
  .addEventListener("click", () => changeScreenshot(-1));
document
  .querySelector("#image-dialog-next")
  .addEventListener("click", () => changeScreenshot(1));
imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});
imageDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    changeScreenshot(event.key === "ArrowLeft" ? -1 : 1);
  }
});
imageDialog.addEventListener("close", () => {
  const image = document.querySelector("#image-dialog-image");
  image.getAnimations().forEach((animation) => animation.cancel());
  image.style.opacity = "";
  screenshotTrigger?.focus();
});

if (projectIndex < 0) {
  projectContent.hidden = true;
  notFound.hidden = false;
  document.title = "Project not found | MD Sala Uddin";
} else {
  const project = projects[projectIndex];
  document.title = `${project.title} | MD Sala Uddin`;
  document.querySelector('meta[name="description"]').content = project.intro;
  document.querySelector("#project-kicker").textContent =
    `${String(projectIndex + 1).padStart(2, "0")} / ${project.kicker}`;
  const projectTitle = document.querySelector("#project-title");
  projectTitle.textContent = project.title;
  window.addEventListener("pageswap", () => {
    projectTitle.style.viewTransitionName = "none";
  });
  window.addEventListener("pagereveal", () => {
    projectTitle.style.viewTransitionName = "";
  });
  document.querySelector("#project-intro").textContent = project.intro;
  document.querySelector("#project-overview").textContent = project.overview;
  fillList("#project-tags", project.tags, "span");
  fillList("#project-features", project.features, "li");
  fillList("#project-approach", project.approach, "li");

  if (project.github?.trim()) {
    const repositoryNote = document.querySelector("#project-repository");
    const repositoryLink = document.createElement("a");
    repositoryLink.href = project.github.trim();
    repositoryLink.target = "_blank";
    repositoryLink.rel = "noopener noreferrer";
    repositoryLink.textContent = "View source code on GitHub ↗";
    repositoryNote.replaceChildren(repositoryLink);
  }

  if (project.formats?.length) {
    document.querySelector("#formats-section").hidden = false;
    const formats = document.querySelector("#project-formats");
    const viewer = document.querySelector("#project-format-viewer");
    const formatLink = document.querySelector("#format-image-link");
    const formatImage = document.querySelector("#format-image");
    const formatButtons = [];
    let activeFormat = 0;
    const formatScreenshotIndexes = project.formats.map(
      (format) => screenshots.push(format) - 1,
    );

    function selectFormat(index, animate = true) {
      activeFormat = index;
      const format = project.formats[index];
      formatButtons.forEach((button, buttonIndex) => {
        button.setAttribute("aria-pressed", String(buttonIndex === index));
      });
      document.querySelector("#format-description").textContent =
        format.description;
      formatLink.href = format.src;
      formatLink.setAttribute(
        "aria-label",
        `Open full-size image: ${format.alt}`,
      );
      formatImage.src = format.src;
      formatImage.alt = format.alt;
      document.querySelector("#format-caption").textContent = format.caption;
      viewer.hidden = false;
      if (
        animate &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        viewer.classList.remove("format-animate");
        void viewer.offsetWidth;
        viewer.classList.add("format-animate");
      }
    }

    project.formats.forEach((format, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "format-button";
      button.style.setProperty("--button-delay", `${index * 75}ms`);
      button.textContent = format.name;
      button.addEventListener("click", () => selectFormat(index));
      formatButtons.push(button);
      formats.append(button);
    });
    formatLink.addEventListener("click", (event) => {
      if (imageDialog && typeof imageDialog.showModal === "function") {
        event.preventDefault();
        showScreenshot(formatScreenshotIndexes[activeFormat], formatLink);
      }
    });
    selectFormat(0, false);
  }

  if (project.workflow?.length) {
    document.querySelector("#workflow-section").hidden = false;
    document.querySelector("#workflow-number").textContent = project.formats
      ?.length
      ? "04"
      : "03";
    fillList("#project-workflow", project.workflow, "li");
  }

  if (project.gallery.length) {
    document.querySelector("#gallery-section").hidden = false;
    document.querySelector("#gallery-number").textContent = String(
      3 +
        Number(Boolean(project.formats?.length)) +
        Number(Boolean(project.workflow?.length)),
    ).padStart(2, "0");
    const gallery = document.querySelector("#project-gallery");
    project.gallery.forEach((item) => {
      const figure = document.createElement("figure");
      const link = document.createElement("a");
      const image = document.createElement("img");
      const caption = document.createElement("figcaption");
      const index = screenshots.push(item) - 1;
      link.href = item.src;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", `Open full-size image: ${item.alt}`);
      link.addEventListener("click", (event) => {
        if (imageDialog && typeof imageDialog.showModal === "function") {
          event.preventDefault();
          showScreenshot(index, link);
        }
      });
      image.src = item.src;
      image.alt = item.alt;
      image.loading = "lazy";
      caption.textContent = item.caption;
      link.append(image);
      figure.append(link, caption);
      gallery.append(figure);
    });
  }

  setProjectLink(
    "#previous-project",
    projects[projectIndex - 1],
    "← Previous:",
  );
  setProjectLink("#next-project", projects[projectIndex + 1], "Next: ");
}
