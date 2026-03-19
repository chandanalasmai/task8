let products = [];
let filteredProducts = [];
let cart = [];

// Fetch API
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    products = data;
    filteredProducts = data;
    document.getElementById("loader").style.display = "none";
    displayProducts(data);
  })
  .catch(() => {
    document.getElementById("loader").innerText = "";
    document.getElementById("error").innerText = "Failed to load products!";
  });

// Display Products
function displayProducts(data) {
  let container = document.getElementById("products");
  container.innerHTML = "";

  data.map(item => {
    container.innerHTML += `
      <div class="card">
        <img src="${item.image}">
        <h4>${item.title.substring(0, 50)}</h4>
        <p>₹ ${item.price}</p>
        <p>${item.category}</p>
        <p>⭐ ${item.rating.rate}</p>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Search Function
document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase();

  let result = products.filter(p =>
    p.title.toLowerCase().includes(value) ||
    p.category.toLowerCase().includes(value)
  );

  filteredProducts = result;
  displayProducts(result);
});

// Category Filter
document.getElementById("category").addEventListener("change", function () {
  let value = this.value;

  if (value === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(p => p.category === value);
  }

  displayProducts(filteredProducts);
});

// Sorting
function sortLowHigh() {
  let sorted = [...filteredProducts].sort((a, b) => a.price - b.price);
  displayProducts(sorted);
}

function sortHighLow() {
  let sorted = [...filteredProducts].sort((a, b) => b.price - a.price);
  displayProducts(sorted);
}

// Add to Cart
function addToCart(id) {
  let product = products.find(p => p.id === id);

  let existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
}

// Update Cart
function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;

  let cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = "";

  cart.map(item => {
    cartDiv.innerHTML += `
      <div>
        <p>${item.title}</p>
        <p>₹ ${item.price} x ${item.qty}</p>
        <button onclick="removeItem(${item.id})">Remove</button>
      </div>
      <hr>
    `;
  });

  let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("total").innerText = total.toFixed(2);
}

// Remove Item
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Toggle Cart
function toggleCart() {
  document.getElementById("cart-section").classList.toggle("hidden");
}