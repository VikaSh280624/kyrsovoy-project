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
            } else {
                if (answerChecked) {
                    e.target.checked = false;
                    if (selectedOption !== null) {
                        const prevRadio = document.querySelector(`input[name="quizOption"][value="${selectedOption}"]`);
                        if (prevRadio) prevRadio.checked = true;
                    }
                }
            }
        });
        optionsDiv.appendChild(optionDiv);
    });
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'quiz-actions';
    const checkBtn = document.createElement('button');
    checkBtn.innerText = answerChecked ? (currentQuestion + 1 === totalQuestions ? 'Завершить' : 'Следующий вопрос') : 'Проверить ответ';
    checkBtn.className = 'btn btn-primary';
    const resetBtn = document.createElement('button');
    resetBtn.innerText = 'Сбросить выбор';
    resetBtn.className = 'btn btn-secondary';
    const feedbackDiv = document.createElement('div');
    feedbackDiv.className = 'feedback';
    if (answerChecked) {
        const isCorrect = (selectedOption === q.correct);
        if (isCorrect) {
            feedbackDiv.innerText = 'Верно! Отличный ответ.';
            feedbackDiv.className = 'feedback correct';
        } else {
            const correctText = q.options[q.correct];
            feedbackDiv.innerText = `Неправильно. Правильный ответ: "${correctText}".`;
            feedbackDiv.className = 'feedback wrong';
        }
    } else {
        feedbackDiv.innerText = 'Выберите один из вариантов и нажмите "Проверить ответ"';
        feedbackDiv.className = 'feedback';
    }
    resetBtn.addEventListener('click', () => {
        if (!answerChecked) {
            selectedOption = null;
            const radios = document.querySelectorAll('input[name="quizOption"]');
            radios.forEach(radio => radio.checked = false);
            feedbackDiv.innerText = 'Выбор сброшен. Выберите вариант.';
            feedbackDiv.className = 'feedback';
        } else {
            feedbackDiv.innerText = 'Вы уже проверили ответ. Перейдите к следующему вопросу.';
            feedbackDiv.className = 'feedback';
        }
    });
    checkBtn.addEventListener('click', () => {
        if (!answerChecked) {
            // Проверка выбран ли ответ
            if (selectedOption === null) {
                feedbackDiv.innerText = 'Пожалуйста, выберите вариант ответа.';
                feedbackDiv.className = 'feedback wrong';
                return;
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
                modal.classList.remove('active');
                currentQuestion = 0;
                selectedOption = null;
                answerChecked = false;
                alert('Спасибо за прохождение теста! Теперь ты знаешь меня чуточку лучше :)');
            }
        }
    });
    actionsDiv.appendChild(checkBtn);
    actionsDiv.appendChild(resetBtn);
    wrapper.appendChild(questionTitle);
    wrapper.appendChild(optionsDiv);
    wrapper.appendChild(actionsDiv);
    wrapper.appendChild(feedbackDiv);
    const note = document.createElement('div');
    note.className = 'small-note';
    note.innerText = `Вопрос ${currentQuestion+1} из ${totalQuestions} · Только один правильный ответ.`;
    wrapper.appendChild(note);
    modalBody.innerHTML = '';
    modalBody.appendChild(wrapper);
}
function openModalAndReset() {
    currentQuestion = 0;
    selectedOption = null;
    answerChecked = false;
    renderQuestion();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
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