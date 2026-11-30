const questions = [
  { text: "Which keyword declares a constant?", options: ["var", "let", "const", "static"], answer: 2 },
  { text: "Which method adds an item to the end of an array?", options: ["push()", "pop()", "shift()", "add()"], answer: 0 },
  { text: "What does DOM stand for?", options: ["Data Object Model", "Document Object Model", "Display Order Map", "Digital Object Method"], answer: 1 },
  { text: "Which symbol is used for strict equality?", options: ["=", "==", "===", "=>"], answer: 2 },
  { text: "Which HTML tag links a JavaScript file?", options: ["<js>", "<link>", "<script>", "<code>"], answer: 2 },
];

let current = 0;
let score = 0;
let answered = false;

const $ = (id) => document.getElementById(id);

function showQuestion() {
  answered = false;
  $("next").disabled = true;
  $("next").textContent = current === questions.length - 1 ? "Finish" : "Next";

  const q = questions[current];
  $("progress").textContent = `Question ${current + 1} of ${questions.length}`;
  $("question").textContent = q.text;
  $("options").innerHTML = "";

  q.options.forEach((text, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = text;
    button.addEventListener("click", () => choose(index));
    $("options").appendChild(button);
  });
}

function choose(index) {
  if (answered) return;
  answered = true;

  const correct = questions[current].answer;
  const buttons = document.querySelectorAll(".option");

  buttons[correct].classList.add("correct");
  if (index === correct) {
    score++;
  } else {
    buttons[index].classList.add("wrong");
  }
  $("next").disabled = false;
}

function showResult() {
  $("quiz").classList.add("hidden");
  $("result").classList.remove("hidden");
  $("score").textContent = `${score} out of ${questions.length}`;
}

$("next").addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

$("restart").addEventListener("click", () => {
  current = 0;
  score = 0;
  $("result").classList.add("hidden");
  $("quiz").classList.remove("hidden");
  showQuestion();
});

showQuestion();