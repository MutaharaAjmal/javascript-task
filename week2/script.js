// script.js
import { questionsList } from "./questions.js";

console.log(questionsList[0].question); //

let currentIdx = 0;
const questionEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options-container");
const feedbackEl = document.getElementById("feedback");

function shuffle(array) {
  let currentIndex = array.length;

  while (currentIndex != 0) {
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }
}
shuffle(questionsList);
console.log(questionsList);

console.log(window.location.href);

// shuffledQuestion = questionsList.sort(() => Math.random() - 0.5);

const loadQuiz = () => {
  const { question, options } = questionsList[currentIdx];
  questionEl.textContent = `${currentIdx + 1}. ${question}`;
  optionsEl.innerHTML = "";

  options.forEach((opt, i) => {
    optionsEl.innerHTML += `
            <label class="option-item">
                <input type="radio" name="answer" value="${i}"> 
                ${opt}
            </label>
        `;
  });
};

document.getElementById("submit-btn").onclick = () => {
  const selected = document.querySelector('input[name="answer"]:checked');

  if (!selected) {
    alert("Firstly, select an option please!");
    return;
  }
  const isCorrect =
    parseInt(selected.value) === questionsList[currentIdx].correct;
  if (isCorrect) {
    feedbackEl.textContent = "Correct Answer. ✅";
    feedbackEl.style.color = "green";
    // show next question
    setTimeout(() => {
      currentIdx++;
      if (currentIdx < questionsList.length) {
        loadQuiz();
        feedbackEl.textContent = "";
      } else {
        document.getElementById("quiz-card").innerHTML =
          "<h2>Quiz Finished! 🎉</h2>";
      }
    }, 1500);
  } else {
    feedbackEl.textContent = "Wrong Answer.Try Again! ❌";
    feedbackEl.style.color = "red";
    selected.checked = false;
  }
};

loadQuiz();
