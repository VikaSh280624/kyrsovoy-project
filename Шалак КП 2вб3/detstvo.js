const questions = [
    {
        text: "Какое моё любимое занятие в свободное время?",
        options: ["Снимать видео/фото", "Играть в игры", "Читать книги", "Готовить"],
        correct: 2 
    },
    {
        text: "Какой цвет мне больше всего нравится?",
        options: ["Розовый", "Зелёный", "Чёрный", "Жёлтый"],
        correct: 2 
    },
    {
        text: "Что для меня самое важное в жизни?",
        options: ["Деньги", "Семья и близкие", "Успех", "Путешествия"],
        correct: 1   
    }
];

let currentQuestion = 0;
let selectedOption = null;
let answerChecked = false;
let totalQuestions = questions.length;
let score = 0;

const modal = document.getElementById('quizModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.getElementById('closeModalBtn');

function renderQuestion() {
    const q = questions[currentQuestion];
    const wrapper = document.createElement('div');
    wrapper.className = 'quiz-inner';
    
    const questionTitle = document.createElement('div');
    questionTitle.className = 'question-text';
    questionTitle.innerText = `${currentQuestion + 1}. ${q.text}`;
    
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options-list';
    
    q.options.forEach((opt, idx) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'quizOption';
        radio.value = idx;
        radio.id = `opt_${idx}`;
        
        if (selectedOption === idx) {
            radio.checked = true;
        }
        
        const label = document.createElement('label');
        label.htmlFor = `opt_${idx}`;
        label.innerText = opt;
        
        optionDiv.appendChild(radio);
        optionDiv.appendChild(label);
        
        radio.addEventListener('change', (e) => {
            if (!answerChecked) {
                selectedOption = parseInt(e.target.value);
            }
        });
        
        optionsDiv.appendChild(optionDiv);
    });
    
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'quiz-actions';
    
    const checkBtn = document.createElement('button');
    checkBtn.innerText = answerChecked ? (currentQuestion + 1 === totalQuestions ? 'Завершить' : 'Дальше') : 'Ответить';
    checkBtn.className = 'btn-primary';
    
    const resetBtn = document.createElement('button');
    resetBtn.innerText = 'Сбросить';
    resetBtn.className = 'btn-secondary';
    
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'feedback';
    
    if (answerChecked) {
        const isCorrect = (selectedOption === q.correct);
        if (isCorrect) {
            feedbackDiv.innerText = ' Правильно!';
            feedbackDiv.className = 'feedback correct';
        } else {
            const correctText = q.options[q.correct];
            feedbackDiv.innerText = ` Неправильно. Ответ: ${correctText}`;
            feedbackDiv.className = 'feedback wrong';
        }
    } else {
        feedbackDiv.innerText = 'Выберите ответ';
    }
    
    resetBtn.addEventListener('click', () => {
        if (!answerChecked) {
            selectedOption = null;
            const radios = document.querySelectorAll('input[name="quizOption"]');
            radios.forEach(radio => radio.checked = false);
            feedbackDiv.innerText = 'Выберите ответ';
            feedbackDiv.className = 'feedback';
        } else {
            feedbackDiv.innerText = 'Ответ уже проверен';
        }
    });
    
    checkBtn.addEventListener('click', () => {
        if (!answerChecked) {
            if (selectedOption === null) {
                feedbackDiv.innerText = 'Выберите ответ!';
                feedbackDiv.className = 'feedback wrong';
                return;
            }
            
            if (selectedOption === q.correct) {
                score++;
            }
            
            answerChecked = true;
            renderQuestion();
        } else {
            if (currentQuestion + 1 < totalQuestions) {
                currentQuestion++;
                selectedOption = null;
                answerChecked = false;
                renderQuestion();
            } else {
                // Показываем результат
                const percentage = (score / totalQuestions) * 100;
                let message = '';
                
                if (percentage === 100) message = ' Отлично! Ты знаешь меня идеально! ';
                else if (percentage >= 66) message = ' Хорошо! Ты неплохо меня знаешь! ';
                else if (percentage >= 33) message = ' Неплохо, но можно лучше! ';
                else message = ' Давай узнаем друг друга получше! ';
                
                alert(`Тест завершён!\nПравильных ответов: ${score} из ${totalQuestions}\n${message}`);
                
                modal.classList.remove('active');
                currentQuestion = 0;
                selectedOption = null;
                answerChecked = false;
                score = 0;
                document.body.style.overflow = '';
            }
        }
    });
    
    actionsDiv.appendChild(checkBtn);
    actionsDiv.appendChild(resetBtn);
    wrapper.appendChild(questionTitle);
    wrapper.appendChild(optionsDiv);
    wrapper.appendChild(actionsDiv);
    wrapper.appendChild(feedbackDiv);
    
    modalBody.innerHTML = '';
    modalBody.appendChild(wrapper);
}

function openModalAndReset() {
    currentQuestion = 0;
    selectedOption = null;
    answerChecked = false;
    score = 0;
    renderQuestion();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentQuestion = 0;
    selectedOption = null;
    answerChecked = false;
    score = 0;
}

const testLinkHeader = document.getElementById('testModalLink');
const testLinkFooter = document.getElementById('testModalLinkFooter');

if (testLinkHeader) {
    testLinkHeader.addEventListener('click', (e) => {
        e.preventDefault();
        openModalAndReset();
    });
}

if (testLinkFooter) {
    testLinkFooter.addEventListener('click', (e) => {
        e.preventDefault();
        openModalAndReset();
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

renderQuestion();




document.addEventListener('DOMContentLoaded', function() {
    const balloonContainer = document.createElement('div');
    balloonContainer.style.position = 'fixed';
    balloonContainer.style.top = '0';
    balloonContainer.style.left = '0';
    balloonContainer.style.width = '100%';
    balloonContainer.style.height = '100%';
    balloonContainer.style.pointerEvents = 'none';
    balloonContainer.style.zIndex = '9998';
    document.body.appendChild(balloonContainer);
    const colors = ['#FF6B6B', '#FFB347', '#FFD700', '#77DD77', '#6B9FFF', '#BF7FFF', '#FF69B4'];
    let balloons = [];
    let mouseX = 0, mouseY = 0;
    function createBalloon(x, y) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = 25 + Math.random() * 20;
        const balloon = document.createElement('div');
        balloon.style.position = 'absolute';
        balloon.style.left = (x - size / 2) + 'px';
        balloon.style.top = (y - size / 2) + 'px';
        balloon.style.width = size + 'px';
        balloon.style.height = size + 'px';
        balloon.style.borderRadius = '50%';
        balloon.style.backgroundColor = color;
        balloon.style.opacity = '0.85';
        balloon.style.pointerEvents = 'none';
        balloon.style.transition = 'all 0.05s linear';
        balloon.style.boxShadow = `inset -3px -3px 8px rgba(0,0,0,0.1), inset 2px 2px 5px rgba(255,255,255,0.4)`;
        const string = document.createElement('div');
        string.style.position = 'absolute';
        string.style.bottom = '-10px';
        string.style.left = '50%';
        string.style.width = '1.5px';
        string.style.height = '12px';
        string.style.backgroundColor = '#8B7355';
        string.style.transform = 'translateX(-50%)';
        balloon.appendChild(string);
        balloonContainer.appendChild(balloon);
        balloon.style.transform = 'scale(0)';
        setTimeout(() => {
            balloon.style.transform = 'scale(1)';
        }, 5);
        let posX = x;
        let posY = y;
        let alpha = 1;
        const interval = setInterval(() => {
            posY -= 3;
            posX += (Math.random() - 0.5) * 4;
            alpha -= 0.02;
            balloon.style.left = (posX - size / 2) + 'px';
            balloon.style.top = (posY - size / 2) + 'px';
            balloon.style.opacity = alpha;
            if (alpha <= 0) {
                clearInterval(interval);
                balloon.remove();
            }
        }, 50);
        setTimeout(() => {
            clearInterval(interval);
            balloon.style.transition = 'opacity 0.2s';
            balloon.style.opacity = '0';
            setTimeout(() => balloon.remove(), 200);
        }, 2000);
    }
    let lastTime = 0;
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        const now = Date.now();
        if (now - lastTime > 80) {
            lastTime = now;
            createBalloon(mouseX, mouseY);
        }
    });
});