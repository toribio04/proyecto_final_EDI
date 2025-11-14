// Preguntas de la trivia sobre Angular
const questions = [
    {
        question: "¿Qué lenguaje de programación utiliza Angular por defecto?",
        answers: [
            "JavaScript",
            "TypeScript",
            "Python",
            "Java"
        ],
        correct: 1
    },
    {
        question: "¿Cuál es el comando de Angular CLI para crear un nuevo componente?",
        answers: [
            "ng new component",
            "ng generate component",
            "ng create component",
            "ng add component"
        ],
        correct: 1
    },
    {
        question: "¿Qué es un decorador en Angular?",
        answers: [
            "Una función que modifica clases, propiedades o métodos",
            "Un tipo de componente",
            "Un servicio de Angular",
            "Un módulo de routing"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es el decorador utilizado para definir un componente en Angular?",
        answers: [
            "@Component",
            "@Directive",
            "@Injectable",
            "@NgModule"
        ],
        correct: 0
    },
    {
        question: "¿Qué es el Data Binding en Angular?",
        answers: [
            "Una forma de conectar datos entre el componente y la vista",
            "Un método de encriptación",
            "Un tipo de servicio",
            "Una herramienta de debugging"
        ],
        correct: 0
    },
    {
        question: "¿Cuál es la directiva de Angular para mostrar elementos condicionalmente?",
        answers: [
            "*ngFor",
            "*ngIf",
            "*ngSwitch",
            "*ngShow"
        ],
        correct: 1
    },
    {
        question: "¿Qué es un servicio en Angular?",
        answers: [
            "Un componente reutilizable",
            "Una clase que proporciona funcionalidad compartida",
            "Un módulo de routing",
            "Un decorador especial"
        ],
        correct: 1
    }
];

// Estado de la trivia
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let triviaFinished = false;

// Elementos del DOM
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const feedbackContainer = document.getElementById('feedback-container');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreDisplay = document.getElementById('score');
const questionNumberDisplay = document.getElementById('question-number');

// Inicializar la trivia
function initTrivia() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    triviaFinished = false;
    updateScore();
    showQuestion();
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'none';
}

// Mostrar la pregunta actual
function showQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showFinalResults();
        return;
    }

    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    questionNumberDisplay.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
    
    // Limpiar respuestas anteriores
    answersContainer.innerHTML = '';
    feedbackContainer.innerHTML = '';
    nextBtn.style.display = 'none';
    selectedAnswer = null;

    // Crear botones de respuestas
    question.answers.forEach((answer, index) => {
        const answerBtn = document.createElement('button');
        answerBtn.className = 'answer-btn';
        answerBtn.innerHTML = `<span>${answer}</span>`;
        answerBtn.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(answerBtn);
    });
}

// Seleccionar una respuesta
function selectAnswer(answerIndex) {
    if (selectedAnswer !== null) return; // Ya se seleccionó una respuesta

    selectedAnswer = answerIndex;
    const question = questions[currentQuestionIndex];
    const answerButtons = answersContainer.querySelectorAll('.answer-btn');
    const isCorrect = answerIndex === question.correct;

    // Deshabilitar todos los botones
    answerButtons.forEach(btn => btn.disabled = true);

    // Marcar la respuesta seleccionada
    if (isCorrect) {
        answerButtons[answerIndex].classList.add('correct');
        score++;
        updateScore();
        showFeedback(true, '¡Correcto! 🎉');
    } else {
        answerButtons[answerIndex].classList.add('incorrect');
        answerButtons[question.correct].classList.add('correct');
        showFeedback(false, `Incorrecto. La respuesta correcta es: ${question.answers[question.correct]}`);
    }

    // Mostrar botón siguiente o finalizar
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            nextBtn.style.display = 'inline-block';
        } else {
            // Última pregunta, mostrar botón de reiniciar después de un momento
            setTimeout(() => {
                showFinalResults();
            }, 2000);
        }
    }, 1000);
}

// Mostrar feedback
function showFeedback(isCorrect, message) {
    feedbackContainer.innerHTML = '';
    const feedback = document.createElement('div');
    feedback.className = `feedback-message ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`;
    feedback.textContent = message;
    feedbackContainer.appendChild(feedback);
}

// Actualizar puntaje
function updateScore() {
    scoreDisplay.textContent = score;
}

// Siguiente pregunta
function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

// Mostrar resultados finales
function showFinalResults() {
    triviaFinished = true;
    const percentage = Math.round((score / questions.length) * 100);
    
    let message = '';
    let emoji = '';
    
    if (percentage === 100) {
        message = '¡Perfecto! 🏆 Has acertado todas las preguntas.';
        emoji = '🏆';
    } else if (percentage >= 80) {
        message = `¡Excelente! 🌟 Obtuviste ${score} de ${questions.length} puntos (${percentage}%).`;
        emoji = '🌟';
    } else if (percentage >= 60) {
        message = `¡Bien hecho! 👍 Obtuviste ${score} de ${questions.length} puntos (${percentage}%).`;
        emoji = '👍';
    } else {
        message = `Sigue practicando! 💪 Obtuviste ${score} de ${questions.length} puntos (${percentage}%).`;
        emoji = '💪';
    }

    questionText.textContent = `Trivia Completada ${emoji}`;
    answersContainer.innerHTML = '';
    
    const resultCard = document.createElement('div');
    resultCard.style.cssText = `
        text-align: center;
        padding: 30px;
        background: linear-gradient(135deg, #DD0031, #1976D2);
        color: white;
        border-radius: 15px;
        margin-bottom: 30px;
        animation: fadeInScale 0.6s ease;
    `;
    
    resultCard.innerHTML = `
        <h2 style="font-size: 2rem; margin-bottom: 20px;">${message}</h2>
        <div style="font-size: 3rem; margin: 20px 0;">${emoji}</div>
        <p style="font-size: 1.2rem; opacity: 0.95;">Puntaje Final: ${score} / ${questions.length}</p>
        <p style="font-size: 1.2rem; opacity: 0.95;">Porcentaje: ${percentage}%</p>
    `;
    
    answersContainer.appendChild(resultCard);
    
    feedbackContainer.innerHTML = '';
    nextBtn.style.display = 'none';
    restartBtn.style.display = 'inline-block';
}

// Event listeners
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', () => {
    initTrivia();
});

// Smooth scroll para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animaciones al scroll
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.intro-card, .feature-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Inicializar trivia
    initTrivia();
});

