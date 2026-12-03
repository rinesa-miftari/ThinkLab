grid.innerHTML = cells.join("");
renderSelectedDay();

$("#calendar-grid")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (button) {
    selectedDate = button.dataset.date;
    renderCalendar();
  }
});
$("#prev-month")?.addEventListener("click", () => {
  viewMonth.setMonth(viewMonth.getMonth() - 1);
  renderCalendar();
});
$("#next-month")?.addEventListener("click", () => {
  viewMonth.setMonth(viewMonth.getMonth() + 1);
  renderCalendar();
});
$("#today-month")?.addEventListener("click", () => {
  const now = new Date();
  viewMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  selectedDate = iso(now);
  renderCalendar();
});
renderCalendar();

const starterNotes = [
  {
    title: "Linear equations â€” key ideas",
    course: "Mathematics",
    body: "Keep both sides balanced. Whatever operation is applied to one side must also be applied to the other.",
    date: "Dec 1, 2026",
  },
  {
    title: "The cell: quick summary",
    course: "Biology",
    body: "The cell membrane controls what enters and leaves. The nucleus contains genetic information.",
    date: "Nov 29, 2026",
  },
  {
    title: "Chemical bonding",
    course: "Chemistry",
    body: "Ionic bonds involve electron transfer; covalent bonds involve sharing electrons.",
    date: "Nov 27, 2026",
  },
];
