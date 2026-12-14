// List of shoes
const shoes = [
  { name: "Running Shoe", price: 1999, type: "sports", icon: "👟" },
  { name: "Formal Shoe", price: 2499, type: "men", icon: "👞" },
  { name: "High Heels", price: 1799, type: "women", icon: "👠" },
  { name: "Ankle Boot", price: 2999, type: "women", icon: "👢" },
  { name: "Hiking Boot", price: 3499, type: "men", icon: "🥾" },
  { name: "Flat Shoe", price: 999, type: "women", icon: "🥿" },
  { name: "Football Shoe", price: 2299, type: "sports", icon: "⚽" },
  { name: "Casual Sneaker", price: 1499, type: "men", icon: "👟" }
];

let cart = [];

// Show shoes on the page
function showShoes(type) {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  shoes.forEach(function (shoe, i) {
    if (type === "all" || shoe.type === type) {
      list.innerHTML += `
        <div class="card">
          <div class="shoe">${shoe.icon}</div>
          <h3>${shoe.name}</h3>
          <p>₹${shoe.price}</p>
          <button onclick="addToCart(${i})">Add to Cart</button>
        </div>`;
    }
  });
}

// Add a shoe to the cart
function addToCart(i) {
  cart.push(shoes[i]);
  updateCart();
}

// Remove a shoe from the cart
function removeItem(i) {
  cart.splice(i, 1);
  updateCart();
}

// Update cart list, count and total
function updateCart() {
  const cartList = document.getElementById("cartList");
  let total = 0;
  cartList.innerHTML = "";

  cart.forEach(function (item, i) {
    total += item.price;
    cartList.innerHTML += `
      <li>
        <span>${item.name} - ₹${item.price}</span>
        <button onclick="removeItem(${i})">X</button>
      </li>`;
  });

  if (cart.length === 0) {
    cartList.innerHTML = "<li>Cart is empty</li>";
  }

  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("total").textContent = total;
}

// Filter buttons
const filters = document.querySelectorAll(".filter");

filters.forEach(function (button) {
  button.addEventListener("click", function () {
    filters.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");
    showShoes(button.dataset.type);
  });
});

// Menu button (mobile)
const menu = document.getElementById("menu");

document.getElementById("menuBtn").addEventListener("click", function () {
  menu.classList.toggle("show");
});

document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("show");
  });
});

// Cart buttons
const cartBox = document.getElementById("cart");

document.getElementById("cartBtn").addEventListener("click", function () {
  cartBox.classList.add("show");
  menu.classList.remove("show");
});

document.getElementById("closeBtn").addEventListener("click", function () {
  cartBox.classList.remove("show");
});

document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Order placed! (Demo only, no payment taken)");
    cart = [];
    updateCart();
    cartBox.classList.remove("show");
  }
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("formMsg").textContent =
    "Thank you, " + name + "! (Demo form, message is not sent anywhere)";
  this.reset();
});

showShoes("all");
updateCart();
