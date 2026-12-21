const projects = [
  {
    id: "cpp-rental",
    kicker: "04 / C++ CONSOLE APPLICATION",
    title: "Vehicle Rental Management System — C++",
    intro:
      "A console application for the day-to-day work of a small vehicle rental business, from finding a suitable vehicle to closing a rental and producing a receipt.",
    overview:
      "This project brings inventory, customers, drivers, bookings and returns into one workflow. Staff can make an immediate rental or a future reservation, then record the actual return and any additional charges. Administrators can also manage the fleet and view revenue. Records are saved as CSV files so they remain available when the program restarts.",
    tags: ["C++", "Object-oriented design", "CSV storage", "Console UI"],
    features: [
      "Manage cars, motorbikes and vans, including their details and availability.",
      "Register customers and drivers; search existing records before making a booking.",
      "Create rentals or future reservations with manual selection or a recommendation based on passenger and cargo needs.",
      "Complete returns with rental, driver, late and damage fees, plus a loyalty discount where applicable; generate a receipt.",
      "View overdue rentals, vehicle status and revenue summaries, with separate Admin and Rental Staff access.",
    ],
    approach: [
      "Separate C++ modules handle vehicles, customers, drivers, rentals, returns, reports, users and file storage.",
      "Vehicle types use a shared model with type-specific information for cars, motorbikes and vans.",
      "Reusable checks validate menu choices, identity fields, numeric ranges and real calendar dates before records change.",
      "CSV loading skips incomplete or damaged rows and restores vehicle and driver availability from active rentals and reservations.",
      "The console interface uses consistent menus, tables, status messages and dashboard panels.",
    ],
    gallery: [
      {
        src: "public/projects/cpp-rental/dashboard.png",
        alt: "Console dashboard for the vehicle rental system",
        caption: "Dashboard showing the main rental operations.",
      },
      {
        src: "public/projects/cpp-rental/vehicle-management.png",
        alt: "Vehicle management menu in the C++ application",
        caption: "Vehicle management menu for inventory work.",
      },
      {
        src: "public/projects/cpp-rental/add-vehicle.png",
        alt: "New vehicle form and successful save in the C++ application",
        caption: "Adding a motorbike and confirming that its record was saved.",
      },
    ],
  },
  {
    id: "esports",
    kicker: "01 / JAVA DESKTOP APPLICATION",
    title: "E-sports Arena",
    intro:
      "A Java desktop application for running esports tournaments, from team registration to verified results and final standings.",
    overview:
      "E-sports Arena brings tournament setup, team rosters, brackets, match scheduling, score review and reports into one desktop application. Admins configure events, organizers run assigned tournaments, moderators review results, and players follow or participate with their teams. Guests can browse public tournament information. Verified results feed the bracket and standings, giving each role a consistent view of the event.",
    tags: ["Java", "Swing", "Maven", "Tournament management"],
    features: [
      "Create tournaments for single elimination, double elimination or round robin competition.",
      "Register teams, manage rosters and join requests, and close registration when all team places are filled.",
      "Generate brackets and schedule matches while checking team, venue and time conflicts.",
      "Let captains check in and submit scores; let authorized staff verify results or resolve disputes.",
      "Update brackets and standings from verified results, then view analytics and export reports to PDF.",
      "Show different actions and data to Admin, Organizer, Moderator, Player and Guest roles.",
    ],
    approach: [
      "Built with Java Swing screens and Maven; models, services, data storage and GUI code are separated.",
      "Uses a bracket strategy for each tournament format, with validation around team counts and match progression.",
      "Keeps application records in local text files and supports manual and automatic backups.",
      "Uses role checks for staff assignments, player teams and read-only guest access.",
      "Connects match review to standings, notifications, analytics and PDF reports.",
    ],
    formats: [
      {
        name: "Single elimination",
        description:
          "Teams move through one bracket. A loss ends a team's championship run; an optional third-place match can appear separately.",
        src: "public/projects/esports/single-elimination.png",
        alt: "Single elimination bracket with no losers bracket",
        caption: "One path to the final, with an optional third-place match.",
      },
      {
        name: "Double elimination",
        description:
          "Teams move through winners and losers brackets. A team that loses once can still reach the grand final through the losers bracket.",
        src: "public/projects/esports/double-elimination.png",
        alt: "Double elimination bracket with winners and losers paths",
        caption: "Winners and losers brackets lead to one grand final.",
      },
      {
        name: "Round robin",
        description:
          "Every team plays every other team. The application shows a match grid and ranks teams from verified results instead of advancing an elimination bracket.",
        src: "public/projects/esports/round-robin.png",
        alt: "Round robin grid showing team match results",
        caption: "Every pairing appears in the match grid.",
      },
    ],
    workflow: [
      "An Admin chooses a game, tournament format, date and team capacity.",
      "Players register teams or request to join them; the organizer fills the available places.",
      "The organizer generates a bracket and schedules matches with a venue and start time.",
      "Captains can check in and submit scores; staff review results and disputes.",
      "Verified results advance the bracket or update the standings, and the event can be reported or exported.",
    ],
    gallery: [
      {
        src: "public/projects/esports/dashboard.png",
        alt: "Esports Arena admin dashboard with tournament and match totals",
        caption:
          "Dashboard: tournament, team, match and dispute totals with quick access to current work.",
      },
      {
        src: "public/projects/esports/tournaments.png",
        alt: "Tournament setup form and tournament list",
        caption:
          "Tournaments: choose a game and format, set capacity, and monitor registration status.",
      },
      {
        src: "public/projects/esports/matches.png",
        alt: "Matches screen with results, scheduling and review controls",
        caption:
          "Matches: results, schedules and review actions are managed together.",
      },
      {
        src: "public/projects/esports/standings.png",
        alt: "Standings table with points and score differences",
        caption:
          "Standings: verified results determine points, wins and ranking.",
      },
      {
        src: "public/projects/esports/analytics.png",
        alt: "Analytics dashboard with tournament and match charts",
        caption:
          "Analytics: tournament, team, match and player totals in one view.",
      },
      {
        src: "public/projects/esports/settings.png",
        alt: "Esports Arena settings screen with theme, backup and tournament options",
        caption:
          "Settings: choose the colour theme, configure automatic backups and enable a third-place match for future single-elimination brackets.",
      },
    ],
  },
  {
    id: "java-rental",
    kicker: "03 / JAVA DESKTOP APPLICATION",
    title: "Vehicle Rental Management System — Java",
    intro:
      "A Java desktop app for managing a rental fleet, bookings, returns and revenue in one workspace.",
    overview:
      "Built as a Java Swing version of my earlier C++ vehicle rental system, this application brings vehicles, customers, drivers and rentals into a single desktop workflow. Staff can create a rental or future reservation, track overdue vehicles, calculate return charges and generate receipts. Administrators can also review revenue charts, validate CSV data and create backups.",
    tags: ["Java", "Swing", "FlatLaf", "Maven", "CSV"],
    features: [
      "Search and manage cars, motorbikes, vans, customers and drivers, with availability shown across the fleet.",
      "Create rentals in a guided wizard with vehicle recommendations, optional drivers and a final review.",
      "Manage upcoming reservations, active rentals and overdue returns from separate screens.",
      "Calculate rental, driver, late and damage charges, apply discounts where eligible, and generate receipts.",
      "Review revenue over time and by vehicle model, with Administrator and Rental Staff access levels.",
    ],
    approach: [
      "Java Swing screens use FlatLaf for a consistent light and dark interface; Maven manages the build.",
      "Model, repository, service and UI code separate rental rules from storage and presentation.",
      "CSV files persist records locally; Settings provides backups and data validation.",
    ],
    workflow: [
      "Choose an existing customer and enter the pickup and planned return dates.",
      "Select an available vehicle, review recommendations and add a driver if needed.",
      "Review the booking before confirming it as an active rental or future reservation.",
      "Track the vehicle until it is returned; record the return date, damage charge and maintenance status.",
      "Review the calculated total, generate a receipt and inspect revenue reports.",
    ],
    gallery: [
      {
        src: "public/projects/java-rental/dashboard.png",
        alt: "Vehicle rental dashboard with fleet availability and recent rental activity",
        caption:
          "Dashboard: fleet availability, active rentals, reservations and overdue returns.",
      },
      {
        src: "public/projects/java-rental/vehicles.png",
        alt: "Vehicle management screen with fleet inventory and filters",
        caption:
          "Vehicles: search the fleet by model or plate and filter by type or availability.",
      },
      {
        src: "public/projects/java-rental/customers.png",
        alt: "Customer management screen with directory and loyalty status",
        caption: "Customers: search records and review loyalty eligibility.",
      },
      {
        src: "public/projects/java-rental/drivers.png",
        alt: "Driver management screen showing availability and licence expiry",
        caption: "Drivers: review availability, licence expiry and daily fees.",
      },
      {
        src: "public/projects/java-rental/new-rental.png",
        alt: "First step of the guided rental wizard selecting a customer",
        caption:
          "New Rental: a guided booking flow begins with customer selection.",
      },
      {
        src: "public/projects/java-rental/active-rentals.png",
        alt: "Active rentals list highlighting overdue returns",
        caption:
          "Active Rentals: find checked-out vehicles and overdue returns.",
      },
      {
        src: "public/projects/java-rental/reservations.png",
        alt: "Reservations screen with upcoming bookings and cancellations",
        caption: "Reservations: track upcoming pickups and cancelled bookings.",
      },
      {
        src: "public/projects/java-rental/return-vehicle.png",
        alt: "Vehicle return screen with charge summary and final total",
        caption:
          "Return Vehicle: review rental, driver, late and damage charges before confirming.",
      },
      {
        src: "public/projects/java-rental/reports.png",
        alt: "Revenue dashboard in dark mode with charts over time and by vehicle model",
        caption:
          "Reports: compare completed rentals, total revenue and vehicle model performance.",
      },
      {
        src: "public/projects/java-rental/receipts.png",
        alt: "Receipts screen with completed rentals and a payment receipt preview",
        caption:
          "Receipts: find completed rentals, preview their charges and generate a receipt.",
      },
      {
        src: "public/projects/java-rental/settings.png",
        alt: "Settings screen with appearance, CSV backup and validation controls",
        caption:
          "Settings: switch appearance, back up CSV files and check data quality.",
      },
    ],
  },
  {
    id: "payroll",
    kicker: "02 / JAVA DESKTOP APPLICATION",
    title: "Payroll Management System",
    intro:
      "A Java desktop app for managing employees, calculating monthly pay and producing payslips and reports.",
    overview:
      "This payroll application extends a calculator exercise into a complete monthly workflow. An Administrator maintains approved departments, job roles and default salaries; an Administrator or HR Officer manages employees, applies effective salary adjustments, calculates pay and finalizes a record. The application keeps payroll history, previews and exports PDF payslips, and reports on finalized payroll by employee, month, department and year.",
    tags: ["Java", "Swing", "NetBeans", "Ant", "CSV", "PDF"],
    features: [
      "Search, add and update employees; control their active status and approved department, job title and employment type.",
      "Set default salaries by department, role and employment type, with individual changes effective from a selected month.",
      "Calculate basic pay, transport and food allowances, PF and tax deductions, gross pay and net pay with an explanation of the result.",
      "Finalize monthly payroll, filter its history and void incorrect records while retaining the audit trail.",
      "Preview or save individual and monthly PDF payslips, and export payroll reports as CSV.",
    ],
    approach: [
      "Java Swing forms are organized as tabs in one NetBeans Ant application.",
      "Entity, service and UI code separate employee records, salary rules, calculations and presentation.",
      "CSV files store employees, roles, salary settings, adjustments and payroll history; account roles restrict administrator actions.",
    ],
    workflow: [
      "Approve a department, job title and employment type combination with its default salary.",
      "Create or update an employee, then record an individual salary adjustment if needed.",
      "Choose the employee and payroll month; the calculator fills in the applicable salary and computes allowances, deductions and net pay.",
      "Review the calculation and finalize the month. An Administrator can void a mistaken record and make a replacement.",
      "Review payroll history and summaries, then export payslips as PDF or reports as CSV.",
    ],
    gallery: [
      {
        src: "public/projects/payroll/dashboard.png",
        alt: "Payroll dashboard showing employee counts, payroll totals and recent records",
        caption:
          "Dashboard: track completed and pending payroll, totals and department spending.",
      },
      {
        src: "public/projects/payroll/employees.png",
        alt: "Employee management table and employee details form",
        caption:
          "Employees: search records, maintain approved roles and change active status.",
      },
      {
        src: "public/projects/payroll/salary-settings.png",
        alt: "Salary settings showing role based defaults and an individual adjustment form",
        caption:
          "Salary Settings: configure defaults and schedule individual adjustments.",
      },
      {
        src: "public/projects/payroll/manage-roles.png",
        alt: "Department and job role management screens",
        caption:
          "Manage Roles: approve departments and role combinations with default salaries.",
      },
      {
        src: "public/projects/payroll/payroll-calculator.png",
        alt: "Payroll calculator with employee details, allowances, deductions and net pay summary",
        caption:
          "Payroll Calculator: calculate pay and review the detailed breakdown before saving.",
      },
      {
        src: "public/projects/payroll/payroll-history.png",
        alt: "Payroll history table showing periods, pay amounts and record status",
        caption:
          "Payroll History: filter finalized and voided records by period.",
      },
      {
        src: "public/projects/payroll/payslips.png",
        alt: "Payslip screen with finalized records and a PDF preview",
        caption:
          "Payslip: preview a record and save one or a full month as PDF.",
      },
      {
        src: "public/projects/payroll/employee-detail-report.png",
        alt: "Employee detail report with a monthly payroll breakdown",
        caption:
          "Employee Detail: review finalized pay and deductions for a selected month.",
      },
      {
        src: "public/projects/payroll/monthly-totals.png",
        alt: "Monthly totals report with gross pay, deductions and net pay",
        caption:
          "Monthly Totals: summarize employees paid, gross payroll, deductions and net pay.",
      },
      {
        src: "public/projects/payroll/department-costs.png",
        alt: "Department costs report with aggregate payroll chart",
        caption: "Department Costs: compare payroll totals across departments.",
      },
      {
        src: "public/projects/payroll/yearly-overview.png",
        alt: "Yearly payroll overview with monthly totals and chart",
        caption:
          "Yearly Overview: inspect gross pay, deductions and net pay month by month.",
      },
    ],
  },
];

// Keep previous/next case-study links in the same order as the homepage cards.
const projectOrder = ["esports", "payroll", "java-rental", "cpp-rental"];
projects.sort(
  (a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id),
);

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
  link.textContent = `${prefix} ${project.title}`;
}

function showScreenshot(index, trigger) {
  if (!imageDialog || typeof imageDialog.showModal !== "function") return false;
  screenshotIndex = index;
  screenshotTrigger = trigger;
  renderScreenshot();
  imageDialog.showModal();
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
imageDialog.addEventListener("close", () => screenshotTrigger?.focus());

if (projectIndex < 0) {
  projectContent.hidden = true;
  notFound.hidden = false;
  document.title = "Project not found | MD Sala Uddin";
} else {
  const project = projects[projectIndex];
  document.title = `${project.title} | MD Sala Uddin`;
  document.querySelector('meta[name="description"]').content = project.intro;
  document.querySelector("#project-kicker").textContent = project.kicker;
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-intro").textContent = project.intro;
  document.querySelector("#project-overview").textContent = project.overview;
  fillList("#project-tags", project.tags, "span");
  fillList("#project-features", project.features, "li");
  fillList("#project-approach", project.approach, "li");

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
