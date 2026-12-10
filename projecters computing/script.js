// =========================================
// 1. VARIABLES (DOM Elements)
// =========================================
const lessonButtons = document.querySelectorAll(".lesson-btn");
const lessonTitle = document.getElementById("lessonTitle");
const lessonText = document.getElementById("lessonText");
const lessonCode = document.getElementById("lessonCode");
const loadToEditorBtn = document.getElementById("loadToEditorBtn");

const codeInput = document.getElementById("codeInput");
const codeOutput = document.getElementById("codeOutput");
const runCodeBtn = document.getElementById("runCodeBtn");

const themeBtn = document.getElementById("themeBtn");
const rsvpButtons = document.querySelectorAll(".rsvp-btn");
const joinForm = document.getElementById("joinForm");
const formMessage = document.getElementById("formMessage");

// =========================================
// 2. DATA (Lesson Content Array)
// =========================================
const lessons = [
  {
    title: "Welcome to CodeClub Community",
    text: "CodeClub is a student-run web development organization dedicated to peer mentorship, weekly coding workshops, and building clean websites using HTML, CSS, and JavaScript.",
    code: "<!DOCTYPE html>\n<html>\n<body>\n  <h1>Hello, CodeClub!</h1>\n  <p>Welcome to our student developer community.</p>\n</body>\n</html>"
  },
  {
    title: "HTML Basics & Semantic Tags",
    text: "HTML defines the structure of a webpage. Using semantic elements like <header>, <nav>, <main>, and <footer> makes your code organized and accessible.",
    code: "<header>\n  <h1>Club Announcement</h1>\n</header>\n<main>\n  <p>Workshop starts at 2:00 PM in Lab 2.</p>\n</main>"
  },
  {
    title: "CSS Layout & Box Model",
    text: "CSS controls colors, fonts, spacing, and layout. Flexbox makes it easy to place a navigation bar and sidebar next to your main content.",
    code: "<style>\n  .badge {\n    background-color: #04aa6d;\n    color: white;\n    padding: 12px;\n    border-radius: 6px;\n  }\n</style>\n<div class='badge'>Active CodeClub Member</div>"
  },
  {
    title: "JavaScript DOM & Events",
    text: "JavaScript adds interactivity to a website by listening for user clicks and updating HTML content dynamically.",
    code: "<button onclick=\"alert('Welcome to CodeClub!')\">\n  Click for Greeting\n</button>"
  }
];

// =========================================
// 3. FUNCTIONS
// =========================================

// Switch active lesson in the sidebar and main view
function showLesson(index) {
  lessonTitle.textContent = lessons[index].title;
  lessonText.textContent = lessons[index].text;
  lessonCode.textContent = lessons[index].code;

  for (let i = 0; i < lessonButtons.length; i++) {
    lessonButtons[i].classList.remove("active");
  }
  lessonButtons[index].classList.add("active");
}

// Render HTML from textarea into the iframe
function runCode() {
  codeOutput.srcdoc = codeInput.value;
}

// Toggle light and dark theme
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.textContent = "Light Mode";
  } else {
    themeBtn.textContent = "Dark Mode";
  }
}

// Toggle RSVP status on event buttons
function handleRsvp(event) {
  const button = event.target;

  if (button.textContent === "RSVP") {
    button.textContent = "Going ✓";
    button.classList.add("rsvp-done");
  } else {
    button.textContent = "RSVP";
    button.classList.remove("rsvp-done");
  }
}

// Validate and submit membership form
function joinCommunity(event) {
  event.preventDefault();

  const name = document.getElementById("memberName").value.trim();
  const email = document.getElementById("memberEmail").value.trim();
  const track = document.getElementById("memberTrack").value;

  if (name === "" || email === "") {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  formMessage.textContent = "Success! Welcome to CodeClub, " + name + " (" + track + ").";
  joinForm.reset();
}

// =========================================
// 4. EVENT LISTENERS & INITIALIZATION
// =========================================
for (let i = 0; i < lessonButtons.length; i++) {
  lessonButtons[i].addEventListener("click", function () {
    const lessonIndex = Number(this.getAttribute("data-lesson"));
    showLesson(lessonIndex);
  });
}

loadToEditorBtn.addEventListener("click", function () {
  codeInput.value = lessonCode.textContent;
  runCode();
  document.getElementById("editor-section").scrollIntoView({ behavior: "smooth" });
});

runCodeBtn.addEventListener("click", runCode);
themeBtn.addEventListener("click", toggleDarkMode);

for (let i = 0; i < rsvpButtons.length; i++) {
  rsvpButtons[i].addEventListener("click", handleRsvp);
}

joinForm.addEventListener("submit", joinCommunity);

// Run initial preview on page load
runCode();
