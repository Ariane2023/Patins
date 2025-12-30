// Importa a função initCart que está no arquivo cart.js
import { initCart } from './cart.js';

// Garante que o HTML inteiro foi carregado antes do JS rodar
document.addEventListener('DOMContentLoaded', () => {
  initCart();
});
