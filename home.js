const projectsGrid = document.querySelector(".projects-grid");

if (projectsGrid) {
  document.querySelector(".project-count").textContent =
    `${String(projects.length).padStart(2, "0")} PROJECTS`;

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.language = project.cardTags.includes("C++")
      ? "cpp"
      : project.cardTags.includes("Java")
        ? "java"
        : "other";

    const number = document.createElement("div");
    number.className = "project-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = project.title;
    const summary = document.createElement("p");
    summary.textContent = project.cardSummary;

    const tags = document.createElement("div");
    tags.className = "tag-list";
    project.cardTags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag;
      tags.append(item);
    });

    const flow = document.createElement("div");
    flow.className = "project-flow";
    flow.setAttribute("aria-label", project.flowLabel);
    project.flow.forEach((step, stepIndex) => {
      if (stepIndex) {
        const line = document.createElement("i");
        line.setAttribute("aria-hidden", "true");
        flow.append(line);
      }
      const label = document.createElement("span");
      label.textContent = step;
      flow.append(label);
    });

    const link = document.createElement("a");
    link.className = "project-detail-link";
    link.href = `project.html?id=${encodeURIComponent(project.id)}`;
    link.setAttribute("aria-label", project.caseStudyLabel);
    link.append(document.createTextNode("View case study "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(arrow);

    content.append(title, summary, tags, flow, link);
    card.append(number, content);
    projectsGrid.append(card);
  });

  const filterHost = document.querySelector(".project-filters");
  const projectCards = Array.from(projectsGrid.children);
  const filterOptions = [
    { value: "all", label: "All" },
    { value: "java", label: "Java" },
    { value: "cpp", label: "C++" },
  ];

  function applyFilter(value) {
    let visibleCount = 0;
    projectCards.forEach((card) => {
      card.hidden = value !== "all" && card.dataset.language !== value;
      if (!card.hidden) visibleCount++;
    });
    document.querySelector(".project-count").textContent =
      `${String(visibleCount).padStart(2, "0")} PROJECT${visibleCount === 1 ? "" : "S"}`;
    filterHost.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === value));
    });
  }

  filterOptions.forEach(({ value, label }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-filter";
    button.dataset.filter = value;
    const labelText = document.createElement("span");
    labelText.textContent = label;
    const count = document.createElement("span");
    count.className = "project-filter-count";
    count.textContent = String(
      value === "all"
        ? projects.length
        : projectCards.filter((card) => card.dataset.language === value).length,
    ).padStart(2, "0");
    button.append(labelText, count);
    button.addEventListener("click", () => applyFilter(value));
    filterHost.append(button);
  });
  applyFilter("all");

}
