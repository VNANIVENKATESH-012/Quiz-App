# 🧠 Quiz App

An interactive and dynamic Quiz Application built using **HTML, CSS, and JavaScript**. This app allows users to answer randomly selected questions, track their score, and view their progress in real-time.

---

## 🚀 Features

* 🎯 **Random Question Selection**

  * Displays 10 random questions from a larger question set

* 📊 **Progress Bar**

  * Shows how far the user has progressed in the quiz

* ✅ **Answer Validation**

  * Highlights correct and incorrect answers instantly

* ⏭️ **Next Button Navigation**

  * Move to the next question after answering

* 🧮 **Score Calculation**

  * Final score displayed at the end of the quiz

* 🎨 **Modern UI**

  * Dark blue gradient background with clean and responsive design

* 🔄 **Replay Option (optional if added)**

  * Restart the quiz anytime

---

## 🛠️ Technologies Used

* **HTML** – Structure of the app
* **CSS** – Styling and layout
* **JavaScript** – Logic, interactivity, and dynamic behavior

---

## 📂 Project Structure

```
Quiz-App/
│
├── index.html        # Main HTML file
├── style.css         # Styling file
├── script.js         # Main logic
├── questions.js      # Question data (50 questions)
└── README.md         # Project documentation
```

---



## 📸 Demo
<img width="1400" height="846" alt="Screenshot 2026-03-30 214252" src="https://github.com/user-attachments/assets/232bfe1d-a661-4318-9a82-8d78fc942ed7" />



## ⚙️ How It Works

1. All questions are stored in `questions.js`
2. Questions are shuffled using:

   ```js
   questions.sort(() => Math.random() - 0.5);
   ```
3. Only 10 questions are selected:

   ```js
   let selectedQuestions = questions.slice(0, 10);
   ```
4. Each question is displayed one by one
5. User selects an answer → validation happens
6. Score is updated
7. Final result is shown at the end

---



## Live Demo

https://vnanivenkatesh-012.github.io/Quiz-App/



