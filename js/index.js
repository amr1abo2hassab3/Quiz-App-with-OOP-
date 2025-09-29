// Import the Quiz and Questions classes
import Quiz from "./classes/Quiz.js";
import Questions from "./classes/Questions.js";

// DOM elements selection
const categoryInput = document.getElementById("categoryMenu"); // dropdown for category
const difficultyInput = document.getElementById("difficultyOptions"); // dropdown for difficulty
const numberInput = document.getElementById("questionsNumber"); // input for number of questions
const btnStart = document.getElementById("startQuiz"); // start button
export const formData = document.getElementById("quizOptions"); // quiz form container
export const rowData = document.getElementById("rowData"); // container to display questions

// Add event listener to start button
if (btnStart) {
  btnStart.addEventListener("click", async function () {
    // Get user input values
    const values = {
      category: categoryInput.value,
      difficulty: difficultyInput.value,
      numbers: numberInput.value,
    };

    // Create a new quiz with the selected options
    const myQuiz = new Quiz(values);

    // Fetch questions from API
    const AllQuestions = await myQuiz.getQuestions();

    // Hide the quiz form after starting
    myQuiz.hideForm();

    // Create the first question (index 0)
    const question = new Questions(0, AllQuestions, myQuiz);

    // Display the question on the page
    question.displayQuestion();

    // Log the correct answer (for debugging) => to check 😁
    console.log(question.correct_answer);
  });
}
