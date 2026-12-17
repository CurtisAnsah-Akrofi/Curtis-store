let cart = [];

// Opens and closes the slide-out cart drawer
function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
}

// Increases or decreases the quantity on a specific product card
function changeQty(button, amount) {
  const card = button.closest('.product-card');
  const qtyInput = card.querySelector('.qty-input');
  let currentQty = parseInt(qtyInput.value);

  if (currentQty + amount >= 1) {
    qtyInput.value = currentQty + amount;
  }
}

// Reads the product details from the clicked card and adds them to the cart
function addToCart(button) {
  const card = button.closest('.product-card');
  const name = card.querySelector('h3').innerText;
  
  // Strips "Price: $" so JavaScript gets just the number (e.g., 25.99)
  const priceText = card.querySelector('.price').innerText.replace('Price: $', '').replace(/,/g, '').trim();
  const price = parseFloat(priceText);
  const qty = parseInt(card.querySelector('.qty-input').value);

  // If the product is already in the cart, just add to its quantity
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({ name, price, qty });
  }

  // Reset the card's quantity input back to 1 and open the cart
  card.querySelector('.qty-input').value = 1;
  updateCartUI();
  toggleCart();
}

// Removes an item from the cart drawer
function removeItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Updates the cart count, item list, and total price in the HTML
function updateCartUI() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartTotalPrice = document.getElementById('cart-total-price');

  let totalItems = 0;
  let totalPrice = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is currently empty.</p>';
    cartCount.innerText = '0';
    cartTotalPrice.innerText = '0.00';
    return;
  }

  cartItemsContainer.innerHTML = '';

  cart.forEach((item, index) => {
    totalItems += item.qty;
    totalPrice += item.price * item.qty;

    cartItemsContainer.innerHTML += `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price.toFixed(2)} &times; ${item.qty}</p>
        </div>
        <button type="button" class="remove-btn" onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  cartCount.innerText = totalItems;
  cartTotalPrice.innerText = totalPrice.toFixed(2);
}

// Handles clicking Checkout
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Proceeding to checkout! Total: $" + document.getElementById('cart-total-price').innerText);
}