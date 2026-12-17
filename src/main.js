// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orderList = document.querySelector('.order-log');

const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve === true) {
        resolve(delay);
      }
      if (shouldResolve === false) {
        reject(delay);
      }
    }, delay);
  });
};

const addOrderRow = drink => {
  const orderItem = document.createElement('li');
  orderItem.classList.add('row-pending');
  orderItem.textContent = `⏳ ${drink} · у роботі…`;
  orderList.append(orderItem);
  return orderItem;
};

form.addEventListener('submit', e => {
  e.preventDefault();
  const formData = new FormData(form);
  const state = formData.get('state');
  const drink = formData.get('drink');
  const delay = PREP_TIME[drink];
  const shouldResolve = state === 'fulfilled';

  const row = addOrderRow(drink);
  makeOrder(delay, shouldResolve)
    .then(delay => {
      row.className = 'row-ok';
      row.textContent = `✅ ${drink} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.className = 'row-err';
      row.textContent = `❌ ${drink} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      row.textContent += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
    });
});
