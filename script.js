 const questions = [
    {
        question: "which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
        ]
    },
    {
        question: "which is the largest continent in the world?",
        answers: [
            { text: "Asia", correct: true },
            { text: "Asutralia ", correct: false },
            { text: "Africa", correct: false },
            { text: "Arctica", correct: false },
        ]
    },
    {
        question: "which is the largest desert in the world?",
        answers: [
            { text: "Kalahari", correct: false },
            { text: "Gobi", correct: false },
            { text: "Sahara", correct: false },
            { text: "Antarctic", correct: true },
        ]
    },
    {
        question: "which is the smallest continent in the world?",
        answers: [
            { text: "Asia", correct: false },
            { text: "Australia", correct: true },
            { text: "Arctic", correct: false },
            { text: "Africa", correct: false },
        ]
    },
    {
        question: "which is the largest country in the world?",
        answers: [
            { text: "Russia", correct: true },
            { text: "Canada", correct: false },
            { text: "Amarica", correct: false },
            { text: "Chaina", correct: false },
        ]
    },
    {
        question: "which is the tallest mountain in the world?",
        answers: [
            { text: "K-2", correct: false },
            { text: "Mount Everest", correct: true },
            { text: "Lhotse", correct: false },
            { text: "Kangchenjunga", correct: false },
        ]
    },
    {
        question: "which is the smallest country in the world?",
        answers: [
            { text: "Vatican City", correct: false },
            { text: "Bhutan", correct: false},
            { text: "Nepal", correct: true },
            { text: "Sarilanka", correct: false },
        ]
    },
    {
        question: "which is the smallest island in the world?",
        answers: [
            { text: "Rockall", correct: false },
            { text: "Bishop Rock", correct: true },
            { text: "Okinotori", correct: false },
            { text: "Basalt", correct: false },
        ]
    },
    {
        question: "which is the fastest animal in the world?",
        answers: [
            { text: "Peregrine Falcon", correct: true  },
            { text: "Cheeta", correct: false},
            { text: "Sailfish", correct: false },
            { text: "Bluefin Tuna", correct: false },
        ]
    },
    {
        question: "which is the tallest animal in the world?",
        answers: [
            { text: "Elephant", correct: false },
            { text: "Ostrich", correct: false },
            { text: "Giraffe", correct: true },
            { text: "Camel", correct: false },
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer=buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIdex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIdex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIdex];
    let questionNo = currentQuestionIdex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.
        question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}


function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedbtn = e.target;
    const isCorrect = selectedbtn.dataset.correct === "true";
    if (isCorrect) {
        selectedbtn.classList.add("correct");
        score++;
    } else {
        selectedbtn.classList.add("incorrect");
    } Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.
        length}!`;
        nextButton.innerHTML = "Play Again";
        nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIdex++;
    if (currentQuestionIdex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIdex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();