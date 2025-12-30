// Importa funções que lidam com o localStorage
import { getCartCount, setCartCount } from './storage.js';

// Função pública que será chamada pelo main.js
export function initCart() {
  // Seleciona o botão comprar pelo seletor JS
  const buyButton = document.querySelector('.js-buy-button');

  // Seleciona o contador do carrinho (span no header)
  const cartCounter = document.querySelector('.top span');

  if (!buyButton || !cartCounter) return;

  // Busca o valor salvo no localStorage
  let cartCount = getCartCount();

  // Atualiza o número visível no carrinho
  cartCounter.textContent = cartCount;

  // Escuta o clique no botão comprar
  buyButton.addEventListener('click', (event) => {
    // Impede o comportamento padrão do <a> (recarregar página)
    event.preventDefault();

    // Incrementa o contador
    cartCount++;

    // Atualiza o DOM
    cartCounter.textContent = cartCount;

    // Salva o novo valor no localStorage
    setCartCount(cartCount);
  });
}
