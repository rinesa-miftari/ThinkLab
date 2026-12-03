$("#note-search")?.addEventListener("input", renderNotes);
$$("[data-note-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    $$("[data-note-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    noteFilter = button.dataset.noteFilter;
    renderNotes();
  }),
);
$("#add-note")?.addEventListener("click", () => {
  const title = prompt("Note title:");
  if (!title?.trim()) return;
  const course = prompt(
    "Subject (Mathematics, Biology, Chemistry, History, Computer Science, or Other):",
    "Other",
  );
  if (!course?.trim()) return;
  const body = prompt("Write your note:");
  if (!body?.trim()) return;
  notes.unshift({
    title: title.trim(),
    course: course.trim(),
    body: body.trim(),
    date: new Date().toLocaleDateString("en", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
  });
  localStorage.setItem("thinklab-notes", JSON.stringify(notes));
  renderNotes();
});
renderNotes();

$("#add-course")?.addEventListener("click", () => {
  const name = prompt("What is the course name?");
  if (!name?.trim()) return;
  const card = document.createElement("article");
  card.className = "course-card";
  card.innerHTML = `<span class="course-icon green-bg">âœ³</span><h3>${escapeHTML(name.trim())}</h3><p>A new subject in your learning library</p><div class="progress-meta"><span>0 of 20 lessons</span><b>0%</b></div><div class="progress-track"><div class="progress-fill" style="width:0%"></div></div>`;
  $("#all-course-grid")?.prepend(card);
});

$("#add-task")?.addEventListener("click", () => {
  const title = prompt("Task or assignment name:");
  if (!title?.trim()) return;
  const date = prompt("Due date (YYYY-MM-DD):", "2026-12-20");
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    return alert("Please use YYYY-MM-DD format.");
  const course = prompt("Course name:", "Mathematics") || "Other";
  taskData.push({ title: title.trim(), course, date, type: "Assignment" });
  selectedDate = date;
  viewMonth = new Date(date + "T12:00:00");
  renderCalendar();
});
