const $ = s => document.querySelector(s);

const menu = $('.menu'), nav = $('#nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

let timer;
function toast(message) {
  $('#toast').textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => $('#toast').textContent = '', 3500);
}

// Demo cart: only counts items, saved in this browser
let count = 0;
try { count = Number(localStorage.getItem('cart')) || 0; } catch {}
const showCart = () => $('#cart').textContent = `Cart (${count})`;
showCart();
$('#add')?.addEventListener('click', () => {
  count++;
  try { localStorage.setItem('cart', count); } catch {}
  showCart();
  toast('Added to cart');
});

// Demo form: connect to a form service or your server to actually send
$('#form')?.addEventListener('submit', event => {
  event.preventDefault();
  event.target.reset();
  toast('Form checked. Sending is not set up yet.');
});
