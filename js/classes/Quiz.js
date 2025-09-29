import { formData, rowData } from "../index.js";
// Importing DOM elements from index.js

class Quiz {
  constructor({ numbers, difficulty, category }) {
    this.score = 0; // Start score at 0
    this.category = category; // Save selected category
    this.difficulty = difficulty; // Save selected difficulty
    this.numbers = numbers; // Save number of questions
  }

  // Fetch questions from the API
  async getQuestions() {
    try {
      let response = await fetch(
        `https://opentdb.com/api.php?amount=${this.numbers}&category=${this.category}&difficulty=${this.difficulty}`
      );
      let data = await response.json();
      return data.results; // Return questions array
    } catch (error) {
      // Error handling (empty for now)
    }
  }

  // Hide the quiz form when the quiz starts
  hideForm() {
    formData.classList.replace("d-flex", "d-none");
  }

  // Show the final results after finishing the quiz
  showFinalResults = () => {
    rowData.innerHTML = `
        <div
            class="question shadow-lg col-lg-12  p-4 rounded-3 d-flex flex-column justify-content-center align-items-center gap-3">
        <h2 class="mb-0 text-center">
        ${
          this.score == this.numbers
            ? `Congratulations! 🎉🎉` // If all answers are correct
            : `
        Better luck next time, You answered ${this.score} out of ${this.numbers} questions!
            ` // If some answers are wrong
        }
        </h2>
            <button class="again btn btn-primary rounded-pill"><i class="bi bi-arrow-repeat"></i> Try Again</button>
        </div>
        `;

    // Add event listener to "Try Again" button to reload the page
    const againBtn = document.querySelector(".again");
    againBtn.addEventListener("click", () => {
      window.location.reload();
    });
  };
}

export default Quiz; // Export the class so it can be used in other files
