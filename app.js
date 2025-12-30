function tapFeedback(ms = 12) {
  // Android mostly. iOS Safari: will do nothing (safe).
  if (navigator.vibrate) navigator.vibrate(ms);
}

const messages = [
  "Okay okay… you pressed it 👀",
  "I just want to say...",
  "Happy New Year, Jadeybaby! 🎆",
  "I hope 2026 is soft, loud, and kind to you.",
  "I wish you nothing but the best",
  "Lots of love and warmth",
  "Because there is noone in the world who deserves it more than you",
  "And thank you",
  "For Being there for me",
  "That’s it for now 😉",
  "I love you!",
  "-Butterknife 💖",
  "Oh, and one last thing.."
];

let index = 0;

const btn = document.getElementById("cta");
const msg = document.getElementById("message");
const stage = document.getElementById("stage");
const back = document.getElementById("back");
const screen2 = document.getElementById("screen2");

function showPage2() {
  stage.classList.add("show-page-2");
  screen2.setAttribute("aria-hidden", "false");
}

function showPage1() {
btn.addEventListener("click", () => {
  tapFeedback();
  // existing Page 1 logic...
});
  stage.classList.remove("show-page-2");
  screen2.setAttribute("aria-hidden", "true");
  page2Index = -1;
next2.disabled = false;
next2.textContent = "Next";
note.textContent = "Tap “Next” 👇";
}

btn.addEventListener("click", () => {
next2.addEventListener("click", () => {
  tapFeedback();
  // existing logic...
});

prev2.addEventListener("click", () => {
  tapFeedback();
  // existing logic...
});

exit2.addEventListener("click", () => {
  tapFeedback();
  showPage1();
});

  // last message reveal Page 2
  if (index >= messages.length - 1) {
    showPage2();
    return;
  }

  // fade-out / swap / fade-in pattern
  msg.classList.add("is-changing");

  setTimeout(() => {
    index++;
    msg.textContent = messages[index];
    msg.classList.remove("is-changing");
  }, 200);
});


const page2Notes = [
  "You make life feel lighter, genuinely.",
  "I’m proud of you. Like… properly proud.",
  "May 2026 bring you calm days and loud wins.",
  "And yeah… you’re stuck with me 😌"
];

let doneTaps = 0;
const DONE_EASTER_TAPS = 5;

let page2Index = -1;

const next2 = document.getElementById("next2");
const prev2 = document.getElementById("prev2");
const exit2 = document.getElementById("exit2");
const note = document.getElementById("note");

console.log("page2 elements:", { next2, prev2, exit2, note });

function renderNoteAnimated() {
  if (page2Index === -1) {
    prev2.disabled = true;
    next2.disabled = false;
    next2.textContent = "Next";
    animateNoteSwap('Tap “Next” 👇');
    return;
  }

  prev2.disabled = (page2Index === 0);

  if (page2Index === page2Notes.length - 1) {
    next2.textContent = "Done 💖";
  } else {
    next2.textContent = "Next";
  }

  animateNoteSwap(page2Notes[page2Index]);
}



function animateNoteSwap(newText) {
  note.classList.add("is-changing");
  setTimeout(() => {
    note.textContent = newText;
    note.classList.remove("is-changing");
  }, 180);
}

function renderNoteAnimated() {
  // same logic as renderNote but animated text swap
  if (page2Index === -1) {
    prev2.disabled = true;
    next2.disabled = false;
    next2.textContent = "Next";
    animateNoteSwap('Tap “Next” 👇');
    return;
  }

  prev2.disabled = (page2Index === 0);
  if (page2Index === page2Notes.length - 1) {
    next2.textContent = "Done 💖";
  } else {
    next2.textContent = "Next";
  }

  animateNoteSwap(page2Notes[page2Index]);
}

function handleDone() {
  doneTaps++;

  if (doneTaps >= DONE_EASTER_TAPS) {
    animateNoteSwap("🧠 Developer mode unlocked.\nBonus message: you’re genuinely my favourite human to vibe with 💖");
    return;
  }

  animateNoteSwap("That’s all from me 💖\nHappy New Year, Jade.");
}

prev2.addEventListener("click", () => {
  if (page2Index > 0) {
    page2Index--;
    renderNoteAnimated();          // already correct
  } else if (page2Index === 0) {
    page2Index = -1;               // go back to the "Tap Next" state
    renderNoteAnimated();
  }
});


// Call once when Page 2 first opens (or on load)
renderNoteAnimated();

next2.addEventListener("click", () => {
  console.log("NEXT2 CLICKED", { page2Index });
  if (page2Index < page2Notes.length - 1) {
    page2Index++;
    renderNoteAnimated();
  } else {
    handleDone();
  }
});

prev2.addEventListener("click", () => {
  console.log("PREV2 CLICKED", { page2Index });
  doneTaps = 0;
  if (page2Index > 0) {
    page2Index--;
    renderNoteAnimated();
  } else if (page2Index === 0) {
    page2Index = -1;
    renderNoteAnimated();
  }
});

exit2.addEventListener("click", () => {
  console.log("EXIT2 CLICKED");
  doneTaps = 0;
  showPage1();
});


