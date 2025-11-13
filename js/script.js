// Получаем элементы со страницы
const startButton = document.getElementById('startButton');
const outputWindow = document.getElementById('outputWindow');

// Функция для генерации случайного числа от 1 до 100
function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

// Функция для получения текущего времени в формате HH:MM:SS
function getCurrentTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}

// Функция для добавления числа в окно вывода
function displayNumber(number) {
    // Удаляем placeholder при первом добавлении
    const placeholder = outputWindow.querySelector('.placeholder');
    if (placeholder) {
        placeholder.remove();
    }

    // Создаём элемент для нового числа
    const numberItem = document.createElement('div');
    numberItem.className = 'number-item';

    // Создаём элемент для самого числа
    const numberDiv = document.createElement('div');
    numberDiv.className = 'number';
    numberDiv.textContent = number;

    // Создаём элемент для временной метки
    const timestampDiv = document.createElement('div');
    timestampDiv.className = 'timestamp';
    timestampDiv.textContent = `Сгенерировано в ${getCurrentTime()}`;

    // Добавляем оба элемента в контейнер
    numberItem.appendChild(numberDiv);
    numberItem.appendChild(timestampDiv);

    // Добавляем в начало списка (последнее число сверху)
    outputWindow.insertBefore(numberItem, outputWindow.firstChild);
}

// Обработчик клика по кнопке "Пуск"
startButton.addEventListener('click', function() {
    const randomNumber = generateRandomNumber();
    displayNumber(randomNumber);

    // Добавляем небольшой эффект для кнопки
    startButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        startButton.style.transform = 'scale(1)';
    }, 100);
});

// Добавляем поддержку клавиши Enter
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        startButton.click();
    }
});
