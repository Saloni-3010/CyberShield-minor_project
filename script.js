const STORAGE_KEY = "cybershield_assessments_v1";
const $ = (id) => document.getElementById(id);
const getRecords = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};
const saveRecords = (records) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
const riskLevel = (score) =>
  score <= 4
    ? "Low"
    : score <= 9
      ? "Medium"
      : score <= 16
        ? "High"
        : "Critical";
const slug = (value) => value.toLowerCase();
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function go(view) {
  document
    .querySelectorAll(".view")
    .forEach((section) =>
      section.classList.toggle("active", section.id === view),
    );
  document
    .querySelectorAll(".nav-link")
    .forEach((link) =>
      link.classList.toggle("active", link.dataset.view === view),
    );
  const titles = {
    dashboard: "Dashboard",
    assessment: "New assessment",
    risks: "Risk register",
    guidance: "Mitigation guide",
    about: "About project",
  };
  $("page-title").textContent = titles[view] || "Dashboard";
  location.hash = view;
  if (view === "dashboard" || view === "risks") render();
}
document.querySelectorAll("[data-view]").forEach((link) =>
  link.addEventListener("click", (e) => {
    e.preventDefault();
    go(link.dataset.view);
  }),
);
document
  .querySelectorAll("[data-go]")
  .forEach((button) =>
    button.addEventListener("click", () => go(button.dataset.go)),
  );
function updateScore() {
  const likelihood = Number($("likelihood").value),
    impact = Number($("impact").value),
    score = likelihood * impact,
    level = riskLevel(score);
  $("likelihood-value").textContent = likelihood;
  $("impact-value").textContent = impact;
  $("live-score").textContent = `${score} / 25`;
  $("live-level").textContent = level.toUpperCase();
  $("live-level").className = `risk-pill ${slug(level)}`;
}
$("likelihood").addEventListener("input", updateScore);
$("impact").addEventListener("input", updateScore);
$("assessment-form").addEventListener("reset", () =>
  setTimeout(updateScore, 0),
);
$("assessment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const likelihood = Number($("likelihood").value),
    impact = Number($("impact").value),
    score = likelihood * impact;
  const record = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    business: $("business").value.trim(),
    businessType: $("business-type").value,
    threat: $("threat").value,
    asset: $("asset").value.trim(),
    description: $("description").value.trim(),
    likelihood,
    impact,
    score,
    level: riskLevel(score),
    createdAt: new Date().toISOString(),
  };
  if (!record.business || !record.asset || !record.description) return;
  const records = getRecords();
  records.unshift(record);
  saveRecords(records);
  $("assessment-form").reset();
  updateScore();
  render();
  showToast("Assessment saved successfully.");
  go("risks");
});
function dateLabel(date) {
  return new Date(date).toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
function render() {
  const records = getRecords();
  $("total-risks").textContent = records.length;
  $("critical-risks").textContent = records.filter(
    (r) => r.level === "Critical",
  ).length;
  $("high-risks").textContent = records.filter(
    (r) => r.level === "High",
  ).length;
  $("business-count").textContent = new Set(
    records.map((r) => r.business.toLowerCase()),
  ).size;
  $("recent-list").innerHTML = records.length
    ? records
        .slice(0, 4)
        .map(
          (r) =>
            `<div class="recent-row"><div><strong>${escapeHTML(r.business)} · ${escapeHTML(r.threat)}</strong><small>${dateLabel(r.createdAt)} · ${escapeHTML(r.asset)}</small></div><span class="risk-pill ${slug(r.level)}">${r.level}</span></div>`,
        )
        .join("")
    : `<div class="empty-state"><span>◈</span><strong>No assessments yet</strong><p>Create your first assessment to see results here.</p></div>`;
  const query = ($("search")?.value || "").toLowerCase(),
    filter = $("filter-level")?.value || "All";
  const shown = records.filter(
    (r) =>
      (filter === "All" || r.level === filter) &&
      `${r.business} ${r.threat} ${r.asset}`.toLowerCase().includes(query),
  );
  $("risk-table").innerHTML = shown.length
    ? shown
        .map(
          (r) =>
            `<tr><td><strong>${escapeHTML(r.business)}</strong><small>${escapeHTML(r.asset)}</small></td><td>${escapeHTML(r.threat)}</td><td>${r.likelihood}/5</td><td>${r.impact}/5</td><td><strong>${r.score}/25</strong></td><td><span class="risk-pill ${slug(r.level)}">${r.level}</span></td><td><button class="delete-btn" data-delete="${r.id}" aria-label="Delete assessment">Delete</button></td></tr>`,
        )
        .join("")
    : `<tr><td colspan="7" class="table-empty">No matching assessments found.</td></tr>`;
  document.querySelectorAll("[data-delete]").forEach((button) =>
    button.addEventListener("click", () => {
      if (!confirm("Delete this assessment record?")) return;
      saveRecords(getRecords().filter((r) => r.id !== button.dataset.delete));
      render();
      showToast("Assessment deleted.");
    }),
  );
}
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
$("search").addEventListener("input", render);
$("filter-level").addEventListener("change", render);
$("export-csv").addEventListener("click", () => {
  const records = getRecords();
  if (!records.length) return showToast("There are no records to export.");
  const columns = [
    "business",
    "businessType",
    "threat",
    "asset",
    "description",
    "likelihood",
    "impact",
    "score",
    "level",
    "createdAt",
  ];
  const csv = [
    columns.join(","),
    ...records.map((r) =>
      columns
        .map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`)
        .join(","),
    ),
  ].join("\r\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = "cybershield-risk-register.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast("CSV export started.");
});
$("year").textContent = new Date().getFullYear();
updateScore();
render();
const initial = location.hash.replace("#", "");
if (["dashboard", "assessment", "risks", "guidance", "about"].includes(initial))
  go(initial);
