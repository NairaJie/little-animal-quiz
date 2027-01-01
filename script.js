// script.js
// The quiz logic and the four screens. All the words come from data-en.js and data-id.js.

const screenIds = ["start-screen", "quiz-screen", "loading-screen", "result-screen"];
const loadingTime = 2000; // in milliseconds, so 2 seconds
const highlightTime = 350; // how long a chosen answer glows before the next question

const fadeTime = 300; // how long a new question takes to fade in
const copiedTime = 2000; // how long the share button says "Copied!"

const confettiCount = 28;
const confettiColors = ["#FF9CC2", "#8FE0CF", "#FFD968", "#CFB9FF"];

// The question IDs in the order the user sees them. Animal and item questions take turns.
const quizOrder = [1, 9, 2, 10, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15, 8];

// ---------- Language ----------
// These four hold the words of the chosen language. setLanguage() fills them.

let uiText;
let questions;
let animals;
let items;

// "code" is "en" or "id", the official short names of the two languages.
function setLanguage(code) {
  const words = code === "id" ? indonesian : english;
  uiText = words.uiText;
  questions = words.questions;
  animals = words.animals;
  items = words.items;

  document.documentElement.lang = code; // for screen readers and translators
  document.title = uiText.title; // the name on the browser tab
  document.getElementById("language-buttons").setAttribute("aria-label", uiText.languageLabel);
  document.getElementById("english-button").setAttribute("aria-pressed", code === "en");
  document.getElementById("indonesian-button").setAttribute("aria-pressed", code === "id");

  fillFixedText();
}

// Starts in Indonesian when the browser of the visitor is set to Indonesian.
function findFirstLanguage() {
  return navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
}

// ---------- What the quiz remembers ----------
// startQuiz() resets all of these.

let currentIndex = 0; // place in quizOrder, starting from 0
let chosenTypes = {}; // question ID -> chosen type, for example { 1: "cat", 9: "letter" }
let shuffledAnswers = {}; // question ID -> its answers in shuffled order
let isMoving = false; // true during the short highlight, so extra clicks are ignored

let resultAnimal; // the animal and item of the result, such as "cat" and "letter"
let resultItem;

let copiedTimer; // the running countdown that changes "Copied!" back

// ---------- Small helpers ----------

// Puts text inside the element with this id.
function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// Shows one screen and hides the other three.
function showScreen(screenId) {
  screenIds.forEach(function (id) {
    document.getElementById(id).hidden = id !== screenId;
  });
  window.scrollTo(0, 0);

  // Move the focus to the main text of this screen. Without this, keyboard and
  // screen reader users lose their place, because the button they pressed is gone.
  document.querySelector("#" + screenId + ' [tabindex="-1"]').focus({ preventScroll: true });
}

// True when the user has asked their device for less motion.
function prefersLessMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function findQuestion(id) {
  return questions.find(function (question) {
    return question.id === id;
  });
}

// Returns a shuffled copy of a list (this method is called the Fisher-Yates shuffle).
// It walks from the last place to the first and swaps each one with a random earlier place.
function shuffle(list) {
  const copy = list.slice(); // a copy, so the data file keeps its original order
  for (let i = copy.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const saved = copy[i];
    copy[i] = copy[randomIndex];
    copy[randomIndex] = saved;
  }
  return copy;
}

// ---------- Quiz steps ----------

function startQuiz() {
  currentIndex = 0;
  chosenTypes = {};
  shuffledAnswers = {};
  isMoving = false;

  // Shuffle once here, so the order stays the same when the user goes back.
  questions.forEach(function (question) {
    shuffledAnswers[question.id] = shuffle(question.answers);
  });

  showQuestion();
}

function chooseAnswer(questionId, type) {
  if (isMoving) return;
  isMoving = true;

  // One question has one place here, so a changed answer replaces the old one.
  chosenTypes[questionId] = type;
  highlightAnswer(type);

  setTimeout(function () {
    isMoving = false;
    goToNextQuestion();
  }, highlightTime);
}

function goToNextQuestion() {
  const isLastQuestion = currentIndex === quizOrder.length - 1;
  if (isLastQuestion) {
    showLoading();
  } else {
    currentIndex = currentIndex + 1;
    showQuestion();
  }
}

function goBack() {
  if (isMoving || currentIndex === 0) return;
  currentIndex = currentIndex - 1;
  showQuestion();
}

// ---------- Scoring ----------

// Finds the winning type of one group ("animal" or "item").
function findWinner(group) {
  // The chosen types of this group, in the order the questions were shown.
  const types = quizOrder
    .filter(function (id) {
      return findQuestion(id).group === group;
    })
    .map(function (id) {
      return chosenTypes[id];
    });

  // Count the points, for example { cat: 3, puppy: 5 }.
  const scores = {};
  types.forEach(function (type) {
    scores[type] = (scores[type] || 0) + 1;
  });
  const highestScore = Math.max(...Object.values(scores));

  // Tie rule: look from the last question to the first.
  // The first type we meet that has the highest score is the winner.
  // Without a tie, only one type has that score, so this works for both cases.
  return types.reverse().find(function (type) {
    return scores[type] === highestScore;
  });
}

// ---------- Screens ----------

// Fills in the text that never changes, such as button names.
function fillFixedText() {
  setText("start-title", uiText.title);
  setText("start-intro", uiText.intro);
  setText("name-label", uiText.nameLabel);
  setText("start-button", uiText.startButton);
  setText("back-button", uiText.backButton);
  setText("loading-text", uiText.loading);
  setText("strength-label", uiText.strengthLabel);
  setText("need-label", uiText.needLabel);
  setText("feels-like-love-label", uiText.feelsLikeLoveLabel);
  setText("reminder-label", uiText.reminderLabel);
  setText("story-button", uiText.storyButton);
  setText("story-title", uiText.storyTitle);
  setText("story-share-button", uiText.storyShareButton);
  setText("story-download-link", uiText.storyDownloadButton);
  setText("story-close-button", uiText.storyCloseButton);
  setText("share-button", uiText.shareButton);
  setText("retake-button", uiText.retakeButton);
  setText("footer-note", uiText.footerNote);
}

// Shows the question at currentIndex.
function showQuestion() {
  const question = findQuestion(quizOrder[currentIndex]);
  const position = currentIndex + 1; // the number the user sees, from 1 to 15

  const progress = uiText.progress
    .replace("{current}", position)
    .replace("{total}", quizOrder.length);
  setText("progress-text", progress);

  const progressBar = document.getElementById("progress-bar");
  progressBar.max = quizOrder.length;
  progressBar.value = position;

  setText("question-text", question.text);

  const answerList = document.getElementById("answer-list");
  answerList.innerHTML = ""; // remove the previous answers

  shuffledAnswers[question.id].forEach(function (answer) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer.text;
    button.dataset.type = answer.type; // lets highlightAnswer() find this button
    button.addEventListener("click", function () {
      chooseAnswer(question.id, answer.type);
    });
    answerList.appendChild(button);
  });

  highlightAnswer(chosenTypes[question.id]); // shows the earlier answer after going back

  // There is nothing to go back to on the first question.
  document.getElementById("back-button").hidden = currentIndex === 0;

  showScreen("quiz-screen");
  fadeInQuestion();
}

function fadeInQuestion() {
  if (prefersLessMotion()) return;
  document.getElementById("question-box").animate(
    [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration: fadeTime, easing: "ease-out" }
  );
}

// Marks the answer with this type as selected, and unmarks the others.
// aria-pressed tells screen readers the same thing that the color shows.
function highlightAnswer(type) {
  document.querySelectorAll("#answer-list button").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.type === type);
  });
}

function showLoading() {
  const animalType = findWinner("animal");
  const itemType = findWinner("item");

  // Fill the result now, so its pictures can load while the user waits.
  fillResult(animalType, itemType);
  showScreen("loading-screen");

  setTimeout(function () {
    showResult(animalType);
  }, loadingTime);
}

// Puts the title together from its two halves, for example "The Cat" + "with a Letter".
function makeTitleHalves(animal, item) {
  return [
    uiText.resultTitleTop.replace("{animal}", animal.name),
    uiText.resultTitleBottom.replace("{item}", item.name),
  ];
}

// Example: fillResult("cat", "letter") prepares "The Cat with a Letter".
function fillResult(animalType, itemType) {
  resultAnimal = animalType;
  resultItem = itemType;

  const animal = animals[animalType];
  const item = items[itemType];

  const title = makeTitleHalves(animal, item).join(" ");
  const pictureDescription = uiText.resultAlt
    .replace("{animal}", animal.name.toLowerCase())
    .replace("{item}", item.name.toLowerCase());

  showGreeting();
  setText("result-title", title);
  document.getElementById("result-picture").setAttribute("aria-label", pictureDescription);
  // The file names in assets/ are the same as the type names.
  document.getElementById("animal-image").src = "assets/" + animalType + ".webp";
  document.getElementById("item-image").src = "assets/" + itemType + ".webp";
  document.getElementById("paws-image").src = "assets/" + animalType + "-paws.webp";

  setText("result-nickname", animal.nickname);
  setText("result-attachment", animal.attachmentStyle);
  setText("result-love-language", item.loveLanguage);
  setText("result-about", animal.about);
  setText("result-item-text", item.text);
  setText("result-strength", animal.strength);
  setText("result-need", animal.need);
  setText("result-feels-like-love", item.feelsLikeLove);
  setText("result-reminder", animal.reminder);
}

// Shows "Naira, you are" above the title. Without a name, the line stays hidden.
// The name is only read from the input box. It is never saved or sent anywhere.
function showGreeting() {
  const name = document.getElementById("name-input").value.trim();

  // The function form of replace() keeps symbols like "$" in a name as they are.
  const greeting = uiText.resultGreeting.replace("{name}", function () {
    return name;
  });
  setText("result-greeting", greeting);
  document.getElementById("result-greeting").hidden = name === "";
}

function showResult(animalType) {
  // style.css uses this to pick the background color of this animal.
  document.body.dataset.animal = animalType;

  showScreen("result-screen");
  dropConfetti();
}

// ---------- Confetti ----------

function dropConfetti() {
  clearConfetti();
  if (prefersLessMotion()) return;

  for (let i = 0; i < confettiCount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.background = confettiColors[i % confettiColors.length];
    heart.style.animationDelay = Math.random() * 1.2 + "s";
    heart.style.animationDuration = 2.5 + Math.random() * 1.5 + "s";

    // Each heart cleans itself up after falling.
    heart.addEventListener("animationend", function () {
      heart.remove();
    });
    document.getElementById("confetti").appendChild(heart);
  }
}

function clearConfetti() {
  document.getElementById("confetti").innerHTML = "";
}

// ---------- Share ----------

// "async" and "await" let us wait for the user to finish with the share sheet.
async function shareResult() {
  const title = document.getElementById("result-title").textContent;
  const text = uiText.shareText.replace("{result}", title);
  const link = window.location.href.split(/[?#]/)[0]; // without anything after ? or #

  if (navigator.share) {
    try {
      await navigator.share({ text: text, url: link });
      return;
    } catch (error) {
      // AbortError means the user closed the share sheet, so do nothing.
      if (error.name === "AbortError") return;
      // Any other problem: continue and copy the text instead.
    }
  }

  copyText(text + " " + link);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showCopied();
  } catch (error) {
    // Some browsers block copying. This box lets the user copy the text by hand.
    window.prompt(uiText.shareButton, text);
  }
}

function showCopied() {
  setText("share-button", uiText.copied);
  setText("share-status", uiText.copied);

  clearTimeout(copiedTimer); // restart the countdown if the user clicks again
  copiedTimer = setTimeout(function () {
    setText("share-button", uiText.shareButton);
    setText("share-status", "");
  }, copiedTime);
}

// ---------- Picture for Instagram Stories ----------
// story.js paints the picture. The code here opens the window that shows it.

async function openStory() {
  const button = document.getElementById("story-button");
  button.disabled = true;
  setText("story-button", uiText.storyMaking);

  try {
    const greetingLine = document.getElementById("result-greeting");
    const greeting = greetingLine.hidden ? "" : greetingLine.textContent;
    const picture = await paintStory(resultAnimal, resultItem, greeting);
    showStory(picture);
  } catch (error) {
    // For example: browsers don't allow this when index.html is opened as a file.
    window.alert(uiText.storyError);
  }

  button.disabled = false;
  setText("story-button", uiText.storyButton);
}

// "picture" is a PNG file in the memory of the browser.
function showStory(picture) {
  const image = document.getElementById("story-image");
  const downloadLink = document.getElementById("story-download-link");
  const shareButton = document.getElementById("story-share-button");

  URL.revokeObjectURL(image.src); // forget the previous picture
  const address = URL.createObjectURL(picture); // a temporary address for the new one
  image.src = address;
  image.alt = document.getElementById("result-title").textContent;
  downloadLink.href = address;

  // Phones can send the picture straight to apps such as Instagram.
  const file = new File([picture], downloadLink.download, { type: "image/png" });
  const canShare = navigator.canShare && navigator.canShare({ files: [file] });
  shareButton.hidden = !canShare;
  shareButton.onclick = function () {
    navigator.share({ files: [file] }).catch(function () {
      // The user closed the share sheet. The download button is still there.
    });
  };

  document.getElementById("story-window").showModal();
}

// ---------- Buttons ----------

document.getElementById("english-button").addEventListener("click", function () {
  setLanguage("en");
});
document.getElementById("indonesian-button").addEventListener("click", function () {
  setLanguage("id");
});
document.getElementById("start-form").addEventListener("submit", function (event) {
  event.preventDefault(); // a form normally reloads the page, and we don't want that
  startQuiz();
});
document.getElementById("back-button").addEventListener("click", goBack);
document.getElementById("share-button").addEventListener("click", shareResult);
document.getElementById("story-button").addEventListener("click", openStory);
document.getElementById("story-close-button").addEventListener("click", function () {
  document.getElementById("story-window").close();
});

// Also runs when the user closes the window with the Escape key.
document.getElementById("story-window").addEventListener("close", function () {
  document.getElementById("story-button").focus();
});

// Start clears the old answers and shuffles again, so this only has to show the start screen.
document.getElementById("retake-button").addEventListener("click", function () {
  clearConfetti();
  delete document.body.dataset.animal; // back to the cream background
  showScreen("start-screen");
});

setLanguage(findFirstLanguage());
