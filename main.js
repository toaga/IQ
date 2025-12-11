// App State
let currentQuestionIndex = 0;
let userAnswers = Array(iqTestQuestions.length).fill(null);
let testCompleted = false;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const homeBtn = document.getElementById('home-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const progressFill = document.getElementById('progress-fill');
const progressPercent = document.getElementById('progress-percent');
const scorePercent = document.getElementById('score-percent');
const correctCount = document.getElementById('correct-count');
const incorrectCount = document.getElementById('incorrect-count');
const totalCount = document.getElementById('total-count');
const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');
const answersReview = document.getElementById('answers-review');
const scoreCircleProgress = document.getElementById('score-circle-progress');

// Initialize
function init() {
    totalQuestionsEl.textContent = iqTestQuestions.length;
    
    // Event Listeners
    startBtn.addEventListener('click', startTest);
    nextBtn.addEventListener('click', goToNextQuestion);
    restartBtn.addEventListener('click', restartTest);
    homeBtn.addEventListener('click', goToHome);
    
    // Initialize progress
    updateProgress();
}

// Start the test
function startTest() {
    currentQuestionIndex = 0;
    userAnswers = Array(iqTestQuestions.length).fill(null);
    testCompleted = false;
    
    startScreen.classList.remove('active');
    questionScreen.classList.add('active');
    
    loadQuestion(currentQuestionIndex);
}

// Load a question
function loadQuestion(index) {
    if (index >= iqTestQuestions.length) {
        completeTest();
        return;
    }
    
    const question = iqTestQuestions[index];
    
    // Update question text
    questionText.textContent = question.question;
    
    // Update question counter
    currentQuestionEl.textContent = index + 1;
    
    // Update progress
    updateProgress();
    
    // Clear options
    optionsContainer.innerHTML = '';
    
    // Create option buttons
    question.options.forEach((option, optionIndex) => {
        const optionBtn = document.createElement('button');
        optionBtn.className = 'option-btn';
        optionBtn.dataset.index = optionIndex;
        
        // Check if user has already selected this option
        if (userAnswers[index] === optionIndex) {
            optionBtn.classList.add('selected');
        }
        
        optionBtn.innerHTML = `
            <div class="option-letter">${String.fromCharCode(65 + optionIndex)}</div>
            <div class="option-text">${option}</div>
        `;
        
        optionBtn.addEventListener('click', () => selectOption(optionIndex));
        optionsContainer.appendChild(optionBtn);
    });
    
    // Enable/disable next button based on selection
    nextBtn.disabled = userAnswers[index] === null;
}

// Select an option
function selectOption(optionIndex) {
    // Remove selected class from all options
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    const selectedBtn = document.querySelector(`.option-btn[data-index="${optionIndex}"]`);
    selectedBtn.classList.add('selected');
    
    // Save user's answer
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Enable next button
    nextBtn.disabled = false;
}

// Go to next question
function goToNextQuestion() {
    if (currentQuestionIndex < iqTestQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
    } else {
        completeTest();
    }
}

// Update progress bar
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / iqTestQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressPercent.textContent = `${Math.round(progress)}%`;
}

// Complete the test
function completeTest() {
    testCompleted = true;
    
    // Calculate score
    let correctAnswers = 0;
    
    iqTestQuestions.forEach((question, index) => {
        if (userAnswers[index] === question.correctAnswer) {
            correctAnswers++;
        }
    });
    
    const scorePercentage = Math.round((correctAnswers / iqTestQuestions.length) * 100);
    
    // Update UI
    questionScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    // Update score elements
    scorePercent.textContent = `${scorePercentage}%`;
    correctCount.textContent = correctAnswers;
    incorrectCount.textContent = iqTestQuestions.length - correctAnswers;
    totalCount.textContent = iqTestQuestions.length;
    
    // Animate circle progress
    const circleCircumference = 2 * Math.PI * 54;
    const offset = circleCircumference - (scorePercentage / 100) * circleCircumference;
    
    // Reset then animate
    scoreCircleProgress.style.strokeDashoffset = circleCircumference;
    setTimeout(() => {
        scoreCircleProgress.style.strokeDashoffset = offset;
    }, 100);
    
    // Set result title and description
    if (scorePercentage >= 90) {
        resultTitle.textContent = "Онцлох үр дүн!";
        resultDescription.textContent = "Та маш өндөр IQ-тай байна. Маш сайн!";
    } else if (scorePercentage >= 70) {
        resultTitle.textContent = "Сайн үр дүн";
        resultDescription.textContent = "Та дундаас дээш IQ-тай байна. Сайн байна!";
    } else if (scorePercentage >= 50) {
        resultTitle.textContent = "Дунд үр дүн";
        resultDescription.textContent = "Та дунд зэргийн IQ-тай байна. Дахиж оролдоорой!";
    } else {
        resultTitle.textContent = "Хангалттай бус";
        resultDescription.textContent = "IQ-аа сайжруулахын тулд дахин оролдоорой.";
    }
    
    // Generate answers review
    generateAnswersReview();
}

// Generate answers review
function generateAnswersReview() {
    answersReview.innerHTML = '';
    
    iqTestQuestions.forEach((question, index) => {
        const userAnswerIndex = userAnswers[index];
        const isCorrect = userAnswerIndex === question.correctAnswer;
        
        const answerItem = document.createElement('div');
        answerItem.className = 'answer-item';
        
        answerItem.innerHTML = `
            <div class="answer-header">
                <div class="answer-question">Асуулт ${index + 1}: ${question.question}</div>
                <div class="answer-status ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? 'ЗӨВ' : 'БУРУУ'}
                </div>
            </div>
            <div class="answer-details">
                <div class="answer-detail your-answer">
                    <h4>Таны хариулт:</h4>
                    <p>${userAnswerIndex !== null ? question.options[userAnswerIndex] : 'Хариулаагүй'}</p>
                </div>
                <div class="answer-detail correct-answer">
                    <h4>Зөв хариулт:</h4>
                    <p>${question.options[question.correctAnswer]}</p>
                </div>
            </div>
        `;
        
        answersReview.appendChild(answerItem);
    });
}

// Restart test
function restartTest() {
    currentQuestionIndex = 0;
    userAnswers = Array(iqTestQuestions.length).fill(null);
    testCompleted = false;
    
    resultScreen.classList.remove('active');
    questionScreen.classList.add('active');
    
    loadQuestion(currentQuestionIndex);
}

// Go to home screen
function goToHome() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', init);