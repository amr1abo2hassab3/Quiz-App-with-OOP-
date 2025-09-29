import { rowData } from "../index.js";
// Import the container where questions will be displayed

class Questions {
  constructor(i, arrayQuestion, myQuiz) {
    this.index = i; // Current question index
    this.arrayQuestion = arrayQuestion; // All questions array
    this.myQuiz = myQuiz; // Reference to Quiz object
    this.difficulty = arrayQuestion[i].difficulty; // Question difficulty
    this.category = arrayQuestion[i].category; // Question category
    this.question = arrayQuestion[i].question; // Question text
    this.correct_answer = arrayQuestion[i].correct_answer; // Correct answer
    this.incorrect_answers = arrayQuestion[i].incorrect_answers; // Wrong answers
    this.allAnswers = this.randomizeAnswers(); // Mix all answers randomly
    this.isAnswered = false; // Track if the question was answered
  }

  // Display question on the page
  displayQuestion() {
    rowData.innerHTML = `
    <div
        class="question shadow-lg col-lg-6 w-100 p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3 animate__animated animate__bounceIn">
        <div class="w-100 d-flex justify-content-between">
        <span class="btn btn-category">${this.category}</span>
        <span class="fs-6 btn btn-questions"> ${this.index + 1} of ${
      this.arrayQuestion.length
    } Questions</span>
        </div>
        <h2 class="text-capitalize h4 text-center">${this.question}</h2>
        <ul class="choices w-100 list-unstyled m-0 d-flex flex-wrap text-center">
        ${this.allAnswers.map((answer) => `<li>${answer}</li>`).join("")}
        </ul>
        <h2 class="text-capitalize text-center score-color h3 fw-bold"><i class="bi bi-emoji-laughing"></i> Score:${
          this.myQuiz.score
        }</h2>
        </div>`;

    // Add event listener for each choice
    const choices = document.querySelectorAll(".choices li");
    choices.forEach((choice) =>
      choice.addEventListener("click", () => {
        this.checkAnswer(choice);
      })
    );
  }

  // Randomize answers order
  randomizeAnswers() {
    const allAnswers = [...this.incorrect_answers, this.correct_answer];
    // Shuffle using Fisher-Yates algorithm
    for (let i = allAnswers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allAnswers[i], allAnswers[j]] = [allAnswers[j], allAnswers[i]];
    }
    return allAnswers;
  }

  // Check if the selected answer is correct or wrong
  checkAnswer(answer) {
    if (!this.isAnswered) {
      this.isAnswered = true; // Prevent multiple clicks
      if (answer.innerText === this.correct_answer) {
        answer.classList.add("correct", "animate__animated", "animate__pulse");
        this.myQuiz.score++; // Increase score if correct
      } else {
        answer.classList.add("wrong", "animate__animated", "animate__shakeX");
      }
    }
    this.getNextQuestion();
  }

  // Load the next question or show results if finished
  getNextQuestion() {
    this.index++;
    if (this.index < this.arrayQuestion.length) {
      setTimeout(() => {
        const question = new Questions(
          this.index,
          this.arrayQuestion,
          this.myQuiz
        );
        console.log(question.correct_answer); // Debug: log the correct answer
        question.displayQuestion(); // Show next question
      }, 1000);
    } else {
      setTimeout(() => {
        this.myQuiz.showFinalResults(); // Show final score
      }, 1000);
    }
  }
}

export default Questions; // Export the class
