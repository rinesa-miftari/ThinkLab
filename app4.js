let notes =
  JSON.parse(localStorage.getItem("thinklab-notes") || "null") || starterNotes;
let noteFilter = "All";
function renderNotes() {
  const grid = $("#notes-grid");
  if (!grid) return;
  const query = ($("#note-search")?.value || "").toLowerCase();
  const visible = notes.filter(
    (note) =>
      (noteFilter === "All" ||
        (noteFilter === "Other"
          ? !["Mathematics", "Biology", "Chemistry"].includes(note.course)
          : note.course === noteFilter)) &&
      (note.title + note.body + note.course).toLowerCase().includes(query),
  );
  $("#note-count").textContent = notes.length;
  grid.innerHTML = visible.length
    ? visible
        .map(
          (note) =>
            `<article class="note-card"><span class="note-subject">${escapeHTML(note.course)}</span><h3>${escapeHTML(note.title)}</h3><p>${escapeHTML(note.body)}</p><small>${escapeHTML(note.date)}</small></article>`,
        )
        .join("")
    : '<p class="empty-state">No notes here yet. Create one to get started.</p>';
}
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
}
