// 1. Импортируем все необходимые библиотеки и их стили
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

// 2. Находим элементы интерфейса
const startBtn = document.querySelector('[data-start]');
const datetimePicker = document.querySelector('#datetime-picker');

const daysValue = document.querySelector('[data-days]');
const hoursValue = document.querySelector('[data-hours]');
const minutesValue = document.querySelector('[data-minutes]');
const secondsValue = document.querySelector('[data-seconds]');

// Органайзер состояния таймера
let userSelectedDate = null;
let timerId = null;

// Кнопка изначально заблокирована
startBtn.disabled = true;

// 3. Настройка flatpickr
const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    const selectedDate = selectedDates[0]; // Берем первую выбранную дату

    // Проверяем, в будущем ли дата
    if (selectedDate <= new Date()) {
      // Вместо alert используем красивое окно iziToast
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
        position: 'topRight'
      });
      startBtn.disabled = true; // Блокируем кнопку
      userSelectedDate = null;
    } else {
      userSelectedDate = selectedDate; // Сохраняем дату в переменную
      startBtn.disabled = false;       // Разблокируем кнопку
    }
  },
};

flatpickr(datetimePicker, options);

// 4. Логика запуска таймера при клике на Start
startBtn.addEventListener('click', () => {
  startBtn.disabled = true;
  datetimePicker.disabled = true;

  timerId = setInterval(() => {
    const currentTime = new Date();
    const diff = userSelectedDate - currentTime; // Вычисляем разницу в мс

    // Если таймер дошел до нуля — останавливаем
    if (diff <= 0) {
      clearInterval(timerId);
      updateTimerInterface({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      datetimePicker.disabled = false; // Возвращаем активность инпуту
      return;
    }

    // Конвертируем и обновляем интерфейс
    const timeComponents = convertMs(diff);
    updateTimerInterface(timeComponents);
  }, 1000);
});

// 5. Функция обновления цифр на экране с использованием форматирования
function updateTimerInterface({ days, hours, minutes, seconds }) {
  daysValue.textContent = addLeadingZero(days);
  hoursValue.textContent = addLeadingZero(hours);
  minutesValue.textContent = addLeadingZero(minutes);
  secondsValue.textContent = addLeadingZero(seconds);
}

// Функция форматирования времени (добавление ведущего нуля)
function addLeadingZero(value) {
  return String(value).padStart(2, '0');
}

// 6. Готовая функция для подсчета значений из ТЗ
function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

