const cartList = document.getElementById('cart-list');
const totalDisplay = document.getElementById('total');
let total = 0;

function addToCart(itemName, price) {
  const li = document.createElement('li');
  li.textContent = `${itemName} - $${price.toFixed(2)}`;
  cartList.appendChild(li);
  total += price; 
  totalDisplay.textContent = total.toFixed(2);
}
