// ===============================
// CLI TRIVIA GAME
// ===============================

const readline = require("readline");

// Create CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ===============================
// TRIVIA DATA (Array of Objects)
// ===============================
const questions = [
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Method", "Digital Ordinance Model", "Document Order Map"],
    answer: 0,
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: 2,
  },
  {
    question: "Which method is used to iterate over an array?",
    options: ["forLoop()", "iterate()", "map()", "loopArray()"],
    answer: 2,
  },
  {
    question: "What does setTimeout do?",
    options: [
      "Repeats code forever",
      "Executes code after a delay",
      "Stops execution",
      "Creates a loop",
    ],
    answer: 1,
  },
];

// ===============================
// GAME STATE
// ===============================
let currentQuestionIndex = 0;
let score = 0;
let timer;
const TIME_LIMIT = 10; // seconds per question

// ===============================
// START GAME
// ===============================
function startGame() {
  console.clear();
  console.log("🎯 Welcome to the JavaScript Trivia Game!");
  console.log("You have 10 seconds per question.");
  console.log("-----------------------------------\n");

  askQuestion();
}

// ===============================
// ASK QUESTION
// ===============================
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const currentQuestion = questions[currentQuestionIndex];

  console.log(`Question ${currentQuestionIndex + 1}:`);
  console.log(currentQuestion.question);

  // Array iteration using map()
  currentQuestion.options.map((option, index) => {
    console.log(`${index + 1}. ${option}`);
  });

  startTimer();

  rl.question("\nYour answer (1-4): ", (input) => {
    clearTimeout(timer);
    checkAnswer(input);
  });
}

// ===============================
// TIMER FUNCTION
// ===============================
function startTimer() {
  timer = setTimeout(() => {
    console.log("\n⏰ Time's up!");
    nextQuestion();
  }, TIME_LIMIT * 1000);
}

// ===============================
// CHECK ANSWER
// ===============================
function checkAnswer(input) {
  const userAnswer = parseInt(input) - 1;
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (userAnswer === correctAnswer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log("❌ Incorrect!");
    console.log(
      `Correct answer: ${
        questions[currentQuestionIndex].options[correctAnswer]
      }`
    );
  }

  nextQuestion();
}

// ===============================
// NEXT QUESTION
// ===============================
function nextQuestion() {
  currentQuestionIndex++;
  console.log("\n-----------------------------------\n");

  setTimeout(askQuestion, 1000);
}

// ===============================
// END GAME
// ===============================
function endGame() {
  console.log("🎉 Game Over!");
  console.log(`Your final score: ${score}/${questions.length}`);

  // Array iteration using reduce()
  const percentage =
    (score / questions.length) * 100;

  console.log(`Score Percentage: ${percentage}%`);

  rl.close();
}

// ===============================
// RUN GAME
// ===============================
startGame();