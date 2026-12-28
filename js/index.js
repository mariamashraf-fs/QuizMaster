/**
- ============================================
- MAIN ENTRY POINT (index.js)
- ============================================
- 
- This file is the starting point of your application.
- It handles:
- - Getting DOM elements
- - Form validation
- - Starting the quiz
- - Loading/error states
- 
- DOM ELEMENTS TO GET:
- - quizOptionsForm: #quizOptions
- - playerNameInput: #playerName
- - categoryInput: #categoryMenu
- - difficultyOptions: #difficultyOptions
- - questionsNumber: #questionsNumber
- - startQuizBtn: #startQuiz
- - questionsContainer: .questions-container
- 
- FUNCTIONS TO IMPLEMENT:
- - showLoading() - Display loading spinner
- - hideLoading() - Remove loading spinner
- - showError(message) - Display error card
- - validateForm() - Check if form is valid
- - showFormError(message) - Show error on form
- - resetToStart() - Reset to initial state
- - startQuiz() - Main function to start quiz
 */

import Question from "./question.js";
import Quiz, { Quize } from "./quiz.js";

// ============================================
// TODO: Get DOM Element References
// ============================================
// Use document.getElementById() and document.querySelector()

// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;

// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure

// ============================================
// TODO: Create hideLoading() function
// ============================================
// Find and remove the loading overlay

// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()

// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)

// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect

// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null

// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form
// 2. If not valid, show error and return
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message

// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()

const categoryInput = document.getElementById("categoryMenu");
const difficultyInput = document.getElementById("difficultyOptions");
const questNumInput = document.getElementById("questionsNumber");
const startQuiz = document.getElementById("startQuiz");
const questionsForm = document.getElementById("quizOptions");
const appContainer = document.querySelector(".app-container");

export let allQuestions = [];

function showLoading() {
  hideLoading();
  const loadingDiv = document.createElement("div");
  loadingDiv.className = "loading-overlay";
  loadingDiv.innerHTML = `
    <div class="loading-spinner"></div>
    <p class="loading-text">LOADING QUESTIONS...</p>
  `;
  appContainer.appendChild(loadingDiv);
}

function hideLoading() {
  const existing = document.querySelector(".loading-overlay");
  if (existing) existing.remove();
}

function showFormError(message) {
  const existing = questionsForm.querySelector(".form-error");
  if (existing) existing.remove();

  const errorDiv = document.createElement("div");
  errorDiv.className = "form-error";
  errorDiv.textContent = message;
  questionsForm.insertBefore(errorDiv, startQuiz);

  setTimeout(() => {
    errorDiv.style.opacity = "0";
    setTimeout(() => errorDiv.remove(), 300);
  }, 3000);
}

async function handleStartQuiz() {
  const num = Number(questNumInput.value);
  if (!questNumInput.value || num < 1 || num > 50) {
    showFormError("Please enter a number of questions between 1 and 50.");
    return;
  }

  startQuiz.disabled = true;
  questionsForm.classList.add("hidden");
  showLoading();

  try {
    let newQuize = new Quize(
      categoryInput.value,
      difficultyInput.value,
      questNumInput.value,
    );
    allQuestions = await newQuize.getQuestion();

    hideLoading();

    if (!allQuestions || allQuestions.length === 0) {
      questionsForm.classList.remove("hidden");
      showFormError(
        "No questions found. Try a different category or difficulty.",
      );
      return;
    }

    console.log(allQuestions);

    let newQuestion = new Question(0);
    newQuestion.displayQuestion();
  } catch (error) {
    console.error(error);
    hideLoading();
    questionsForm.classList.remove("hidden");
    showFormError("Failed to load questions. Please check your connection.");
  } finally {
    startQuiz.disabled = false;
  }
}

startQuiz.addEventListener("click", handleStartQuiz);

questNumInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleStartQuiz();
  }
});

// console.log(categoryInput)
// console.log(difficultyInput)
// console.log(questNumInput)
