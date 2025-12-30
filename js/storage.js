const CART_KEY = 'cartCount';

export function getCartCount() {
  return Number(localStorage.getItem(CART_KEY)) || 0;
}

export function setCartCount(value) {
  localStorage.setItem(CART_KEY, value);
}
