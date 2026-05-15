// 1. Импортируем библиотеку уведомлений и её стили
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector('.form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Предотвращаем перезагрузку страницы

  // Получаем значения из полей формы
  const delay = Number(form.elements.delay.value);
  const state = form.elements.state.value;

  // 2. Создаем промис внутри функции
  createPromise(delay, state)
    .then((value) => {
      // Сработает, если статус "fulfilled"
      iziToast.success({
        message: `✅ Fulfilled promise in ${value}ms`,
        position: 'topRight'
      });
    })
    .catch((error) => {
      // Сработает, если статус "rejected"
      iziToast.error({
        message: `❌ Rejected promise in ${error}ms`,
        position: 'topRight'
      });
    });

  form.reset(); // Очищаем форму после сабмита
});

// 3. Функция генерации промиса
function createPromise(delay, state) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(delay); // Успешное выполнение
      } else {
        reject(delay);  // Ошибка
      }
    }, delay);
  });
}