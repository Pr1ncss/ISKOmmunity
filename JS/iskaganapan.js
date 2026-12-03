(() => {
  const calendar = document.getElementById("calendar-grid");
  const dateLabel = document.getElementById("today-date");
  const manilaDate = new Intl.DateTimeFormat("en-PH", {
    timeZone: "Asia/Manila", year: "numeric", month: "numeric", day: "numeric"
  });
  let lastRender;

  function renderCalendar() {
    const parts = Object.fromEntries(manilaDate.formatToParts(new Date()).map(({ type, value }) => [type, Number(value)]));
    const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
    const locale = document.documentElement.lang === "fil" ? "fil-PH" : "en-PH";
    const key = date.toISOString().slice(0, 10);
    if (lastRender === key + locale) return;
    lastRender = key + locale;
    dateLabel.dateTime = key;
    dateLabel.textContent = new Intl.DateTimeFormat(locale, { dateStyle: "full", timeZone: "UTC" }).format(date);
    calendar.caption.textContent = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(date);

    const head = document.createElement("tr");
    const weekdays = locale === "fil-PH" ? ["Li", "Lu", "Ma", "Mi", "Hu", "Bi", "Sa"] : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    for (const name of weekdays) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.textContent = name;
      head.append(cell);
    }
    calendar.tHead.replaceChildren(head);

    const first = new Date(Date.UTC(parts.year, parts.month - 1, 1)).getUTCDay();
    const days = new Date(Date.UTC(parts.year, parts.month, 0)).getUTCDate();
    const rows = [];
    for (let index = 0; index < Math.ceil((first + days) / 7); index += 1) {
      const row = document.createElement("tr");
      for (let column = 0; column < 7; column += 1) {
        const day = index * 7 + column - first + 1;
        const cell = document.createElement("td");
        if (day >= 1 && day <= days) cell.textContent = day;
        if (day === parts.day) cell.setAttribute("aria-current", "date");
        row.append(cell);
      }
      rows.push(row);
    }
    calendar.tBodies[0].replaceChildren(...rows);
  }

  renderCalendar();
  document.addEventListener("interface-language-change", renderCalendar);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) renderCalendar(); });
  window.addEventListener("pageshow", renderCalendar);
  setInterval(renderCalendar, 30000);
})();

const eventSearch = document.getElementById("section-search");
const eventSearchStatus = document.getElementById("event-search-status");
const eventDays = document.querySelectorAll(".agenda .day");
function filterEvents() {
  const query = eventSearch.value.trim().toLowerCase();
  let matches = 0;
  for (const day of eventDays) {
    const date = day.querySelector("h3").textContent.toLowerCase();
    const events = Array.from(day.querySelectorAll("li"));
    for (const event of events) {
      event.hidden = !(date + " " + event.textContent.toLowerCase()).includes(query);
      if (!event.hidden) matches += 1;
    }
    day.hidden = events.every((event) => event.hidden);
  }
  eventSearchStatus.hidden = matches > 0;
}
eventSearch.addEventListener("input", filterEvents);
eventSearch.form.addEventListener("submit", (event) => {
  event.preventDefault();
  filterEvents();
});

function loadPlannerList(key, fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) return saved;
  } catch {
    // Use the default list if storage is unavailable.
  }
  return fallback;
}

function savePlannerList(key, entries) {
  try {
    localStorage.setItem(key, JSON.stringify(entries));
  } catch {
    // Edits remain available on the current page.
  }
}

const taskKey = "iskommunity.eventTasks";
const savedTasks = loadPlannerList(taskKey, []);
const tasks = [];
for (const [index, saved] of savedTasks.entries()) {
  // Older checklists stored alternating checkbox states and task names.
  if (typeof saved === "string" && saved.trim()) {
    tasks.push({ text: saved.slice(0, 120), done: savedTasks[index - 1] === true });
  } else if (saved && typeof saved.text === "string") {
    tasks.push(saved);
  }
}

const taskForm = document.querySelector("#task-form");
const taskInput = taskForm.elements.namedItem("task");
const todoList = document.querySelector(".todo-list");
const taskTemplate = document.querySelector("#task-template");

function appendTask(task) {
  const row = taskTemplate.content.firstElementChild.cloneNode(true);
  const [checkbox, name] = row.querySelectorAll("input");
  checkbox.checked = task.done;
  name.value = task.text;
  checkbox.addEventListener("change", () => {
    task.done = checkbox.checked;
    savePlannerList(taskKey, tasks);
  });
  name.addEventListener("input", () => {
    task.text = name.value;
    savePlannerList(taskKey, tasks);
  });
  row.querySelector("button").addEventListener("click", () => {
    tasks.splice(tasks.indexOf(task), 1);
    row.remove();
    savePlannerList(taskKey, tasks);
    taskInput.focus();
  });
  todoList.append(row);
}

tasks.forEach(appendTask);
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  const task = { text, done: false };
  tasks.push(task);
  appendTask(task);
  savePlannerList(taskKey, tasks);
  taskForm.reset();
  taskInput.focus();
});

const classKey = "iskommunity.classSchedule";
const classes = loadPlannerList(classKey, [
  { name: "Introduction to Programming", date: "2026-12-03", start: "09:00", end: "10:30" },
  { name: "Business Communication", date: "2026-12-03", start: "13:00", end: "14:30" },
  { name: "Engineering Mathematics", date: "2026-12-03", start: "15:00", end: "16:30" }
]);
const classList = document.querySelector(".class-list");
const classTemplate = document.querySelector("#class-template");
const addClassButton = document.querySelector("#add-class");

function appendClass(entry) {
  const row = classTemplate.content.firstElementChild.cloneNode(true);
  const fields = row.querySelectorAll("input");
  for (const field of fields) {
    field.value = entry[field.name];
    field.addEventListener("input", () => {
      entry[field.name] = field.value;
      savePlannerList(classKey, classes);
    });
  }
  row.querySelector("button").addEventListener("click", () => {
    classes.splice(classes.indexOf(entry), 1);
    row.remove();
    savePlannerList(classKey, classes);
    addClassButton.focus();
  });
  classList.append(row);
  return fields[0];
}

classes.forEach(appendClass);
addClassButton.addEventListener("click", () => {
  const entry = { name: "", date: "", start: "", end: "" };
  classes.push(entry);
  appendClass(entry).focus();
  savePlannerList(classKey, classes);
});
