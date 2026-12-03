let viewMonth = new Date(2026, 11, 1);
let selectedDate = "2026-12-01";
const iso = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
function renderSelectedDay() {
  const label = $("#selected-date-label"),
    target = $("#selected-day-tasks");
  if (!label || !target) return;
  const date = new Date(selectedDate + "T12:00:00");
  label.textContent = date.toLocaleDateString("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const tasks = taskData.filter((task) => task.date === selectedDate);
  target.innerHTML = tasks.length
    ? tasks
        .map(
          (task) =>
            `<div class="deadline-item"><div class="date-tile"><b>â†—</b><small>${task.type}</small></div><div class="deadline-info"><strong>${task.title}</strong><small>${task.course}</small></div><span class="tag">Due date</span></div>`,
        )
        .join("")
    : '<p class="empty-state">Nothing scheduled for this day. Enjoy the breathing room.</p>';
}
function renderCalendar() {
  const grid = $("#calendar-grid");
  if (!grid) return;
  const year = viewMonth.getFullYear(),
    month = viewMonth.getMonth();
  const first = new Date(year, month, 1),
    offset = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate(),
    previousCount = new Date(year, month, 0).getDate();
  $("#month-label").textContent = viewMonth.toLocaleDateString("en", {
    month: "long",
    year: "numeric",
  });
  const cells = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
    (day) => `<div class="calendar-weekday">${day}</div>`,
  );
  for (let i = 0; i < 42; i++) {
    let date,
      other = false;
    if (i < offset) {
      date = new Date(year, month - 1, previousCount - offset + i + 1);
      other = true;
    } else if (i >= offset + count) {
      date = new Date(year, month + 1, i - offset - count + 1);
      other = true;
    } else date = new Date(year, month, i - offset + 1);
    const key = iso(date),
      events = taskData.filter((task) => task.date === key);
    cells.push(
      `<button class="calendar-day ${other ? "muted-day" : ""} ${key === iso(new Date()) ? "today" : ""} ${key === selectedDate ? "selected" : ""}" data-date="${key}"><span class="day-number">${date.getDate()}</span>${events
        .slice(0, 2)
        .map(
          (task) =>
            `<span class="day-event ${task.course === "Biology" ? "blue-event" : task.course === "Chemistry" ? "ochre-event" : ""}">${task.title}</span>`,
        )
        .join("")}</button>`,
    );
  }
}
