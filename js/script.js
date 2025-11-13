// Получаем элементы со страницы
const numberSelect = document.getElementById('numberSelect');
const startButton = document.getElementById('startButton');
const outputWindow = document.getElementById('outputWindow');

// Переменная для хранения правильного ответа
let correctAnswer = 0;

// Функция для генерации случайного числа от min до max (включительно)
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Функция для перемешивания массива (алгоритм Фишера-Йетса)
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Функция для создания массива вариантов ответов
function createAnswerOptions(correctAnswer) {
    // Создаём массив: n-4, n-2, n, n+2, n+4
    const options = [
        correctAnswer - 4,
        correctAnswer - 2,
        correctAnswer,
        correctAnswer + 2,
        correctAnswer + 4
    ];

    // Перемешиваем варианты в случайном порядке
    return shuffleArray(options);
}

// Функция для генерации нового примера
function generateExample() {
    // Удаляем placeholder, если он есть
    const placeholder = outputWindow.querySelector('.placeholder');
    if (placeholder) {
        placeholder.remove();
    }

    // Получаем выбранное число из select
    const selectedNumber = parseInt(numberSelect.value);

    // Генерируем второй сомножитель от 2 до 10
    const secondNumber = getRandomNumber(2, 10);

    // Случайным образом определяем порядок множителей
    const isFirstPosition = Math.random() < 0.5;
    const firstMultiplier = isFirstPosition ? selectedNumber : secondNumber;
    const secondMultiplier = isFirstPosition ? secondNumber : selectedNumber;

    // Вычисляем правильный ответ
    correctAnswer = firstMultiplier * secondMultiplier;

    // Создаём массив вариантов ответов
    const answerOptions = createAnswerOptions(correctAnswer);

    // Очищаем окно вывода
    outputWindow.innerHTML = '';

    // Создаём элемент для примера
    const exampleDiv = document.createElement('div');
    exampleDiv.className = 'example';
    exampleDiv.textContent = `${firstMultiplier} × ${secondMultiplier} = ?`;

    // Создаём контейнер для кнопок с вариантами ответов
    const answersContainer = document.createElement('div');
    answersContainer.className = 'answers-container';

    // Создаём кнопки для каждого варианта ответа
    answerOptions.forEach(option => {
        const button = document.createElement('button');
        button.className = 'answer-button';
        button.textContent = option;
        button.addEventListener('click', () => checkAnswer(option, button));
        answersContainer.appendChild(button);
    });

    // Добавляем элементы в окно вывода
    outputWindow.appendChild(exampleDiv);
    outputWindow.appendChild(answersContainer);
}

// Функция для проверки ответа
function checkAnswer(selectedAnswer, buttonElement) {
    // Отключаем все кнопки после выбора ответа
    const allButtons = outputWindow.querySelectorAll('.answer-button');
    allButtons.forEach(btn => {
        btn.style.pointerEvents = 'none';
    });

    // Проверяем правильность ответа
    if (selectedAnswer === correctAnswer) {
        // Правильный ответ - зелёный цвет
        buttonElement.classList.add('correct');
    } else {
        // Неправильный ответ - красный цвет
        buttonElement.classList.add('incorrect');

        // Подсвечиваем правильный ответ зелёным
        allButtons.forEach(btn => {
            if (parseInt(btn.textContent) === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    // Автоматически генерируем новый пример через 1.5 секунды
    setTimeout(() => {
        generateExample();
    }, 1500);
}

// Обработчик клика по кнопке "НОВЫЙ ПРИМЕР"
startButton.addEventListener('click', generateExample);

// Добавляем поддержку клавиши Enter
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        // Генерируем новый пример только если сейчас нет активного примера
        // или все кнопки уже заблокированы (ответ уже выбран)
        const buttons = outputWindow.querySelectorAll('.answer-button');
        if (buttons.length === 0 || buttons[0].style.pointerEvents === 'none') {
            generateExample();
        }
    }
});
