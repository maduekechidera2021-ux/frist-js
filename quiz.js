//  JavaScript Quiz Game
// Demonstrates: variables, operators, data types, strings, control flow, loops, and user input simulation.

// --- Variables of different data types ---
let score = 0;                 // number
const totalQuestions = 5;      // constant number
let replay = true;             // boolean for replay option

// --- Array of question objects (data type: object + string + boolean) ---
const questions = [
  {
    question: "1. What keyword is used to declare a variable that can change value in JavaScript?",
    answer: "let"
  },
  {
    question: "2. What data type is used to store true or false values?",
    answer: "boolean"
  },
  {
    question: "3. Which method is used to convert a string to lowercase?",
    answer: "tolowercase"
  },
  {
    question: "4. What symbol is used for strict equality comparison in JavaScript?",
    answer: "==="
  },
  {
    question: "5. True or False: 'const' variables can be reassigned later.",
    answer: "false"
  }
];

// --- Simulated user inputs (replace with prompt() if running in browser) ---
const userInputs = ["let", "Boolean", "toLowerCase", "===", "true"]; //  simulate some wrong answers

do {
  console.log(" Welcome to the JavaScript Quiz!");
  console.log("----------------------------------");

  score = 0; // reset score before replay
  let incorrect = []; // to track wrong answers

  // --- Loop through questions ---
  for (let i = 0; i < totalQuestions; i++) {
    // Simulated input (replace next line with: let userAnswer = prompt(questions[i].question);)
    let userAnswer = userInputs[i];

    console.log(questions[i].question);
    console.log("Your answer:", userAnswer);

    // --- Compare answers (case-insensitive) ---
    if (userAnswer.toLowerCase() === questions[i].answer.toLowerCase()) {
      console.log(" Correct!\n");
      score++;
    } else {
      console.log(` Incorrect! Correct answer: ${questions[i].answer}\n`);
      incorrect.push(questions[i].question);
    }
  }

  // --- Output results ---
  console.log(` You scored ${score} out of ${totalQuestions}!`);

  // --- Feedback based on score using if-else ---
  if (score === totalQuestions) {
    console.log(" Excellent! You know your JavaScript very well!");
  } else if (score >= 3) {
    console.log(" Good job! Keep practicing.");
  } else {
    console.log(" Needs improvement. Review your JavaScript basics.");
  }

  // --- Show incorrect questions ---
  if (incorrect.length > 0) {
    console.log("\n You got these questions wrong:");
    incorrect.forEach(q => console.log("- " + q));
  }

  // --- Replay option (simulate user input, or use prompt() in browser) ---
  const retryInput = "no"; // Simulated; in browser: prompt("Do you want to play again? (yes/no)")
  replay = retryInput.toLowerCase() === "yes";

  console.log("----------------------------------\n");

} while (replay);

console.log(" Thanks for playing the JavaScript Quiz!");
