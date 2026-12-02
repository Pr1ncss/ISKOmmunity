(() => {
  const monthSelect = document.querySelector("#month-select");
  const yearSelect = document.querySelector("#year-select");
  const calendarGrid = document.querySelector("#calendar-grid");
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let selectedDate = new Date(2026, 8, 21);
  let rangeStart = new Date(2026, 8, 21);
  let rangeEnd = new Date(2026, 8, 23);

  for (let year = 2020; year <= 2035; year += 1) {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    if (year === selectedDate.getFullYear()) option.selected = true;
    yearSelect.append(option);
  }

  const setYear = (year) => {
    const value = String(year);
    if (!Array.from(yearSelect.options).some((option) => option.value === value)) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      yearSelect.append(option);
    }
    yearSelect.value = value;
  };

  const renderCalendar = () => {
    const month = Number(monthSelect.value);
    const year = Number(yearSelect.value);
    const filipino = document.documentElement.lang === "fil";
    const locale = filipino ? "fil-PH" : "en-PH";
    const monthShort = new Intl.DateTimeFormat(locale, { month: "short" });
    const monthYear = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
    const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "long" });
    for (const option of monthSelect.options) {
      const index = Number(option.value);
      option.textContent = filipino ? monthShort.format(new Date(year, index, 1)) : monthNames[index];
    }
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const visibleMonth = monthYear.format(new Date(year, month, 1));
    document.querySelector(".calendar").setAttribute("aria-label", filipino ? "Kalendaryo ng " + visibleMonth : visibleMonth + " calendar");
    calendarGrid.replaceChildren();

    const weekdays = filipino ? ["Li", "Lu", "Ma", "Mi", "Hu", "Bi", "Sa"] : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    weekdays.forEach((weekday) => {
      const label = document.createElement("span");
      label.className = "weekday";
      label.setAttribute("role", "columnheader");
      label.textContent = weekday;
      calendarGrid.append(label);
    });

    const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    for (let index = 0; index < totalCells; index += 1) {
      const offset = index - firstWeekday + 1;
      const dayDate = new Date(year, month, offset);
      const isCurrentMonth = offset > 0 && offset <= daysInMonth;
      if (offset <= 0) {
        const emptyCell = document.createElement("span");
        emptyCell.className = "calendar-day outside-month";
        emptyCell.setAttribute("role", "gridcell");
        emptyCell.setAttribute("aria-hidden", "true");
        calendarGrid.append(emptyCell);
        continue;
      }
      const dayNumber = isCurrentMonth ? offset : offset - daysInMonth;
      const button = document.createElement("button");
      const timestamp = new Date(year, month, offset).setHours(0, 0, 0, 0);
      const startTimestamp = rangeStart.getTime();
      const endTimestamp = rangeEnd.getTime();
      const selectedTimestamp = selectedDate.getTime();
      button.type = "button";
      button.className = "calendar-day";
      button.setAttribute("role", "gridcell");
      button.textContent = String(dayNumber);
      if (!isCurrentMonth) button.classList.add("outside-month");
      if (timestamp >= startTimestamp && timestamp <= endTimestamp && isCurrentMonth) button.classList.add("in-range");
      if (isCurrentMonth && (timestamp === startTimestamp || timestamp === endTimestamp)) {
        button.classList.add("range-endpoint");
      }
      if (timestamp === selectedTimestamp) {
        button.classList.add("selected");
        button.setAttribute("aria-pressed", "true");
      } else {
        button.setAttribute("aria-pressed", "false");
      }
      button.setAttribute("aria-label", dateLabel.format(dayDate));
      button.addEventListener("click", () => {
        if (!isCurrentMonth) {
          monthSelect.value = String(dayDate.getMonth());
          setYear(dayDate.getFullYear());
        }
        selectedDate = new Date(dayDate.getFullYear(), dayDate.getMonth(), dayDate.getDate());
        rangeStart = selectedDate;
        rangeEnd = selectedDate;
        renderCalendar();
      });
      calendarGrid.append(button);
    }
  };

  const changeMonth = (amount) => {
    const date = new Date(Number(yearSelect.value), Number(monthSelect.value) + amount, 1);
    monthSelect.value = String(date.getMonth());
    setYear(date.getFullYear());
    renderCalendar();
  };

  document.querySelector("#previous-month").addEventListener("click", () => changeMonth(-1));
  document.querySelector("#next-month").addEventListener("click", () => changeMonth(1));
  monthSelect.addEventListener("change", renderCalendar);
  yearSelect.addEventListener("change", renderCalendar);
  document.addEventListener("interface-language-change", renderCalendar);
  renderCalendar();
})();

const eventSearch = document.getElementById("header-search");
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
  { name: "Introduction to Programming", date: "2026-09-21", start: "09:00", end: "10:30" },
  { name: "Business Communication", date: "2026-09-21", start: "13:00", end: "14:30" },
  { name: "Engineering Mathematics", date: "2026-09-21", start: "15:00", end: "16:30" }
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
