// Brick 1: The questions and answers (stored in an array)
// Each item is an object with a question and an answer.
// Answers are written in lowercase so they match easily.
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "What is 2 + 2?", answer: "4" },
  { question: "Which language runs in the browser?", answer: "javascript" },
  { question: "What color do you get by mixing red and white?", answer: "pink" },
  { question: "How many days are in a week?", answer: "7" },
  { question: "What is the opposite of hot?", answer: "cold" }
];

// Brick 2: The function that runs the whole quiz
function runQuiz() {
  // Brick 3: Start the score at zero
  let score = 0;

  // Brick 4: Loop through every question one by one
  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];

    // Brick 5: Ask the user and store their answer
    const userAnswer = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" +
      currentQuestion.question
    );

    // If the user pressed Cancel, stop the quiz safely
    if (userAnswer === null) {
      alert("Quiz cancelled.");
      return;
    }

    // Brick 6: Clean up the answer (lowercase and remove extra spaces)
    const cleanedAnswer = userAnswer.toLowerCase().trim();

    // Brick 7: Check the answer with an if-else
    if (cleanedAnswer === currentQuestion.answer) {
      score = score + 1;
      // Brick 8: Feedback for a correct answer
      alert("Correct! 🎉");
    } else {
      // Brick 8: Feedback for a wrong answer, showing the right one
      alert("Wrong! The correct answer is: " + currentQuestion.answer);
    }
  }

  // Brick 9: Show the final score
  alert("Quiz finished! Your score: " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + " / " + quizQuestions.length);
}

// Brick 10: Start the quiz
runQuiz();