
const STATUS_LABELS = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Done",
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

let allItems = [];
let people = [];
let today = "";
let currentView = "all";

// Convert date into readable format
function formatDue(iso) {
  const [, month, day] = iso.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

// Escape HTML for safe rendering
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);
}

// Find employee details using initials
function getOwner(initials) {
  return people.find(person => person.initials === initials);
}

// Check whether a job is overdue
function isOverdue(item) {
  return item.status !== "done" && item.due < today;
}

// Check whether a job needs attention
function needsAttention(item) {
  return (
    isOverdue(item) ||
    item.status === "blocked" ||
    item.priority === "urgent"
  );
}

// Update dashboard statistics
function updateStats() {
  const overdue = allItems.filter(isOverdue);

  const blocked = allItems.filter(
    item => item.status === "blocked"
  );

  const dueToday = allItems.filter(
    item => item.status !== "done" && item.due === today
  );

  console.table(dueToday.map(item => ({
    id: item.id,
    title: item.title,
    status: item.status,
    due: item.due
  })));

  document.getElementById("totalJobs").textContent = allItems.length;
  document.getElementById("overdueJobs").textContent = overdue.length;
  document.getElementById("blockedJobs").textContent = blocked.length;
  document.getElementById("dueTodayJobs").textContent = dueToday.length;
}

// Render a single job row
function renderRow(item) {
  const overdue = isOverdue(item);
  const dueToday = item.status !== "done" && item.due === today;

  const owners = item.owners.map(initials => {
    const person = getOwner(initials);
    const name = person ? person.name : initials;

    return `
      <div class="owner-avatar" title="${escapeHtml(name)}">
        ${escapeHtml(initials)}
      </div>
    `;
  }).join("");

  return `
    <tr>
      <td>
        <div class="job-title">${escapeHtml(item.title)}</div>
        <span class="job-id">${escapeHtml(item.id)} · ${escapeHtml(item.type)}</span>
      </td>

      <td>
        <span class="job-client">${escapeHtml(item.client)}</span>
        <span class="job-brand">${escapeHtml(item.brand)}</span>
      </td>

      <td>
        <span class="status ${escapeHtml(item.status)}">
          ${STATUS_LABELS[item.status] || escapeHtml(item.status)}
        </span>
      </td>

      <td>
        <span class="priority ${escapeHtml(item.priority)}">
          ${escapeHtml(item.priority)}
        </span>
      </td>

      <td>
        <div class="owner-list">${owners}</div>
      </td>

      <td>
        <span class="due-date ${overdue ? "overdue" : dueToday ? "today" : ""}">
          ${formatDue(item.due)}
          ${overdue ? " · Overdue" : dueToday ? " · Today" : ""}
        </span>
      </td>
    </tr>
  `;
}

// Render important jobs
function renderAttention() {
  const attentionItems = allItems
    .filter(needsAttention)
    .sort((a, b) => {
      const score = item =>
        (isOverdue(item) ? 3 : 0) +
        (item.status === "blocked" ? 2 : 0) +
        (item.priority === "urgent" ? 1 : 0);

      return score(b) - score(a) || a.due.localeCompare(b.due);
    });

  document.getElementById("attentionCount").textContent =
    `${attentionItems.length} items`;

  const container = document.getElementById("attentionList");

  if (attentionItems.length === 0) {
    container.innerHTML = `
      <p class="loading-message">No urgent work needs attention right now.</p>
    `;
    return;
  }

  container.innerHTML = attentionItems.slice(0, 6).map(item => `
    <article class="attention-item ${item.status === "blocked" ? "is-blocked" : ""}">
      <strong>${escapeHtml(item.title)}</strong>
      <small>
        ${escapeHtml(item.client)} · ${escapeHtml(item.id)}
        · ${isOverdue(item) ? "Overdue" : item.status === "blocked" ? "Blocked" : "Urgent priority"}
        · Due ${formatDue(item.due)}
      </small>
    </article>
  `).join("");
}

// Create client navigation and filter options
function setupClients() {
  const clients = [...new Set(allItems.map(item => item.client))];

  document.getElementById("subtitle").textContent =
    `${allItems.length} work items across ${clients.length} clients`;

  document.getElementById("client-links").innerHTML =
    clients.map(client => `
      <button class="nav-link client-nav" data-client="${escapeHtml(client)}">
        <span>◦</span> ${escapeHtml(client)}
      </button>
    `).join("");

  document.getElementById("clientFilter").innerHTML +=
    clients.map(client => `
      <option value="${escapeHtml(client)}">${escapeHtml(client)}</option>
    `).join("");
}

// Get filtered jobs
function getFilteredItems() {
  const search = document.getElementById("searchInput").value
    .trim().toLowerCase();

  const client = document.getElementById("clientFilter").value;
  const status = document.getElementById("statusFilter").value;
  const priority = document.getElementById("priorityFilter").value;

  return allItems.filter(item => {
    const matchesSearch = [
      item.id,
      item.title,
      item.client,
      item.brand,
      item.type,
      ...item.owners.map(initials => getOwner(initials)?.name || initials)
    ].join(" ").toLowerCase().includes(search);

    const matchesClient = !client || item.client === client;
    const matchesStatus = !status || item.status === status;
    const matchesPriority = !priority || item.priority === priority;

    let matchesView = true;

    if (currentView === "attention") {
      matchesView = needsAttention(item);
    } else if (currentView === "blocked") {
      matchesView = item.status === "blocked";
    }

    return matchesSearch &&
      matchesClient &&
      matchesStatus &&
      matchesPriority &&
      matchesView;
  });
}

// Display filtered jobs
function renderTable() {
  const filteredItems = getFilteredItems();

  document.getElementById("rows").innerHTML =
    filteredItems.map(renderRow).join("");

  document.getElementById("resultsCount").textContent =
    `${filteredItems.length} of ${allItems.length} jobs`;

  document.getElementById("emptyState").hidden =
    filteredItems.length !== 0;
}

// Refresh table when filters change
function refreshTable() {
  renderTable();
}

// Reset all filters
function clearFilters() {
  document.getElementById("searchInput").value = "";
  document.getElementById("clientFilter").value = "";
  document.getElementById("statusFilter").value = "";
  document.getElementById("priorityFilter").value = "";

  currentView = "all";
  updateNavigation();
  renderTable();
}

// Highlight active navigation item
function updateNavigation() {
  document.querySelectorAll(".sidebar-nav .nav-link").forEach(button => {
    button.classList.toggle(
      "is-active",
      button.dataset.view === currentView
    );
  });
}

// Setup sidebar navigation
function setupNavigation() {
  document.querySelectorAll(".sidebar-nav .nav-link").forEach(button => {
    button.addEventListener("click", () => {
      currentView = button.dataset.view;
      updateNavigation();
      renderTable();
    });
  });

  document.getElementById("client-links").addEventListener("click", event => {
    const button = event.target.closest("[data-client]");
    if (!button) return;

    document.getElementById("clientFilter").value = button.dataset.client;
    currentView = "all";
    updateNavigation();
    renderTable();
  });
}

// Setup dark and light themes
function setupTheme() {
  const button = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("workboard-theme") || "light";

  document.documentElement.dataset.theme = savedTheme;

  function updateButton() {
    button.textContent =
      savedTheme === "dark" ? "☀ Light mode" : "☾ Dark mode";
  }

  updateButton();

  button.addEventListener("click", () => {
    const newTheme =
      document.documentElement.dataset.theme === "dark"
        ? "light"
        : "dark";

    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem("workboard-theme", newTheme);

    button.textContent =
      newTheme === "dark" ? "☀ Light mode" : "☾ Dark mode";
  });
}

// Load JSON files and initialize dashboard
async function main() {
  try {
    const [workResponse, peopleResponse] = await Promise.all([
      fetch("data/work-items.json"),
      fetch("data/people-and-clients.json")
    ]);

    if (!workResponse.ok || !peopleResponse.ok) {
      throw new Error("Unable to load project data.");
    }

    const workData = await workResponse.json();
    const peopleData = await peopleResponse.json();

    today = workData.today;

    const params = new URLSearchParams(window.location.search);
    const demoState = params.get("state");

    if (demoState === "empty") {
      allItems = [];
    } else if (demoState === "overloaded") {
      // Repeat original 50 jobs five times for stress testing
      allItems = Array.from({ length: 5 }, () => workData.items).flat();
    } else {
      allItems = workData.items;
    }

    people = peopleData.people;

    setupClients();
    updateStats();
    renderAttention();
    setupNavigation();
    setupTheme();

    renderTable();

    document.getElementById("clearFilters")
      .addEventListener("click", clearFilters);

    document.getElementById("resetEmpty")
      .addEventListener("click", clearFilters);

    document.getElementById("searchInput")
      .addEventListener("input", refreshTable);

    document.getElementById("clientFilter")
      .addEventListener("change", refreshTable);

    document.getElementById("statusFilter")
      .addEventListener("change", refreshTable);

    document.getElementById("priorityFilter")
      .addEventListener("change", refreshTable);

  } catch (error) {
    console.error(error);

    document.getElementById("subtitle").textContent =
      "Unable to load dashboard data. Please check the JSON files and server.";

    document.getElementById("rows").innerHTML = `
      <tr>
        <td colspan="6">Something went wrong while loading data.</td>
      </tr>
    `;
  }
}

main();
