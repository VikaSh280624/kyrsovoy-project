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
    const images = document.querySelectorAll('.ff1 img, .ff2 img, .ff3 img, .ff4 img, .ff5 img, .ff6 img, .ff7 img, .ff8 img, .ff9 img, .ff10 img');
    
    images.forEach(img => {
        img.style.transition = 'transform 0.3s ease';
        img.style.cursor = 'pointer';
        
        img.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(2.5)';
            this.style.zIndex = '1000';
            this.style.position = 'relative';
        });
        
        img.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '';
            this.style.position = '';
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const foto2 = document.querySelector('.foto2');
    let isHovering = false;
    
    // Создаем аудио элемент с звуком камеры
    const cameraSound = new Audio('friend.mp3'); 
    cameraSound.volume = 0.5;
    
    if (foto2) {
        foto2.addEventListener('mouseenter', function() {
            isHovering = true;
        });
        
        foto2.addEventListener('mouseleave', function() {
            isHovering = false;
        });
    }
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Alt' && isHovering) {
            event.preventDefault();

            cameraSound.currentTime = 0;
            cameraSound.play().catch(e => console.log('Звук не загружен'));

            const flash = document.createElement('div');
            flash.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:white;z-index:99999;pointer-events:none;opacity:0;transition:opacity 0.05s';
            document.body.appendChild(flash);
            setTimeout(() => flash.style.opacity = '1', 100);   
            setTimeout(() => flash.style.opacity = '0', 250);
            setTimeout(() => flash.remove(), 300);          
        }
    });
});

