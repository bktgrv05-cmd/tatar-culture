// ==========================================
// ИНТЕРАКТИВНОСТЬ САЙТА
// Здесь можно менять вопросы викторины и описания блюд.
// ==========================================

// Мобильное меню
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Карточки национальных блюд
const foodDescriptions = {
  echpochmak: "Эчпочмак — традиционная выпечка треугольной формы. Обычно его готовят с начинкой из мяса, картофеля и лука.",
  chakchak: "Чак-чак — известное татарское лакомство из небольших кусочков теста, соединенных медом. Его часто подают к чаю и на праздники.",
  kystyby: "Кыстыбый — тонкая лепешка с начинкой. Один из распространенных вариантов — картофельное пюре.",
  gubadia: "Губадия — многослойный праздничный пирог. В начинке могут сочетаться рис, яйца, изюм и традиционный сушеный творог корт."
};
const foodDetail = document.getElementById("food-detail");
document.querySelectorAll(".food-card").forEach(card => {
  card.addEventListener("click", () => {
    const key = card.dataset.food;
    foodDetail.innerHTML = `<span class="detail-label">${card.querySelector("b").textContent.toUpperCase()}</span><p>${foodDescriptions[key]}</p>`;
  });
});

// Карточки татарских слов: нажми, чтобы увидеть перевод
document.querySelectorAll(".word-card").forEach(card => {
  card.addEventListener("click", () => {
    const isFlipped = card.classList.toggle("flipped");
    const word = card.dataset.word;
    const translation = card.dataset.translation;
    card.querySelector("b").textContent = isFlipped ? translation : word;
    card.querySelector("small").textContent = isFlipped ? "Перевод на русский" : "Нажми, чтобы перевернуть";
  });
});

// Викторина
const quizQuestions = [
  {
    question: "Как называется известный татарский праздник окончания весенних полевых работ?",
    answers: ["Навруз", "Сабантуй", "Масленица"],
    correct: 1,
    explanation: "Верно! Сабантуй — традиционный праздник, связанный с завершением весенних полевых работ."
  },
  {
    question: "Как называется традиционная татарская сладость с медом?",
    answers: ["Чак-чак", "Эчпочмак", "Кыстыбый"],
    correct: 0,
    explanation: "Правильно! Чак-чак готовят из кусочков теста, соединенных медом."
  },
  {
    question: "Как называется традиционный головной убор, распространенный у татар?",
    answers: ["Тюбетейка", "Кокошник", "Берет"],
    correct: 0,
    explanation: "Верно! Тюбетейка — традиционный головной убор, известный в татарской культуре."
  },
  {
    question: "Что означает татарское слово «Рәхмәт!»?",
    answers: ["Здравствуйте!", "До свидания!", "Спасибо!"],
    correct: 2,
    explanation: "Именно так! «Рәхмәт» переводится как «спасибо»."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");
const progressEl = document.getElementById("quiz-progress");
const countEl = document.getElementById("quiz-count");
const progressFill = document.getElementById("progress-fill");

function renderQuestion() {
  const item = quizQuestions[currentQuestion];
  answered = false;
  progressEl.textContent = `ВОПРОС ${currentQuestion + 1} ИЗ ${quizQuestions.length}`;
  countEl.textContent = `${score} / ${quizQuestions.length}`;
  progressFill.style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;
  questionEl.textContent = item.question;
  feedbackEl.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? "Узнать результат →" : "Следующий вопрос →";
  answersEl.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = quizQuestions[currentQuestion];
  const buttons = [...answersEl.querySelectorAll(".answer")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    else if (i === index) button.classList.add("wrong");
  });
  if (index === item.correct) {
    score++;
    feedbackEl.textContent = "✓ " + item.explanation;
  } else {
    feedbackEl.textContent = "Не совсем. " + item.explanation;
  }
  countEl.textContent = `${score} / ${quizQuestions.length}`;
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (nextButton.textContent.includes("Пройти еще раз")) {
    currentQuestion = 0;
    score = 0;
    renderQuestion();
    return;
  }
  if (!answered) return;
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  progressFill.style.width = "100%";
  progressEl.textContent = "ВИКТОРИНА ЗАВЕРШЕНА";
  countEl.textContent = `${score} / ${quizQuestions.length}`;
  questionEl.textContent = `Твой результат: ${score} из ${quizQuestions.length}!`;
  answersEl.innerHTML = "";
  feedbackEl.textContent = score === 4
    ? "Прекрасный результат! Ты отлично знаком с темой."
    : score >= 2
      ? "Хороший результат! Можно узнать еще больше интересных фактов."
      : "Это только начало знакомства — изучай разделы и попробуй снова!";
  nextButton.textContent = "Пройти еще раз ↻";
  nextButton.disabled = false;

}

renderQuestion();
