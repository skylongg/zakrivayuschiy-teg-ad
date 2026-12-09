// Кнопка «Сохранить на память» открывает модальное окно.
// Закрывает его кнопка «ОК» через form method="dialog".
const saveButton = document.querySelector('.footer__button');
const saveDialog = document.querySelector('.dialog');

saveButton.addEventListener('click', () => {
  saveDialog.showModal();
});
