// Navegação responsiva
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Quiz - Perguntas
const questions = [
    {
        question: "Qual tecnologia ajuda no monitoramento de culturas?",
        answers: [
            { text: "Drones", correct: true },
            { text: "Televisão", correct: false },
            { text: "Carros", correct: false },
            { text: "Rádios", correct: false }
        ]
    },
    {
        question: "Qual prática reduz impacto ambiental no agro?",
        answers: [
            { text: "Plantio direto", correct: true },
            { text: "Desmatamento", correct: false },
            { text: "Queimadas", correct: false },
            { text: "Uso excessivo de agrotóxicos", correct: false }
        ]
    },
    {
        question: "Qual é uma fonte de energia sustentável usada no campo?",
        answers: [
            { text: "Painéis solares", correct: true },
            { text: "Carvão", correct: false },
            { text: "Óleo diesel", correct: false },
            { text: "Plástico", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreElement = document.getElementById('score');
const totalElement = document.getElementById('total');
const restartBtn = document.getElementById('restart-btn');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizContainer.classList.remove('hide');
    resultContainer.classList.add('hide');
    nextButton.classList.add('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.textContent = answer.text;
        button.classList.add('btn');
        if(answer.correct) button.dataset.correct = answer.correct;
        button.addEventListener('click', selectAnswer);