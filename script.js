// Quiz Data
const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
        ]
    },
    {
        question: "Which is the largest continent in the world?",
        answers: [
            { text: "Asia", correct: true },
            { text: "Australia", correct: false },
            { text: "Africa", correct: false },
            { text: "Arctica", correct: false },
        ]
    },
    {
        question: "Which is the largest desert in the world?",
        answers: [
            { text: "Kalahari", correct: false },
            { text: "Gobi", correct: false },
            { text: "Sahara", correct: false },
            { text: "Antarctic", correct: true },
        ]
    },
    {
        question: "Which is the smallest continent in the world?",
        answers: [
            { text: "Asia", correct: false },
            { text: "Australia", correct: true },
            { text: "Arctic", correct: false },
            { text: "Africa", correct: false },
        ]
    },
    {
        question: "Which is the largest country in the world?",
        answers: [
            { text: "Russia", correct: true },
            { text: "Canada", correct: false },
            { text: "America", correct: false },
            { text: "China", correct: false },
        ]
    },
    {
        question: "Which is the tallest mountain in the world?",
        answers: [
            { text: "K-2", correct: false },
            { text: "Mount Everest", correct: true },
            { text: "Lhotse", correct: false },
            { text: "Kangchenjunga", correct: false },
        ]
    },
    {
        question: "Which is the smallest country in the world?",
        answers: [
            { text: "Vatican City", correct: true },
            { text: "Bhutan", correct: false },
            { text: "Nepal", correct: false },
            { text: "Sri Lanka", correct: false },
        ]
    },
    {
        question: "Which is the smallest island in the world?",
        answers: [
            { text: "Rockall", correct: false },
            { text: "Bishop Rock", correct: true },
            { text: "Okinotori", correct: false },
            { text: "Basalt", correct: false },
        ]
    },
    {
        question: "Which is the fastest animal in the world?",
        answers: [
            { text: "Peregrine Falcon", correct: true },
            { text: "Cheetah", correct: false },
            { text: "Sailfish", correct: false },
            { text: "Bluefin Tuna", correct: false },
        ]
    },
    {
        question: "Which is the tallest animal in the world?",
        answers: [
            { text: "Elephant", correct: false },
            { text: "Ostrich", correct: false },
            { text: "Giraffe", correct: true },
            { text: "Camel", correct: false },
        ]
    }
];

// State
let currentQuestionIndex = 0;
let score = 0;
let soundEnabled = true;
let selectedAnswer = null;

// Audio Context
const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

// DOM Elements
const questionText = document.getElementById('questionText');
const questionNumber = document.getElementById('questionNumber');
const answersGrid = document.getElementById('answersGrid');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const scoreDisplay = document.getElementById('scoreDisplay');
const resultModal = document.getElementById('resultModal');
const finalScore = document.getElementById('finalScore');
const scoreMessage = document.getElementById('scoreMessage');
const stats = document.getElementById('stats');

// Sound Effects
function playSound(type) {
    if (!soundEnabled) return;
    
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    switch(type) {
        case 'click':
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.1);
            break;
        case 'correct':
            oscillator.frequency.value = 600;
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            oscillator.start(audioCtx.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.3);
            oscillator.stop(audioCtx.currentTime + 0.3);
            break;
        case 'wrong':
            oscillator.frequency.value = 300;
            oscillator.type = 'sawtooth';
            gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.2);
            break;
        case 'complete':
            // Victory chord
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.frequency.value = freq;
                gain.gain.setValueAtTime(0.1, audioCtx.currentTime + i * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5 + i * 0.1);
                osc.start(audioCtx.currentTime + i * 0.1);
                osc.stop(audioCtx.currentTime + 0.5 + i * 0.1);
            });
            break;
    }
}

// Create Particles
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

// Initialize
function init() {
    createParticles();
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update text
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    questionText.textContent = question.question;
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.innerHTML = `<div class="progress-fill" style="width: ${progress}%"></div>`;
    progressText.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Clear and create buttons
    answersGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            <span>${answer.text}</span>
        `;
        btn.onclick = () => selectAnswer(btn, answer.correct);
        answersGrid.appendChild(btn);
    });
    
    // Reset state
    selectedAnswer = null;
    nextBtn.classList.remove('show');
    scoreDisplay.innerHTML = `Score: <span>${score}</span>`;
}

function selectAnswer(btn, isCorrect) {
    if (selectedAnswer) return; // Prevent multiple selections
    selectedAnswer = btn;
    
    // Disable all buttons
    document.querySelectorAll('.answer-btn').forEach(b => {
        b.classList.add('disabled');
        b.style.pointerEvents = 'none';
    });
    
    // Show correct/wrong
    if (isCorrect) {
        btn.classList.add('correct');
        score++;
        playSound('correct');
    } else {
        btn.classList.add('wrong');
        playSound('wrong');
        // Highlight correct answer
        const buttons = document.querySelectorAll('.answer-btn');
        const question = questions[currentQuestionIndex];
        buttons.forEach((b, i) => {
            if (question.answers[i].correct) {
                b.classList.add('correct');
            }
        });
    }
    
    // Show next button
    nextBtn.classList.add('show');
    scoreDisplay.innerHTML = `Score: <span>${score}</span>`;
}

function handleNext() {
    playSound('click');
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    playSound('complete');
    
    const percentage = Math.round((score / questions.length) * 100);
    finalScore.textContent = `${score}/${questions.length}`;
    
    // Dynamic message
    let message = '';
    if (percentage === 100) message = '🏆 Perfect! You are a genius!';
    else if (percentage >= 80) message = '🌟 Excellent work! Almost perfect!';
    else if (percentage >= 60) message = '👍 Good job! Keep learning!';
    else if (percentage >= 40) message = '📚 Not bad! Room for improvement!';
    else message = '💪 Keep practicing! You will get better!';
    
    scoreMessage.textContent = message;
    
    // Stats
    const correct = score;
    const wrong = questions.length - score;
    const accuracy = percentage;
    
    stats.innerHTML = `
        <div class="stat-item">
            <div class="stat-label">Correct</div>
            <div class="stat-value" style="color: #10b981">${correct}</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">Wrong</div>
            <div class="stat-value" style="color: #ef4444">${wrong}</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">Accuracy</div>
            <div class="stat-value" style="color: #6366f1">${accuracy}%</div>
        </div>
        <div class="stat-item">
            <div class="stat-label">Total</div>
            <div class="stat-value">${questions.length}</div>
        </div>
    `;
    
    resultModal.classList.add('show');
}

function restartQuiz() {
    playSound('click');
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    resultModal.classList.remove('show');
    showQuestion();
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById('soundToggle').textContent = soundEnabled ? '🔊' : '🔇';
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
    if (resultModal.classList.contains('show')) {
        if (e.key === 'Enter') restartQuiz();
        return;
    }
    
    const key = e.key.toUpperCase();
    if (['A', 'B', 'C', 'D'].includes(key) && !selectedAnswer) {
        const buttons = document.querySelectorAll('.answer-btn');
        const index = key.charCodeAt(0) - 65; // A=0, B=1, etc.
        if (buttons[index]) buttons[index].click();
    }
    if (e.key === 'Enter' && selectedAnswer) {
        handleNext();
    }
});

// Start
init();