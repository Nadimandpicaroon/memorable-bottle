const getStoredCart = () => {
  const getStoredCartString = localStorage.getItem("cart");
  if (getStoredCartString) {
    return JSON.parse(getStoredCartString);
  }
  return [];
};

const saveCartTols = (cart) => {
  const cartStringified = JSON.stringify(cart);
  localStorage.setItem("cart", cartStringified);
};

const adTols = (id) => {
  const cart = getStoredCart();
  cart.push(id);
  saveCartTols(cart);
};

const removeFromLS = (id) => {
  const cart = getStoredCart();
  const remaining = cart.filter((cartId) => cartId !== id);
  saveCartTols(remaining);
};
export { adTols, getStoredCart, removeFromLS };
