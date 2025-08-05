import gameTypes from "../allGames/allGames.js";

const navButtons = document.querySelector(".nav--buttons");
const cartButton = document.querySelector(".cart--button");
const cartPopUp = document.querySelector(".cart");
const overlay = document.querySelector(".overlay");
const closeModal = document.querySelectorAll(".close--modal");
const sectionTitle = document.querySelector(".section--title");
const gameCardsContainer = document.querySelector(".game--cards");

// Pagination variables
let currentPage = 0;
let totalCards = 0;
// ✅ FIXED: Using in-memory storage instead of localStorage
let cartItems = [];

// Pagination buttons
const leftPagination = document.querySelector(".leftPagination");
const rightPagination = document.querySelector(".rightPagination");

function updatePaginationButtons() {
  leftPagination.disabled = currentPage === 0;
  rightPagination.disabled = currentPage >= totalCards - 4;
}

function showCard(cardIndex) {
  const cardWidth = document.querySelector(".game--card")?.offsetWidth || 300;
  const gap = 20;
  const translateX = -(cardIndex * (cardWidth + gap));
  gameCardsContainer.style.transform = `translateX(${translateX}px)`;
  updatePaginationButtons();
}

leftPagination.addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;
    showCard(currentPage);
  }
});

rightPagination.addEventListener("click", () => {
  if (currentPage < totalCards - 1) {
    currentPage++;
    showCard(currentPage);
  }
});

navButtons.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  sectionTitle.textContent = `${btn.textContent} ${
    btn.textContent === "RPG" ? "Games (Role Played Games)" : "Games"
  }`;

  const games = gameTypes[btn.textContent] || [];
  totalCards = games.length;
  currentPage = 0;

  const renderElement = (element) => `
    <div class="game--card animated">
      <img src="${element.photo}" alt="${element.name}" class="game--photo" />
      <div class="card--contant">
        <h3>${element.name}</h3>
        <h6 class="publisher">${element.firm}</h6>
        <p class="description">${element.description}</p>
        <h6 class="price">💰${element.price}$</h6>
        <h6 class="rating">⭐️${element.rating}</h6>
      </div>
      <button class="add">Add to cart 🛒</button>
    </div>`;

  gameCardsContainer.innerHTML = "";
  games.forEach((game) => {
    gameCardsContainer.insertAdjacentHTML("beforeend", renderElement(game));
  });

  showCard(0);
});

window.addEventListener("resize", () => {
  showCard(currentPage);
});

function closeCart() {
  cartPopUp.classList.remove("active");
  overlay.classList.remove("active");
}

function openCart() {
  cartPopUp.classList.add("active");
  overlay.classList.add("active");
}

closeModal.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    closeCart();
  });
});

cartButton.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});

// ✅ FIXED: Better click-outside handler that won't interfere with cart interactions
document.addEventListener("click", function (e) {
  // Don't close if cart is not open
  if (!cartPopUp.classList.contains("active")) return;

  // Don't close if clicking inside the cart popup
  if (cartPopUp.contains(e.target)) return;

  // Don't close if clicking on the cart button
  if (cartButton.contains(e.target)) return;

  // Don't close if clicking on any button or interactive element
  if (e.target.matches('button, input, select, textarea, a, [role="button"]'))
    return;

  // Close the cart only if clicking outside and not on interactive elements
  closeCart();
});

overlay.addEventListener("click", closeCart);

const cartItemsContainer = document.getElementById("cart-items");
const totalPriceElement = document.getElementById("total-price");
const checkoutBtn = document.getElementById("checkout-btn");

function renderCart() {
  if (cartItems.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <h4>Your cart is empty</h4>
        <p>Add some games to get started!</p>
      </div>`;
    totalPriceElement.textContent = "$0";
    checkoutBtn.disabled = true;
    return;
  }

  cartItemsContainer.innerHTML = cartItems
    .map(
      (item, index) => `
    <div class="cart--item">
      <img class="item--photo" src="${item.photo}" alt="${item.name}">
      <div class="item--content">
        <h3>${item.name}</h3>
        <h6 class="item--publisher">${item.firm}</h6>
        <h6 class="price">💰$${item.price}</h6>
        <div class="quantity-controls">
          <button class="quantity-btn" onclick="event.stopPropagation(); updateQuantity(${index}, -1)">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="event.stopPropagation(); updateQuantity(${index}, 1)">+</button>
        </div>
      </div>
      <button class="remove" onclick="event.stopPropagation(); removeFromCart(${index})">🗑️</button>
    </div>`
    )
    .join("");

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  totalPriceElement.textContent = `$${cartTotal.toFixed(2)}`;
  checkoutBtn.disabled = false;
}

// ✅ Dynamic cart add handler using event delegation
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add")) {
    const gameCard = e.target.closest(".game--card");
    const name = gameCard.querySelector("h3").textContent;

    const allGames = Object.values(gameTypes).flat();
    const game = allGames.find((g) => g.name === name);

    if (game) {
      const existing = cartItems.find((item) => item.id === game.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cartItems.push({ ...game, quantity: 1 });
      }
      renderCart();
      // ✅ FIXED: Save cart data in memory (you could also call a save function here)
      saveCartData();
    }
  }
});

function updateQuantity(index, change) {
  cartItems[index].quantity += change;
  if (cartItems[index].quantity <= 0) {
    cartItems.splice(index, 1);
  }
  renderCart();
  saveCartData();
}

function removeFromCart(index) {
  cartItems.splice(index, 1);
  renderCart();
  saveCartData();
}

// ✅ FIXED: In-memory data persistence function
function saveCartData() {
  // For now, this just keeps data in memory during the session
  // If you need persistence, you could send this data to a server
}

// ✅ Initialize cart on page load
function initializeCart() {
  // If you have a way to load saved cart data, do it here
  // For now, cart starts empty each session
  renderCart();
}

// Initialize the cart when the page loads
initializeCart();
