const problemSearch = document.getElementById("problemSearch");
const problemCards = document.querySelectorAll("#problems .cards .card");

if (problemSearch) {
  problemSearch.addEventListener("input", function () {
    const searchValue = problemSearch.value.toLowerCase().trim();

    problemCards.forEach(function (card) {
      const cardText = card.textContent.toLowerCase();

      card.style.display = cardText.includes(searchValue)
        ? ""
        : "none";
    });
  });
}
// IDEA GENERATOR

const generateBtn = document.getElementById("generateBtn");

if (generateBtn) {
  generateBtn.addEventListener("click", function () {
    const category = document.getElementById("category").value;
    const result = document.getElementById("ideaResult");

    if (category === "") {
      result.textContent = "Please select a category first!";
      return;
    }

    let solution = "";

    if (category === "Education") {
      solution = "Create a smart study planner to organize notes, tasks and reminders.";
    } else if (category === "Environment") {
      solution = "Develop a smart waste sorting system to encourage recycling.";
    } else if (category === "Technology") {
      solution = "Design a simple digital tool that helps people manage daily tasks.";
    } else if (category === "Daily Life") {
      solution = "Create a smart home organizer to simplify everyday activities.";
    }

    result.innerHTML = `
      <h3>Your Generated Idea ✨</h3>
      <p><strong>Category:</strong> ${category}</p>
      <p><strong>Possible Solution:</strong> ${solution}</p>
      <p><strong>Next Step:</strong> Create a small prototype and test your idea.</p>
    `;
  });
}
// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  window.addEventListener("scroll", function () {
    backToTop.style.display =
      window.scrollY > 300 ? "block" : "none";
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
// RANDOM INNOVATION CHALLENGE

const challengeText = document.getElementById("challengeText");
const newChallengeBtn = document.getElementById("newChallenge");

const challenges = [
  "How can you reduce plastic usage in everyday life?",
  "Create an idea to help students manage their study time.",
  "How can technology make public transport easier?",
  "Design a solution to reduce food waste.",
  "How can you make your neighbourhood cleaner?",
  "Create an idea to help people save electricity."
];

if (newChallengeBtn && challengeText) {
  newChallengeBtn.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * challenges.length);
    challengeText.textContent = challenges[randomIndex];
  });
}
// PROTOTYPE GALLERY

const prototypeCards = document.querySelectorAll(".prototype-card");
const prototypeDetails = document.getElementById("prototypeDetails");

const prototypeInfo = {
  study: "A smart study planner that helps students organize notes, tasks and study schedules.",
  eco: "An eco-friendly waste management idea that encourages recycling and reduces pollution.",
  focus: "A productivity tool designed to improve concentration and manage daily activities."
};

prototypeCards.forEach(function (card) {
  card.addEventListener("click", function () {
    const type = card.getAttribute("data-prototype");

    if (prototypeDetails && prototypeInfo[type]) {
      prototypeDetails.innerHTML = `
        <h3>Prototype Details ✨</h3>
        <p>${prototypeInfo[type]}</p>
      `;
    }
  });
});
// LIVE CHARACTER COUNTER

const ideaTextarea = document.querySelector("#ideaForm textarea");

if (ideaTextarea) {
  const charCount = document.createElement("p");
  charCount.id = "charCount";
  charCount.textContent = "Characters: 0";

  ideaTextarea.insertAdjacentElement("afterend", charCount);

  ideaTextarea.addEventListener("input", function () {
    charCount.textContent = "Characters: " + ideaTextarea.value.length;
  });
}
// CUSTOM FORM VALIDATION


// CUSTOM FORM VALIDATION

const ideaForm = document.getElementById("ideaForm");

if (ideaForm) {
  ideaForm.addEventListener("submit", function (event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const title = document.getElementById("title").value.trim();
    const problem = document.getElementById("problem").value.trim();
    const solution = document.getElementById("solution").value.trim();

    if (!name || !email || !title || !problem || !solution) {
      event.preventDefault();
      alert("Please fill in all fields before submitting!");
    }
  });
}
// LOADING SCREEN

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(function () {
      loader.style.display = "none";
    }, 1500);
  }
});
// ALWAYS START FROM HOME ON REFRESH

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", function () {
  window.scrollTo(0, 0);
});

// DARK / LIGHT MODE TOGGLE

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      themeToggle.textContent = "🌙 Dark Mode";
    } else {
      themeToggle.textContent = "☀️ Light Mode";
    }
  });
}