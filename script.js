questions.sort(() => Math.random() - 0.5);
let selectedQuestions = questions.slice(0, 10);

let answered = false;
let curindx = 0;
let score = 0;

let progressBar = document.getElementById("progressBar");
let questionE = document.getElementById("question");
let optionE = document.querySelectorAll(".option");
let nxtbtn = document.getElementById("nxtbtn");

function loadQuestion(){
  answered = false;

  let progress = ((curindx + 1) / selectedQuestions.length) * 100;
  progressBar.style.width = progress + "%";

  let curtq = selectedQuestions[curindx];
  questionE.textContent = curtq.question;

  optionE.forEach((btn, index) => {
    btn.disabled = false;
    btn.className = "option";
    btn.textContent = curtq.options[index];
    btn.onclick = () => {
      selectorOption(index);
    };
  });
}

function selectorOption(selectedIndex){
  answered = true;

  let correctAnswer = selectedQuestions[curindx].answer;
  let correctIndex = selectedQuestions[curindx].options.indexOf(correctAnswer);

  optionE.forEach((btn, index) => {
    btn.disabled = true;

    if(index === correctIndex){
      btn.classList.add("correct");
    }

    if(index === selectedIndex && selectedIndex !== correctIndex){
      btn.classList.add("wrong");
    }
  });

  if(selectedIndex === correctIndex){
    score++;
  }
}

nxtbtn.addEventListener("click", () => {
  if(!answered){
    alert("Please select an option");
    return;
  }

  curindx++;

  if(curindx < selectedQuestions.length){
    loadQuestion();
  } else {
    showScore();
  }
});

function showScore(){
  questionE.textContent = `Your Score : ${score} / ${selectedQuestions.length}`;
  document.querySelector(".options").style.display = "none";
  document.querySelector(".progress-container").style.display = "none";

  nxtbtn.textContent = "Restart";
  nxtbtn.style.display = "block";

  nxtbtn.onclick = () => location.reload();
}

loadQuestion();