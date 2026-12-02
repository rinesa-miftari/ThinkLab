const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const slides = [
  {
    kicker: "YOUR LEARNING SPACE",
    title: "Curiosity looks<br>good on you.",
    text: "Pick up where you left off or discover something new today.",
    caption: "STAY CURIOUS",
  },
  {
    kicker: "ONE STEP AT A TIME",
    title: "Small steps make<br>real progress.",
    text: "A little focused effort today can make tomorrow easier.",
    caption: "KEEP GROWING",
  },
  {
    kicker: "LEARN TOGETHER",
    title: "Good ideas grow<br>when shared.",
    text: "Ask questions, exchange notes, and learn alongside others.",
    caption: "SHARE IDEAS",
  },
];
let slideIndex = 0;
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  const slide = slides[slideIndex];
  if ($("#slide-kicker")) {
    $("#slide-kicker").textContent = slide.kicker;
    $("#slide-title").innerHTML = slide.title;
    $("#slide-text").textContent = slide.text;
    $("#slide-count").textContent = `0${slideIndex + 1} / 03`;
    $(".art-caption").textContent = slide.caption;
  }
}
$("#slide-prev")?.addEventListener("click", () => showSlide(slideIndex - 1));
$("#slide-next")?.addEventListener("click", () => showSlide(slideIndex + 1));

if ($("#today-label"))
  $("#today-label").textContent = new Date()
    .toLocaleDateString("en", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
    .toUpperCase();

const courseSearch = $("#course-search");
const courseGrid = $("#all-course-grid");
function filterCourses() {
  if (!courseGrid) return;
  const term = (courseSearch?.value || "").toLowerCase();
  const active = $(".chip.active")?.dataset.filter || "All";
  $$(".course-card", courseGrid).forEach((card) => {
    const text = card.textContent.toLowerCase();
    const isScience = /mathematics|biology|chemistry|physics/.test(text);
    const isHumanities = /history|languages/.test(text);
    const isTechnology = /computer science|technology/.test(text);
    const categoryMatch =
      active === "All" ||
      (active === "Science" && isScience) ||
      (active === "Humanities" && isHumanities) ||
      (active === "Technology" && isTechnology);
    card.hidden = !text.includes(term) || !categoryMatch;
  });
}
courseSearch?.addEventListener("input", filterCourses);
$$(".chip").forEach((button) =>
  button.addEventListener("click", () => {
    $$(".chip").forEach((chip) => chip.classList.remove("active"));
    button.classList.add("active");
    filterCourses();
  }),
);

$$("[data-discussion-filter]").forEach((button) =>
  button.addEventListener("click", () => {
    $$("[data-discussion-filter]").forEach((item) =>
      item.classList.remove("active"),
    );
    button.classList.add("active");
    const list = $("#discussion-list");
    if (!list) return;
    const cards = $$(".discussion-item", list);
    cards.forEach((card, index) => {
      const unanswered = card.textContent.includes("0 replies");
      card.hidden =
        button.dataset.discussionFilter === "Unanswered" ? !unanswered : false;
    });
  }),
);
if (button.dataset.discussionFilter === "Popular")
  cards
    .sort(
      (a, b) =>
        parseInt(b.textContent.match(/â™¡\s*(\d+)/)?.[1] || 0) -
        parseInt(a.textContent.match(/â™¡\s*(\d+)/)?.[1] || 0),
    )
    .forEach((card) => list.append(card));

const taskData = [
  {
    title: "Practice: Linear equations",
    course: "Mathematics",
    date: "2026-12-05",
    type: "Assignment",
  },
  {
    title: "Cell structure worksheet",
    course: "Biology",
    date: "2026-12-08",
    type: "Homework",
  },
  {
    title: "Chemical bonds quiz",
    course: "Chemistry",
    date: "2026-12-10",
    type: "Quiz",
  },
  {
    title: "Java fundamentals project",
    course: "Computer Science",
    date: "2026-12-12",
    type: "Project",
  },
  {
    title: "Modern era reading notes",
    course: "History",
    date: "2026-12-18",
    type: "Reading",
  },
];
