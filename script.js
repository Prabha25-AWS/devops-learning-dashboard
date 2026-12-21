const questions = [
    {
        question: "1. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "2. Which language is used for styling web pages?",
        options: [
            "Python",
            "CSS",
            "Java",
            "Git"
        ],
        answer: 1
    },
    {
        question: "3. What is Git used for?",
        options: [
            "Creating containers",
            "Managing databases",
            "Version control",
            "Designing websites"
        ],
        answer: 2
    },
    {
        question: "4. What is Docker used for?",
        options: [
            "Running containers",
            "Writing HTML",
            "Managing passwords",
            "Creating spreadsheets"
        ],
        answer: 0
    },
    {
        question: "5. What is Jenkins mainly used for?",
        options: [
            "Image editing",
            "CI/CD automation",
            "Web styling",
            "Database storage"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const quizContainer = document.getElementById("quiz-container");
const nextButton = document.getElementById("next-btn");
const progress = document.getElementById("progress");
const result = document.getElementById("result");

function displayQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    quizContainer.innerHTML = `
        <h3>${question.question}</h3>
        <div id="options-container"></div>
    `;

    const optionsContainer =
        document.getElementById("options-container");

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        optionsContainer.appendChild(button);
    });

    progress.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    nextButton.disabled = true;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Finish Quiz";
    } else {
        nextButton.textContent = "Next Question";
    }
}

function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    const allOptions =
        document.querySelectorAll(".option");

    allOptions.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.answer) {
        score++;
        result.textContent = "Correct answer!";
    } else {
        selectedButton.classList.add("wrong");
        result.textContent = "Incorrect! Try the next question.";
    }

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        result.textContent = "";
        displayQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizContainer.innerHTML = `
        <h3>Quiz Completed!</h3>
        <h2>Your Score: ${score} / ${questions.length}</h2>
    `;

    progress.textContent = "You have completed all questions!";

    result.textContent =
        score === questions.length
        ? "Excellent! Perfect score!"
        : "Good effort! Keep learning and practicing.";

    nextButton.style.display = "none";
}

displayQuestion();
